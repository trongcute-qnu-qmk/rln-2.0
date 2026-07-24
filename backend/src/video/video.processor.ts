import { Injectable, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from '../prisma/prisma.service';
import { VideoJobData, VideoProgressPayload } from './interfaces/video-job.interface';

@Injectable()
export class VideoProcessor {
  private readonly logger = new Logger(VideoProcessor.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async processJob(data: VideoJobData): Promise<void> {
    const { jobId } = data;
    this.logger.log(`[VideoProcessor] Starting job processing for ID: ${jobId}`);

    const steps = [
      { stage: 'Đang phân tích hình ảnh...', progress: 25, delayMs: 1500 },
      { stage: 'Đang tối ưu mô tả...', progress: 50, delayMs: 1500 },
      { stage: 'Đang tạo video...', progress: 75, delayMs: 2000 },
      { stage: 'Đang hoàn thiện...', progress: 100, delayMs: 1500 },
    ];

    try {
      // Step 0: Mark status as PROCESSING
      await this.prisma.videoJob.update({
        where: { id: jobId },
        data: {
          status: 'PROCESSING',
          currentStage: steps[0].stage,
          progress: 0,
        },
      });

      for (let i = 0; i < steps.length; i++) {
        const step = steps[i];
        await this.sleep(step.delayMs);

        const isFinal = i === steps.length - 1;
        const status = isFinal ? 'COMPLETED' : 'PROCESSING';
        const sampleResultUrl = isFinal
          ? 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
          : null;

        await this.prisma.videoJob.update({
          where: { id: jobId },
          data: {
            status,
            currentStage: step.stage,
            progress: step.progress,
            resultUrl: sampleResultUrl ?? undefined,
          },
        });

        const payload: VideoProgressPayload = {
          jobId,
          status,
          currentStage: step.stage,
          progress: step.progress,
          resultUrl: sampleResultUrl,
          message: `Stage updated: ${step.stage} (${step.progress}%)`,
          timestamp: new Date().toISOString(),
        };

        // Emit event for SSE broadcast
        this.eventEmitter.emit(`video.progress.${jobId}`, payload);
        this.logger.log(`[VideoProcessor] Job ${jobId} -> Stage ${i + 1}/4: ${step.stage} (${step.progress}%)`);
      }
    } catch (error: any) {
      this.logger.error(`[VideoProcessor] Error processing job ${jobId}: ${error?.message || error}`, error?.stack);
      
      await this.prisma.videoJob.update({
        where: { id: jobId },
        data: {
          status: 'FAILED',
          currentStage: 'Có lỗi xảy ra',
          progress: 0,
        },
      });

      const errorPayload: VideoProgressPayload = {
        jobId,
        status: 'FAILED',
        currentStage: 'Có lỗi xảy ra',
        progress: 0,
        message: error?.message || 'Job processing failed',
        timestamp: new Date().toISOString(),
      };
      this.eventEmitter.emit(`video.progress.${jobId}`, errorPayload);
    }
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
