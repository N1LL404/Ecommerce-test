import React from 'react';
import { useLanguage } from '../contexts/LanguageContext.jsx';

export default function CheckoutPage() {
  const { t } = useLanguage();

  return (
    <main className="container">
      <h2>{t.checkout}</h2>
      <div className="card">
        <p>Gateway-agnostic payment orchestration layer (Stripe, SSLCommerz, COD) with secure tokenized checkout API.</p>
      </div>
    </main>
  );
}
