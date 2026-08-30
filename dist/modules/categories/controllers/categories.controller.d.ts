import { CategoriesService } from '../services/categories.service';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    create(name: string, description?: string): Promise<import("../entities/category.entity").Category>;
    findAll(): Promise<import("../entities/category.entity").Category[]>;
    findOne(id: string): Promise<import("../entities/category.entity").Category>;
    update(id: string, name?: string, description?: string): Promise<import("../entities/category.entity").Category>;
    remove(id: string): Promise<void>;
}
//# sourceMappingURL=categories.controller.d.ts.map