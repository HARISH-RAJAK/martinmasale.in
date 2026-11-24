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

        {/* Brand Logo with official logo.png */}
        <a href="#" className="brand-logo" title="Martin Masale">
          <img src="/logo.png" alt="Martin Masale" className="site-logo-img" />
          <div className="brand-text">
            <span className="brand-title">{t('brandTitle')}</span>
            <span className="brand-subtitle">{t('brandSubtitle')}</span>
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
            <a href="#pure-spices" className="nav-link">
              {t('navGroundSpices')}
              <i className="fa-solid fa-chevron-down nav-chevron"></i>
            </a>
            <div className="dropdown-menu">
              <a href="#haldi" className="dropdown-link">
                <i className="fa-solid fa-seedling"></i> {t('haldiPowder')}
              </a>
              <a href="#mirch" className="dropdown-link">
                <i className="fa-solid fa-fire"></i> {t('mirchPowder')}
              </a>
              <a href="#dhaniya" className="dropdown-link">
                <i className="fa-solid fa-leaf"></i> {t('dhaniyaPowder')}
              </a>
              <a href="#jeera-powder" className="dropdown-link">
                <i className="fa-solid fa-spoon"></i> {t('jeeraPowder')}
              </a>
            </div>
          </div>

          <div className="nav-item">
            <a href="#blended-spices" className="nav-link">
              {t('navBlendedSpices')}
              <i className="fa-solid fa-chevron-down nav-chevron"></i>
            </a>
            <div className="dropdown-menu">
              <a href="#royal-garam" className="dropdown-link">
                <i className="fa-solid fa-crown"></i> {t('royalGaram')}
              </a>
              <a href="#shahi-paneer" className="dropdown-link">
                <i className="fa-solid fa-bowl-food"></i> {t('shahiPaneer')}
              </a>
              <a href="#chhole" className="dropdown-link">
                <i className="fa-solid fa-utensils"></i> {t('chholeMasala')}
              </a>
              <a href="#biryani" className="dropdown-link">
                <i className="fa-solid fa-fire-burner"></i> {t('biryaniMasala')}
              </a>
              <a href="#pav-bhaji" className="dropdown-link">
                <i className="fa-solid fa-plate-wheat"></i> {t('pavBhajiMasala')}
              </a>
              <a href="#sambhar" className="dropdown-link">
                <i className="fa-solid fa-stroopwafel"></i> {t('sambharMasala')}
              </a>
            </div>
          </div>

          <div className="nav-item">
            <a href="#whole-spices" className="nav-link">
              {t('navWholeSpices')}
            </a>
          </div>
        </nav>

        {/* Right Action Icons & Language Switcher */}
        <div className="nav-actions">
          {/* Language Switcher - Fully functional global switch */}
          <div className="lang-switcher-pill nav-action-lang" aria-label="Language Selector">
            <i className="fa-solid fa-globe lang-globe-icon"></i>
            <button
              type="button"
              className={`lang-option-btn ${language === 'hi' ? 'active' : ''}`}
              onClick={() => setLanguage('hi')}
              title="हिंदी में बदलें"
            >
              हिंदी
            </button>
            <span className="lang-sep">|</span>
            <button
              type="button"
              className={`lang-option-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => setLanguage('en')}
              title="Switch to English"
            >
              English
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
