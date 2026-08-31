"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitialSchema1725062400000 = void 0;
/**
 * Creates the complete application schema for fresh PostgreSQL environments.
 *
 * The guard makes this safe for existing development databases that were
 * initialized before migrations were introduced; TypeORM will record it as run
 * without replacing their current tables.
 */
class InitialSchema1725062400000 {
    constructor() {
        this.name = 'InitialSchema1725062400000';
    }
    async up(queryRunner) {
        if (await queryRunner.hasTable('users')) {
            return;
        }
        await queryRunner.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');
        await queryRunner.query(`
      DO $$ BEGIN
        CREATE TYPE "users_role_enum" AS ENUM ('admin', 'viewer');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
    `);
        await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "email" varchar(255) NOT NULL,
        "password" varchar(255) NOT NULL,
        "firstName" varchar(255) NOT NULL,
        "lastName" varchar(255) NOT NULL,
        "role" "users_role_enum" NOT NULL DEFAULT 'viewer',
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_users_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_users_email" UNIQUE ("email")
      )
    `);
        await queryRunner.query(`
      CREATE TABLE "categories" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" varchar(255) NOT NULL,
        "description" text,
        "icon" varchar(50),
        "color" varchar(7),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_categories_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_categories_name" UNIQUE ("name")
      )
    `);
        await queryRunner.query(`
      CREATE TABLE "tags" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" varchar(100) NOT NULL,
        "color" varchar(7),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_tags_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_tags_name" UNIQUE ("name")
      )
    `);
        await queryRunner.query(`
      CREATE TABLE "assets" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" varchar(255) NOT NULL,
        "description" text,
        "filePath" varchar(255) NOT NULL,
        "thumbnailUrl" varchar(255),
        "fileFormat" varchar(50) NOT NULL,
        "fileSize" bigint NOT NULL DEFAULT 0,
        "categoryId" uuid,
        "createdBy" uuid,
        "metadata" jsonb DEFAULT '{}'::jsonb,
        "downloads" integer NOT NULL DEFAULT 0,
        "rating" double precision NOT NULL DEFAULT 0,
        "isDeleted" boolean NOT NULL DEFAULT false,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_assets_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_assets_category" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE SET NULL,
        CONSTRAINT "FK_assets_creator" FOREIGN KEY ("createdBy") REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);
        await queryRunner.query(`
      CREATE TABLE "asset_tags" (
        "asset_id" uuid NOT NULL,
        "tag_id" uuid NOT NULL,
        CONSTRAINT "PK_asset_tags" PRIMARY KEY ("asset_id", "tag_id"),
        CONSTRAINT "FK_asset_tags_asset" FOREIGN KEY ("asset_id") REFERENCES "assets"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_asset_tags_tag" FOREIGN KEY ("tag_id") REFERENCES "tags"("id") ON DELETE CASCADE
      )
    `);
        await queryRunner.query('CREATE INDEX "IDX_assets_name" ON "assets" ("name")');
        await queryRunner.query('CREATE INDEX "IDX_assets_category" ON "assets" ("categoryId")');
        await queryRunner.query('CREATE INDEX "IDX_assets_created_by" ON "assets" ("createdBy")');
    }
    async down(queryRunner) {
        await queryRunner.query('DROP TABLE IF EXISTS "asset_tags"');
        await queryRunner.query('DROP TABLE IF EXISTS "assets"');
        await queryRunner.query('DROP TABLE IF EXISTS "tags"');
        await queryRunner.query('DROP TABLE IF EXISTS "categories"');
        await queryRunner.query('DROP TABLE IF EXISTS "users"');
        await queryRunner.query('DROP TYPE IF EXISTS "users_role_enum"');
    }
}
exports.InitialSchema1725062400000 = InitialSchema1725062400000;
//# sourceMappingURL=1725062400000-InitialSchema.js.map