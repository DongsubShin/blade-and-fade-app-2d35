import { Repository } from 'typeorm';
import { Commission } from './entities/commission.entity';
import { Booking } from '../bookings/entities/booking.entity';
export declare class CommissionService {
    private readonly commissionRepo;
    constructor(commissionRepo: Repository<Commission>);
    calculateForBooking(booking: Booking): Promise<Commission>;
    getBarberEarnings(barberId: string): Promise<any>;
}
