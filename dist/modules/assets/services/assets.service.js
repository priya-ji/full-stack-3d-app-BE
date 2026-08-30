"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const asset_entity_1 = require("../entities/asset.entity");
const tag_entity_1 = require("../../tags/entities/tag.entity");
let AssetsService = class AssetsService {
    constructor(assetRepository, tagRepository) {
        this.assetRepository = assetRepository;
        this.tagRepository = tagRepository;
    }
    /**
     * Create a new asset
     */
    async create(createAssetDto, userId) {
        const asset = new asset_entity_1.Asset();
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
                throw new common_1.BadRequestException('Some tags were not found');
            }
            asset.tags = tags;
        }
        return this.assetRepository.save(asset);
    }
    /**
     * Get all assets with pagination and filters
     */
    async findAll(page = 1, limit = 10, categoryId, search, tagIds) {
        let query = this.assetRepository
            .createQueryBuilder('asset')
            .leftJoinAndSelect('asset.category', 'category')
            .leftJoinAndSelect('asset.tags', 'tags')
            .where('asset.isDeleted = :isDeleted', { isDeleted: false });
        if (categoryId) {
            query = query.andWhere('asset.categoryId = :categoryId', { categoryId });
        }
        if (search) {
            query = query.andWhere('asset.name ILIKE :search OR asset.description ILIKE :search', { search: `%${search}%` });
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
    async findOne(id) {
        const asset = await this.assetRepository.findOne({
            where: { id, isDeleted: false },
            relations: ['category', 'tags', 'creator'],
        });
        if (!asset) {
            throw new common_1.NotFoundException(`Asset with ID ${id} not found`);
        }
        return asset;
    }
    /**
     * Update asset
     */
    async update(id, updateAssetDto) {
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
                throw new common_1.BadRequestException('Some tags were not found');
            }
            asset.tags = tags;
        }
        asset.updatedAt = new Date();
        return this.assetRepository.save(asset);
    }
    /**
     * Soft delete asset
     */
    async remove(id) {
        const asset = await this.findOne(id);
        asset.isDeleted = true;
        asset.updatedAt = new Date();
        return this.assetRepository.save(asset);
    }
    /**
     * Search assets
     */
    async search(query, limit = 20) {
        return this.assetRepository.find({
            where: [
                { name: (0, typeorm_2.ILike)(`%${query}%`), isDeleted: false },
                { description: (0, typeorm_2.ILike)(`%${query}%`), isDeleted: false },
            ],
            relations: ['category', 'tags'],
            take: limit,
        });
    }
    /**
     * Increment download counter
     */
    async incrementDownloads(id) {
        const asset = await this.findOne(id);
        asset.downloads += 1;
        return this.assetRepository.save(asset);
    }
    /**
     * Update asset rating
     */
    async updateRating(id, newRating) {
        const asset = await this.findOne(id);
        if (newRating < 0 || newRating > 5) {
            throw new common_1.BadRequestException('Rating must be between 0 and 5');
        }
        asset.rating = newRating;
        return this.assetRepository.save(asset);
    }
};
exports.AssetsService = AssetsService;
exports.AssetsService = AssetsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(asset_entity_1.Asset)),
    __param(1, (0, typeorm_1.InjectRepository)(tag_entity_1.Tag)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AssetsService);
//# sourceMappingURL=assets.service.js.map