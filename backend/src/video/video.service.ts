import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Observable, fromEvent, merge, of } from 'rxjs';
import { map, takeWhile } from 'rxjs/operators';
import { PrismaService } from '../prisma/prisma.service';
import { GenerateVideoDto } from './dto/generate-video.dto';
import { VideoProcessor } from './video.processor';
import { VideoProgressPayload } from './interfaces/video-job.interface';

@Injectable()
export class VideoService {
  private readonly logger = new Logger(VideoService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly videoProcessor: VideoProcessor,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async createJob(dto: GenerateVideoDto) {
    let formattedImageUrls: string;
    let parsedImageUrls: string[] = [];

    if (Array.isArray(dto.imageUrls)) {
      formattedImageUrls = JSON.stringify(dto.imageUrls);
      parsedImageUrls = dto.imageUrls;
    } else if (typeof dto.imageUrls === 'string') {
      formattedImageUrls = dto.imageUrls;
      try {
        parsedImageUrls = JSON.parse(dto.imageUrls);
        if (!Array.isArray(parsedImageUrls)) {
          parsedImageUrls = [dto.imageUrls];
        }
      } catch {
        parsedImageUrls = [dto.imageUrls];
      }
    } else {
      formattedImageUrls = JSON.stringify([]);
    }

    const job = await this.prisma.videoJob.create({
      data: {
        prompt: dto.prompt,
        imageUrls: formattedImageUrls,
        aspectRatio: dto.aspectRatio || '16:9',
        status: 'QUEUED',
        currentStage: 'Đã khởi tạo task',
        progress: 0,
      },
    });

    this.logger.log(`Created VideoJob with ID: ${job.id}`);

    // Trigger processing asynchronously (simulating BullMQ queue processing)
    setImmediate(() => {
      this.videoProcessor.processJob({
        jobId: job.id,
        prompt: job.prompt,
        imageUrls: parsedImageUrls,
        aspectRatio: job.aspectRatio,
      });
    });

    return {
      jobId: job.id,
      status: 'QUEUED',
      message: 'Job created successfully',
    };
  }

  async getJobSseStream(jobId: string): Observable<{ data: VideoProgressPayload }> {
    const job = await this.prisma.videoJob.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      throw new NotFoundException(`VideoJob with ID ${jobId} not found`);
    }

    const initialPayload: VideoProgressPayload = {
      jobId: job.id,
      status: job.status as any,
      currentStage: job.currentStage || 'Đã khởi tạo task',
      progress: job.progress,
      resultUrl: job.resultUrl,
      message: `Initial state (${job.progress}%)`,
      timestamp: new Date().toISOString(),
    };

    const initial$ = of({ data: initialPayload });

    if (job.status === 'COMPLETED' || job.status === 'FAILED') {
      return initial$;
    }

    const event$ = fromEvent(this.eventEmitter, `video.progress.${jobId}`).pipe(
      map((payload: VideoProgressPayload) => ({ data: payload })),
      takeWhile((event) => event.data.status !== 'COMPLETED' && event.data.status !== 'FAILED', true),
    );

    return merge(initial$, event$);
  }
}
