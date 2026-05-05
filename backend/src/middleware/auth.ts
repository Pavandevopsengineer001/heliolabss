import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface AuthenticatedRequest extends Request {
  userId?: string;
  userRole?: string;
}

export const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided',
        statusCode: 401,
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const decodedToken = decoded as any;

    req.userId = decodedToken.userId;
    req.userRole = decodedToken.role;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token',
      statusCode: 401,
    });
  }
};

export const adminMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    if (req.userRole !== 'admin' && req.userRole !== 'subadmin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.',
        statusCode: 403,
      });
    }
    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: 'Forbidden',
      statusCode: 403,
    });
  }
};

export const superAdminMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    if (req.userRole !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Super admin only.',
        statusCode: 403,
      });
    }
    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: 'Forbidden',
      statusCode: 403,
    });
  }
};
