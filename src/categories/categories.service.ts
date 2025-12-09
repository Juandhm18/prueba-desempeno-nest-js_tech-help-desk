import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
    constructor(
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>,
    ) { }

    async create(createCategoryDto: CreateCategoryDto) {
        const category = this.categoryRepository.create(createCategoryDto);
        return await this.categoryRepository.save(category);
    }

    async findAll() {
        return await this.categoryRepository.find();
    }

    async findOne(id: number) {
        const category = await this.categoryRepository.findOneBy({ id });
        if (!category) throw new NotFoundException(`Category with ID ${id} not found`);
        return category;
    }

    // Helper for Ticket creation validation
    async exists(id: number): Promise<boolean> {
        const category = await this.categoryRepository.findOneBy({ id });
        return !!category;
    }
}
