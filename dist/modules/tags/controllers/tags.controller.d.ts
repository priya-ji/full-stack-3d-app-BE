import { TagsService } from '../services/tags.service';
export declare class TagsController {
    private readonly tagsService;
    constructor(tagsService: TagsService);
    create(name: string): Promise<import("../entities/tag.entity").Tag>;
    findAll(): Promise<import("../entities/tag.entity").Tag[]>;
    findOne(id: string): Promise<import("../entities/tag.entity").Tag>;
    update(id: string, name: string): Promise<import("../entities/tag.entity").Tag>;
    remove(id: string): Promise<void>;
}
//# sourceMappingURL=tags.controller.d.ts.map