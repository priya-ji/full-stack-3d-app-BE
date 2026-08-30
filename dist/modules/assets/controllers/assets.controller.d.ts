import { AssetsService } from '../services/assets.service';
import { CreateAssetDto } from '../dto/create-asset.dto';
import { UpdateAssetDto } from '../dto/update-asset.dto';
export declare class AssetsController {
    private readonly assetsService;
    constructor(assetsService: AssetsService);
    /**
     * Create a new asset
     */
    create(createAssetDto: CreateAssetDto, req: any): Promise<import("../entities/asset.entity").Asset>;
    /**
     * Get all assets with pagination and filters
     */
    findAll(page?: number, limit?: number, categoryId?: string, search?: string, tagIds?: string): Promise<{
        data: import("../entities/asset.entity").Asset[];
        total: number;
        page: number;
        limit: number;
    }>;
    /**
     * Search assets
     */
    search(query: string, limit?: number): Promise<import("../entities/asset.entity").Asset[]>;
    /**
     * Get asset by ID
     */
    findOne(id: string): Promise<import("../entities/asset.entity").Asset>;
    /**
     * Update asset
     */
    update(id: string, updateAssetDto: UpdateAssetDto): Promise<import("../entities/asset.entity").Asset>;
    /**
     * Delete asset (soft delete)
     */
    remove(id: string): Promise<import("../entities/asset.entity").Asset>;
    /**
     * Increment download counter
     */
    incrementDownloads(id: string): Promise<import("../entities/asset.entity").Asset>;
    /**
     * Update asset rating
     */
    updateRating(id: string, rating: number): Promise<import("../entities/asset.entity").Asset>;
}
//# sourceMappingURL=assets.controller.d.ts.map