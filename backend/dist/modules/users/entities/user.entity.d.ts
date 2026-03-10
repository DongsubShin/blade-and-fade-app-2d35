import { BaseEntity } from '../../../common/entities/base.entity';
import { Barber } from '../../barbers/entities/barber.entity';
import { Client } from '../../clients/entities/client.entity';
export declare enum UserRole {
    ADMIN = "admin",
    BARBER = "barber",
    CLIENT = "client"
}
export declare class User extends BaseEntity {
    email: string;
    passwordHash: string;
    fullName: string;
    role: UserRole;
    barber?: Barber;
    client?: Client;
}
