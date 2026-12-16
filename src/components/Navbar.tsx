import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenDrawer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDrawer }) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="site-header">
      <div className="nav-container">
        {/* Mobile Hamburger Button */}
        <button
          className="hamburger-btn"
          onClick={onOpenDrawer}
          aria-label="Open Navigation Menu"
        >
          <i className="fa-solid fa-bars-staggered"></i>
        </button>

        {/* Brand Logo with official MARTIN MASALA™ leaf icon & wordmark */}
        <a href="#" className="brand-logo" title="Martin Masala™ — Good Spices. Honest Taste.">
          <img
            src="/logo-icon.png"
            alt="Martin Masala™"
            className="site-logo-img"
          />
          <div className="brand-text">
            <span className="brand-title">
              MARTIN <span className="brand-title-sub">MASALA™</span>
            </span>
            <span className="brand-subtitle">GOOD SPICES. HONEST TASTE.</span>
          </div>
        </a>

        {/* Desktop Navigation Menu */}
        <nav className="nav-menu" aria-label="Main Navigation">
          <div className="nav-item active">
            <a href="#" className="nav-link">
              {t('navHome')}
            </a>
          </div>

          <div className="nav-item">
            <a href="#product-catalog" className="nav-link">
              {t('navGroundSpices')}
              <i className="fa-solid fa-chevron-down nav-chevron"></i>
            </a>
            <div className="dropdown-menu">
              <a href="#product/red-chilli-powder" className="dropdown-link">
                <i className="fa-solid fa-fire"></i> {t('mirchPowder')}
              </a>
              <a href="#product/turmeric-powder" className="dropdown-link">
                <i className="fa-solid fa-seedling"></i> {t('haldiPowder')}
              </a>
              <a href="#product/coriander-powder" className="dropdown-link">
                <i className="fa-solid fa-leaf"></i> {t('dhaniyaPowder')}
              </a>
            </div>
          </div>

          <div className="nav-item">
            <a href="#product-catalog" className="nav-link">
              {t('navBlendedSpices')}
              <i className="fa-solid fa-chevron-down nav-chevron"></i>
            </a>
            <div className="dropdown-menu">
              <a href="#product/ginger-powder" className="dropdown-link">
                <i className="fa-solid fa-mortar-pestle"></i> {t('gingerPowder')}
              </a>
              <a href="#product/amchur-powder" className="dropdown-link">
                <i className="fa-solid fa-lemon"></i> {t('amchurPowder')}
              </a>
            </div>
          </div>

          <div className="nav-item">
            <a href="#product-catalog" className="nav-link">
              {t('navWholeSpices')}
            </a>
          </div>
        </nav>

        {/* Language Switcher */}
        <div className="nav-actions">
          <div className="lang-switcher-pill nav-action-lang" aria-label="Language Selector">
            <i className="fa-solid fa-globe lang-globe-icon"></i>
            <button
              type="button"
              className={`lang-option-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => setLanguage('en')}
              title="Switch to English"
            >
              English
            </button>
            <span className="lang-sep">|</span>
            <button
              type="button"
              className={`lang-option-btn ${language === 'hi' ? 'active' : ''}`}
              onClick={() => setLanguage('hi')}
              title="हिंदी में बदलें"
            >
              हिंदी
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
