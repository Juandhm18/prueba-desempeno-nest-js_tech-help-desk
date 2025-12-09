import { Test, TestingModule } from '@nestjs/testing';
import { CategoriesService } from './categories.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { NotFoundException } from '@nestjs/common';

describe('CategoriesService', () => {
    let service: CategoriesService;
    let mockCategoryRepository;

    const mockCategory = { id: 1, name: 'Hardware', description: 'Desc' };

    beforeEach(async () => {
        mockCategoryRepository = {
            create: jest.fn().mockImplementation((dto) => dto),
            save: jest.fn().mockImplementation((cat) => Promise.resolve({ id: 1, ...cat })),
            find: jest.fn().mockResolvedValue([mockCategory]),
            findOne: jest.fn().mockResolvedValue(mockCategory),
            findOneBy: jest.fn().mockImplementation(({ id }) => {
                if (id === 1) return Promise.resolve(mockCategory);
                return Promise.resolve(null);
            }),
            remove: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                CategoriesService,
                {
                    provide: getRepositoryToken(Category),
                    useValue: mockCategoryRepository,
                },
            ],
        }).compile();

        service = module.get<CategoriesService>(CategoriesService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create category', async () => {
            const dto = { name: 'Soft', description: 'Desc' };
            const result = await service.create(dto);
            expect(result).toEqual(expect.objectContaining(dto));
        });
    });

    describe('findAll', () => {
        it('should return categories', async () => {
            const result = await service.findAll();
            expect(result).toEqual([mockCategory]);
        });
    });

    describe('findOne', () => {
        it('should return category if found', async () => {
            const result = await service.findOne(1);
            expect(result).toEqual(mockCategory);
        });

        it('should throw NotFoundException if not found', async () => {
            mockCategoryRepository.findOne.mockResolvedValue(null);
            // Note: service.findOne(1) logic must handle null check
            // Actually usually findOneBy is used in service for id, or findOne with options.
            // Let's verify service impl: findOne(id) -> this.categoryRepository.findOneBy({id})
            // If the mock above handles it correct.
            mockCategoryRepository.findOneBy.mockResolvedValue(null);
            await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
        });
    });

    describe('exists', () => {
        it('should return true if exists', async () => {
            const result = await service.exists(1);
            expect(result).toBe(true);
        });
        it('should return false if not exists', async () => {
            mockCategoryRepository.findOneBy.mockResolvedValue(null);
            const result = await service.exists(99);
            expect(result).toBe(false);
        });
    });
});
