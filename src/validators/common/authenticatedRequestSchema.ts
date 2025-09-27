import { Request } from 'express';
import { z } from 'zod';

import { USER_ROLES } from '../../constants/auth/constants';

export const UserPayloadSchema = z.object({
  id: z.string(),
  roles: z.array(z.enum(USER_ROLES))
});

export type UserPayload = z.infer<typeof UserPayloadSchema>;

export type AuthenticatedRequest = Request & {
  data?: UserPayload;
};
