import mongoose from 'mongoose';

import logger from '../config/logger';
import SECRETS from '../constants/config/secrets';

export const connectToDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(SECRETS.DATABASE_URL, {
      dbName: SECRETS.DATABASE_NAME
    });
    logger.info('Database connected successfully !');
  } catch (error) {
    logger.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};
