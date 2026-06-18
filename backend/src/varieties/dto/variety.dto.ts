import { IsEnum, IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { VarietyCategory, VarietyStatus } from '@prisma/client';

export class CreateVarietyDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsEnum(VarietyCategory)
  varietyCategory?: VarietyCategory;

  @IsOptional()
  @IsEnum(VarietyStatus)
  status?: VarietyStatus;

  @IsOptional()
  @IsInt()
  @Min(1)
  shelfLifeDays?: number;

  @IsNumber()
  @Min(0)
  pricePerBunch: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  leadDays?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateVarietyDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsEnum(VarietyCategory)
  varietyCategory?: VarietyCategory;

  @IsOptional()
  @IsEnum(VarietyStatus)
  status?: VarietyStatus;

  @IsOptional()
  @IsInt()
  @Min(1)
  shelfLifeDays?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  pricePerBunch?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  leadDays?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
