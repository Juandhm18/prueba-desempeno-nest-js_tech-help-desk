import { Controller, Get, Post, Body, UseGuards, Param, ParseIntPipe } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Categories')
@ApiBearerAuth('access-token')
@Controller('categories')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class CategoriesController {
    constructor(private readonly categoriesService: CategoriesService) { }

    /**
     * Create a new category.
     * Admin only.
     */
    @Post()
    @Roles(Role.ADMIN)
    create(@Body() createCategoryDto: CreateCategoryDto) {
        return this.categoriesService.create(createCategoryDto);
    }

    /**
     * Get all categories.
     * Accessible by all authenticated users (Clients need to see categories to create tickets).
     */
    @Get()
    findAll() {
        return this.categoriesService.findAll();
    }

    /**
     * Get a category by ID.
     * Admin and Technician only.
     */
    @Get(':id')
    @Roles(Role.ADMIN, Role.TECHNICIAN)
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.categoriesService.findOne(id);
    }
}
