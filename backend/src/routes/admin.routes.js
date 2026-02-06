import { Router } from 'express';
import { v4 as uuid } from 'uuid';
import { authenticate, authorize } from '../middleware/auth.js';
import { db } from '../models/db.js';

const router = Router();

router.use(authenticate, authorize('admin'));

router.get('/dashboard', (_req, res) => {
  res.json({
    stats: {
      users: db.users.length,
      orders: db.orders.length,
      revenue: db.orders.reduce((acc, o) => acc + o.total, 0),
      products: db.products.length
    },
    recentOrders: db.orders.slice(-5),
    pixelEvents: db.pixels.slice(-10)
  });
});

router.post('/landing-pages', (req, res) => {
  const page = {
    id: uuid(),
    slug: req.body.slug,
    status: req.body.status || 'draft',
    title: req.body.title,
    sections: req.body.sections || [],
    seo: req.body.seo || {},
    pixelId: req.body.pixelId || null,
    createdAt: new Date().toISOString()
  };

  db.landingPages.push(page);
  res.status(201).json(page);
});

router.patch('/landing-pages/:id', (req, res) => {
  const page = db.landingPages.find((p) => p.id === req.params.id);
  if (!page) return res.status(404).json({ error: { message: 'Page not found' } });
  Object.assign(page, req.body);
  res.json(page);
});

router.get('/landing-pages', (_req, res) => {
  res.json(db.landingPages);
});

export default router;
