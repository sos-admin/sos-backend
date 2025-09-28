import { NextFunction, Request, Response } from 'express';
import expressAsyncHandler from 'express-async-handler';
import createHttpError from 'http-errors';

import { formatResponse } from '../../config/formatResponse';
import { User } from '../../models/auth/userModelSchema';
import { IRegistrationRequest, registrationRequestSchema } from '../../validators/auth/authRequestsSchema';

export const registerUsers = expressAsyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const data: IRegistrationRequest = req.body;

  const validation = await registrationRequestSchema.safeParseAsync(data);

  if (!validation.success) {
    throw createHttpError(400, validation.error.message);
  }

  const users = await User.insertMany(data);

  return formatResponse(res, 200, 'Users registered successfully', true, users);
});
