import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/users/user.module';
import { BarberModule } from './modules/barbers/barber.module';
import { ClientModule } from './modules/clients/client.module';
import { BookingModule } from './modules/bookings/booking.module';
import { ServiceModule } from './modules/services/service.module';
import { QueueModule } from './modules/queue/queue.module';
import { LoyaltyModule } from './modules/loyalty/loyalty.module';
import { PaymentModule } from './modules/payments/payment.module';
import { CommissionModule } from './modules/commissions/commission.module';
import { NotificationModule } from './modules/notifications/notification.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        autoLoadEntities: true,
        synchronize: config.get<string>('NODE_ENV') !== 'production',
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    UserModule,
    BarberModule,
    ClientModule,
    BookingModule,
    ServiceModule,
    QueueModule,
    LoyaltyModule,
    PaymentModule,
    CommissionModule,
    NotificationModule,
    AnalyticsModule,
  ],
})
export class AppModule {}