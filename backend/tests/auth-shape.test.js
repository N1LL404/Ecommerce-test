import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { env } from '../src/config/env.js';

test('jwt payload contains role and email', () => {
  const token = jwt.sign({ id: '1', role: 'admin', email: 'a@a.com' }, env.jwtSecret);
  const decoded = jwt.verify(token, env.jwtSecret);
  assert.equal(decoded.role, 'admin');
  assert.equal(decoded.email, 'a@a.com');
});
