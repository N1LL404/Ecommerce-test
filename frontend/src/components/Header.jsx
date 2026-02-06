import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext.jsx';
import { useTheme } from '../contexts/ThemeContext.jsx';

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <strong>ShopStack</strong>
      <nav>
        <Link to="/">{t.home}</Link>
        <Link to="/products">{t.products}</Link>
        <Link to="/checkout">{t.checkout}</Link>
        <Link to="/admin">{t.admin}</Link>
      </nav>
      <div className="toggles">
        <button onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}>
          {language === 'en' ? 'বাংলা 🇧🇩' : 'English 🇬🇧'}
        </button>
        <button onClick={toggleTheme}>{theme === 'dark' ? '☀️ Light' : '🌙 Dark'}</button>
      </div>
    </header>
  );
}
