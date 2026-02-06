import { Router } from 'express';
import Joi from 'joi';
import { v4 as uuid } from 'uuid';
import { db } from '../models/db.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { AppError } from '../utils/errors.js';
import { trackPixelEvent } from '../services/pixel.service.js';

const router = Router();

const checkoutSchema = Joi.object({
  items: Joi.array().items(Joi.object({ productId: Joi.string().required(), qty: Joi.number().integer().positive().required() })).required(),
  paymentMethod: Joi.string().valid('stripe', 'sslcommerz', 'cod').required(),
  shippingAddress: Joi.object({ line1: Joi.string().required(), city: Joi.string().required(), country: Joi.string().required() }).required()
});

router.get('/', authenticate, (req, res) => {
  const orders = req.user.role === 'admin' ? db.orders : db.orders.filter((o) => o.userId === req.user.id);
  res.json(orders);
});

router.post('/checkout', authenticate, authorize('customer', 'admin'), (req, res, next) => {
  try {
    const { value, error } = checkoutSchema.validate(req.body, { abortEarly: false });
    if (error) throw new AppError(400, 'Validation failed', error.details);

    const itemsDetailed = value.items.map((item) => {
      const product = db.products.find((p) => p.id === item.productId);
      if (!product) throw new AppError(404, `Product ${item.productId} missing`);
      if (product.stock < item.qty) throw new AppError(409, `${product.name.en} out of stock`);
      product.stock -= item.qty;
      return { productId: product.id, qty: item.qty, unitPrice: product.price };
    });

    const total = itemsDetailed.reduce((sum, i) => sum + i.qty * i.unitPrice, 0);
    const order = {
      id: uuid(),
      userId: req.user.id,
      status: 'paid',
      payment: { provider: value.paymentMethod, transactionId: `txn_${Date.now()}` },
      shippingAddress: value.shippingAddress,
      items: itemsDetailed,
      total,
      createdAt: new Date().toISOString()
    };

    db.orders.push(order);
    trackPixelEvent({ event: 'Purchase', userId: req.user.id, payload: { amount: total, orderId: order.id, source: 'backend' } });
    res.status(201).json(order);
  } catch (e) {
    next(e);
  }
});

router.patch('/:id/status', authenticate, authorize('admin'), (req, res, next) => {
  try {
    const order = db.orders.find((o) => o.id === req.params.id);
    if (!order) throw new AppError(404, 'Order not found');
    order.status = req.body.status || order.status;
    res.json(order);
  } catch (e) {
    next(e);
  }
});

export default router;
