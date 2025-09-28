import z from 'zod';

import { contactNumberSchema } from '../common/validators';

import { userValidationSchema } from './userValidationSchema';

export const registrationRequestSchema = z.array(userValidationSchema).nonempty('Please add one or more users while registering');

export const loginRequestSchema = z.object({
  otp: z.number().min(100000).max(999999).nonoptional('Otp is required'),
  phoneNumber: contactNumberSchema
});

export const isAuthenticatedRequestSchema = z.object({
  token: z.string().nonempty('Token is required')
});

export const verifyRegistrationsRequestSchema = z.array(contactNumberSchema);

export type IRegistrationRequest = z.infer<typeof loginRequestSchema>;
export type ILoginRequest = z.infer<typeof loginRequestSchema>;
export type IIsAuthenticatedRequest = z.infer<typeof isAuthenticatedRequestSchema>;
