import mongoose from 'mongoose';
import { MONGO_URI, MONGO_DB_NAME } from '../secrets';
import logger from './logger';

export const connectToDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGO_URI!, {
      dbName: MONGO_DB_NAME!,
    });
    logger.info('Database connected successfully !');
  } catch (error) {
    logger.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};
