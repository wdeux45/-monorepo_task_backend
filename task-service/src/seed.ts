import { AppDataSource } from './data-source';
import { InitialTaskSeed1700000000002 } from './seeders/1700000000002-InitialTaskSeed';

async function runSeeders() {
  try {
    await AppDataSource.initialize();
    console.log('Data Source has been initialized!');

    const seeder = new InitialTaskSeed1700000000002();
    await seeder.up(AppDataSource);

    console.log('Seeding completed successfully');
  } catch (error) {
    console.error('Error during seeding:', error);
  } finally {
    await AppDataSource.destroy();
  }
}

runSeeders();