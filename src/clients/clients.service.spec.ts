import { Test, TestingModule } from '@nestjs/testing';
import { ClientsService } from './clients.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Client } from './entities/client.entity';
import { NotFoundException } from '@nestjs/common';

describe('ClientsService', () => {
    let service: ClientsService;
    let mockClientRepository;

    const mockClient = { id: 1, name: 'Client 1', address: 'Calle 123' };

    beforeEach(async () => {
        mockClientRepository = {
            create: jest.fn().mockImplementation((dto) => dto),
            save: jest.fn().mockImplementation((client) => Promise.resolve({ id: 1, ...client })),
            find: jest.fn().mockResolvedValue([mockClient]),
            findOneBy: jest.fn().mockImplementation(({ id }) => {
                if (id === 1) return Promise.resolve(mockClient);
                return Promise.resolve(null);
            }),
            remove: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ClientsService,
                {
                    provide: getRepositoryToken(Client),
                    useValue: mockClientRepository,
                },
            ],
        }).compile();

        service = module.get<ClientsService>(ClientsService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create client', async () => {
            const dto = { name: 'New Client', address: 'Calle 456', email: 'c@c.com', phone: '123' };
            const result = await service.create(dto);
            expect(result).toEqual(expect.objectContaining({ name: 'New Client' }));
        });
    });

    describe('findOne', () => {
        it('should return client', async () => {
            const result = await service.findOne(1);
            expect(result).toEqual(mockClient);
        });

        it('should throw NotFoundException', async () => {
            await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
        });
    });
});
