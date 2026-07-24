export interface VideoProgressPayload {
  jobId: string;
  status: 'QUEUED' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  currentStage: string;
  progress: number;
  resultUrl?: string | null;
  message?: string;
  timestamp?: string;
}

export interface VideoJobData {
  jobId: string;
  prompt: string;
  imageUrls: string[];
  aspectRatio: string;
}
