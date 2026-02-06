import { Router } from 'express';
import Joi from 'joi';
import { trackPixelEvent } from '../services/pixel.service.js';
import { authenticate } from '../middleware/auth.js';
import { AppError } from '../utils/errors.js';

const router = Router();

const schema = Joi.object({
  event: Joi.string().valid('ViewContent', 'AddToCart', 'InitiateCheckout', 'Purchase').required(),
  payload: Joi.object().default({})
});

router.post('/event', authenticate, (req, res, next) => {
  try {
    const { value, error } = schema.validate(req.body);
    if (error) throw new AppError(400, 'Validation failed', error.details);
    const tracked = trackPixelEvent({ event: value.event, userId: req.user.id, payload: { ...value.payload, source: 'frontend' } });
    res.status(201).json(tracked);
  } catch (e) {
    next(e);
  }
});

export default router;
