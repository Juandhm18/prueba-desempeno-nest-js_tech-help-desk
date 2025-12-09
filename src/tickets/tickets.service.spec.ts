import { Test, TestingModule } from '@nestjs/testing';
import { TicketsService } from './tickets.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Ticket } from './entities/ticket.entity';
import { TicketStatus } from '../common/enums/ticket-status.enum';
import { TicketPriority } from '../common/enums/ticket-priority.enum';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ClientsService } from '../clients/clients.service';
import { TechniciansService } from '../technicians/technicians.service';
import { CategoriesService } from '../categories/categories.service';

describe('TicketsService', () => {
    let service: TicketsService;
    let mockTicketRepository;
    let clientsService;
    let techniciansService;
    let categoriesService;

    const mockTicket = {
        id: 1,
        title: 'PC Lenta',
        description: 'Mi pc va lento',
        status: TicketStatus.OPEN,
        priority: 1,
        client: { id: 1 },
        technician: null,
    };

    beforeEach(async () => {
        mockTicketRepository = {
            create: jest.fn().mockImplementation((dto) => dto),
            save: jest.fn().mockImplementation((ticket) => Promise.resolve({ id: 1, ...ticket })),
            findOne: jest.fn().mockImplementation((options) => Promise.resolve(mockTicket)),
            find: jest.fn().mockResolvedValue([mockTicket]),
            count: jest.fn().mockResolvedValue(0), // Default 0 tickets for workload
        };

        // Checking service logic: it uses ClientRepository, CategoryRepository, TicketRepository.

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                TicketsService,
                { provide: getRepositoryToken(Ticket), useValue: mockTicketRepository },
                {
                    provide: ClientsService,
                    useValue: {
                        exists: jest.fn().mockResolvedValue(true),
                        findOne: jest.fn().mockResolvedValue({ id: 1, name: 'Client 1' }),
                    }
                },
                {
                    provide: TechniciansService,
                    useValue: {
                        findOne: jest.fn().mockResolvedValue({ id: 1, name: 'Tech 1' }),
                        // Add other used methods if necessary
                    }
                },
                {
                    provide: CategoriesService,
                    useValue: {
                        exists: jest.fn().mockResolvedValue(true),
                        findOne: jest.fn().mockResolvedValue({ id: 1, name: 'Hardware' }),
                    }
                },
            ],
        }).compile();

        service = module.get<TicketsService>(TicketsService);
        clientsService = module.get<ClientsService>(ClientsService);
        techniciansService = module.get<TechniciansService>(TechniciansService);
        categoriesService = module.get<CategoriesService>(CategoriesService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a ticket successfully', async () => {
            const dto = { title: 'Test', description: 'Desc', priority: TicketPriority.HIGH, categoryId: 1, clientId: 1 };

            // Mock implicit checks
            jest.spyOn(clientsService, 'exists').mockResolvedValue(true);
            jest.spyOn(categoriesService, 'exists').mockResolvedValue(true);

            const result = await service.create(dto);
            expect(result).toBeDefined();
            expect(mockTicketRepository.save).toHaveBeenCalled();
        });

        it('should throw error if client not found/invalid', async () => {
            jest.spyOn(clientsService, 'exists').mockResolvedValue(false);
            const dto = { title: 'Test', description: 'Desc', priority: TicketPriority.HIGH, categoryId: 1, clientId: 99 };
            await expect(service.create(dto)).rejects.toThrow(BadRequestException);
        });
    });

    describe('updateStatus', () => {
        it('should update status', async () => {
            // Status change logic
            mockTicketRepository.findOne.mockResolvedValue({ ...mockTicket, status: TicketStatus.OPEN });
            const result = await service.updateStatus(1, { status: TicketStatus.IN_PROGRESS }, 1);
            expect(result.status).toBe(TicketStatus.IN_PROGRESS);
        });

        it('should prevent assigning if tech has 5 tickets in progress', async () => {
            // Mock count to return 5
            mockTicketRepository.count.mockResolvedValue(5);
            mockTicketRepository.findOne.mockResolvedValue({ ...mockTicket, status: TicketStatus.OPEN });

            // Attempt to set to IN_PROGRESS
            await expect(service.updateStatus(1, { status: TicketStatus.IN_PROGRESS }, 1))
                .rejects.toThrow(BadRequestException);
        });
    });
});
