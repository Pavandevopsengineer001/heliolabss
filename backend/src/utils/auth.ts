import jwt from 'jsonwebtoken';
import { SignOptions } from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';

export const generateToken = (userId: string, role: string): string => {
  const options: SignOptions = {
    expiresIn: (process.env.JWT_EXPIRE || '7d') as SignOptions['expiresIn'],
  };

  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET || 'secret',
    options
  );
};

export const verifyToken = (token: string): any => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'secret');
  } catch (error) {
    return null;
  }
};

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcryptjs.genSalt(10);
  return bcryptjs.hash(password, salt);
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return bcryptjs.compare(password, hash);
};

export const generateReferralCode = (): string => {
  return 'REF' + Math.random().toString(36).substring(2, 10).toUpperCase();
};

export const generateOrderNumber = (): string => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `ORD-${timestamp}-${random}`;
};
