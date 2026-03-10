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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommissionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const commission_entity_1 = require("./entities/commission.entity");
let CommissionService = class CommissionService {
    constructor(commissionRepo) {
        this.commissionRepo = commissionRepo;
    }
    async calculateForBooking(booking) {
        const totalAmount = booking.services.reduce((sum, s) => sum + Number(s.price), 0);
        const rate = 0.40;
        const commission = this.commissionRepo.create({
            barberId: booking.barberId,
            bookingId: booking.id,
            amount: totalAmount * rate,
            rate: rate * 100,
        });
        return this.commissionRepo.save(commission);
    }
    async getBarberEarnings(barberId) {
        return this.commissionRepo
            .createQueryBuilder('c')
            .select('SUM(c.amount)', 'total')
            .where('c.barber_id = :barberId', { barberId })
            .andWhere('c.paid_at IS NULL')
            .getRawOne();
    }
};
exports.CommissionService = CommissionService;
exports.CommissionService = CommissionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(commission_entity_1.Commission)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], CommissionService);
//# sourceMappingURL=commission.service.js.map