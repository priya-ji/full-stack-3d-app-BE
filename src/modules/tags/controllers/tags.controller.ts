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
import { TagsService } from '../services/tags.service';
import { JwtGuard } from '../../auth/guards/jwt.guard';

@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Post()
  @UseGuards(JwtGuard)
  @HttpCode(201)
  async create(@Body('name') name: string) {
    return this.tagsService.create(name);
  }

  @Get()
  async findAll() {
    return this.tagsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.tagsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtGuard)
  async update(@Param('id') id: string, @Body('name') name: string) {
    return this.tagsService.update(id, name);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  @HttpCode(204)
  async remove(@Param('id') id: string) {
    return this.tagsService.remove(id);
  }
}
