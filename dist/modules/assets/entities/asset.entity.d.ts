import { Category } from '../../categories/entities/category.entity';
import { Tag } from '../../tags/entities/tag.entity';
import { User } from '../../auth/entities/user.entity';
export declare class Asset {
    id: string;
    name: string;
    description: string;
    filePath: string;
    thumbnailUrl: string;
    fileFormat: string;
    fileSize: number;
    categoryId: string;
    category: Category;
    tags: Tag[];
    createdBy: string;
    creator: User;
    metadata: {
        width?: number;
        height?: number;
        depth?: number;
        triangles?: number;
        materials?: number;
        animations?: number;
    };
    downloads: number;
    rating: number;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=asset.entity.d.ts.map