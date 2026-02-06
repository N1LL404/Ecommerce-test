import { v4 as uuid } from 'uuid';

export const db = {
  users: [
    {
      id: uuid(),
      name: 'Admin User',
      email: 'admin@shop.com',
      passwordHash: '$2a$10$q7Mo4Y4Af9M2iP7KkFG94e9blhLA3XoQ4Xnqsi4j9x9I4cY9QJANi', // admin123
      role: 'admin',
      preferences: { language: 'en', theme: 'dark' }
    }
  ],
  products: [],
  categories: [],
  orders: [],
  landingPages: [],
  carts: new Map(),
  pixels: []
};
