import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { UsersModule } from '../users/users.module';
import { CategoriesModule } from '../categories/categories.module';
import { ClientsModule } from '../clients/clients.module';
import { TechniciansModule } from '../technicians/technicians.module';

@Module({
    imports: [UsersModule, CategoriesModule, ClientsModule, TechniciansModule],
    providers: [SeedService],
    exports: [SeedService],
})
export class SeedModule { }
