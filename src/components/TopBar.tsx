import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const TopBar: React.FC = () => {
  const { t } = useLanguage();

  return (
    <aside className="top-bar" aria-label="Announcement">
      <div className="top-bar-container">
        <div className="top-bar-left">
          <span className="top-bar-badge">{t('topBadge')}</span>
          <div className="top-bar-announcement">
            <i className="fa-solid fa-mortar-pestle" style={{ color: 'var(--turmeric-gold)' }}></i>
            <span className="hindi-text">
              {t('topAnnouncement')}
            </span>
          </div>
        </div>
        <div className="top-bar-right">
          <a href="#store-locator" className="top-bar-link">
            <i className="fa-solid fa-location-dot"></i> {t('storeLocator')}
          </a>
          <a href="#track-order" className="top-bar-link">
            <i className="fa-solid fa-truck-fast"></i> {t('trackOrder')}
          </a>
          <a href="tel:1800123456" className="top-bar-link">
            <i className="fa-solid fa-phone"></i> {t('helpline')}
          </a>
        </div>
      </div>
    </aside>
  );
};
