import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { join } from 'path';
import { User } from '../modules/auth/entities/user.entity';
import { Asset } from '../modules/assets/entities/asset.entity';
import { Category } from '../modules/categories/entities/category.entity';
import { Tag } from '../modules/tags/entities/tag.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || '3d_gallery',
  entities: [User, Asset, Category, Tag],
  synchronize: process.env.NODE_ENV === 'development',
  logging: process.env.DB_LOGGING === 'true',
  migrationsRun: true,
  migrations: [join(__dirname, 'migrations/*{.js,.ts}')],
};
