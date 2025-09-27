import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';

import corsOptions from './config/corsOptions';
import logger from './config/logger';
import SECRETS from './constants/config/secrets';
import globalErrorHandlerMiddleware from './middlewares/config/globalErrorHandler';
import { configureRequestLogging } from './middlewares/config/requestLogging';
import { connectToDatabase } from './utils/databaseConnection';
import validateSecrets from './validators/config/secretValidator';

const app = express();

validateSecrets();

app.use(express.json());
app.use(cookieParser());
app.use(cors(corsOptions));

void connectToDatabase();

configureRequestLogging(app);

app.use(globalErrorHandlerMiddleware);

app.listen(SECRETS.PORT, () => {
  logger.info(`Started Your Application on Port ${SECRETS.PORT}`);
});
