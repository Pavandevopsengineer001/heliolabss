import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import Order from '@/models/Order';
import User from '@/models/User';
import { authMiddleware } from '@/middleware/auth';
import { generateOrderNumber } from '@/utils/auth';
import { sendError, sendSuccess } from '@/utils/helpers';

interface AuthenticatedRequest extends Request {
  userId?: string;
}

const router = Router();

router.get('/', authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort('-createdAt').lean();
    return res.status(200).json(sendSuccess(orders, 'Orders retrieved'));
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

router.post('/', authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json(sendError('User not found', 404));
    }

    if (!user.isVerified) {
      return res.status(403).json(sendError('Verify your account before placing an order', 403));
    }

    const {
      items,
      subtotal,
      tax,
      shipping,
      discount = 0,
      totalAmount,
      paymentMethod = 'cod',
      shippingAddress,
      billingAddress,
      couponCode,
      notes,
    } = req.body;

    if (!items?.length || !shippingAddress) {
      return res.status(400).json(sendError('Items and shipping address are required', 400));
    }

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      userId: new mongoose.Types.ObjectId(req.userId),
      items: items.map((item: any) => ({
        productId: mongoose.Types.ObjectId.isValid(item.productId)
          ? new mongoose.Types.ObjectId(item.productId)
          : new mongoose.Types.ObjectId(),
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      subtotal,
      tax,
      shipping,
      discount,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed',
      orderStatus: 'confirmed',
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      couponCode,
      notes,
    });

    return res.status(201).json(sendSuccess(order, 'Order placed', 201));
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

router.get('/:id', authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: req.userId }).lean();
    if (!order) {
      return res.status(404).json(sendError('Order not found', 404));
    }
    return res.status(200).json(sendSuccess(order, 'Order retrieved'));
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

export default router;
