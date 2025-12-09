import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Technician } from './entities/technician.entity';

@Injectable()
export class TechniciansService {
    constructor(
        @InjectRepository(Technician)
        private readonly technicianRepository: Repository<Technician>,
    ) { }

    async create(createTechnicianDto: any) {
        const technician = this.technicianRepository.create(createTechnicianDto);
        return await this.technicianRepository.save(technician);
    }

    async findOne(id: number) {
        const technician = await this.technicianRepository.findOneBy({ id });
        if (!technician) throw new NotFoundException(`Technician with ID ${id} not found`);
        return technician;
    }

    async findAll() {
        return await this.technicianRepository.find();
    }

    async update(id: number, updateTechnicianDto: any) {
        const technician = await this.findOne(id);
        this.technicianRepository.merge(technician, updateTechnicianDto);
        return await this.technicianRepository.save(technician);
    }

    async remove(id: number) {
        const technician = await this.findOne(id);
        if (technician) await this.technicianRepository.remove(technician);
    }
}
