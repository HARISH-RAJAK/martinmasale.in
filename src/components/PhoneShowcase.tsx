import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { apiGetBanners } from '../services/api';

interface StripItem {
  id: number;
  productId: string;
  titleHi: string;
  titleEn: string;
  imageUrl?: string;
  linkUrl?: string;
}

const SPICE_ITEMS: StripItem[] = [
  { id: 1, productId: 'red-chilli-powder', titleHi: 'ऑर्गेनिक लाल मिर्च पाउडर', titleEn: 'Organic Red Chilli Powder' },
  { id: 2, productId: 'turmeric-powder', titleHi: 'ऑर्गेनिक हल्दी पाउडर', titleEn: 'Organic Turmeric Powder' },
  { id: 3, productId: 'coriander-powder', titleHi: 'ऑर्गेनिक धनिया पाउडर', titleEn: 'Organic Coriander (Dhania) Powder' },
  { id: 4, productId: 'ginger-powder', titleHi: 'ऑर्गेनिक अदरक (सोंठ) पाउडर', titleEn: 'Organic Ginger (Sonth) Powder' },
  { id: 5, productId: 'amchur-powder', titleHi: 'ऑर्गेनिक आमचूर (मैंगो) पाउडर', titleEn: 'Organic Mango (Amchur) Powder' },
  { id: 6, productId: 'red-chilli-powder', titleHi: 'लाल मिर्च (100% शुद्ध)', titleEn: 'Red Chilli Powder (Zip Pack)' },
  { id: 7, productId: 'turmeric-powder', titleHi: 'हल्दी पाउडर (इम्युनिटी बूस्टर)', titleEn: 'Turmeric Powder (Immunity Rich)' },
  { id: 8, productId: 'coriander-powder', titleHi: 'धनिया पाउडर (ताज़ा सुगंध)', titleEn: 'Coriander Powder (Rich Aroma)' },
  { id: 9, productId: 'ginger-powder', titleHi: 'सोंठ पाउडर (चाय व काढ़ा)', titleEn: 'Ginger Powder (Tea & Wellness)' },
  { id: 10, productId: 'amchur-powder', titleHi: 'आमचूर पाउडर (चाट व करी)', titleEn: 'Mango Amchur (Tangy Zest)' },
  { id: 11, productId: 'red-chilli-powder', titleHi: 'गुंटूर लाल मिर्च पाउडर', titleEn: 'Boldly Spicy Red Chilli' },
  { id: 12, productId: 'turmeric-powder', titleHi: 'शुद्ध सेलम हल्दी पाउडर', titleEn: 'Unpolished Pure Turmeric' },
  { id: 13, productId: 'coriander-powder', titleHi: 'साबुत धनिया पाउडर', titleEn: 'Stone-Ground Coriander' },
  { id: 14, productId: 'ginger-powder', titleHi: 'अदरक सोंठ (100% ऑर्गेनिक)', titleEn: 'Sun-Dried Ginger Sonth' },
  { id: 15, productId: 'amchur-powder', titleHi: 'कच्चे आम का आमचूर', titleEn: 'Natural Raw Mango Amchur' },
  { id: 16, productId: 'turmeric-powder', titleHi: 'मार्टिन मसाला™ संग्रह', titleEn: 'Martin Masala™ Collection' },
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

  const imageSrc = item.imageUrl || `/studentScreens/${item.id}.${candidateExtensions[extIndex]}`;
  const title = language === 'en' ? item.titleEn : item.titleHi;
  const href = item.linkUrl || `#product/${item.productId}`;

  const handleCustomOrLocalError = () => {
    if (item.imageUrl) {
      setImgError(true);
    } else {
      handleImgError();
    }
  };

  return (
    <a
      href={href}
      className="spice-strip-item"
      title={title}
      aria-label={title}
    >
      {!imgError ? (
        <img
          src={imageSrc}
          alt={title}
          className="spice-strip-img"
          loading={item.id <= 6 ? 'eager' : 'lazy'}
          onError={handleCustomOrLocalError}
        />
      ) : (
        <div className="spice-strip-fallback">
          <i className="fa-solid fa-pepper-hot"></i>
          <h4>{title}</h4>
          <span>{item.imageUrl ? 'Strip Banner' : `studentScreens/${item.id}.jpeg`}</span>
        </div>
      )}
    </a>
  );
};

export const PhoneShowcase: React.FC = () => {
  const { language, t } = useLanguage();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [stripItems, setStripItems] = useState<StripItem[]>(SPICE_ITEMS);

  useEffect(() => {
    let mounted = true;
    apiGetBanners('strip').then((res) => {
      if (mounted && res.success && Array.isArray(res.data) && res.data.length > 0) {
        const dynamicItems: StripItem[] = res.data.map((b: any, idx: number) => ({
          id: Number(b.id) || idx + 1,
          productId: 'red-chilli-powder',
          titleHi: b.title || `Martin Masala ${idx + 1}`,
          titleEn: b.title || `Martin Masala ${idx + 1}`,
          imageUrl: b.image_url,
          linkUrl: b.link_url && b.link_url !== '#' ? b.link_url : '#product-catalog',
        }));
        setStripItems(dynamicItems);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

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
    <section className="spice-strip-section" aria-label="Martin Masala Strip Gallery">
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
          {stripItems.map((item) => (
            <StripCard key={item.id} item={item} language={language} />
          ))}
        </div>
      </div>
    </section>
  );
};
