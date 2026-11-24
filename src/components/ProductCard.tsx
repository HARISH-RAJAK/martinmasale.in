import React, { useState } from 'react';
import type { Product } from '../data/products';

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

  return (
    <div className="product-card" onClick={handleCardClick} role="button" tabIndex={0}>
      {/* Top Badges */}
      <div className="product-card-top-badges">
        {product.tag && (
          <span className="product-badge-highlight">{product.tag}</span>
        )}
        {discountPercent > 0 && (
          <span className="product-badge-discount">{discountPercent}% छूट</span>
        )}
      </div>

      {/* Product Image Area */}
      <div className="product-card-img-box">
        <img
          src={product.image}
          alt={product.nameHindi}
          className="product-card-img"
          loading="lazy"
        />
      </div>

      {/* Product Content Details */}
      <div className="product-card-info">
        {/* Category & Rating */}
        <div className="product-card-meta">
          <span className="product-card-category">{product.categoryLabelHindi}</span>
          <div className="product-rating-stars">
            <span className="star-icon">★</span>
            <span className="rating-num">{product.rating}</span>
            <span className="reviews-count">({product.reviewCount})</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="product-card-title">{product.nameHindi}</h3>
        <p className="product-card-subtitle">{product.nameEnglish}</p>

        {/* Short Description */}
        <p className="product-card-desc">{product.shortDesc}</p>

        {/* Gram / Weight Variant Selector */}
        <div className="product-card-variants" onClick={(e) => e.stopPropagation()}>
          <span className="variants-label">वजन चुनें:</span>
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
              title="पूरा विवरण देखें"
            >
              विवरण देखें →
            </button>
            <button
              type="button"
              className="btn-card-add-cart"
              onClick={handleAddToCart}
              title="कार्ट में जोड़ें"
            >
              <i className="fa-solid fa-cart-shopping"></i> जोड़ें
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};