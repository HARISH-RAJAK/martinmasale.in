import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface CategoryItem {
  id: string;
  nameHi: string;
  nameEn: string;
  fileNames: string[];
  link: string;
  fallbackSvg: React.ReactNode;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'mirch-powder',
    nameHi: 'मिर्च पाउडर',
    nameEn: 'Chilli Powder',
    fileNames: [
      'lalmirch.png',
      'lalmirch.webp',
      'mirch.png',
      'mirch.webp',
      'lal-mirch.png',
      'mirch-powder.png',
    ],
    link: '#mirch-powder',
    fallbackSvg: (
      <svg viewBox="0 0 140 110" className="category-svg-graphic">
        <ellipse cx="70" cy="92" rx="46" ry="10" fill="#2B160B" opacity="0.22" />
        <path d="M22,82 Q38,94 56,88 Q42,84 26,76 Z" fill="#9E1414" />
        <path d="M90,89 Q112,86 122,70 Q108,80 88,83 Z" fill="#B51919" />
        <path d="M32,91 Q52,98 68,93 Q50,91 35,86 Z" fill="#7D0E0E" />
        <path d="M34,50 Q70,8 106,50 Z" fill="#C92218" />
        <path d="M70,15 Q88,34 106,50 L70,50 Z" fill="#A1160E" />
        <path d="M30,48 C30,82 110,82 110,48 Z" fill="#5E3319" />
        <ellipse cx="70" cy="48" rx="40" ry="9" fill="none" stroke="#854D2B" strokeWidth="3" />
      </svg>
    ),
  },
  {
    id: 'dhaniya-powder',
    nameHi: 'धनिया पाउडर',
    nameEn: 'Coriander Powder',
    fileNames: [
      'dhaniya.png',
      'dhaniya.webp',
      'dhaniya-powder.png',
      'dhaniya-powder.webp',
      'coriander.png',
    ],
    link: '#dhaniya-powder',
    fallbackSvg: (
      <svg viewBox="0 0 140 110" className="category-svg-graphic">
        <ellipse cx="70" cy="92" rx="48" ry="10" fill="#2B160B" opacity="0.22" />
        <g fill="#B89658">
          <circle cx="30" cy="84" r="3" />
          <circle cx="37" cy="88" r="3" />
          <circle cx="45" cy="91" r="3" />
          <circle cx="54" cy="93" r="3" />
          <circle cx="65" cy="94" r="3" />
          <circle cx="76" cy="94" r="3" />
          <circle cx="87" cy="92" r="3" />
          <circle cx="96" cy="89" r="3" />
          <circle cx="105" cy="85" r="3" />
          <circle cx="40" cy="83" r="2.5" />
          <circle cx="98" cy="82" r="2.5" />
        </g>
        <path d="M34,50 Q70,10 106,50 Z" fill="#8D823A" />
        <path d="M70,16 Q88,34 106,50 L70,50 Z" fill="#70662A" />
        <path d="M30,48 C30,82 110,82 110,48 Z" fill="#5E3319" />
        <ellipse cx="70" cy="48" rx="40" ry="9" fill="none" stroke="#854D2B" strokeWidth="3" />
      </svg>
    ),
  },
  {
    id: 'haldi-powder',
    nameHi: 'हल्दी पाउडर',
    nameEn: 'Turmeric Powder',
    fileNames: [
      'haldi.png',
      'haldi.webp',
      'haldi-powder.png',
      'turmeric.png',
    ],
    link: '#haldi-powder',
    fallbackSvg: (
      <svg viewBox="0 0 140 110" className="category-svg-graphic">
        <ellipse cx="70" cy="92" rx="48" ry="10" fill="#2B160B" opacity="0.22" />
        <rect x="24" y="79" width="22" height="7" rx="3.5" transform="rotate(22 24 79)" fill="#C97E12" />
        <rect x="42" y="88" width="24" height="7" rx="3.5" transform="rotate(6 42 88)" fill="#B56D0B" />
        <rect x="86" y="87" width="24" height="7" rx="3.5" transform="rotate(-14 86 87)" fill="#C97E12" />
        <rect x="98" y="77" width="20" height="6.5" rx="3" transform="rotate(-32 98 77)" fill="#A86107" />
        <path d="M34,50 Q70,8 106,50 Z" fill="#E69D12" />
        <path d="M70,15 Q88,34 106,50 L70,50 Z" fill="#C78208" />
        <path d="M30,48 C30,82 110,82 110,48 Z" fill="#5E3319" />
        <ellipse cx="70" cy="48" rx="40" ry="9" fill="none" stroke="#854D2B" strokeWidth="3" />
      </svg>
    ),
  },
  {
    id: 'garam-masala',
    nameHi: 'गरम मसाला',
    nameEn: 'Garam Masala',
    fileNames: [
      'garam.png',
      'garam.webp',
      'garam-masala.png',
      'garam-masala.webp',
      'garam_masala.png',
    ],
    link: '#garam-masala',
    fallbackSvg: (
      <svg viewBox="0 0 140 110" className="category-svg-graphic">
        <ellipse cx="70" cy="92" rx="48" ry="10" fill="#2B160B" opacity="0.22" />
        <rect x="20" y="74" width="7" height="20" rx="2" transform="rotate(-18 20 74)" fill="#6E371B" />
        <rect x="28" y="76" width="6" height="19" rx="2" transform="rotate(-10 28 76)" fill="#542711" />
        <circle cx="52" cy="91" r="4" fill="#3B1D0E" />
        <circle cx="88" cy="91" r="4.5" fill="#4A2512" />
        <circle cx="104" cy="84" r="3.5" fill="#2E160A" />
        <path d="M34,50 Q70,10 106,50 Z" fill="#7D441E" />
        <path d="M70,16 Q88,34 106,50 L70,50 Z" fill="#5E3319" />
        <path d="M30,48 C30,82 110,82 110,48 Z" fill="#5E3319" />
        <ellipse cx="70" cy="48" rx="40" ry="9" fill="none" stroke="#854D2B" strokeWidth="3" />
      </svg>
    ),
  },
  {
    id: 'kitchen-king-masala',
    nameHi: 'किचन किंग मसाला',
    nameEn: 'Kitchen King',
    fileNames: [
      'kitchenking.png',
      'kitchenking.webp',
      'kitchen-king.png',
      'kitchen-king.webp',
      'kitchen-king-masala.png',
    ],
    link: '#kitchen-king-masala',
    fallbackSvg: (
      <svg viewBox="0 0 140 110" className="category-svg-graphic">
        <ellipse cx="70" cy="92" rx="48" ry="10" fill="#2B160B" opacity="0.22" />
        <g fill="#422614">
          <circle cx="28" cy="82" r="3.5" />
          <circle cx="38" cy="89" r="3" />
          <circle cx="52" cy="93" r="3.5" />
          <circle cx="86" cy="93" r="3.5" />
          <circle cx="99" cy="88" r="3" />
          <circle cx="109" cy="81" r="3.5" />
        </g>
        <ellipse cx="46" cy="85" rx="4" ry="2.5" fill="#7A8547" />
        <ellipse cx="94" cy="83" rx="4" ry="2.5" fill="#7A8547" />
        <path d="M34,50 Q70,10 106,50 Z" fill="#9E5B1E" />
        <path d="M70,16 Q88,34 106,50 L70,50 Z" fill="#7D4413" />
        <path d="M30,48 C30,82 110,82 110,48 Z" fill="#5E3319" />
        <ellipse cx="70" cy="48" rx="40" ry="9" fill="none" stroke="#854D2B" strokeWidth="3" />
      </svg>
    ),
  },
  {
    id: 'meat-masala',
    nameHi: 'मीट मसाला',
    nameEn: 'Meat Masala',
    fileNames: [
      'meat.png',
      'meat.webp',
      'meat-masala.png',
      'meat-masala.webp',
      'meat_masala.png',
    ],
    link: '#meat-masala',
    fallbackSvg: (
      <svg viewBox="0 0 140 110" className="category-svg-graphic">
        <ellipse cx="70" cy="92" rx="48" ry="10" fill="#2B160B" opacity="0.22" />
        <ellipse cx="27" cy="82" rx="8" ry="7" fill="#EAE0D1" stroke="#C7B69E" strokeWidth="1" />
        <circle cx="44" cy="91" r="4" fill="#4A2112" />
        <circle cx="88" cy="92" r="3.5" fill="#36180D" />
        <circle cx="104" cy="85" r="4" fill="#5C2B16" />
        <path d="M34,50 Q70,8 106,50 Z" fill="#8C1D13" />
        <path d="M70,15 Q88,34 106,50 L70,50 Z" fill="#69120B" />
        <path d="M30,48 C30,82 110,82 110,48 Z" fill="#5E3319" />
        <ellipse cx="70" cy="48" rx="40" ry="9" fill="none" stroke="#854D2B" strokeWidth="3" />
      </svg>
    ),
  },
];

const CategoryCard: React.FC<{
  cat: CategoryItem;
  onSelectCategory?: (id: string) => void;
}> = ({ cat, onSelectCategory }) => {
  const { language } = useLanguage();
  const displayName = language === 'en' ? cat.nameEn : cat.nameHi;

  // Candidate paths strictly from /categories/ folder
  const candidatePaths = cat.fileNames.map((fileName) => `/categories/${fileName}`);

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [hasFailedAll, setHasFailedAll] = useState<boolean>(false);

  const handleError = () => {
    if (currentIndex + 1 < candidatePaths.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setHasFailedAll(true);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (onSelectCategory) {
      e.preventDefault();
      onSelectCategory(cat.id);
    }
  };

  return (
    <a href={cat.link} className="category-card-item group" onClick={handleClick}>
      <div className="category-visual-wrapper">
        {!hasFailedAll ? (
          <img
            src={candidatePaths[currentIndex]}
            alt={displayName}
            className="category-real-image"
            onError={handleError}
          />
        ) : (
          cat.fallbackSvg
        )}
      </div>
      <span className="category-card-name">{displayName}</span>
    </a>
  );
};

export const ShopByCategory: React.FC<{
  onSelectCategory?: (id: string) => void;
}> = ({ onSelectCategory }) => {
  const { language } = useLanguage();

  return (
    <section className="shop-by-category-section" aria-label="Shop By Category">
      <div className="category-section-container">
        {/* Decorative Section Heading */}
        <div className="category-heading-wrap">
          {/* Left Ornamental Line */}
          <div className="ornamental-line-box">
            <span className="ornament-line to-right"></span>
            <span className="ornament-diamond">❖</span>
          </div>

          <h2 className="category-main-heading">
            {language === 'en' ? 'SHOP BY CATEGORY' : 'मार्टिन मसाले श्रेणियां'}
          </h2>

          {/* Right Ornamental Line */}
          <div className="ornamental-line-box">
            <span className="ornament-diamond">❖</span>
            <span className="ornament-line to-left"></span>
          </div>
        </div>

        {/* Categories Grid (6 Spices + 1 View All Circle) */}
        <div className="category-items-grid">
          {CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              cat={cat}
              onSelectCategory={onSelectCategory}
            />
          ))}

          {/* 7th Item: सभी उत्पाद देखें → / View All Products → */}
          <div className="category-all-wrapper">
            <a href="#products" className="category-view-all-circle">
              <span className="view-all-text">
                {language === 'en' ? (
                  <>
                    View<br />
                    All<br />
                    Products <span className="arrow-icon">→</span>
                  </>
                ) : (
                  <>
                    सभी<br />
                    उत्पाद<br />
                    देखें <span className="arrow-icon">→</span>
                  </>
                )}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
