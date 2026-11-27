import { connectDB, disconnectDB } from '../config/db.js';
import { env } from '../config/env.js';
import { seedAdminFromEnv, seedPublicDataIfEmpty } from '../services/seedService.js';

const runSeed = async () => {
  try {
    if (!env.mongodbUri) {
      throw new Error('MONGODB_URI is required in .env to run the seed script.');
    }

    await connectDB(env.mongodbUri);
    console.log('Connected to MongoDB.');

    await seedPublicDataIfEmpty();
    console.log('Seeded portfolio data and sample projects (if empty).');

    const adminResult = await seedAdminFromEnv();
    console.log(
      `${adminResult.created ? 'Created' : 'Updated'} admin account for ${adminResult.email}.`
    );

    await disconnectDB();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    await disconnectDB();
    process.exit(1);
  }
};

runSeed();
