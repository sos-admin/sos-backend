import mongoose, { Document, Schema } from 'mongoose';
import MongooseDelete from 'mongoose-delete';

import { GENDERS, STATES, USER_ROLES, USER_TYPES } from '../../constants/auth/constants';
import { COLLECTION_NAMES } from '../../constants/config/collectionNames';
import { IUser } from '../../validators/auth/userValidationSchema';
import { contactNumberSchema, pinCodeSchema } from '../../validators/common/validators';

interface IUserDocument extends IUser, Document {}

const userModelSchema = new Schema<IUserDocument>(
  {
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      index: true
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      index: true
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      validate: {
        validator: phoneNumber => contactNumberSchema.safeParse(phoneNumber).success,
        message: 'Invalid phone number'
      },
      unique: true
    },
    gender: {
      type: String,
      required: [true, 'Gender is required'],
      enum: GENDERS,
      default: GENDERS.NOT_TO_MENTION
    },
    village: {
      type: String
    },
    gramPanchayat: {
      type: String
    },
    block: {
      type: String
    },
    district: {
      type: String
    },
    state: {
      type: String,
      enum: STATES
    },
    pincode: {
      type: String,
      validate: {
        validator: pincode => pinCodeSchema.safeParse(pincode).success,
        message: 'Invalid pincode number'
      }
    },
    registeredBy: {
      type: Schema.Types.ObjectId,
      ref: COLLECTION_NAMES.USER,
      required: true,
      index: true
    },
    role: {
      type: String,
      enum: USER_ROLES,
      default: USER_ROLES.ASHA_WORKER
    },
    userType: {
      type: String,
      enum: USER_TYPES,
      default: USER_TYPES.COMMUNITY
    },
    deviceId: {
      type: String
    }
  },
  { timestamps: true }
);

userModelSchema.plugin(MongooseDelete, { overrideMethods: 'all' });

export const User = mongoose.model<IUserDocument>(COLLECTION_NAMES.USER, userModelSchema);
