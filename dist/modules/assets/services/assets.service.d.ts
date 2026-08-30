import { Repository } from 'typeorm';
import { Asset } from '../entities/asset.entity';
import { Tag } from '../../tags/entities/tag.entity';
import { CreateAssetDto } from '../dto/create-asset.dto';
import { UpdateAssetDto } from '../dto/update-asset.dto';
export declare class AssetsService {
    private readonly assetRepository;
    private readonly tagRepository;
    constructor(assetRepository: Repository<Asset>, tagRepository: Repository<Tag>);
    /**
     * Create a new asset
     */
    create(createAssetDto: CreateAssetDto, userId: string): Promise<Asset>;
    /**
     * Get all assets with pagination and filters
     */
    findAll(page?: number, limit?: number, categoryId?: string, search?: string, tagIds?: string[]): Promise<{
        data: Asset[];
        total: number;
        page: number;
        limit: number;
    }>;
    /**
     * Get asset by ID
     */
    findOne(id: string): Promise<Asset>;
    /**
     * Update asset
     */
    update(id: string, updateAssetDto: UpdateAssetDto): Promise<Asset>;
    /**
     * Soft delete asset
     */
    remove(id: string): Promise<Asset>;
    /**
     * Search assets
     */
    search(query: string, limit?: number): Promise<Asset[]>;
    /**
     * Increment download counter
     */
    incrementDownloads(id: string): Promise<Asset>;
    /**
     * Update asset rating
     */
    updateRating(id: string, newRating: number): Promise<Asset>;
}
//# sourceMappingURL=assets.service.d.ts.map