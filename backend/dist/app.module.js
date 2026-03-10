"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./modules/auth/auth.module");
const user_module_1 = require("./modules/users/user.module");
const barber_module_1 = require("./modules/barbers/barber.module");
const client_module_1 = require("./modules/clients/client.module");
const booking_module_1 = require("./modules/bookings/booking.module");
const service_module_1 = require("./modules/services/service.module");
const queue_module_1 = require("./modules/queue/queue.module");
const loyalty_module_1 = require("./modules/loyalty/loyalty.module");
const payment_module_1 = require("./modules/payments/payment.module");
const commission_module_1 = require("./modules/commissions/commission.module");
const notification_module_1 = require("./modules/notifications/notification.module");
const analytics_module_1 = require("./modules/analytics/analytics.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (config) => ({
                    type: 'postgres',
                    host: config.get('DB_HOST'),
                    port: config.get('DB_PORT'),
                    username: config.get('DB_USER'),
                    password: config.get('DB_PASSWORD'),
                    database: config.get('DB_NAME'),
                    autoLoadEntities: true,
                    synchronize: config.get('NODE_ENV') !== 'production',
                }),
                inject: [config_1.ConfigService],
            }),
            auth_module_1.AuthModule,
            user_module_1.UserModule,
            barber_module_1.BarberModule,
            client_module_1.ClientModule,
            booking_module_1.BookingModule,
            service_module_1.ServiceModule,
            queue_module_1.QueueModule,
            loyalty_module_1.LoyaltyModule,
            payment_module_1.PaymentModule,
            commission_module_1.CommissionModule,
            notification_module_1.NotificationModule,
            analytics_module_1.AnalyticsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map