import { DataSource } from 'typeorm';
export declare class AnalyticsService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    getDashboardStats(): Promise<{
        totalRevenue: any;
        topServices: any;
        busyHours: any;
    }>;
}
