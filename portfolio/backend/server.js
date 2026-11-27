import app from './app.js';
import { connectDB } from './config/db.js';
import { env, validateRuntimeEnv } from './config/env.js';
import { seedPublicDataIfEmpty } from './services/seedService.js';

const startServer = async () => {
  try {
    validateRuntimeEnv();
    await connectDB(env.mongodbUri);
    console.log('MongoDB connected successfully.');

    await seedPublicDataIfEmpty();

    const server = app.listen(env.port, () => {
      console.log(`Portfolio API server running in ${env.nodeEnv} mode on port ${env.port}`);
    });

    const shutdown = (signal) => {
      console.log(`${signal} received. Closing HTTP server...`);
      server.close(() => {
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
