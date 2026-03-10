import { BaseEntity } from '../../../common/entities/base.entity';
import { Client } from '../../clients/entities/client.entity';
export declare class LoyaltyCard extends BaseEntity {
    clientId: string;
    client: Client;
    points: number;
    tier: string;
    rewardsAvailable: any;
}
