import mongoose from 'mongoose';
import z from 'zod';

export const contactNumberSchema = z.string().regex(/^[1-9]\d{9}$/, 'Invalid contact number format. Expected: 1234567890');

export const pinCodeSchema = z
  .string()
  .regex(/^[1-9][0-9]{5}$/, 'Invalid Pincode: Must be a 6-digit number not starting with 0.')
  .length(6, 'Invalid Pincode: Must be exactly 6 digits.');

export const objectIdSchema = z.custom<mongoose.Types.ObjectId>(
  id => {
    return mongoose.Types.ObjectId.isValid(id as string);
  },
  { message: 'This is not a valid ObjectId' }
);
