import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes';
import path from 'path';
import requestIdMiddleware from './middlewares/requestIdHandler';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

let envFile;

if (process.env.NODE_ENV === 'production') {
  envFile = '.env.prod';
} else if (process.env.NODE_ENV === 'uat') {
  envFile = '.env.uat';
} else {
  envFile = '.env';
}

dotenv.config({ path: path.resolve(__dirname, envFile) });

const allowedOrigins = process.env.CORS_ORIGINS?.split(',') || [];
app.use(
  cors({
    origin: allowedOrigins,
  }),
);

app.use(express.json());
app.use(requestIdMiddleware);

app.use('/api', routes);

app.use(errorHandler);

export default app;
