import { Router } from 'express';
import Joi from 'joi';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';
import { db } from '../models/db.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/errors.js';

const router = Router();

const schema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid('admin', 'customer').default('customer')
});

router.post('/register', async (req, res, next) => {
  try {
    const { value, error } = schema.validate(req.body, { abortEarly: false });
    if (error) throw new AppError(400, 'Validation failed', error.details);
    if (db.users.some((u) => u.email === value.email)) throw new AppError(409, 'Email already exists');

    const user = {
      id: uuid(),
      name: value.name,
      email: value.email,
      role: value.role,
      passwordHash: await bcrypt.hash(value.password, 10),
      preferences: { language: 'en', theme: 'light' }
    };
    db.users.push(user);
    res.status(201).json({ id: user.id, email: user.email, role: user.role });
  } catch (e) {
    next(e);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = db.users.find((u) => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new AppError(401, 'Invalid credentials');
    }

    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, env.jwtSecret, { expiresIn: '12h' });
    res.json({ token, user: { id: user.id, role: user.role, preferences: user.preferences, name: user.name } });
  } catch (e) {
    next(e);
  }
});

export default router;
