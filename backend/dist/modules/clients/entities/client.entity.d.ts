import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { Booking } from '../../bookings/entities/booking.entity';
import { LoyaltyCard } from '../../loyalty/entities/loyalty-card.entity';
import { Notification } from '../../notifications/entities/notification.entity';
import { QueueEntry } from '../../queue/entities/queue-entry.entity';
export declare class Client extends BaseEntity {
    userId: string | null;
    user: User | null;
    phone: string;
    visitCount: number;
    notes: string | null;
    bookings: Booking[];
    loyaltyCard: LoyaltyCard;
    notifications: Notification[];
    queueEntries: QueueEntry[];
}
