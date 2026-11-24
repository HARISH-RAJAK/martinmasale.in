import React, { useState, useEffect } from 'react';
import type { Product } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS } from '../data/products';

interface ProductDetailPageProps {
  product: Product;
  allProducts?: Product[];
  onBack: () => void;
  onSelectProduct: (productId: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  onBack,
  onSelectProduct,
}) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);
  const [activeTab, setActiveTab] = useState<'desc' | 'features' | 'ingredients' | 'howToUse'>('desc');
  const { language, t } = useLanguage();
  const isEn = language === 'en';

  // Scroll to top whenever product changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedVariantIdx(0);
    setQuantity(1);
  }, [product.id]);

  const variant = product.variants[selectedVariantIdx] || product.variants[0];
  const totalPrice = variant.price * quantity;
  const totalMrp = variant.mrp * quantity;
  const totalSavings = totalMrp - totalPrice;
  const discountPercent = Math.round(((variant.mrp - variant.price) / variant.mrp) * 100);

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(prev + delta, 20)));
  };

  const handleAddToCart = () => {
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  // WhatsApp Order Link with prefilled text
  const whatsappMessage = encodeURIComponent(
    isEn
      ? `Hello Martin Masale! I would like to order ${quantity} pack(s) of "${product.nameEnglish} (${variant.weight})". Total Price: ₹${totalPrice}. Please share delivery details.`
      : `नमस्ते Martin Masale! मुझे "${product.nameHindi} (${variant.weight})" के ${quantity} पैक ऑर्डर करने हैं। कुल कीमत: ₹${totalPrice}। कृपया डिलीवरी की जानकारी दें।`
  );
  const whatsappUrl = `https://wa.me/919876543210?text=${whatsappMessage}`;

  // Related products (other spices from dynamic catalog or fallback)
  const pool = allProducts && allProducts.length > 0 ? allProducts : PRODUCTS;
  const relatedProducts = pool.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="product-detail-page">
      {/* Top Breadcrumb & Back Navigation */}
      <div className="pdp-top-nav-bar">
        <div className="pdp-container pdp-breadcrumb-row">
          <button type="button" className="pdp-btn-back" onClick={onBack}>
            <span className="back-arrow">←</span> {t('backToCatalog')}
          </button>
          <div className="pdp-breadcrumbs">
            <span className="crumb-link" onClick={onBack}>{isEn ? 'Home' : 'होम'}</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-link" onClick={onBack}>{isEn ? 'Spices' : 'मसाले'}</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-link" onClick={onBack}>
              {isEn
                ? (product.category === 'blend' ? 'Blended Spices' : 'Ground Spices')
                : product.categoryLabelHindi}
            </span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">{isEn ? product.nameEnglish : product.nameHindi}</span>
          </div>
        </div>
      </div>

      {/* Main Product Showcase Grid */}
      <section className="pdp-main-section">
        <div className="pdp-container pdp-main-grid">
          {/* Left Column: Product Visuals */}
          <div className="pdp-gallery-col">
            <div className="pdp-image-stage">
              {product.tag && (
                <span className="pdp-stage-badge">{product.tag}</span>
              )}
              {discountPercent > 0 && (
                <span className="pdp-discount-badge">{discountPercent}% छूट</span>
              )}

              <div className="pdp-main-image-wrap">
                <img
                  src={product.image}
                  alt={product.nameHindi}
                  className="pdp-main-image"
                />
              </div>

              {/* Purity Guarantee Stamp */}
              <div className="pdp-purity-stamp">
                <i className="fa-solid fa-certificate"></i>
                <span>{t('purityGuarantee')}</span>
              </div>
            </div>

            {/* Quick Feature Badges Under Image */}
            <div className="pdp-trust-pills-row">
              <div className="trust-pill-item">
                <i className="fa-solid fa-leaf"></i>
                <span>{t('noAdulteration')}</span>
              </div>
              <div className="trust-pill-item">
                <i className="fa-solid fa-vial-circle-check"></i>
                <span>{t('labTested')}</span>
              </div>
              <div className="trust-pill-item">
                <i className="fa-solid fa-truck-fast"></i>
                <span>{t('fastDelivery')}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Buy Box & Details */}
          <div className="pdp-info-col">
            {/* Category & Rating */}
            <div className="pdp-meta-row">
              <span className="pdp-category-pill">{product.categoryLabelHindi}</span>
              <div className="pdp-rating-badge">
                <span className="star-icon">★</span>
                <span className="rating-value">{product.rating}</span>
                <span className="reviews-label">({product.reviewCount} {t('verifiedReviews')})</span>
              </div>
            </div>

            {/* Main Titles */}
            <h1 className="pdp-title-hindi">{isEn ? product.nameEnglish : product.nameHindi}</h1>
            <h2 className="pdp-title-english">{isEn ? '100% Pure & Authentic Spices' : '100% शुद्ध और असली पारंपरिक स्वाद'}</h2>

            {/* Short Highlight */}
            <p className="pdp-short-desc">
              {isEn
                ? 'Crafted from the finest handpicked spices, stone-ground at low temperatures to lock in natural essential oils, rich flavor, and authentic aroma.'
                : product.shortDesc}
            </p>

            {/* Price Box */}
            <div className="pdp-pricing-card">
              <div className="pdp-price-row">
                <span className="pdp-current-price">₹{totalPrice}</span>
                <span className="pdp-mrp-price">MRP ₹{totalMrp}</span>
                {totalSavings > 0 && (
                  <span className="pdp-saving-pill">
                    {isEn ? `Save ₹${totalSavings} (${discountPercent}% OFF)` : `बचत ₹${totalSavings} (${discountPercent}% छूट)`}
                  </span>
                )}
              </div>
              <p className="pdp-tax-notice">
                {t('taxNotice')}
              </p>
            </div>

            {/* Gram / Weight Variant Selector */}
            <div className="pdp-variant-selector-box">
              <div className="variant-header">
                <span className="variant-title">{t('selectVariantTitle')}</span>
                <span className="selected-weight-badge">{variant.weight} {isEn ? 'Pack' : 'पैक'}</span>
              </div>
              <div className="variant-options-grid">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.weight}
                    type="button"
                    className={`pdp-variant-btn ${idx === selectedVariantIdx ? 'selected' : ''}`}
                    onClick={() => setSelectedVariantIdx(idx)}
                  >
                    <span className="variant-weight-text">{v.weight}</span>
                    <span className="variant-price-text">₹{v.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="pdp-quantity-row">
              <span className="quantity-label">{t('quantityLabel')}</span>
              <div className="quantity-counter">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => handleQuantityChange(1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <span className="total-weight-calc">
                कुल वजन: {parseInt(variant.weight) * quantity}{variant.weight.replace(/[0-9]/g, '')}
              </span>
            </div>

            {/* Call To Action Buttons */}
            <div className="pdp-actions-row">
              <button
                type="button"
                className={`btn-pdp-cart ${addedNotice ? 'added' : ''}`}
                onClick={handleAddToCart}
              >
                <i className="fa-solid fa-cart-plus"></i>
                {addedNotice ? 'कार्ट में जोड़ा गया ✓' : 'कार्ट में जोड़ें'}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pdp-whatsapp"
                title="व्हाट्सएप पर सीधे ऑर्डर करें"
              >
                <i className="fa-brands fa-whatsapp"></i> व्हाट्सएप ऑर्डर करें
              </a>
            </div>

            {/* Trust Assurance Strip */}
            <div className="pdp-assurance-box">
              <div className="assurance-item">
                <i className="fa-solid fa-shield-halved"></i>
                <div>
                  <strong>FSSAI लाइसेंस:</strong> {product.fssaiNumber}
                </div>
              </div>
              <div className="assurance-item">
                <i className="fa-solid fa-clock-rotate-left"></i>
                <div>
                  <strong>शेल्फ लाइफ:</strong> {product.shelfLife}
                </div>
              </div>
              <div className="assurance-item">
                <i className="fa-solid fa-box-open"></i>
                <div>
                  <strong>सुरक्षित पैकिंग:</strong> 3-लेयर एयरटाइट जिपर पाउच
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section: Description, Features, Ingredients, How to Use */}
      <section className="pdp-tabs-section">
        <div className="pdp-container">
          <div className="pdp-tabs-nav">
            <button
              type="button"
              className={`pdp-tab-btn ${activeTab === 'desc' ? 'active' : ''}`}
              onClick={() => setActiveTab('desc')}
            >
              {isEn ? 'Description' : 'उत्पाद विवरण'}
            </button>
            <button
              type="button"
              className={`pdp-tab-btn ${activeTab === 'features' ? 'active' : ''}`}
              onClick={() => setActiveTab('features')}
            >
              {isEn ? 'Highlights' : 'विशेषताएं'}
            </button>
            <button
              type="button"
              className={`pdp-tab-btn ${activeTab === 'ingredients' ? 'active' : ''}`}
              onClick={() => setActiveTab('ingredients')}
            >
              {isEn ? 'Ingredients' : 'सामग्री'}
            </button>
            <button
              type="button"
              className={`pdp-tab-btn ${activeTab === 'howToUse' ? 'active' : ''}`}
              onClick={() => setActiveTab('howToUse')}
            >
              {isEn ? 'How to Use' : 'उपयोग विधि'}
            </button>
          </div>

          <div className="pdp-tab-content-card">
            {activeTab === 'desc' && (
              <div className="tab-pane">
                <h3 className="tab-pane-title">
                  {isEn ? 'Heritage of Purity & Taste' : 'परंपरा और शुद्धता की कहानी'}
                </h3>
                <p className="tab-text-large">
                  {isEn
                    ? 'Martin Masale brings you 100% natural spices sourced directly from prestigious spice farms across India. Stone ground in hygienic conditions to retain authentic flavor and natural oils.'
                    : product.fullDesc}
                </p>
                <div className="tab-quote-box">
                  <span className="quote-mark">“</span>
                  <p>
                    {isEn
                      ? 'Since 1990, Martin Masale has been committed to health, purity, and authentic Indian taste for every family.'
                      : '1990 से मार्टिन मसाले आपके परिवार के स्वास्थ्य और रसोई के स्वाद के प्रति समर्पित हैं।'}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="tab-pane">
                <h3 className="tab-pane-title">
                  {isEn ? 'Why Choose Martin Masale?' : 'मार्टिन मसाला ही क्यों चुनें?'}
                </h3>
                <ul className="features-bullet-list">
                  {isEn ? (
                    <>
                      <li><span className="check-icon">✓</span><span>100% Pure, Natural & Unadulterated</span></li>
                      <li><span className="check-icon">✓</span><span>No Artificial Colors, Starch or Preservatives</span></li>
                      <li><span className="check-icon">✓</span><span>Cold Pressed Grinding retains Natural Essential Oils</span></li>
                      <li><span className="check-icon">✓</span><span>FSSAI Certified & Rigorously Lab Tested</span></li>
                    </>
                  ) : (
                    product.features.map((feat, i) => (
                      <li key={i}>
                        <span className="check-icon">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div className="tab-pane">
                <h3 className="tab-pane-title">
                  {isEn ? '100% Pure & Natural Ingredients' : '100% शुद्ध और प्राकृतिक सामग्री'}
                </h3>
                <p className="tab-text-large">
                  {isEn ? '100% Pure Whole Spices, Sun-Dried & Stone-Ground' : product.ingredients}
                </p>
                <div className="tab-ingredient-notice">
                  <i className="fa-solid fa-leaf"></i>
                  <span>
                    {isEn
                      ? '100% Pure Vegetarian. No added artificial colors, synthetic flavors or chemical preservatives.'
                      : 'शुद्ध शाकाहारी (100% Pure Vegetarian). कोई कृत्रिम रंग, स्टार्च या प्रिजर्वेटिव नहीं मिलाया गया है।'}
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'howToUse' && (
              <div className="tab-pane">
                <h3 className="tab-pane-title">
                  {isEn ? 'Kitchen & Recipe Usage Tips' : 'रसोई में उपयोग और स्वाद बढ़ाने के सुझाव'}
                </h3>
                <p className="tab-text-large">
                  {isEn
                    ? 'Add ½ to 1 teaspoon during tempering or simmering curry to release deep color and aromatic notes.'
                    : product.howToUse}
                </p>
                <div className="recipe-tip-box">
                  <strong><i className="fa-solid fa-lightbulb"></i> {isEn ? 'Kitchen Tip:' : 'रसोई सुझाव:'}</strong>
                  <p>
                    {isEn
                      ? 'Store in a dry, cool and airtight container after opening to retain long-lasting aroma and fresh flavor.'
                      : 'मसाले की ताजगी और महक बरकरार रखने के लिए इसे खोलने के बाद किसी सूखे एयरटाइट कंटेनर में रखें।'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Customer Reviews Highlight Section */}
      <section className="pdp-reviews-section">
        <div className="pdp-container">
          <h3 className="reviews-section-heading">
            {isEn ? `Customer Reviews (${product.reviewCount}+ Buyers)` : `ग्राहक समीक्षाएं (${product.reviewCount}+ खरीदार)`}
          </h3>
          <div className="reviews-cards-row">
            <div className="review-card">
              <div className="review-stars">★★★★★</div>
              <h4 className="review-title">
                {isEn ? 'Authentic Flavor and Rich Aroma!' : 'असली स्वाद और गजब की खुशबू!'}
              </h4>
              <p className="review-body">
                {isEn
                  ? '"Completely superior to regular store spices. Pure vibrant natural color and gives an irresistible taste to daily gravies."'
                  : '"बाजार के दूसरे मसालों से बिल्कुल अलग है। इसका रंग एकदम प्राकृतिक है और खुशबू दाल-सब्जी को लाजवाब बना देती है।"'}
              </p>
              <span className="review-author">
                {isEn ? '— Rajesh Sharma (Verified Buyer, Delhi)' : '— राजेश शर्मा (प्रमाणित खरीदार, दिल्ली)'}
              </span>
            </div>
            <div className="review-card">
              <div className="review-stars">★★★★★</div>
              <h4 className="review-title">
                {isEn ? '100% Pure, Packaging is Impressive' : '100% शुद्ध, पैकिंग बहुत अच्छी है'}
              </h4>
              <p className="review-body">
                {isEn
                  ? '"Bought the 500g zipper pack. Perfect airtight packaging, ultra-clean powder with zero adulteration. Truly recommended!"'
                  : '"मैंने 500g का पैक मंगाया था। जिपर पाउच पैकिंग बहुत बढ़िया है और मसाला बहुत बारीक व साफ है। बार-बार ऑर्डर करूंगी।"'}
              </p>
              <span className="review-author">
                {isEn ? '— Sunita Verma (Verified Buyer, Lucknow)' : '— सुनीता वर्मा (प्रमाणित खरीदार, लखनऊ)'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Related Spices Section */}
      <section className="pdp-related-section">
        <div className="pdp-container">
          <div className="showcase-header-wrap">
            <div className="ornamental-line-box">
              <span className="ornament-line to-right"></span>
              <span className="ornament-diamond">❖</span>
            </div>
            <h3 className="showcase-main-heading">
              {isEn ? 'Other Popular Spices' : 'अन्य लोकप्रिय मसाले'}
            </h3>
            <div className="ornamental-line-box">
              <span className="ornament-diamond">❖</span>
              <span className="ornament-line to-left"></span>
            </div>
          </div>

          <div className="pdp-related-grid">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                className="related-item-card"
                onClick={() => onSelectProduct(rel.id)}
              >
                <div className="related-img-box">
                  <img src={rel.image} alt={isEn ? rel.nameEnglish : rel.nameHindi} className="related-img" />
                </div>
                <h4 className="related-title">{isEn ? rel.nameEnglish : rel.nameHindi}</h4>
                <div className="related-price">
                  ₹{rel.variants[0].price} <span className="related-mrp">MRP ₹{rel.variants[0].mrp}</span>
                </div>
                <button type="button" className="btn-related-view">
                  {isEn ? 'View →' : 'देखें →'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};