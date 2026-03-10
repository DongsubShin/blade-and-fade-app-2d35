import { BookingService } from './booking.service';
import { CreateBookingDto } from './dtos/create-booking.dto';
export declare class BookingController {
    private readonly bookingService;
    constructor(bookingService: BookingService);
    create(dto: CreateBookingDto): Promise<import("./entities/booking.entity").Booking>;
    findAll(query: any): Promise<[import("./entities/booking.entity").Booking[], number]>;
    complete(id: string): Promise<import("./entities/booking.entity").Booking>;
}
