import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Booking, BookingStatus } from './entities/booking.entity';
import { CreateBookingDto } from './dtos/create-booking.dto';
import { Service } from '../services/entities/service.entity';
import { CommissionService } from '../commissions/commission.service';
import { I18nHelper } from '../../core/utils/i18n.helper';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
    @InjectRepository(Service)
    private readonly serviceRepo: Repository<Service>,
    private readonly commissionService: CommissionService,
    private readonly i18nHelper: I18nHelper,
    private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreateBookingDto): Promise<Booking> {
    const services = await this.serviceRepo.findByIds(dto.serviceIds);
    if (services.length !== dto.serviceIds.length) {
      throw new NotFoundException(this.i18nHelper.t('errors.services.not_found'));
    }

    const booking = this.bookingRepo.create({
      ...dto,
      services,
    });

    return await this.bookingRepo.save(booking);
  }

  async completeBooking(id: string): Promise<Booking> {
    const booking = await this.bookingRepo.findOne({
      where: { id },
      relations: ['services', 'barber'],
    });

    if (!booking) throw new NotFoundException();
    if (booking.status === BookingStatus.COMPLETED) {
      throw new BadRequestException(this.i18nHelper.t('errors.booking.already_completed'));
    }

    booking.status = BookingStatus.COMPLETED;
    const savedBooking = await this.bookingRepo.save(booking);

    // Trigger commission calculation
    await this.commissionService.calculateForBooking(savedBooking);

    return savedBooking;
  }

  async findAll(query: any): Promise<[Booking[], number]> {
    return this.bookingRepo.findAndCount({
      relations: ['barber', 'client', 'services'],
      order: { scheduledAt: 'DESC' },
      ...query,
    });
  }
}