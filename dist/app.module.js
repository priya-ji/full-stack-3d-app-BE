"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const path_1 = require("path");
// Modules
const assets_module_1 = require("./modules/assets/assets.module");
const categories_module_1 = require("./modules/categories/categories.module");
const tags_module_1 = require("./modules/tags/tags.module");
const auth_module_1 = require("./modules/auth/auth.module");
// Common
const logger_module_1 = require("./common/logger.module");
// Entities
const user_entity_1 = require("./modules/auth/entities/user.entity");
const asset_entity_1 = require("./modules/assets/entities/asset.entity");
const category_entity_1 = require("./modules/categories/entities/category.entity");
const tag_entity_1 = require("./modules/tags/entities/tag.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            // Configuration
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
                cache: true,
            }),
            // Database
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    type: 'postgres',
                    host: configService.get('DB_HOST', 'localhost'),
                    port: configService.get('DB_PORT', 5432),
                    username: configService.get('DB_USER', 'postgres'),
                    password: configService.get('DB_PASSWORD', 'password'),
                    database: configService.get('DB_NAME', '3d_gallery'),
                    entities: [user_entity_1.User, asset_entity_1.Asset, category_entity_1.Category, tag_entity_1.Tag],
                    synchronize: configService.get('NODE_ENV') === 'development',
                    logging: configService.get('DB_LOGGING', false),
                    migrations: [(0, path_1.join)(__dirname, 'database/migrations/*{.js,.ts}')],
                    migrationsRun: true,
                }),
            }),
            // Authentication
            passport_1.PassportModule.register({ defaultStrategy: 'jwt' }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    secret: configService.get('JWT_SECRET', 'your-secret-key'),
                    signOptions: { expiresIn: '24h' },
                }),
            }),
            // Feature Modules
            logger_module_1.LoggerModule,
            auth_module_1.AuthModule,
            assets_module_1.AssetsModule,
            categories_module_1.CategoriesModule,
            tags_module_1.TagsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map