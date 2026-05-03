import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddIsFavoriteToDataQueries1777777777777 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const tableExists = await queryRunner.hasTable('data_queries');
    if (tableExists) {
      const columnExists = await queryRunner.hasColumn('data_queries', 'is_favorite');
      if (!columnExists) {
        await queryRunner.addColumn(
          'data_queries',
          new TableColumn({
            name: 'is_favorite',
            type: 'boolean',
            default: false,
            isNullable: false,
          })
        );
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const tableExists = await queryRunner.hasTable('data_queries');
    if (tableExists) {
      const columnExists = await queryRunner.hasColumn('data_queries', 'is_favorite');
      if (columnExists) {
        await queryRunner.dropColumn('data_queries', 'is_favorite');
      }
    }
  }
}
