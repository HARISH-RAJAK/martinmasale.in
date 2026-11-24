import React, { useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface StripItem {
  id: number;
  titleHi: string;
  titleEn: string;
}

const SPICE_ITEMS: StripItem[] = [
  { id: 1, titleHi: 'कश्मीरी लाल मिर्च पाउडर', titleEn: 'Kashmiri Lal Mirch Powder' },
  { id: 2, titleHi: 'सुगंधित धनिया पाउडर', titleEn: 'Aromatic Coriander Powder' },
  { id: 3, titleHi: 'शाही गरम मसाला', titleEn: 'Royal Garam Masala' },
  { id: 4, titleHi: 'शुद्ध सेलम हल्दी पाउडर', titleEn: 'Pure Salem Turmeric Powder' },
  { id: 5, titleHi: 'किचन किंग मसाला', titleEn: 'Kitchen King Masala' },
  { id: 6, titleHi: 'स्वादिष्ट सब्जी मसाला', titleEn: 'Special Sabji Masala' },
  { id: 7, titleHi: 'स्पेशल मीट मसाला', titleEn: 'Special Meat Masala' },
  { id: 8, titleHi: 'भुना जीra पाउडर', titleEn: 'Roasted Cumin Powder' },
  { id: 9, titleHi: 'कश्मीरी लाल मिर्च (स्पेशल)', titleEn: 'Kashmiri Chilli (Special)' },
  { id: 10, titleHi: 'सुगंधित धनिया (प्रीमियम)', titleEn: 'Premium Coriander' },
  { id: 11, titleHi: 'शाही गरम मसाला (दावत)', titleEn: 'Royal Garam Masala (Feast)' },
  { id: 12, titleHi: 'शुद्ध सेलम हल्दी (आरोग्य)', titleEn: 'Pure Salem Turmeric (Wellness)' },
  { id: 13, titleHi: 'किचन किंग (होटल स्वाद)', titleEn: 'Kitchen King (Chefs Choice)' },
  { id: 14, titleHi: 'सब्जी मसाला (जादुई तड़का)', titleEn: 'Sabji Masala (Magic Tadka)' },
  { id: 15, titleHi: 'मीट मसाला (ढाबा स्टाइल)', titleEn: 'Meat Masala (Dhaba Style)' },
  { id: 16, titleHi: 'जीरा पाउडर (रायता व छाछ)', titleEn: 'Jeera Powder (Raita & Buttermilk)' },
];

const StripCard: React.FC<{ item: StripItem; language: string }> = ({ item, language }) => {
  const [imgError, setImgError] = useState(false);
  const [extIndex, setExtIndex] = useState(0);

  const candidateExtensions = ['jpeg', 'jpg', 'png', 'webp'];

  const handleImgError = () => {
    if (extIndex + 1 < candidateExtensions.length) {
      setExtIndex((prev) => prev + 1);
    } else {
      setImgError(true);
    }
  };

  const imageSrc = `/studentScreens/${item.id}.${candidateExtensions[extIndex]}`;
  const title = language === 'en' ? item.titleEn : item.titleHi;

  return (
    <div className="spice-strip-item" title={title}>
      {!imgError ? (
        <img
          src={imageSrc}
          alt={title}
          className="spice-strip-img"
          loading={item.id <= 6 ? 'eager' : 'lazy'}
          onError={handleImgError}
        />
      ) : (
        <div className="spice-strip-fallback">
          <i className="fa-solid fa-pepper-hot"></i>
          <h4>{title}</h4>
          <span>studentScreens/{item.id}.jpeg</span>
        </div>
      )}
    </div>
  );
};

export const PhoneShowcase: React.FC = () => {
  const { language, t } = useLanguage();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section className="spice-strip-section" aria-label="Martin Masale Strip Gallery">
      <div className="spice-strip-header-container">
        {/* Section Header */}
        <div className="showcase-header-wrap">
          <div className="ornamental-line-box">
            <span className="ornament-line to-right"></span>
            <span className="ornament-diamond">❖</span>
          </div>

          <div className="showcase-title-box">
            <span className="showcase-eyebrow">{t('galleryEyebrow')}</span>
            <h2 className="showcase-main-heading">{t('galleryHeading')}</h2>
          </div>

          <div className="ornamental-line-box">
            <span className="ornament-diamond">❖</span>
            <span className="ornament-line to-left"></span>
          </div>
        </div>

        <p className="showcase-subheading">
          {t('gallerySubheading')}
        </p>

        {/* Scroll Control Arrows */}
        <div className="phone-scroll-arrows">
          <button
            type="button"
            onClick={scrollLeft}
            className="btn-phone-arrow"
            aria-label="Scroll left"
            title="Scroll left"
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <span className="scroll-hint-label">{t('scrollHint')}</span>
          <button
            type="button"
            onClick={scrollRight}
            className="btn-phone-arrow"
            aria-label="Scroll right"
            title="Scroll right"
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>

      {/* Horizontal Strip Track */}
      <div className="spice-strip-viewport" ref={scrollContainerRef}>
        <div className="spice-strip-track">
          {SPICE_ITEMS.map((item) => (
            <StripCard key={item.id} item={item} language={language} />
          ))}
        </div>
      </div>
    </section>
  );
};
