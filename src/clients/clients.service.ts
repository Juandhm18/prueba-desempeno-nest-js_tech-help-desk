import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './entities/client.entity';

@Injectable()
export class ClientsService {
    constructor(
        @InjectRepository(Client)
        private readonly clientRepository: Repository<Client>,
    ) { }

    async create(createClientDto: any) {
        const client = this.clientRepository.create(createClientDto);
        return await this.clientRepository.save(client);
    }

    async findAll() {
        return await this.clientRepository.find();
    }

    async findOne(id: number) {
        const client = await this.clientRepository.findOneBy({ id });
        if (!client) throw new NotFoundException(`Client with ID ${id} not found`);
        return client;
    }

    async update(id: number, updateClientDto: any) {
        const client = await this.findOne(id);
        this.clientRepository.merge(client, updateClientDto);
        return await this.clientRepository.save(client);
    }

    async remove(id: number) {
        const client = await this.findOne(id);
        if (client) await this.clientRepository.remove(client);
    }

    // Helper for Ticket creation validation
    async exists(id: number): Promise<boolean> {
        const client = await this.clientRepository.findOneBy({ id });
        return !!client;
    }
}
