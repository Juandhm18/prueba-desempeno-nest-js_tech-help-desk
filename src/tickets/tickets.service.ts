import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket } from './entities/ticket.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';
import { TicketStatus } from '../common/enums/ticket-status.enum';
import { CategoriesService } from '../categories/categories.service';
import { ClientsService } from '../clients/clients.service';
import { TechniciansService } from '../technicians/technicians.service';

@Injectable()
export class TicketsService {
    constructor(
        @InjectRepository(Ticket)
        private readonly ticketRepository: Repository<Ticket>,
        private readonly categoriesService: CategoriesService,
        private readonly clientsService: ClientsService,
        private readonly techniciansService: TechniciansService,
    ) { }

    async create(createTicketDto: CreateTicketDto): Promise<Ticket> {
        // Validate Client and Category
        const clientExists = await this.clientsService.exists(createTicketDto.clientId);
        if (!clientExists) {
            throw new BadRequestException('Invalid Client ID');
        }

        const categoryExists = await this.categoriesService.exists(createTicketDto.categoryId);
        if (!categoryExists) {
            throw new BadRequestException('Invalid Category ID');
        }

        const ticket = this.ticketRepository.create({
            ...createTicketDto,
            status: TicketStatus.OPEN, // Default status
        });

        return await this.ticketRepository.save(ticket);
    }

    async findAll() {
        return await this.ticketRepository.find({ relations: ['client', 'category', 'technician'] });
    }

    async findOne(id: number): Promise<Ticket> {
        const ticket = await this.ticketRepository.findOne({
            where: { id },
            relations: ['client', 'category', 'technician'],
        });
        if (!ticket) {
            throw new NotFoundException(`Ticket with ID ${id} not found`);
        }
        return ticket;
    }

    async updateStatus(id: number, updateTicketStatusDto: UpdateTicketStatusDto, technicianId?: number) {
        const ticket = await this.findOne(id);
        const newStatus = updateTicketStatusDto.status;

        // Validate Status Transitions
        if (!this.isValidTransition(ticket.status, newStatus)) {
            throw new BadRequestException(`Invalid status transition from ${ticket.status} to ${newStatus}`);
        }

        // 5 Ticket Limit for Technicians
        if (newStatus === TicketStatus.IN_PROGRESS && technicianId) {

            // Assuming the logged-in technician is taking this ticket or it's assigned to them
            if (ticket.technicianId || technicianId) {
                const techIdToCheck = ticket.technicianId || technicianId;
                const activeTickets = await this.ticketRepository.count({
                    where: {
                        technicianId: techIdToCheck,
                        status: TicketStatus.IN_PROGRESS
                    }
                });
                if (activeTickets >= 5) {
                    throw new BadRequestException('Technician has reached the limit of 5 tickets in progress');
                }
            }
        }

        // Update status
        ticket.status = newStatus;
        // If technicianId provided (e.g. self-assignment on starting work), update it
        if (technicianId && !ticket.technicianId) {
        }
        return await this.ticketRepository.save(ticket);
    }

    // TODO: Add Assign Method
    async assignTicket(ticketId: number, technicianId: number) {
        const ticket = await this.findOne(ticketId);

        ticket.technicianId = technicianId;
        return await this.ticketRepository.save(ticket);
    }

    async findByClient(clientId: number) {
        return this.ticketRepository.find({
            where: { clientId },
            relations: ['category']
        });
    }

    async findByTechnician(technicianId: number) {
        return this.ticketRepository.find({
            where: { technicianId },
            relations: ['client', 'category']
        });
    }

    private isValidTransition(current: TicketStatus, next: TicketStatus): boolean {
        const flows: Record<TicketStatus, TicketStatus[]> = {
            [TicketStatus.OPEN]: [TicketStatus.IN_PROGRESS],
            [TicketStatus.IN_PROGRESS]: [TicketStatus.RESOLVED],
            [TicketStatus.RESOLVED]: [TicketStatus.CLOSED],
            [TicketStatus.CLOSED]: [], // Terminal state
        };
        return flows[current]?.includes(next);
    }
}
