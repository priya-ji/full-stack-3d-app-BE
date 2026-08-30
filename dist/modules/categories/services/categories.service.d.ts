import { Repository } from 'typeorm';
import { Category } from '../entities/category.entity';
export declare class CategoriesService {
    private readonly categoryRepository;
    constructor(categoryRepository: Repository<Category>);
    create(name: string, description?: string): Promise<Category>;
    findAll(): Promise<Category[]>;
    findOne(id: string): Promise<Category>;
    update(id: string, name?: string, description?: string): Promise<Category>;
    remove(id: string): Promise<void>;
}
//# sourceMappingURL=categories.service.d.ts.map