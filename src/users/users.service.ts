import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { ClientsService } from '../clients/clients.service';
import { TechniciansService } from '../technicians/technicians.service';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly clientsService: ClientsService,
        private readonly techniciansService: TechniciansService,
    ) { }

    async create(createUserDto: CreateUserDto): Promise<User> {
        return await this.userRepository.manager.transaction(async (transactionalEntityManager) => {
            try {
                const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
                const user = this.userRepository.create({
                    ...createUserDto,
                    password: hashedPassword,
                });

                const savedUser = await transactionalEntityManager.save(user);

                if (createUserDto.role === Role.CLIENT) {
                    await this.clientsService.create({
                        name: user.name,
                        company: createUserDto.company || 'Personal',
                        contactEmail: user.email,
                    });
                } else if (createUserDto.role === Role.TECHNICIAN) {
                    await this.techniciansService.create({
                        name: user.name,
                        specialty: createUserDto.specialty || 'General Support',
                        availability: true,
                    });
                }

                return savedUser;
            } catch (error) {
                if (error.code === '23505') { // Postgres duplicate key error code
                    throw new ConflictException('Email already exists');
                }
                throw error;
            }
        });
    }

    async findOneByEmail(email: string): Promise<User | null> {
        return await this.userRepository.findOne({
            where: { email },
            select: ['id', 'name', 'email', 'password', 'role'], // Explicitly select password for auth
        });
    }

    async findOne(id: number): Promise<User> {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }

    async findAll(): Promise<User[]> {
        return await this.userRepository.find();
    }

    async update(id: number, updateUserDto: any): Promise<User> {
        const user = await this.findOne(id);
        if (updateUserDto.password) {
            updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
        }
        this.userRepository.merge(user, updateUserDto);
        return await this.userRepository.save(user);
    }

    async remove(id: number): Promise<void> {
        const user = await this.findOne(id);
        await this.userRepository.remove(user);
    }
}
