import { Controller, Post, Get, Body, Param, Sse, MessageEvent } from '@nestjs/common';
import { Observable } from 'rxjs';
import { VideoService } from './video.service';
import { GenerateVideoDto } from './dto/generate-video.dto';

@Controller('api/video')
export class VideoController {
  constructor(private readonly videoService: VideoService) {}

  @Post('generate')
  async generateVideo(@Body() dto: GenerateVideoDto) {
    return this.videoService.createJob(dto);
  }

  @Sse('sse/:jobId')
  sse(@Param('jobId') jobId: string): Observable<MessageEvent> {
    return this.videoService.getJobSseStream(jobId) as Observable<MessageEvent>;
  }
}
