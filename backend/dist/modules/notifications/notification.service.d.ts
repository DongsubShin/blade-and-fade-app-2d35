import { Repository } from 'typeorm';
import { Notification } from './entities/notification.entity';
export declare class NotificationService {
    private readonly notificationRepo;
    constructor(notificationRepo: Repository<Notification>);
    scheduleSms(clientId: string, message: string, scheduledAt: Date): Promise<Notification>;
    processPendingNotifications(): Promise<void>;
}
