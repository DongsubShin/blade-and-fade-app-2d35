import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './entities/client.entity';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,
  ) {}

  async findOrCreateByPhone(phone: string, fullName?: string): Promise<Client> {
    let client = await this.clientRepo.findOne({ where: { phone } });
    if (!client) {
      client = this.clientRepo.create({ phone });
      await this.clientRepo.save(client);
    }
    return client;
  }

  async getClientHistory(id: string): Promise<Client> {
    return this.clientRepo.findOne({
      where: { id },
      relations: ['bookings', 'bookings.services', 'loyaltyCard'],
    });
  }
}