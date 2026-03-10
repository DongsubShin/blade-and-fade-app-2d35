import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QueueEntry, QueueStatus } from './entities/queue-entry.entity';
import { JoinQueueDto } from './dtos/join-queue.dto';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(QueueEntry)
    private readonly queueRepo: Repository<QueueEntry>,
  ) {}

  async join(dto: JoinQueueDto): Promise<QueueEntry> {
    const lastEntry = await this.queueRepo.findOne({
      where: { status: QueueStatus.WAITING },
      order: { position: 'DESC' },
    });

    const position = lastEntry ? lastEntry.position + 1 : 1;

    const entry = this.queueRepo.create({
      ...dto,
      position,
      status: QueueStatus.WAITING,
    });

    return this.queueRepo.save(entry);
  }

  async getActiveQueue(): Promise<QueueEntry[]> {
    return this.queueRepo.find({
      where: { status: QueueStatus.WAITING },
      relations: ['client', 'barber'],
      order: { position: 'ASC' },
    });
  }

  async updateStatus(id: string, status: QueueStatus): Promise<QueueEntry> {
    const entry = await this.queueRepo.findOneBy({ id });
    if (!entry) throw new NotFoundException();

    entry.status = status;
    if (status === QueueStatus.COMPLETED || status === QueueStatus.CANCELLED) {
      entry.position = 0; // Remove from active count
      // Logic to shift other positions would go here in a refactor
    }

    return this.queueRepo.save(entry);
  }
}