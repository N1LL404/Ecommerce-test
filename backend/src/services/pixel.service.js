import { db } from '../models/db.js';

export const trackPixelEvent = ({ event, userId, payload }) => {
  const data = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    event,
    userId,
    payload,
    source: payload?.source || 'frontend',
    createdAt: new Date().toISOString()
  };
  db.pixels.push(data);
  return data;
};
