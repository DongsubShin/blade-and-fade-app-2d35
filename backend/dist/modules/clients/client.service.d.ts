import { Repository } from 'typeorm';
import { Client } from './entities/client.entity';
export declare class ClientService {
    private readonly clientRepo;
    constructor(clientRepo: Repository<Client>);
    findOrCreateByPhone(phone: string, fullName?: string): Promise<Client>;
    getClientHistory(id: string): Promise<Client>;
}
