import { Repository } from 'typeorm';
import { LoyaltyCard } from './entities/loyalty-card.entity';
export declare class LoyaltyService {
    private readonly cardRepo;
    constructor(cardRepo: Repository<LoyaltyCard>);
    addPoints(clientId: string, points: number): Promise<LoyaltyCard>;
}
