import { NextFunction, Response } from 'express';
import expressAsyncHandler from 'express-async-handler';
import createHttpError from 'http-errors';

import { USER_ROLES } from '../../constants/auth/constants';
import { verifyToken } from '../../utils/auth/jwtHelper';
import { AuthenticatedRequest, UserPayloadSchema } from '../../validators/common/authenticatedRequestSchema';

export const authenticate = expressAsyncHandler(async (req: AuthenticatedRequest, _: Response, next: NextFunction) => {
  const { token } = req.cookies;

  if (!token) {
    throw createHttpError(401, 'Unauthorized. Please log in again');
  }

  const decoded = verifyToken(token);
  const parsedUser = await UserPayloadSchema.parseAsync(decoded);
  req.data = parsedUser;

  next();
});

export const authorize = (allowedRoles: USER_ROLES[]) =>
  expressAsyncHandler((req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.data) {
      throw createHttpError(401, 'Unauthorized. Please log in again');
    }

    const { roles } = req.data;

    if (!roles || !Array.isArray(roles) || roles.length === 0) {
      throw createHttpError(403, 'Forbidden: You do not have any assigned roles.');
    }

    const hasPermission = roles.some(role => allowedRoles.includes(role as USER_ROLES));

    if (!hasPermission) {
      throw createHttpError(403, 'Forbidden: You are not authorized to access this resource.');
    }

    next();
  });
