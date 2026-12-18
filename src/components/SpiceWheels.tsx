import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const SpiceWheels: React.FC = () => {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <section
      className="hm-full"
      aria-label="Martin Masala Direct Farm & Wholesale Orders"
    >
      <div className="hm-sch hm-up">
        <div>
          <span className="hm-kick" style={{ textAlign: 'left', margin: 0 }}>
            {isEn ? 'WHOLESALE OR HOME ORDER?' : 'थोक या घर के लिए ऑर्डर?'}
          </span>
          <h3>
            {isEn
              ? '100% Pure Spices Direct From Farms'
              : 'सीधे भारतीय खेतों से 100% शुद्ध मसाले'}
          </h3>
        </div>
        <a
          className="hm-btn hm-ghost"
          href="https://wa.me/919876543210?text=Hello%20Martin%20Masala!%20I%20would%20like%20to%20enquire%20about%20ordering%20your%20spices."
          target="_blank"
          rel="noopener noreferrer"
          style={{ minHeight: '52px' }}
        >
          {isEn ? 'ORDER ON WHATSAPP →' : 'व्हाट्सएप पर ऑर्डर करें →'}
        </a>
      </div>
    </section>
  );
};
