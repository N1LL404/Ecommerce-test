import test from 'node:test';
import assert from 'node:assert/strict';
import { trackPixelEvent } from '../src/services/pixel.service.js';
import { db } from '../src/models/db.js';

test('trackPixelEvent stores a valid conversion event', () => {
  const before = db.pixels.length;
  const out = trackPixelEvent({ event: 'AddToCart', userId: 'u1', payload: { productId: 'p1', source: 'frontend' } });
  assert.equal(db.pixels.length, before + 1);
  assert.equal(out.event, 'AddToCart');
  assert.equal(out.userId, 'u1');
});
