import React from 'react';
import { useLanguage } from '../contexts/LanguageContext.jsx';

export default function AdminPage() {
  const { t } = useLanguage();

  return (
    <main className="container">
      <h2>{t.admin}</h2>
      <div className="grid">
        <article className="card"><h3>Inventory</h3><p>Manage stock and product variants.</p></article>
        <article className="card"><h3>Orders</h3><p>Track lifecycle and fulfillment.</p></article>
        <article className="card"><h3>{t.builder}</h3><p>Section-based landing page builder with publish flow.</p></article>
      </div>
    </main>
  );
}
