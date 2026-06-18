import { IsEnum, IsNumber, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { StemCondition, StemStatus } from '@prisma/client';

export class CreateStemDto {
  @IsString()
  lotName: string;

  @IsOptional()
  @IsUUID()
  orderId?: string;

  @IsOptional()
  @IsString()
  flowerType?: string;

  @IsOptional()
  @IsEnum(StemCondition)
  condition?: StemCondition;

  @IsOptional()
  @IsEnum(StemStatus)
  status?: StemStatus;

  @IsOptional()
  @IsNumber()
  @Min(0)
  bunchCount?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateStemDto {
  @IsOptional()
  @IsString()
  lotName?: string;

  @IsOptional()
  @IsUUID()
  orderId?: string;

  @IsOptional()
  @IsString()
  flowerType?: string;

  @IsOptional()
  @IsEnum(StemCondition)
  condition?: StemCondition;

  @IsOptional()
  @IsEnum(StemStatus)
  status?: StemStatus;

  @IsOptional()
  @IsNumber()
  @Min(0)
  bunchCount?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
