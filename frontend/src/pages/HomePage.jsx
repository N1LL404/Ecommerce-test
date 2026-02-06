import React from 'react';
import { useLanguage } from '../contexts/LanguageContext.jsx';

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <main className="container">
      <section className="hero">
        <h1>{t.heroTitle}</h1>
        <p>{t.heroSubtitle}</p>
      </section>
      <section className="grid">
        {['ViewContent', 'AddToCart', 'InitiateCheckout', 'Purchase'].map((event) => (
          <article key={event} className="card">
            <h3>{event}</h3>
            <p>Prewired analytics hook and backend mirroring for Meta Pixel conversion tracking.</p>
          </article>
        ))}
      </section>
    </main>
  );
}
