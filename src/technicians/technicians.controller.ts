import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { TechniciansService } from './technicians.service';
import { CreateTechnicianDto } from './dto/create-technician.dto';
import { UpdateTechnicianDto } from './dto/update-technician.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Technicians')
@ApiBearerAuth('access-token')
@Controller('technicians')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class TechniciansController {
    constructor(private readonly techniciansService: TechniciansService) { }

    @Post()
    @Roles(Role.ADMIN)
    create(@Body() createTechnicianDto: CreateTechnicianDto) {
        return this.techniciansService.create(createTechnicianDto);
    }

    @Get()
    @Roles(Role.ADMIN)
    findAll() {
        return this.techniciansService.findAll();
    }

    @Get(':id')
    @Roles(Role.ADMIN)
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.techniciansService.findOne(id);
    }

    @Patch(':id')
    @Roles(Role.ADMIN)
    update(@Param('id', ParseIntPipe) id: number, @Body() updateTechnicianDto: UpdateTechnicianDto) {
        return this.techniciansService.update(id, updateTechnicianDto);
    }

    @Delete(':id')
    @Roles(Role.ADMIN)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.techniciansService.remove(id);
    }
}
