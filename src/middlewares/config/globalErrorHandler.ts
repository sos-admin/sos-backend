import { Request, Response } from 'express';
import { HttpError } from 'http-errors';

import { formatResponse } from '../../config/formatResponse';
import logger from '../../config/logger';

export const globalErrorHandlerMiddleware = (err: HttpError, req: Request, res: Response) => {
  logger.error(
    `Error occurred during ${req.method} request to ${req.url} | Status: ${err.statusCode || 500} | Message: ${err.message || 'No error message'} | Stack: ${err.stack ?? 'No stack trace'}`
  );

  // if statusCode is there it means that message will also be created by us
  // if statusCode is not there it means that message is not created by us its something else in this situation we want to send internal server error.
  const statusCode = err ? err.statusCode : 500;
  const message = err.statusCode ? err.message : 'Internal Server Error. Please try again later.';

  return formatResponse(res, statusCode, message, false, null, message);
};

export default globalErrorHandlerMiddleware;
