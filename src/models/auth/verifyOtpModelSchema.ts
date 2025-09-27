import mongoose, { Schema } from 'mongoose';

import { COLLECTION_NAMES } from '../../constants/config/collectionNames';
import { IVerifyOtp } from '../../validators/auth/verifyOtpSchema';
import { contactNumberSchema } from '../../validators/common/validators';

interface IVerifyOtpDocument extends IVerifyOtp, Document {}

const verifyOtpModelSchema = new Schema<IVerifyOtpDocument>(
  {
    phoneNumber: {
      type: String,
      required: true,
      validate: {
        validator: phoneNumber => contactNumberSchema.safeParse(phoneNumber).success,
        message: 'Invalid Phone number'
      }
    },
    verifyOtp: { type: Number, required: true },
    verifyOtpExpireAt: { type: Date, required: true }
  },
  { timestamps: true }
);

export const VerifyOtp = mongoose.model<IVerifyOtpDocument>(COLLECTION_NAMES.VERIFY_OTP, verifyOtpModelSchema);
