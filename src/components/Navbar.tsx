import React, { useState } from 'react';

interface NavbarProps {
  onOpenDrawer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDrawer }) => {
  const [language, setLanguage] = useState<'hi' | 'en'>('hi');

  const toggleLanguage = (lang: 'hi' | 'en') => {
    setLanguage(lang);
  };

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
        <a href="#" className="brand-logo" title="मार्टिन मसाले - Martin Masale">
          <img src="/logo.png" alt="Martin Masale" className="site-logo-img" />
          <div className="brand-text">
            <span className="brand-title">Martin Masale</span>
            <span className="brand-subtitle">शुद्धता व स्वाद की विरासत</span>
          </div>
        </a>

        {/* Desktop Navigation Menu */}
        <nav className="nav-menu" aria-label="Main Navigation">
          <div className="nav-item active">
            <a href="#" className="nav-link hindi-nav-link">
              होम
            </a>
          </div>

          <div className="nav-item">
            <a href="#pure-spices" className="nav-link hindi-nav-link">
              पिसे मसाले
              <i className="fa-solid fa-chevron-down nav-chevron"></i>
            </a>
            <div className="dropdown-menu">
              <a href="#haldi" className="dropdown-link">
                <i className="fa-solid fa-seedling"></i> शुद्ध हल्दी पाउडर
              </a>
              <a href="#mirch" className="dropdown-link">
                <i className="fa-solid fa-fire"></i> तीखी कश्मीरी व लाल मिर्च
              </a>
              <a href="#dhaniya" className="dropdown-link">
                <i className="fa-solid fa-leaf"></i> सुगंधित धनिया पाउडर
              </a>
              <a href="#jeera-powder" className="dropdown-link">
                <i className="fa-solid fa-spoon"></i> भुना जीरा पाउडर
              </a>
            </div>
          </div>

          <div className="nav-item">
            <a href="#blended-spices" className="nav-link hindi-nav-link">
              मिक्स मसाले
              <i className="fa-solid fa-chevron-down nav-chevron"></i>
            </a>
            <div className="dropdown-menu">
              <a href="#royal-garam" className="dropdown-link">
                <i className="fa-solid fa-crown"></i> शाही गरम मसाला
              </a>
              <a href="#shahi-paneer" className="dropdown-link">
                <i className="fa-solid fa-bowl-food"></i> शाही पनीर मसाला
              </a>
              <a href="#chhole" className="dropdown-link">
                <i className="fa-solid fa-utensils"></i> अमृतसर पिंडी छोले मसाला
              </a>
              <a href="#biryani" className="dropdown-link">
                <i className="fa-solid fa-fire-burner"></i> लखनवी दम बिरयानी मसाला
              </a>
              <a href="#pav-bhaji" className="dropdown-link">
                <i className="fa-solid fa-plate-wheat"></i> मुंबई स्पेशल पाव भाजी मसाला
              </a>
              <a href="#sambhar" className="dropdown-link">
                <i className="fa-solid fa-stroopwafel"></i> मद्रासी सांभर मसाला
              </a>
            </div>
          </div>

          <div className="nav-item">
            <a href="#whole-spices" className="nav-link hindi-nav-link">
              खड़े मसाले
            </a>
          </div>
        </nav>

        {/* Right Action Icons & Language Switcher */}
        <div className="nav-actions">
          {/* Language Switcher - Hidden on mobile (available in drawer) */}
          <div className="lang-switcher-pill nav-action-lang" aria-label="Language Selector">
            <i className="fa-solid fa-globe lang-globe-icon"></i>
            <button
              type="button"
              className={`lang-option-btn ${language === 'hi' ? 'active' : ''}`}
              onClick={() => toggleLanguage('hi')}
              title="हिंदी"
            >
              हिंदी
            </button>
            <span className="lang-sep">|</span>
            <button
              type="button"
              className={`lang-option-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => toggleLanguage('en')}
              title="English"
            >
              English
            </button>
          </div>

          {/* Wishlist - Hidden on mobile (available in drawer) */}
          <a href="#wishlist" className="action-icon-btn nav-action-wishlist" title="Wishlist" aria-label="Wishlist">
            <i className="fa-regular fa-heart"></i>
          </a>

          {/* Cart - Always visible on mobile & desktop */}
          <a href="#cart" className="action-icon-btn nav-action-cart" title="Shopping Cart" aria-label="Cart">
            <i className="fa-solid fa-bag-shopping"></i>
            <span className="action-badge">2</span>
          </a>

          {/* User Account - Hidden on mobile (available in drawer) */}
          <a href="#account" className="action-icon-btn nav-action-account" title="My Account" aria-label="My Account">
            <i className="fa-regular fa-user"></i>
          </a>
        </div>
      </div>
    </header>
  );
};
