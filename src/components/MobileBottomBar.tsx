import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface MobileBottomBarProps {
  onOpenDrawer: () => void;
  onGoHome: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  onOpenDrawer,
  onGoHome,
}) => {
  const { t } = useLanguage();

  return (
    <nav className="mobile-bottom-bar" aria-label="Mobile Quick Navigation">
      {/* 1. Home Button */}
      <button
        type="button"
        className="mobile-bar-btn active"
        onClick={onGoHome}
        aria-label="Home"
      >
        <i className="fa-solid fa-house"></i>
        <span>{t('bottomHome')}</span>
      </button>

      {/* 2. All Spices / Shop */}
      <a
        href="#product-catalog"
        className="mobile-bar-btn"
        aria-label="Spices Catalog"
      >
        <i className="fa-solid fa-mortar-pestle"></i>
        <span>{t('bottomSpices')}</span>
      </a>

      {/* 3. WhatsApp Direct Order */}
      <a
        href="https://wa.me/919876543210?text=नमस्ते%20Martin%20Masale!%20I%20want%20to%20order%20spices."
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-bar-btn mobile-bar-whatsapp"
        aria-label="Order on WhatsApp"
      >
        <div className="mobile-bar-whatsapp-circle">
          <i className="fa-brands fa-whatsapp"></i>
        </div>
        <span>{t('bottomOrder')}</span>
      </a>

      {/* 4. Menu Drawer Button */}
      <button
        type="button"
        className="mobile-bar-btn"
        onClick={onOpenDrawer}
        aria-label="Open Navigation Menu"
      >
        <i className="fa-solid fa-bars-staggered"></i>
        <span>{t('bottomMenu')}</span>
      </button>
    </nav>
  );
};
