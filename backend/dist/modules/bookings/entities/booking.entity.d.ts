import { BaseEntity } from '../../../common/entities/base.entity';
import { Barber } from '../../barbers/entities/barber.entity';
import { Client } from '../../clients/entities/client.entity';
import { Service } from '../../services/entities/service.entity';
import { Payment } from '../../payments/entities/payment.entity';
import { Commission } from '../../commissions/entities/commission.entity';
export declare enum BookingStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    COMPLETED = "completed",
    CANCELLED = "cancelled",
    NO_SHOW = "no_show"
}
export declare class Booking extends BaseEntity {
    barberId: string;
    barber: Barber;
    clientId: string;
    client: Client;
    scheduledAt: Date;
    status: BookingStatus;
    services: Service[];
    payment: Payment;
    commission: Commission;
}
