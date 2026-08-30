import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tag } from '../entities/tag.entity';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag)
    private readonly tagRepository: Repository<Tag>,
  ) {}

  async create(name: string): Promise<Tag> {
    const existing = await this.tagRepository.findOne({
      where: { name },
    });

    if (existing) {
      throw new ConflictException('Tag with this name already exists');
    }

    const tag = new Tag();
    tag.name = name;

    return this.tagRepository.save(tag);
  }

  async findAll(): Promise<Tag[]> {
    return this.tagRepository.find({
      relations: ['assets'],
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Tag> {
    const tag = await this.tagRepository.findOne({
      where: { id },
      relations: ['assets'],
    });

    if (!tag) {
      throw new NotFoundException(`Tag with ID ${id} not found`);
    }

    return tag;
  }

  async update(id: string, name: string): Promise<Tag> {
    const tag = await this.findOne(id);

    if (name !== tag.name) {
      const existing = await this.tagRepository.findOne({
        where: { name },
      });
      if (existing) {
        throw new ConflictException('Tag with this name already exists');
      }
      tag.name = name;
    }

    return this.tagRepository.save(tag);
  }

  async remove(id: string): Promise<void> {
    const tag = await this.findOne(id);
    await this.tagRepository.remove(tag);
  }
}
