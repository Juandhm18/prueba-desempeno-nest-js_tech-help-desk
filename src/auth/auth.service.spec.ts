import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { Role } from '../common/enums/role.enum';

jest.mock('bcrypt');

describe('AuthService', () => {
    let service: AuthService;
    let usersService;
    let jwtService;

    const mockUser = {
        id: 1,
        email: 'test@example.com',
        password: 'hashedPassword',
        role: Role.CLIENT,
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                AuthService,
                {
                    provide: UsersService,
                    useValue: {
                        findOneByEmail: jest.fn(),
                        create: jest.fn(),
                    },
                },
                {
                    provide: JwtService,
                    useValue: {
                        sign: jest.fn(() => 'mocked.token'),
                    },
                },
            ],
        }).compile();

        service = module.get<AuthService>(AuthService);
        usersService = module.get<UsersService>(UsersService);
        jwtService = module.get<JwtService>(JwtService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('validateUser', () => {
        it('should return user without password if validation successful', async () => {
            jest.spyOn(usersService, 'findOneByEmail').mockResolvedValue(mockUser);
            (bcrypt.compare as jest.Mock).mockResolvedValue(true);

            const result = await service.validateUser('test@example.com', 'password');
            expect(result).toEqual({ id: 1, email: 'test@example.com', role: Role.CLIENT });
            expect(result.password).toBeUndefined();
        });

        it('should return null if user not found', async () => {
            jest.spyOn(usersService, 'findOneByEmail').mockResolvedValue(null);
            const result = await service.validateUser('test@example.com', 'password');
            expect(result).toBeNull();
        });

        it('should return null if password incorrect', async () => {
            jest.spyOn(usersService, 'findOneByEmail').mockResolvedValue(mockUser);
            (bcrypt.compare as jest.Mock).mockResolvedValue(false);

            const result = await service.validateUser('test@example.com', 'wrong');
            expect(result).toBeNull();
        });
    });

    describe('login', () => {
        it('should return access_token', async () => {
            jest.spyOn(service, 'validateUser').mockResolvedValue({ id: 1, email: 'test@example.com', role: Role.CLIENT });
            const result = await service.login({ email: 'test@example.com', password: 'password' });
            expect(result).toEqual({ access_token: 'mocked.token' });
        });

        it('should throw UnauthorizedException if validation fails', async () => {
            jest.spyOn(service, 'validateUser').mockResolvedValue(null);
            await expect(service.login({ email: 'test@example.com', password: 'wrong' })).rejects.toThrow(UnauthorizedException);
        });
    });

    describe('register', () => {
        it('should call usersService.create', async () => {
            const dto = { name: 'Test', email: 'test@example.com', password: '123', role: Role.CLIENT };
            jest.spyOn(usersService, 'create').mockResolvedValue(mockUser);
            await service.register(dto);
            expect(usersService.create).toHaveBeenCalledWith(dto);
        });
    });
});
