import mongoose, { Schema, Document } from 'mongoose';
import bcryptjs from 'bcryptjs';

export interface IUser extends Document {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  profileImage?: string;
  addresses: {
    _id?: Schema.Types.ObjectId;
    fullName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pinCode: string;
    country: string;
    isDefault?: boolean;
    type?: string;
  }[];
  savedCards: {
    _id?: Schema.Types.ObjectId;
    cardNumber: string;
    cardHolder: string;
    expiryMonth: number;
    expiryYear: number;
    isDefault: boolean;
  }[];
  wishlist: Schema.Types.ObjectId[];
  referralCode: string;
  referredBy?: string;
  role: 'customer' | 'admin' | 'subadmin' | 'support';
  isVerified: boolean;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    password: { type: String, required: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    profileImage: String,
    addresses: [
      {
        fullName: String,
        email: String,
        phone: String,
        addressLine1: String,
        addressLine2: String,
        city: String,
        state: String,
        pinCode: String,
        country: String,
        isDefault: Boolean,
        type: String,
      },
    ],
    savedCards: [
      {
        cardNumber: String,
        cardHolder: String,
        expiryMonth: Number,
        expiryYear: Number,
        isDefault: Boolean,
      },
    ],
    wishlist: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Product',
      },
    ],
    referralCode: { type: String, unique: true, sparse: true },
    referredBy: String,
    role: { type: String, enum: ['customer', 'admin', 'subadmin', 'support'], default: 'customer' },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    lastLogin: Date,
  },
  { timestamps: true }
);

// Hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as any);
  }
});

export default mongoose.model<IUser>('User', UserSchema);
