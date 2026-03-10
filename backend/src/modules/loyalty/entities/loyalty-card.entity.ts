import { Entity, Column, OneToOne, JoinColumn, Index } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Client } from '../../clients/entities/client.entity';

@Entity('loyalty_cards')
export class LoyaltyCard extends BaseEntity {
  @Column({ name: 'client_id' })
  @Index('idx_loyalty_client_id', { unique: true })
  clientId: string;

  @OneToOne(() => Client, (client) => client.loyaltyCard)
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @Column({ name: 'points', default: 0 })
  points: number;

  @Column({ name: 'tier', default: 'Bronze' })
  tier: string;

  @Column({ name: 'rewards_available', type: 'jsonb', default: '[]' })
  rewardsAvailable: any;
}