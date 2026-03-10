import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { Booking } from '../../bookings/entities/booking.entity';
import { QueueEntry } from '../../queue/entities/queue-entry.entity';
import { Commission } from '../../commissions/entities/commission.entity';
export declare class Barber extends BaseEntity {
    userId: string;
    user: User;
    specialties: string[];
    workingHours: any;
    isActive: boolean;
    bookings: Booking[];
    queueEntries: QueueEntry[];
    commissions: Commission[];
}
