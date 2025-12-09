import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { Role } from '../common/enums/role.enum';

describe('UsersService', () => {
    let service: UsersService;
    let mockUserRepository;

    const mockUser = {
        id: 1,
        name: 'Juan Perez',
        email: 'juan@example.com',
        password: 'hashedpassword',
        role: Role.CLIENT,
    };

    beforeEach(async () => {
        mockUserRepository = {
            create: jest.fn().mockImplementation((dto) => dto),
            save: jest.fn().mockImplementation((user) => Promise.resolve({ id: 1, ...user })),
            findOne: jest.fn().mockImplementation((options) => {
                // Mock findOne for update/remove/findOne logic
                return Promise.resolve(mockUser);
            }),
            findOneBy: jest.fn().mockImplementation(({ id }) => {
                if (id === 1) return Promise.resolve(mockUser);
                return Promise.resolve(null);
            }),
            find: jest.fn().mockResolvedValue([mockUser]),
            merge: jest.fn(),
            remove: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                UsersService,
                {
                    provide: getRepositoryToken(User),
                    useValue: mockUserRepository,
                },
            ],
        }).compile();

        service = module.get<UsersService>(UsersService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a new user', async () => {
            const dto = { name: 'Juan', email: 'juan@test.com', password: '123', role: Role.CLIENT };
            const result = await service.create(dto);
            expect(result).toEqual(expect.objectContaining({ name: 'Juan', email: 'juan@test.com' }));
            expect(mockUserRepository.create).toHaveBeenCalled();
            expect(mockUserRepository.save).toHaveBeenCalled();
        });

        it('should throw ConflictException if email exists', async () => {
            mockUserRepository.save.mockRejectedValue({ code: '23505' });
            const dto = { name: 'Juan', email: 'juan@test.com', password: '123', role: Role.CLIENT };
            await expect(service.create(dto)).rejects.toThrow(ConflictException);
        });
    });

    describe('findAll', () => {
        it('should return an array of users', async () => {
            const result = await service.findAll();
            expect(result).toEqual([mockUser]);
        });
    });

    describe('findOne', () => {
        it('should find a user by id', async () => {
            const result = await service.findOne(1);
            expect(result).toEqual(mockUser);
        });

        it('should throw error if user not found', async () => {
            const result = service.findOne(999);
            await expect(result).rejects.toThrow(NotFoundException);
        });
    });
});
