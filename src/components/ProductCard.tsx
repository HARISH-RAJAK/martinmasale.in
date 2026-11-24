import React, { useState } from 'react';
import type { Product } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
  onAddToCart?: (product: Product, weight: string, price: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
}) => {
  const { language, t } = useLanguage();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const currentVariant = product.variants[selectedVariantIdx] || product.variants[0];
  const discountPercent = Math.round(
    ((currentVariant.mrp - currentVariant.price) / currentVariant.mrp) * 100
  );

  const handleCardClick = () => {
    onSelect(product.id);
  };

  const handleVariantClick = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    setSelectedVariantIdx(idx);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product, currentVariant.weight, currentVariant.price);
    } else {
      onSelect(product.id);
    }
  };

  const isEn = language === 'en';
  const displayName = isEn ? product.nameEnglish : product.nameHindi;
  const displaySubtitle = isEn ? '100% Pure & Authentic Spices' : '100% शुद्ध एवं असली स्वाद';
  const displayCategory = isEn
    ? (product.category === 'blend' ? 'Blended Spices' : 'Ground Spices')
    : product.categoryLabelHindi;

  const displayTag = product.tag
    ? (isEn && product.tag === 'बेस्टसेलर' ? 'Bestseller' : isEn && product.tag === 'लोकप्रिय' ? 'Popular' : isEn && product.tag === 'पारंपरिक' ? 'Traditional' : product.tag)
    : (isEn ? 'Pure' : '100% शुद्ध');

  return (
    <div className="product-card" onClick={handleCardClick} role="button" tabIndex={0}>
      {/* Top Badges */}
      <div className="product-card-top-badges">
        {displayTag && (
          <span className="product-badge-highlight">{displayTag}</span>
        )}
        {discountPercent > 0 && (
          <span className="product-badge-discount">
            {discountPercent}% {isEn ? 'OFF' : 'छूट'}
          </span>
        )}
      </div>

      {/* Product Image Area */}
      <div className="product-card-img-box">
        <img
          src={product.image}
          alt={displayName}
          className="product-card-img"
          loading="lazy"
        />
      </div>

      {/* Product Content Details */}
      <div className="product-card-info">
        {/* Category & Rating */}
        <div className="product-card-meta">
          <span className="product-card-category">{displayCategory}</span>
          <div className="product-rating-stars">
            <span className="star-icon">★</span>
            <span className="rating-num">{product.rating}</span>
            <span className="reviews-count">({product.reviewCount})</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="product-card-title">{displayName}</h3>
        <p className="product-card-subtitle">{displaySubtitle}</p>

        {/* Gram / Weight Variant Selector */}
        <div className="product-card-variants" onClick={(e) => e.stopPropagation()}>
          <span className="variants-label">{t('selectWeight')}</span>
          <div className="variants-pills">
            {product.variants.map((variant, idx) => (
              <button
                key={variant.weight}
                type="button"
                className={`variant-pill ${idx === selectedVariantIdx ? 'active' : ''}`}
                onClick={(e) => handleVariantClick(e, idx)}
              >
                {variant.weight}
              </button>
            ))}
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="product-card-footer">
          <div className="product-card-price-box">
            <span className="price-current">₹{currentVariant.price}</span>
            <span className="price-mrp">MRP ₹{currentVariant.mrp}</span>
          </div>

          <div className="product-card-actions">
            <button
              type="button"
              className="btn-card-view-details"
              onClick={handleCardClick}
              title={t('viewDetails')}
            >
              {t('viewDetails')}
            </button>
            <button
              type="button"
              className="btn-card-add-cart"
              onClick={handleAddToCart}
              title={t('addToCart')}
            >
              <i className="fa-solid fa-cart-shopping"></i> {t('addToCart')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
