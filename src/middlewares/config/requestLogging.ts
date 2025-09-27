import { Express } from 'express';
import morgan from 'morgan';

import logger from '../../config/logger';

export const configureRequestLogging = (app: Express) => {
  app.use(
    morgan('combine', {
      stream: {
        write: message => logger.info(message.trim())
      }
    })
  );
};
