import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface CategoryItem {
  id: string;
  nameHi: string;
  nameEn: string;
  imagePath: string;
  link: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'red-chilli-powder',
    nameHi: 'लाल मिर्च पाउडर',
    nameEn: 'Red Chilli Powder',
    imagePath: '/packets/red-chilli-powder.png',
    link: '#product/red-chilli-powder',
  },
  {
    id: 'turmeric-powder',
    nameHi: 'हल्दी पाउडर',
    nameEn: 'Turmeric Powder',
    imagePath: '/packets/turmeric-powder.png',
    link: '#product/turmeric-powder',
  },
  {
    id: 'coriander-powder',
    nameHi: 'धनिया पाउडर',
    nameEn: 'Coriander Powder',
    imagePath: '/packets/coriander-powder.png',
    link: '#product/coriander-powder',
  },
  {
    id: 'ginger-powder',
    nameHi: 'अदरक (सोंठ) पाउडर',
    nameEn: 'Ginger (Sonth)',
    imagePath: '/packets/ginger-powder.png',
    link: '#product/ginger-powder',
  },
  {
    id: 'amchur-powder',
    nameHi: 'आमचूर पाउडर',
    nameEn: 'Mango (Amchur)',
    imagePath: '/packets/amchur-powder.png',
    link: '#product/amchur-powder',
  },
];

const CategoryCard: React.FC<{
  cat: CategoryItem;
  onSelectCategory?: (id: string) => void;
}> = ({ cat, onSelectCategory }) => {
  const { language } = useLanguage();
  const displayName = language === 'en' ? cat.nameEn : cat.nameHi;

  const handleClick = (e: React.MouseEvent) => {
    if (onSelectCategory) {
      e.preventDefault();
      onSelectCategory(cat.id);
    }
  };

  return (
    <a href={cat.link} className="category-card-item group" onClick={handleClick}>
      <div className="category-visual-wrapper">
        <img
          src={cat.imagePath}
          alt={displayName}
          className="category-real-image"
          loading="lazy"
        />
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
          <div className="ornamental-line-box">
            <span className="ornament-line to-right"></span>
            <span className="ornament-diamond">❖</span>
          </div>

          <h2 className="category-main-heading">
            {language === 'en' ? 'SHOP BY CATEGORY' : 'मार्टिन मसाला श्रेणियां'}
          </h2>

          <div className="ornamental-line-box">
            <span className="ornament-diamond">❖</span>
            <span className="ornament-line to-left"></span>
          </div>
        </div>

        {/* Categories Grid (5 Spices + View All Circle) */}
        <div className="category-items-grid">
          {CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              cat={cat}
              onSelectCategory={onSelectCategory}
            />
          ))}

          {/* View All Circle */}
          <div className="category-all-wrapper">
            <a href="#product-catalog" className="category-view-all-circle">
              <span className="view-all-text">
                {language === 'en' ? (
                  <>
                    View<br />
                    All<br />
                    Spices <span className="arrow-icon">→</span>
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
