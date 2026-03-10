import { Repository, DataSource } from 'typeorm';
import { Booking } from './entities/booking.entity';
import { CreateBookingDto } from './dtos/create-booking.dto';
import { Service } from '../services/entities/service.entity';
import { CommissionService } from '../commissions/commission.service';
import { I18nHelper } from '../../core/utils/i18n.helper';
export declare class BookingService {
    private readonly bookingRepo;
    private readonly serviceRepo;
    private readonly commissionService;
    private readonly i18nHelper;
    private readonly dataSource;
    constructor(bookingRepo: Repository<Booking>, serviceRepo: Repository<Service>, commissionService: CommissionService, i18nHelper: I18nHelper, dataSource: DataSource);
    create(dto: CreateBookingDto): Promise<Booking>;
    completeBooking(id: string): Promise<Booking>;
    findAll(query: any): Promise<[Booking[], number]>;
}
