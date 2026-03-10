import { IsUUID, IsOptional, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class JoinQueueDto {
  @ApiProperty({ example: 'uuid-client' })
  @IsUUID()
  clientId: string;

  @ApiProperty({ example: 'uuid-barber', required: false })
  @IsUUID()
  @IsOptional()
  barberId?: string;

  @ApiProperty({ example: 30 })
  @IsInt()
  @Min(0)
  estimatedWaitMinutes: number;
}