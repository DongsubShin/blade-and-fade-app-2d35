import { BaseEntity } from '../../../common/entities/base.entity';
import { Booking } from '../../bookings/entities/booking.entity';
export declare enum PaymentStatus {
    PENDING = "pending",
    SUCCEEDED = "succeeded",
    FAILED = "failed",
    REFUNDED = "refunded"
}
export declare class Payment extends BaseEntity {
    bookingId: string;
    booking: Booking;
    amount: number;
    stripeId: string | null;
    status: PaymentStatus;
}
