import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Param,
  Query,
  UseGuards,
  Request,
  HttpCode,
} from '@nestjs/common';
import { AssetsService } from '../services/assets.service';
import { CreateAssetDto } from '../dto/create-asset.dto';
import { UpdateAssetDto } from '../dto/update-asset.dto';
import { JwtGuard } from '../../auth/guards/jwt.guard';

@Controller('assets')
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  /**
   * Create a new asset
   */
  @Post()
  @UseGuards(JwtGuard)
  @HttpCode(201)
  async create(@Body() createAssetDto: CreateAssetDto, @Request() req: any) {
    return this.assetsService.create(createAssetDto, req.user.id);
  }

  /**
   * Get all assets with pagination and filters
   */
  @Get()
  async findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('categoryId') categoryId?: string,
    @Query('search') search?: string,
    @Query('tagIds') tagIds?: string,
  ) {
    const tags = tagIds ? tagIds.split(',') : undefined;
    return this.assetsService.findAll(page, limit, categoryId, search, tags);
  }

  /**
   * Search assets
   */
  @Get('search/:query')
  async search(
    @Param('query') query: string,
    @Query('limit') limit: number = 20,
  ) {
    return this.assetsService.search(query, limit);
  }

  /**
   * Get asset by ID
   */
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.assetsService.findOne(id);
  }

  /**
   * Update asset
   */
  @Patch(':id')
  @UseGuards(JwtGuard)
  async update(
    @Param('id') id: string,
    @Body() updateAssetDto: UpdateAssetDto,
  ) {
    return this.assetsService.update(id, updateAssetDto);
  }

  /**
   * Delete asset (soft delete)
   */
  @Delete(':id')
  @UseGuards(JwtGuard)
  async remove(@Param('id') id: string) {
    return this.assetsService.remove(id);
  }

  /**
   * Increment download counter
   */
  @Post(':id/download')
  @HttpCode(200)
  async incrementDownloads(@Param('id') id: string) {
    return this.assetsService.incrementDownloads(id);
  }

  /**
   * Update asset rating
   */
  @Post(':id/rate')
  @UseGuards(JwtGuard)
  @HttpCode(200)
  async updateRating(
    @Param('id') id: string,
    @Body('rating') rating: number,
  ) {
    return this.assetsService.updateRating(id, rating);
  }
}
