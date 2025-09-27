import { z } from 'zod';

import { contactNumberSchema } from '../common/validators';

export const verifyOtpSchema = z.object({
  verifyOtp: z.number(),
  verifyOtpExpireAt: z.date(),
  phoneNumber: contactNumberSchema
});

export type IVerifyOtp = z.infer<typeof verifyOtpSchema>;
