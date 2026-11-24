import React, { useState } from 'react';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const [language, setLanguage] = useState<'hi' | 'en'>('hi');

  return (
    <>
      <div
        className={`mobile-drawer-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      ></div>

      <aside className={`mobile-drawer ${isOpen ? 'active' : ''}`}>
        <div className="drawer-header">
          <a href="#" onClick={onClose} className="drawer-brand-logo">
            <img src="/logo.png" alt="Martin Masale" className="drawer-logo-img" />
            <div className="brand-text">
              <span className="brand-title" style={{ color: 'var(--parchment-light)', fontSize: '1.25rem' }}>
                Martin Masale
              </span>
              <span className="brand-subtitle" style={{ color: 'var(--turmeric-gold)' }}>
                मार्टिन मसाले
              </span>
            </div>
          </a>
          <button className="drawer-close-btn" onClick={onClose} aria-label="Close Drawer">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Mobile Language Switcher */}
        <div className="drawer-lang-wrap">
          <div className="lang-switcher-pill" aria-label="Language Selector">
            <i className="fa-solid fa-globe lang-globe-icon"></i>
            <button
              type="button"
              className={`lang-option-btn ${language === 'hi' ? 'active' : ''}`}
              onClick={() => setLanguage('hi')}
            >
              हिंदी
            </button>
            <span className="lang-sep">|</span>
            <button
              type="button"
              className={`lang-option-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => setLanguage('en')}
            >
              English
            </button>
          </div>
        </div>

        <ul className="drawer-nav-list">
          <li>
            <a href="#" className="drawer-link hindi-drawer-link" onClick={onClose}>
              <span>🏠 होम</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#pure-spices" className="drawer-link hindi-drawer-link" onClick={onClose}>
              <span>🌾 पिसे मसाले</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#blended-spices" className="drawer-link hindi-drawer-link" onClick={onClose}>
              <span>🔥 मिक्स मसाले</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#whole-spices" className="drawer-link hindi-drawer-link" onClick={onClose}>
              <span>🌱 खड़े मसाले</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#cart" className="drawer-link hindi-drawer-link" onClick={onClose}>
              <span>🛒 शॉपिंग कार्ट (2)</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#wishlist" className="drawer-link hindi-drawer-link" onClick={onClose}>
              <span>❤️ मेरी पसंद (Wishlist)</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#account" className="drawer-link hindi-drawer-link" onClick={onClose}>
              <span>👤 मेरा खाता (Account)</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#contact" className="drawer-link hindi-drawer-link" onClick={onClose}>
              <span>📞 संपर्क व सहायता</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
        </ul>

        <div className="drawer-footer">
          <p style={{ fontWeight: 700, color: 'var(--text-heading)', marginBottom: '4px' }}>
            मार्टिन मसाले कस्टमर केयर
          </p>
          <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>
            टोल फ्री: 1800-MARTIN (1800-627-846)
          </p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            सोमवार - शनिवार: 9:00 AM से 7:00 PM
          </p>
        </div>
      </aside>
    </>
  );
};
