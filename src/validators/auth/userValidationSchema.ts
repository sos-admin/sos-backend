import z from 'zod';

import { GENDERS, STATES, USER_CREATION_SOURCES, USER_ROLES, USER_TYPES } from '../../constants/auth/constants';
import { contactNumberSchema, objectIdSchema, pinCodeSchema } from '../common/validators';

export const userValidationSchema = z.object({
  firstName: z.string().nonempty(),
  lastName: z.string().nonempty(),
  phoneNumber: contactNumberSchema,
  gender: z.enum(GENDERS),
  village: z.string().nonempty().optional(),
  gramPanchayat: z.string().nonempty().optional(),
  block: z.string().nonempty().optional(),
  district: z.string().nonempty(),
  state: z.enum(STATES),
  pincode: pinCodeSchema,
  registeredBy: objectIdSchema,
  role: z.enum(USER_ROLES),
  addedVia: z.enum(USER_CREATION_SOURCES),
  userType: z.enum(USER_TYPES),
  deviceId: z.string().nonempty()
});

export type IUser = z.infer<typeof userValidationSchema>;
