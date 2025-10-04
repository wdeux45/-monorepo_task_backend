import { AppDataSource } from './data-source';
import { InitialUserSeed1700000000001 } from './seeders/1700000000001-InitialUserSeed';

async function runSeeders() {
  try {
    await AppDataSource.initialize();
    console.log('Data Source has been initialized!');

    const seeder = new InitialUserSeed1700000000001();
    await seeder.up(AppDataSource);

    console.log('Seeding completed successfully');
  } catch (error) {
    console.error('Error during seeding:', error);
  } finally {
    await AppDataSource.destroy();
  }
}

runSeeders();