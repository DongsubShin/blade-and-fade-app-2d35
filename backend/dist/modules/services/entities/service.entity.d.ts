import { BaseEntity } from '../../../common/entities/base.entity';
import { Booking } from '../../bookings/entities/booking.entity';
export declare class Service extends BaseEntity {
    name: string;
    description: string | null;
    durationMinutes: number;
    price: number;
    category: string;
    bookings: Booking[];
}
