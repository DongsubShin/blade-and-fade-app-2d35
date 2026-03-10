import { BookingStatus } from '../entities/booking.entity';
export declare class CreateBookingDto {
    barberId: string;
    clientId: string;
    scheduledAt: Date;
    serviceIds: string[];
    status?: BookingStatus;
}
