import { NextFunction, Request, Response } from 'express';
import logger from '../utils/logger';
import { sendEmail } from '../services/mailer';
import { PRODUCTION_STRING, SUPPORT_TEAM_MAIL } from '../secrets';
import { formatResponse } from '../utils/formatResponse';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(
    `Error occurred during ${req.method} request to ${req.url} | Status: ${err.statusCode ?? 500} | Message: ${err.message ?? 'No error message'} | Stack: ${err.stack ?? 'No stack trace'}`,
  );

  // Send mail in the prod env only
  if (!err.statusCode || err.statusCode === 500) {
    if (process.env.NODE_ENV == PRODUCTION_STRING) {
      sendEmail(SUPPORT_TEAM_MAIL, `Error in the application ${process.env.NODE_ENV}`, err.message);
    }
  }

  let statusCode = err.statusCode ?? 500;
  let message = err.statusCode ? err.message : 'Internal Server Error. Please try again later.';

  return formatResponse(res, statusCode, message, false, null, message);
};
