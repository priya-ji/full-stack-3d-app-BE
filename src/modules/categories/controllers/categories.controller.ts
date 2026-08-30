import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  HttpCode,
} from '@nestjs/common';
import { CategoriesService } from '../services/categories.service';
import { JwtGuard } from '../../auth/guards/jwt.guard';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  @UseGuards(JwtGuard)
  @HttpCode(201)
  async create(@Body('name') name: string, @Body('description') description?: string) {
    return this.categoriesService.create(name, description);
  }

  @Get()
  async findAll() {
    return this.categoriesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.categoriesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtGuard)
  async update(
    @Param('id') id: string,
    @Body('name') name?: string,
    @Body('description') description?: string,
  ) {
    return this.categoriesService.update(id, name, description);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  @HttpCode(204)
  async remove(@Param('id') id: string) {
    return this.categoriesService.remove(id);
  }
}
