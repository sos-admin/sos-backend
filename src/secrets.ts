import dotenv from 'dotenv';
import path from 'path';

let envFile;

export const PRODUCTION_STRING = 'production';

if (process.env.NODE_ENV === PRODUCTION_STRING) {
  envFile = '.env.prod';
} else if (process.env.NODE_ENV === 'uat') {
  envFile = '.env.uat';
} else {
  envFile = '.env';
}

dotenv.config({ path: path.resolve(__dirname, '../', envFile) });

export const PORT = process.env.PORT!;
export const MONGO_URI = process.env.MONGO_URI!;
export const MONGO_DB_NAME = process.env.MONGO_DB_NAME;

export const EMAIL_HOST = process.env.EMAIL_HOST!;
export const EMAIL_PORT = process.env.EMAIL_PORT!;
export const EMAIL_USER = process.env.EMAIL_USER!;
export const EMAIL_PASS = process.env.EMAIL_PASS!;
export const EMAIL_SENDER_ADDRESS = process.env.EMAIL_SENDER_ADDRESS!;
export const SUPPORT_TEAM_MAIL = process.env.SUPPORT_TEAM_MAIL!;

export const CORS_ORIGINS = process.env.CORS_ORIGINS!;
