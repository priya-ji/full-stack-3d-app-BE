import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AssetsService } from '../services/assets.service';
import { Asset } from '../entities/asset.entity';
import { Tag } from '../../tags/entities/tag.entity';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('AssetsService', () => {
  let service: AssetsService;
  let assetRepository: Repository<Asset>;
  let tagRepository: Repository<Tag>;

  const mockAsset = {
    id: '123',
    name: 'Test Model',
    description: 'Test description',
    filePath: '/uploads/test.glb',
    fileFormat: 'glb',
    categoryId: 'cat-123',
    createdBy: 'user-123',
    downloads: 0,
    rating: 0,
    isDeleted: false,
  };

  const mockTag = {
    id: 'tag-123',
    name: 'test-tag',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AssetsService,
        {
          provide: getRepositoryToken(Asset),
          useValue: {
            createQueryBuilder: jest.fn(),
            findOne: jest.fn(),
            findByIds: jest.fn(),
            save: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(Tag),
          useValue: {
            findByIds: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AssetsService>(AssetsService);
    assetRepository = module.get<Repository<Asset>>(getRepositoryToken(Asset));
    tagRepository = module.get<Repository<Tag>>(getRepositoryToken(Tag));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create an asset', async () => {
      const createAssetDto = {
        name: 'Test Model',
        description: 'Test description',
        categoryId: 'cat-123',
      };

      jest.spyOn(assetRepository, 'save').mockResolvedValue(mockAsset as any);

      const result = await service.create(createAssetDto, 'user-123');

      expect(result).toEqual(mockAsset);
      expect(assetRepository.save).toHaveBeenCalled();
    });

    it('should throw BadRequestException if tags not found', async () => {
      const createAssetDto = {
        name: 'Test Model',
        description: 'Test description',
        categoryId: 'cat-123',
        tagIds: ['tag-123'],
      };

      jest.spyOn(tagRepository, 'findByIds').mockResolvedValue([]);

      await expect(
        service.create(createAssetDto, 'user-123'),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('findOne', () => {
    it('should return an asset', async () => {
      jest.spyOn(assetRepository, 'findOne').mockResolvedValue(mockAsset as any);

      const result = await service.findOne('123');

      expect(result).toEqual(mockAsset);
      expect(assetRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123', isDeleted: false },
        relations: ['category', 'tags', 'creator'],
      });
    });

    it('should throw NotFoundException if asset not found', async () => {
      jest.spyOn(assetRepository, 'findOne').mockResolvedValue(null);

      await expect(service.findOne('123')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update an asset', async () => {
      const updateAssetDto = {
        name: 'Updated Model',
      };

      jest.spyOn(assetRepository, 'findOne').mockResolvedValue(mockAsset as any);
      jest.spyOn(assetRepository, 'save').mockResolvedValue({
        ...mockAsset,
        name: 'Updated Model',
      } as any);

      const result = await service.update('123', updateAssetDto);

      expect(result.name).toBe('Updated Model');
      expect(assetRepository.save).toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('should soft delete an asset', async () => {
      jest.spyOn(assetRepository, 'findOne').mockResolvedValue(mockAsset as any);
      jest.spyOn(assetRepository, 'save').mockResolvedValue({
        ...mockAsset,
        isDeleted: true,
      } as any);

      const result = await service.remove('123');

      expect(result.isDeleted).toBe(true);
      expect(assetRepository.save).toHaveBeenCalled();
    });
  });

  describe('incrementDownloads', () => {
    it('should increment download count', async () => {
      jest.spyOn(assetRepository, 'findOne').mockResolvedValue(mockAsset as any);
      jest.spyOn(assetRepository, 'save').mockResolvedValue({
        ...mockAsset,
        downloads: 1,
      } as any);

      const result = await service.incrementDownloads('123');

      expect(result.downloads).toBe(1);
    });
  });

  describe('updateRating', () => {
    it('should update asset rating', async () => {
      jest.spyOn(assetRepository, 'findOne').mockResolvedValue(mockAsset as any);
      jest.spyOn(assetRepository, 'save').mockResolvedValue({
        ...mockAsset,
        rating: 4.5,
      } as any);

      const result = await service.updateRating('123', 4.5);

      expect(result.rating).toBe(4.5);
    });

    it('should throw BadRequestException if rating out of range', async () => {
      jest.spyOn(assetRepository, 'findOne').mockResolvedValue(mockAsset as any);

      await expect(service.updateRating('123', 6)).rejects.toThrow(
        BadRequestException,
      );
    });
  });
});
