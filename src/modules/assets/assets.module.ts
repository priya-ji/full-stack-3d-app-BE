import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Asset } from './entities/asset.entity';
import { Tag } from '../tags/entities/tag.entity';
import { AssetsService } from './services/assets.service';
import { AssetsController } from './controllers/assets.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Asset, Tag])],
  controllers: [AssetsController],
  providers: [AssetsService],
  exports: [AssetsService],
})
export class AssetsModule {}
