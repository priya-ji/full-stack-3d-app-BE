import { Repository } from 'typeorm';
import { Tag } from '../entities/tag.entity';
export declare class TagsService {
    private readonly tagRepository;
    constructor(tagRepository: Repository<Tag>);
    create(name: string): Promise<Tag>;
    findAll(): Promise<Tag[]>;
    findOne(id: string): Promise<Tag>;
    update(id: string, name: string): Promise<Tag>;
    remove(id: string): Promise<void>;
}
//# sourceMappingURL=tags.service.d.ts.map