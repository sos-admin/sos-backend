import dotenv from 'dotenv';

const envFile = process.env.ENVIRONMENT === 'PROD' ? '.env.prod' : '.env.dev';

dotenv.config({
  path: `${__dirname}/../../${envFile}`
});

const SECRETS = {
  PORT: process.env.PORT!,
  ENVIRONMENT: process.env.ENVIRONMENT!,
  FRONTEND_URL: process.env.FRONTEND_URL!,
  DATABASE_URL: process.env.DATABASE_URL!,
  DATABASE_NAME: process.env.DATABASE_NAME!,
  JWT_SECRET: process.env.JWT_SECRET!
};

export default SECRETS;
