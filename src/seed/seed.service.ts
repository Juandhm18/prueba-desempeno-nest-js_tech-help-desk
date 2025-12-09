import { Injectable, Logger } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CategoriesService } from '../categories/categories.service';
import { ClientsService } from '../clients/clients.service';
import { TechniciansService } from '../technicians/technicians.service';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class SeedService {
    private readonly logger = new Logger(SeedService.name);

    constructor(
        private readonly usersService: UsersService,
        private readonly categoriesService: CategoriesService,
        private readonly clientsService: ClientsService,
        private readonly techniciansService: TechniciansService,
    ) { }

    async run() {
        this.logger.log('Starting seed...');

        // 1. Seed Admin
        const adminEmail = 'admin@techhelp.com';
        const admin = await this.usersService.findOneByEmail(adminEmail);
        if (!admin) {
            await this.usersService.create({
                name: 'System Admin',
                email: adminEmail,
                password: 'Password123',
                role: Role.ADMIN,
            });
            this.logger.log('Admin user created');
        }

        // 2. Seed Categories
        const categories = ['Hardware', 'Software', 'Network', 'Peripherals'];
        for (const catName of categories) {
        
            await this.categoriesService.create({ name: catName, description: `Issues related to ${catName}` });
        }
        this.logger.log('Categories created');

        // 3. Seed Clients
        await this.clientsService.create({ name: 'Acme Corp', company: 'Acme', contactEmail: 'contact@acme.com' });
        await this.clientsService.create({ name: 'Globant', company: 'Globant Inc', contactEmail: 'info@globant.com' });
        this.logger.log('Clients created');

        // 4. Seed Technicians
        await this.techniciansService.create({ name: 'Andres Restrepo', specialty: 'Hardware' });
        await this.techniciansService.create({ name: 'Jackson Ledezma', specialty: 'Network' });
        this.logger.log('Technicians created');

        this.logger.log('Seeding complete!');
    }
}
