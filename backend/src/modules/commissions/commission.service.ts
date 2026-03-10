import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Commission } from './entities/commission.entity';
import { Booking } from '../bookings/entities/booking.entity';

@Injectable()
export class CommissionService {
  constructor(
    @InjectRepository(Commission)
    private readonly commissionRepo: Repository<Commission>,
  ) {}

  async calculateForBooking(booking: Booking): Promise<Commission> {
    const totalAmount = booking.services.reduce((sum, s) => sum + Number(s.price), 0);
    const rate = 0.40; // Default 40% commission, could be dynamic per barber

    const commission = this.commissionRepo.create({
      barberId: booking.barberId,
      bookingId: booking.id,
      amount: totalAmount * rate,
      rate: rate * 100,
    });

    return this.commissionRepo.save(commission);
  }

  async getBarberEarnings(barberId: string): Promise<any> {
    return this.commissionRepo
      .createQueryBuilder('c')
      .select('SUM(c.amount)', 'total')
      .where('c.barber_id = :barberId', { barberId })
      .andWhere('c.paid_at IS NULL')
      .getRawOne();
  }
}