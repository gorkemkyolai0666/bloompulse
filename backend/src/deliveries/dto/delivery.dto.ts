import { IsDateString, IsEnum, IsInt, IsNumber, IsOptional, IsString, IsUUID, Max, Min } from 'class-validator';
import { DeliveryStatus, DeliveryType } from '@prisma/client';

export class CreateDeliveryDto {
  @IsUUID()
  orderId: string;

  @IsString()
  deliveryName: string;

  @IsOptional()
  @IsEnum(DeliveryType)
  deliveryType?: DeliveryType;

  @IsOptional()
  @IsString()
  coldRoomName?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  routeKm?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  vehicleLoad?: number;

  @IsDateString()
  scheduledAt: string;

  @IsOptional()
  @IsEnum(DeliveryStatus)
  status?: DeliveryStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateDeliveryDto {
  @IsOptional()
  @IsUUID()
  orderId?: string;

  @IsOptional()
  @IsString()
  deliveryName?: string;

  @IsOptional()
  @IsEnum(DeliveryType)
  deliveryType?: DeliveryType;

  @IsOptional()
  @IsString()
  coldRoomName?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  routeKm?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  vehicleLoad?: number;

  @IsOptional()
  @IsDateString()
  scheduledAt?: string;

  @IsOptional()
  @IsEnum(DeliveryStatus)
  status?: DeliveryStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}
