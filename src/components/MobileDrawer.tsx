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
            <img src="/logo-white.png" alt="Martin Masala™" className="drawer-logo-img" />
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
              className={`lang-option-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => setLanguage('en')}
            >
              English
            </button>
            <span className="lang-sep">|</span>
            <button
              type="button"
              className={`lang-option-btn ${language === 'hi' ? 'active' : ''}`}
              onClick={() => setLanguage('hi')}
            >
              हिंदी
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
            <a href="#product/red-chilli-powder" className="drawer-link" onClick={onClose}>
              <span>🌶️ {t('mirchPowder')}</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#product/turmeric-powder" className="drawer-link" onClick={onClose}>
              <span>✨ {t('haldiPowder')}</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#product/coriander-powder" className="drawer-link" onClick={onClose}>
              <span>🌿 {t('dhaniyaPowder')}</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#product/ginger-powder" className="drawer-link" onClick={onClose}>
              <span>🫚 {t('gingerPowder')}</span> <i className="fa-solid fa-angle-right"></i>
            </a>
          </li>
          <li>
            <a href="#product/amchur-powder" className="drawer-link" onClick={onClose}>
              <span>🥭 {t('amchurPowder')}</span> <i className="fa-solid fa-angle-right"></i>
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
            Martin Masala™ {t('footerCustomerCare')}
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
