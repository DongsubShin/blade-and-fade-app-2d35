import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification, NotificationType, NotificationStatus } from './entities/notification.entity';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepo: Repository<Notification>,
  ) {}

  async scheduleSms(clientId: string, message: string, scheduledAt: Date): Promise<Notification> {
    const notification = this.notificationRepo.create({
      clientId,
      message,
      type: NotificationType.SMS,
      scheduledAt,
      status: NotificationStatus.SCHEDULED,
    });

    return this.notificationRepo.save(notification);
  }

  // Cron job would call this
  async processPendingNotifications(): Promise<void> {
    const pending = await this.notificationRepo.find({
      where: { status: NotificationStatus.SCHEDULED },
    });

    for (const note of pending) {
      try {
        // Integration with Twilio/AWS SNS would happen here
        note.status = NotificationStatus.SENT;
        note.sentAt = new Date();
      } catch (e) {
        note.status = NotificationStatus.FAILED;
      }
      await this.notificationRepo.save(note);
    }
  }
}