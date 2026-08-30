import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(name: string, description?: string): Promise<Category> {
    const existing = await this.categoryRepository.findOne({
      where: { name },
    });

    if (existing) {
      throw new ConflictException('Category with this name already exists');
    }

    const category = new Category();
    category.name = name;
    category.description = description || '';

    return this.categoryRepository.save(category);
  }

  async findAll(): Promise<Category[]> {
    return this.categoryRepository.find({
      relations: ['assets'],
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({
      where: { id },
      relations: ['assets'],
    });

    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    return category;
  }

  async update(
    id: string,
    name?: string,
    description?: string,
  ): Promise<Category> {
    const category = await this.findOne(id);

    if (name && name !== category.name) {
      const existing = await this.categoryRepository.findOne({
        where: { name },
      });
      if (existing) {
        throw new ConflictException('Category with this name already exists');
      }
      category.name = name;
    }

    if (description !== undefined) {
      category.description = description;
    }

    return this.categoryRepository.save(category);
  }

  async remove(id: string): Promise<void> {
    const category = await this.findOne(id);
    await this.categoryRepository.remove(category);
  }
}
