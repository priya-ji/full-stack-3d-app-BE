"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const path_1 = require("path");
const user_entity_1 = require("../modules/auth/entities/user.entity");
const asset_entity_1 = require("../modules/assets/entities/asset.entity");
const category_entity_1 = require("../modules/categories/entities/category.entity");
const tag_entity_1 = require("../modules/tags/entities/tag.entity");
exports.databaseConfig = {
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || '3d_gallery',
    entities: [user_entity_1.User, asset_entity_1.Asset, category_entity_1.Category, tag_entity_1.Tag],
    synchronize: process.env.NODE_ENV === 'development',
    logging: process.env.DB_LOGGING === 'true',
    migrationsRun: true,
    migrations: [(0, path_1.join)(__dirname, 'migrations/*{.js,.ts}')],
};
//# sourceMappingURL=config.js.map