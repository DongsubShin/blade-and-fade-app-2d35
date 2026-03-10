import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class AnalyticsService {
  constructor(private readonly dataSource: DataSource) {}

  async getDashboardStats() {
    const revenue = await this.dataSource.query(`
      SELECT SUM(amount) as total FROM payments WHERE status = 'succeeded'
    `);

    const topServices = await this.dataSource.query(`
      SELECT s.name, COUNT(bs.service_id) as count 
      FROM services s
      JOIN booking_services bs ON s.id = bs.service_id
      GROUP BY s.name
      ORDER BY count DESC LIMIT 5
    `);

    const busyHours = await this.dataSource.query(`
      SELECT EXTRACT(HOUR FROM scheduled_at) as hour, COUNT(*) as count
      FROM bookings
      WHERE status = 'completed'
      GROUP BY hour
      ORDER BY count DESC
    `);

    return {
      totalRevenue: revenue[0].total || 0,
      topServices,
      busyHours,
    };
  }
}