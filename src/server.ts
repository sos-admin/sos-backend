import app from './app';
import { PORT } from './secrets';
import { connectToDatabase } from './utils/database';
import logger from './utils/logger';

async function start() {
  try {
    await connectToDatabase();

    app.listen(PORT, () => {
      logger.info(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    logger.error('Failed to start server', err);
    process.exit(1);
  }
}

start();
