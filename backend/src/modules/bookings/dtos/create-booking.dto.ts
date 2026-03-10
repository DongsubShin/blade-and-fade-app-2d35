import { IsUUID, IsDate, IsEnum, IsArray, ArrayNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BookingStatus } from '../entities/booking.entity';

export class CreateBookingDto {
  @ApiProperty({ example: 'uuid-barber' })
  @IsUUID()
  barberId: string;

  @ApiProperty({ example: 'uuid-client' })
  @IsUUID()
  clientId: string;

  @ApiProperty({ example: '2024-12-25T10:00:00Z' })
  @IsDate()
  scheduledAt: Date;

  @ApiProperty({ type: [String], example: ['uuid-service-1'] })
  @IsArray()
  @ArrayNotEmpty()
  @IsUUID(undefined, { each: true })
  serviceIds: string[];

  @ApiProperty({ enum: BookingStatus, default: BookingStatus.PENDING })
  @IsEnum(BookingStatus)
  status?: BookingStatus;
}