import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Asset } from '../entities/asset.entity';
import { Tag } from '../../tags/entities/tag.entity';
import { CreateAssetDto } from '../dto/create-asset.dto';
import { UpdateAssetDto } from '../dto/update-asset.dto';

@Injectable()
export class AssetsService {
  constructor(
    @InjectRepository(Asset)
    private readonly assetRepository: Repository<Asset>,
    @InjectRepository(Tag)
    private readonly tagRepository: Repository<Tag>,
  ) {}

  /**
   * Create a new asset
   */
  async create(createAssetDto: CreateAssetDto, userId: string): Promise<Asset> {
    const asset = new Asset();
    asset.name = createAssetDto.name;
    asset.description = createAssetDto.description || '';
    asset.categoryId = createAssetDto.categoryId;
    asset.filePath = createAssetDto.filePath || '';
    asset.fileFormat = createAssetDto.fileFormat || 'glb';
    asset.createdBy = userId;

    // Add tags if provided
    if (createAssetDto.tagIds && createAssetDto.tagIds.length > 0) {
      const tags = await this.tagRepository.findByIds(createAssetDto.tagIds);
      if (tags.length !== createAssetDto.tagIds.length) {
        throw new BadRequestException('Some tags were not found');
      }
      asset.tags = tags;
    }

    return this.assetRepository.save(asset);
  }

  /**
   * Get all assets with pagination and filters
   */
  async findAll(
    page: number = 1,
    limit: number = 10,
    categoryId?: string,
    search?: string,
    tagIds?: string[],
  ): Promise<{ data: Asset[]; total: number; page: number; limit: number }> {
    let query = this.assetRepository
      .createQueryBuilder('asset')
      .leftJoinAndSelect('asset.category', 'category')
      .leftJoinAndSelect('asset.tags', 'tags')
      .where('asset.isDeleted = :isDeleted', { isDeleted: false });

    if (categoryId) {
      query = query.andWhere('asset.categoryId = :categoryId', { categoryId });
    }

    if (search) {
      query = query.andWhere(
        'asset.name ILIKE :search OR asset.description ILIKE :search',
        { search: `%${search}%` },
      );
    }

    if (tagIds && tagIds.length > 0) {
      query = query.andWhere('tags.id IN (:...tagIds)', { tagIds });
    }

    const total = await query.getCount();
    const data = await query
      .orderBy('asset.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getMany();

    return { data, total, page, limit };
  }

  /**
   * Get asset by ID
   */
  async findOne(id: string): Promise<Asset> {
    const asset = await this.assetRepository.findOne({
      where: { id, isDeleted: false },
      relations: ['category', 'tags', 'creator'],
    });

    if (!asset) {
      throw new NotFoundException(`Asset with ID ${id} not found`);
    }

    return asset;
  }

  /**
   * Update asset
   */
  async update(id: string, updateAssetDto: UpdateAssetDto): Promise<Asset> {
    const asset = await this.findOne(id);

    if (updateAssetDto.name) {
      asset.name = updateAssetDto.name;
    }

    if (updateAssetDto.description !== undefined) {
      asset.description = updateAssetDto.description;
    }

    if (updateAssetDto.categoryId) {
      asset.categoryId = updateAssetDto.categoryId;
    }

    if (updateAssetDto.thumbnailUrl) {
      asset.thumbnailUrl = updateAssetDto.thumbnailUrl;
    }

    if (updateAssetDto.tagIds && updateAssetDto.tagIds.length > 0) {
      const tags = await this.tagRepository.findByIds(updateAssetDto.tagIds);
      if (tags.length !== updateAssetDto.tagIds.length) {
        throw new BadRequestException('Some tags were not found');
      }
      asset.tags = tags;
    }

    asset.updatedAt = new Date();
    return this.assetRepository.save(asset);
  }

  /**
   * Soft delete asset
   */
  async remove(id: string): Promise<Asset> {
    const asset = await this.findOne(id);
    asset.isDeleted = true;
    asset.updatedAt = new Date();
    return this.assetRepository.save(asset);
  }

  /**
   * Search assets
   */
  async search(query: string, limit: number = 20): Promise<Asset[]> {
    return this.assetRepository.find({
      where: [
        { name: ILike(`%${query}%`), isDeleted: false },
        { description: ILike(`%${query}%`), isDeleted: false },
      ],
      relations: ['category', 'tags'],
      take: limit,
    });
  }

  /**
   * Increment download counter
   */
  async incrementDownloads(id: string): Promise<Asset> {
    const asset = await this.findOne(id);
    asset.downloads += 1;
    return this.assetRepository.save(asset);
  }

  /**
   * Update asset rating
   */
  async updateRating(id: string, newRating: number): Promise<Asset> {
    const asset = await this.findOne(id);
    if (newRating < 0 || newRating > 5) {
      throw new BadRequestException('Rating must be between 0 and 5');
    }
    asset.rating = newRating;
    return this.assetRepository.save(asset);
  }
}
