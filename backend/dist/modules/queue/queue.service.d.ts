import { Repository } from 'typeorm';
import { QueueEntry, QueueStatus } from './entities/queue-entry.entity';
import { JoinQueueDto } from './dtos/join-queue.dto';
export declare class QueueService {
    private readonly queueRepo;
    constructor(queueRepo: Repository<QueueEntry>);
    join(dto: JoinQueueDto): Promise<QueueEntry>;
    getActiveQueue(): Promise<QueueEntry[]>;
    updateStatus(id: string, status: QueueStatus): Promise<QueueEntry>;
}
