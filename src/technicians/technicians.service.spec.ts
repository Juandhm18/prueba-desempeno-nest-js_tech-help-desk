import { Test, TestingModule } from '@nestjs/testing';
import { TechniciansService } from './technicians.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Technician } from './entities/technician.entity';
import { NotFoundException } from '@nestjs/common';

describe('TechniciansService', () => {
    let service: TechniciansService;
    let mockTechnicianRepository;

    const mockTechnician = { id: 1, name: 'Tech 1', specialization: 'Hardware' };

    beforeEach(async () => {
        mockTechnicianRepository = {
            create: jest.fn().mockImplementation((dto) => dto),
            save: jest.fn().mockImplementation((tech) => Promise.resolve({ id: 1, ...tech })),
            find: jest.fn().mockResolvedValue([mockTechnician]),
            findOneBy: jest.fn().mockImplementation(({ id }) => {
                if (id === 1) return Promise.resolve(mockTechnician);
                return Promise.resolve(null);
            }),
            remove: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                TechniciansService,
                {
                    provide: getRepositoryToken(Technician),
                    useValue: mockTechnicianRepository,
                },
            ],
        }).compile();

        service = module.get<TechniciansService>(TechniciansService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create technician', async () => {
            const dto = { name: 'New Tech', specialization: 'Network', email: 't@t.com', phone: '123' };
            const result = await service.create(dto);
            expect(result).toEqual(expect.objectContaining({ name: 'New Tech' }));
        });
    });

    describe('findOne', () => {
        it('should return technician', async () => {
            const result = await service.findOne(1);
            expect(result).toEqual(mockTechnician);
        });

        it('should throw NotFoundException', async () => {
            await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
        });
    });
});
