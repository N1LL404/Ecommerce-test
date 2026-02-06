import React from 'react';
import { useLanguage } from '../contexts/LanguageContext.jsx';

const products = [
  { id: 'p1', name: { en: 'Premium Panjabi', bn: 'প্রিমিয়াম পাঞ্জাবি' }, price: 3290 },
  { id: 'p2', name: { en: 'Smart Watch', bn: 'স্মার্ট ওয়াচ' }, price: 4490 }
];

export default function ProductsPage() {
  const { language, t } = useLanguage();

  return (
    <main className="container">
      <h2>{t.products}</h2>
      <div className="grid">
        {products.map((p) => (
          <article className="card" key={p.id}>
            <h3>{p.name[language]}</h3>
            <p>৳ {p.price}</p>
            <button>{t.addToCart}</button>
          </article>
        ))}
      </div>
    </main>
  );
}
