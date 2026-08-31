import { MigrationInterface, QueryRunner } from 'typeorm';
/**
 * Creates the complete application schema for fresh PostgreSQL environments.
 *
 * The guard makes this safe for existing development databases that were
 * initialized before migrations were introduced; TypeORM will record it as run
 * without replacing their current tables.
 */
export declare class InitialSchema1725062400000 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
//# sourceMappingURL=1725062400000-InitialSchema.d.ts.map