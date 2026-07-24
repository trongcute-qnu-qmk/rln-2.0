import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class GenerateVideoDto {
  @IsString()
  @IsNotEmpty()
  prompt: string;

  @IsOptional()
  imageUrls?: string | string[];

  @IsOptional()
  @IsString()
  aspectRatio?: string;
}
