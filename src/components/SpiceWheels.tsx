import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface WheelItem {
  id: number;
  productId: string;
  titleEn: string;
  titleHi: string;
}

const WHEEL_1_ITEMS: WheelItem[] = [
  { id: 1, productId: 'red-chilli-powder', titleEn: 'Organic Red Chilli Powder', titleHi: 'ऑर्गेनिक लाल मिर्च पाउडर' },
  { id: 2, productId: 'turmeric-powder', titleEn: 'Organic Turmeric Powder', titleHi: 'ऑर्गेनिक हल्दी पाउडर' },
  { id: 3, productId: 'coriander-powder', titleEn: 'Organic Coriander Powder', titleHi: 'ऑर्गेनिक धनिया पाउडर' },
  { id: 4, productId: 'ginger-powder', titleEn: 'Organic Ginger (Sonth)', titleHi: 'ऑर्गेनिक अदरक (सोंठ)' },
  { id: 5, productId: 'amchur-powder', titleEn: 'Organic Mango (Amchur)', titleHi: 'ऑर्गेनिक आमचूर पाउडर' },
  { id: 6, productId: 'red-chilli-powder', titleEn: 'Red Chilli Zip Pack', titleHi: 'लाल मिर्च ज़िप पैक' },
  { id: 7, productId: 'turmeric-powder', titleEn: 'High Curcumin Haldi', titleHi: 'उच्च करक्यूमिन हल्दी' },
  { id: 8, productId: 'coriander-powder', titleEn: 'Stone-Ground Dhania', titleHi: 'साबुत धनिया पाउडर' },
  { id: 1, productId: 'red-chilli-powder', titleEn: 'Organic Red Chilli Powder', titleHi: 'ऑर्गेनिक लाल मिर्च पाउडर' },
  { id: 2, productId: 'turmeric-powder', titleEn: 'Organic Turmeric Powder', titleHi: 'ऑर्गेनिक हल्दी पाउडर' },
  { id: 3, productId: 'coriander-powder', titleEn: 'Organic Coriander Powder', titleHi: 'ऑर्गेनिक धनिया पाउडर' },
  { id: 4, productId: 'ginger-powder', titleEn: 'Organic Ginger (Sonth)', titleHi: 'ऑर्गेनिक अदरक (सोंठ)' },
  { id: 5, productId: 'amchur-powder', titleEn: 'Organic Mango (Amchur)', titleHi: 'ऑर्गेनिक आमचूर पाउडर' },
  { id: 6, productId: 'red-chilli-powder', titleEn: 'Red Chilli Zip Pack', titleHi: 'लाल मिर्च ज़िप पैक' },
  { id: 7, productId: 'turmeric-powder', titleEn: 'High Curcumin Haldi', titleHi: 'उच्च करक्यूमिन हल्दी' },
  { id: 8, productId: 'coriander-powder', titleEn: 'Stone-Ground Dhania', titleHi: 'साबुत धनिया पाउडर' },
];

const WHEEL_2_ITEMS: WheelItem[] = [
  { id: 9, productId: 'ginger-powder', titleEn: 'Ginger Chai & Wellness', titleHi: 'अदरक चाय व काढ़ा' },
  { id: 10, productId: 'amchur-powder', titleEn: 'Tangy Raw Mango Amchur', titleHi: 'कच्चे आम का आमचूर' },
  { id: 11, productId: 'red-chilli-powder', titleEn: 'Boldly Spicy Red Chilli', titleHi: 'तीखी लाल मिर्च पाउडर' },
  { id: 12, productId: 'turmeric-powder', titleEn: 'Pure Salem Turmeric', titleHi: 'शुद्ध सेलम हल्दी' },
  { id: 13, productId: 'coriander-powder', titleEn: '100% Veg Dhania Powder', titleHi: '100% शुद्ध धनिया' },
  { id: 14, productId: 'ginger-powder', titleEn: 'Sun-Dried Sonth Powder', titleHi: 'शुद्ध सोंठ पाउडर' },
  { id: 15, productId: 'amchur-powder', titleEn: 'Natural Mango Tang', titleHi: 'चटपटा आमचूर पाउडर' },
  { id: 16, productId: 'turmeric-powder', titleEn: 'Martin Masala Collection', titleHi: 'मार्टिन मसाला संग्रह' },
  { id: 9, productId: 'ginger-powder', titleEn: 'Ginger Chai & Wellness', titleHi: 'अदरक चाय व काढ़ा' },
  { id: 10, productId: 'amchur-powder', titleEn: 'Tangy Raw Mango Amchur', titleHi: 'कच्चे आम का आमचूर' },
  { id: 11, productId: 'red-chilli-powder', titleEn: 'Boldly Spicy Red Chilli', titleHi: 'तीखी लाल मिर्च पाउडर' },
  { id: 12, productId: 'turmeric-powder', titleEn: 'Pure Salem Turmeric', titleHi: 'शुद्ध सेलम हल्दी' },
  { id: 13, productId: 'coriander-powder', titleEn: '100% Veg Dhania Powder', titleHi: '100% शुद्ध धनिया' },
  { id: 14, productId: 'ginger-powder', titleEn: 'Sun-Dried Sonth Powder', titleHi: 'शुद्ध सोंठ पाउडर' },
  { id: 15, productId: 'amchur-powder', titleEn: 'Natural Mango Tang', titleHi: 'चटपटा आमचूर पाउडर' },
  { id: 16, productId: 'turmeric-powder', titleEn: 'Martin Masala Collection', titleHi: 'मार्टिन मसाला संग्रह' },
];

export const SpiceWheels: React.FC = () => {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <section
      className="hm-full"
      aria-label="Martin Masala Organic Range and Bulk Orders"
    >
      <span className="hm-kick hm-up">
        {isEn ? 'GOOD SPICES. HONEST TASTE.' : 'शुद्धता और स्वाद का अटूट विश्वास'}
      </span>

      <h2
        className="hm-title hm-up"
        id="hm-partners"
        style={{ fontSize: 'clamp(34px, 4.6vw, 64px)' }}
      >
        {isEn ? 'Our Signature Packs' : 'हमारे विशेष ऑर्गेनिक पैक्स'}
      </h2>

      <div
        className="hm-wheels"
        role="region"
        aria-label="Martin Masala Rotating Pack Showcase"
      >
        <div className="wheel w1">
          {WHEEL_1_ITEMS.map((item, idx) => {
            const title = isEn ? item.titleEn : item.titleHi;
            return (
              <a
                key={`w1-${idx}`}
                href={`#product/${item.productId}`}
                className="wi"
                title={title}
                style={{ '--i': idx, '--n': 16 } as React.CSSProperties}
              >
                <span className="wi-upright">
                  <img
                    alt={title}
                    loading="lazy"
                    src={`/studentScreens/${item.id}.jpeg`}
                  />
                </span>
              </a>
            );
          })}
        </div>

        <div className="wheel w2">
          {WHEEL_2_ITEMS.map((item, idx) => {
            const title = isEn ? item.titleEn : item.titleHi;
            return (
              <a
                key={`w2-${idx}`}
                href={`#product/${item.productId}`}
                className="wi"
                title={title}
                style={{ '--i': idx, '--n': 16 } as React.CSSProperties}
              >
                <span className="wi-upright">
                  <img
                    alt={title}
                    loading="lazy"
                    src={`/studentScreens/${item.id}.jpeg`}
                  />
                </span>
              </a>
            );
          })}
        </div>
      </div>

      <a
        className="hm-btn hm-ghost"
        href="#product-catalog"
        style={{ minHeight: '52px', marginTop: '28px' }}
      >
        {isEn ? 'ALL SPICE PACKS →' : 'सभी मसाले देखें →'}
      </a>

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
