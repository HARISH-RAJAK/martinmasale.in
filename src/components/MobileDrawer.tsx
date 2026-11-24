import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const { language, setLanguage, t } = useLanguage();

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
                {t('brandTitle')}
              </span>
              <span className="brand-subtitle" style={{ color: 'var(--turmeric-gold)' }}>
                {t('brandSubtitle')}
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
            <a href="#" className="drawer-link" onClick={onClose}>
              <span>🏠 {t('navHome')}</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#pure-spices" className="drawer-link" onClick={onClose}>
              <span>🌾 {t('navGroundSpices')}</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#blended-spices" className="drawer-link" onClick={onClose}>
              <span>🔥 {t('navBlendedSpices')}</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#whole-spices" className="drawer-link" onClick={onClose}>
              <span>🌱 {t('navWholeSpices')}</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#contact" className="drawer-link" onClick={onClose}>
              <span>📞 {t('contact')}</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
        </ul>

        <div className="drawer-footer">
          <p style={{ fontWeight: 700, color: 'var(--text-heading)', marginBottom: '4px' }}>
            Martin Masale {t('footerCustomerCare')}
          </p>
          <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>
            Toll Free: 1800-MARTIN (1800-627-846)
          </p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Mon - Sat: 9:00 AM to 7:00 PM
          </p>
        </div>
      </aside>
    </>
  );
};
