import { Router, Request, Response } from 'express';
import { authMiddleware } from '@/middleware/auth';
import User from '@/models/User';
import { hashPassword, comparePassword, generateToken, generateReferralCode } from '@/utils/auth';
import { sendSuccess, sendError } from '@/utils/helpers';

const router = Router();
const otpStore = new Map<string, { otp: string; expiresAt: number }>();
const DEV_OTP = process.env.DEV_OTP || '123456';

const createOtp = (identifier: string) => {
  const otp = process.env.NODE_ENV === 'production'
    ? Math.floor(100000 + Math.random() * 900000).toString()
    : DEV_OTP;

  otpStore.set(identifier.toLowerCase(), {
    otp,
    expiresAt: Date.now() + 10 * 60 * 1000,
  });

  return otp;
};

const verifyStoredOtp = (identifier: string, otp: string) => {
  const record = otpStore.get(identifier.toLowerCase());
  if (!record || record.expiresAt < Date.now() || record.otp !== otp) {
    return false;
  }
  otpStore.delete(identifier.toLowerCase());
  return true;
};

// Signup
router.post('/signup', async (req: Request, res: Response) => {
  try {
    const { email, password, firstName, lastName, phone } = req.body;

    // Validation
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json(sendError('Missing required fields'));
    }

    // Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json(sendError('User already exists'));
    }

    // Create user
    const referralCode = generateReferralCode();
    const user = new User({
      email: email.toLowerCase(),
      password,
      firstName,
      lastName,
      phone,
      referralCode,
      isVerified: false,
    });

    await user.save();

    const otp = createOtp(user.email);

    return res.status(201).json(
      sendSuccess(
        {
          devOtp: process.env.NODE_ENV === 'production' ? undefined : otp,
          user: {
            id: user._id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            role: user.role,
            isVerified: user.isVerified,
          },
        },
        'User created. Verify OTP to continue.',
        201
      )
    );
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

// Login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json(sendError('Email and password required'));
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json(sendError('Invalid credentials', 401));
    }

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json(sendError('Invalid credentials', 401));
    }

    if (!user.isVerified) {
      const otp = createOtp(user.email);
      return res.status(403).json(
        sendError(
          'Account verification required',
          403,
          { requiresOtp: true, devOtp: process.env.NODE_ENV === 'production' ? undefined : otp }
        )
      );
    }

    const token = generateToken(user._id.toString(), user.role);

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    return res.status(200).json(
      sendSuccess(
        {
          token,
          user: {
            id: user._id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            role: user.role,
            isVerified: user.isVerified,
          },
        },
        'Login successful'
      )
    );
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

router.post('/request-otp', async (req: Request, res: Response) => {
  try {
    const { identifier } = req.body;

    if (!identifier) {
      return res.status(400).json(sendError('Email or phone is required', 400));
    }

    const normalizedIdentifier = String(identifier).toLowerCase();
    const user = await User.findOne({
      $or: [{ email: normalizedIdentifier }, { phone: String(identifier) }],
    });

    if (!user) {
      return res.status(404).json(sendError('Create an account before login', 404));
    }

    const otp = createOtp(user.email);

    return res.status(200).json(
      sendSuccess(
        { devOtp: process.env.NODE_ENV === 'production' ? undefined : otp },
        'OTP sent'
      )
    );
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

router.post('/verify-otp', async (req: Request, res: Response) => {
  try {
    const { identifier, otp } = req.body;

    if (!identifier || !otp) {
      return res.status(400).json(sendError('Identifier and OTP are required', 400));
    }

    const normalizedIdentifier = String(identifier).toLowerCase();
    const user = await User.findOne({
      $or: [{ email: normalizedIdentifier }, { phone: String(identifier) }],
    });

    if (!user) {
      return res.status(404).json(sendError('User not found', 404));
    }

    if (!verifyStoredOtp(user.email, String(otp))) {
      return res.status(400).json(sendError('Invalid or expired OTP', 400));
    }

    user.isVerified = true;
    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user._id.toString(), user.role);

    return res.status(200).json(
      sendSuccess(
        {
          token,
          user: {
            id: user._id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            role: user.role,
            isVerified: user.isVerified,
          },
        },
        'OTP verified'
      )
    );
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

// Get current user
router.get('/me', authMiddleware, async (req: Request, res: Response) => {
  try {
    const authReq = req as any;
    const user = await User.findById(authReq.userId);

    if (!user) {
      return res.status(404).json(sendError('User not found', 404));
    }

    return res.status(200).json(
      sendSuccess(
        {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
          role: user.role,
          addresses: user.addresses,
          wishlist: user.wishlist,
        },
        'User retrieved'
      )
    );
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

export default router;
