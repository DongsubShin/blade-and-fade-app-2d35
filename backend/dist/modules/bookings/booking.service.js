"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const booking_entity_1 = require("./entities/booking.entity");
const service_entity_1 = require("../services/entities/service.entity");
const commission_service_1 = require("../commissions/commission.service");
const i18n_helper_1 = require("../../core/utils/i18n.helper");
let BookingService = class BookingService {
    constructor(bookingRepo, serviceRepo, commissionService, i18nHelper, dataSource) {
        this.bookingRepo = bookingRepo;
        this.serviceRepo = serviceRepo;
        this.commissionService = commissionService;
        this.i18nHelper = i18nHelper;
        this.dataSource = dataSource;
    }
    async create(dto) {
        const services = await this.serviceRepo.findByIds(dto.serviceIds);
        if (services.length !== dto.serviceIds.length) {
            throw new common_1.NotFoundException(this.i18nHelper.t('errors.services.not_found'));
        }
        const booking = this.bookingRepo.create({
            ...dto,
            services,
        });
        return await this.bookingRepo.save(booking);
    }
    async completeBooking(id) {
        const booking = await this.bookingRepo.findOne({
            where: { id },
            relations: ['services', 'barber'],
        });
        if (!booking)
            throw new common_1.NotFoundException();
        if (booking.status === booking_entity_1.BookingStatus.COMPLETED) {
            throw new common_1.BadRequestException(this.i18nHelper.t('errors.booking.already_completed'));
        }
        booking.status = booking_entity_1.BookingStatus.COMPLETED;
        const savedBooking = await this.bookingRepo.save(booking);
        await this.commissionService.calculateForBooking(savedBooking);
        return savedBooking;
    }
    async findAll(query) {
        return this.bookingRepo.findAndCount({
            relations: ['barber', 'client', 'services'],
            order: { scheduledAt: 'DESC' },
            ...query,
        });
    }
};
exports.BookingService = BookingService;
exports.BookingService = BookingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(booking_entity_1.Booking)),
    __param(1, (0, typeorm_1.InjectRepository)(service_entity_1.Service)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _b : Object, commission_service_1.CommissionService, typeof (_c = typeof i18n_helper_1.I18nHelper !== "undefined" && i18n_helper_1.I18nHelper) === "function" ? _c : Object, typeof (_d = typeof typeorm_2.DataSource !== "undefined" && typeorm_2.DataSource) === "function" ? _d : Object])
], BookingService);
//# sourceMappingURL=booking.service.js.map