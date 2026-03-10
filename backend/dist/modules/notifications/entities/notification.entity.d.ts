import { BaseEntity } from '../../../common/entities/base.entity';
import { Client } from '../../clients/entities/client.entity';
export declare enum NotificationType {
    SMS = "sms",
    EMAIL = "email",
    PUSH = "push"
}
export declare enum NotificationStatus {
    SCHEDULED = "scheduled",
    SENT = "sent",
    FAILED = "failed"
}
export declare class Notification extends BaseEntity {
    clientId: string;
    client: Client;
    type: NotificationType;
    message: string;
    scheduledAt: Date;
    sentAt: Date | null;
    status: NotificationStatus;
}
