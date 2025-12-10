import { Controller, Get, Post, Body, Patch, Param, Req, UseGuards, ParseIntPipe } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { AssignTicketDto } from './dto/assign-ticket.dto';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Tickets')
@ApiBearerAuth('access-token')
@Controller('tickets')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class TicketsController {
    constructor(private readonly ticketsService: TicketsService) { }

    @Post()
    @Roles(Role.CLIENT, Role.ADMIN)
    create(@Body() createTicketDto: CreateTicketDto) {
        return this.ticketsService.create(createTicketDto);
    }

    @Get()
    @Roles(Role.ADMIN)
    findAll() {
        return this.ticketsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: number) {
        // Accessible by all authenticated for this simple scope, logic could refine permission
        return this.ticketsService.findOne(id);
    }

    @Patch(':id/status')
    @Roles(Role.TECHNICIAN, Role.ADMIN)
    updateStatus(
        @Param('id') id: number,
        @Body() updateTicketStatusDto: UpdateTicketStatusDto,
        @Req() req: any
    ) {
        return this.ticketsService.updateStatus(id, updateTicketStatusDto, undefined);
    }

    @Patch(':id/assign')
    @Roles(Role.ADMIN)
    assign(@Param('id', ParseIntPipe) id: number, @Body() assignTicketDto: AssignTicketDto) {
        return this.ticketsService.assignTicket(id, assignTicketDto.technicianId);
    }

    @Get('client/:clientId')
    @Roles(Role.ADMIN, Role.CLIENT)
    findByClient(@Param('clientId', ParseIntPipe) clientId: number) {
        return this.ticketsService.findByClient(clientId);
    }

    @Get('technician/:technicianId')
    @Roles(Role.ADMIN, Role.TECHNICIAN)
    findByTechnician(@Param('technicianId', ParseIntPipe) technicianId: number) {
        return this.ticketsService.findByTechnician(technicianId);
    }
}
