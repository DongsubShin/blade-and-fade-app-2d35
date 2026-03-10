import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoyaltyCard } from './entities/loyalty-card.entity';

@Injectable()
export class LoyaltyService {
  constructor(
    @InjectRepository(LoyaltyCard)
    private readonly cardRepo: Repository<LoyaltyCard>,
  ) {}

  async addPoints(clientId: string, points: number): Promise<LoyaltyCard> {
    let card = await this.cardRepo.findOneBy({ clientId });
    
    if (!card) {
      card = this.cardRepo.create({ clientId, points: 0 });
    }

    card.points += points;
    
    // Simple tier logic
    if (card.points > 1000) card.tier = 'Gold';
    else if (card.points > 500) card.tier = 'Silver';

    return this.cardRepo.save(card);
  }
}