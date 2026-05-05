import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  console.error('Error:', err);

  return res.status(statusCode).json({
    success: false,
    message,
    statusCode,
    error: process.env.NODE_ENV === 'development' ? err : undefined,
  });
};

export const notFoundHandler = (req: Request, res: Response) => {
  return res.status(404).json({
    success: false,
    message: 'Route not found',
    statusCode: 404,
  });
};
