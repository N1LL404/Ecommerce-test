import { Router } from 'express';
import Joi from 'joi';
import { v4 as uuid } from 'uuid';
import { db } from '../models/db.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { AppError } from '../utils/errors.js';

const router = Router();

const schema = Joi.object({
  name: Joi.object({ en: Joi.string().required(), bn: Joi.string().required() }).required(),
  description: Joi.object({ en: Joi.string().required(), bn: Joi.string().required() }).required(),
  categoryId: Joi.string().allow(null),
  price: Joi.number().positive().required(),
  stock: Joi.number().integer().min(0).required(),
  variants: Joi.array().items(Joi.object({ name: Joi.string().required(), value: Joi.string().required() })).default([]),
  seo: Joi.object({ title: Joi.string().allow(''), description: Joi.string().allow('') }).default({})
});

router.get('/', (_req, res) => res.json(db.products));

router.post('/', authenticate, authorize('admin'), (req, res, next) => {
  try {
    const { value, error } = schema.validate(req.body, { abortEarly: false });
    if (error) throw new AppError(400, 'Validation failed', error.details);

    const product = { id: uuid(), ...value, createdAt: new Date().toISOString() };
    db.products.push(product);
    res.status(201).json(product);
  } catch (e) {
    next(e);
  }
});

router.patch('/:id', authenticate, authorize('admin'), (req, res, next) => {
  try {
    const product = db.products.find((p) => p.id === req.params.id);
    if (!product) throw new AppError(404, 'Product not found');
    Object.assign(product, req.body);
    res.json(product);
  } catch (e) {
    next(e);
  }
});

router.delete('/:id', authenticate, authorize('admin'), (req, res, next) => {
  try {
    const idx = db.products.findIndex((p) => p.id === req.params.id);
    if (idx === -1) throw new AppError(404, 'Product not found');
    db.products.splice(idx, 1);
    res.status(204).send();
  } catch (e) {
    next(e);
  }
});

export default router;
