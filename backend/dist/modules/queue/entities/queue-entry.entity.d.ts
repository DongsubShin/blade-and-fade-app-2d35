import { BaseEntity } from '../../../common/entities/base.entity';
import { Barber } from '../../barbers/entities/barber.entity';
import { Client } from '../../clients/entities/client.entity';
export declare enum QueueStatus {
    WAITING = "waiting",
    SERVING = "serving",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}
export declare class QueueEntry extends BaseEntity {
    clientId: string;
    client: Client;
    barberId: string | null;
    barber: Barber | null;
    position: number;
    status: QueueStatus;
    estimatedWaitMinutes: number;
}
