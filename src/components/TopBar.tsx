import React from 'react';

export const TopBar: React.FC = () => {
  return (
    <aside className="top-bar" aria-label="Announcement">
      <div className="top-bar-container">
        <div className="top-bar-left">
          <span className="top-bar-badge">विरासत 1954 से</span>
          <div className="top-bar-announcement">
            <i className="fa-solid fa-mortar-pestle" style={{ color: 'var(--turmeric-gold)' }}></i>
            <span className="hindi-text">
              मार्टिन मसाले - 100% शुद्धता व असली स्वाद | ₹499 से अधिक के ऑर्डर पर मुफ्त डिलीवरी!
            </span>
          </div>
        </div>
        <div className="top-bar-right">
          <a href="#store-locator" className="top-bar-link">
            <i className="fa-solid fa-location-dot"></i> स्टोर लोकेटर
          </a>
          <a href="#track-order" className="top-bar-link">
            <i className="fa-solid fa-truck-fast"></i> ट्रैक ऑर्डर
          </a>
          <a href="tel:1800123456" className="top-bar-link">
            <i className="fa-solid fa-phone"></i> हेल्पलाइन: 1800-MARTIN
          </a>
        </div>
      </div>
    </aside>
  );
};
