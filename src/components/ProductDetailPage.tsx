import React, { useState, useEffect } from 'react';
import type { Product } from '../data/products';
import { PRODUCTS } from '../data/products';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onSelectProduct: (productId: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBack,
  onSelectProduct,
}) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);
  const [activeTab, setActiveTab] = useState<'desc' | 'features' | 'ingredients' | 'howToUse'>('desc');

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
    `नमस्ते Martin Masale! मुझे "${product.nameHindi} (${variant.weight})" के ${quantity} पैक ऑर्डर करने हैं। कुल कीमत: ₹${totalPrice}। कृपया डिलीवरी की जानकारी दें।`
  );
  const whatsappUrl = `https://wa.me/919876543210?text=${whatsappMessage}`;

  // Related products (other spices)
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="product-detail-page">
      {/* Top Breadcrumb & Back Navigation */}
      <div className="pdp-top-nav-bar">
        <div className="pdp-container pdp-breadcrumb-row">
          <button type="button" className="pdp-btn-back" onClick={onBack}>
            <span className="back-arrow">←</span> वापस सभी उत्पाद
          </button>
          <div className="pdp-breadcrumbs">
            <span className="crumb-link" onClick={onBack}>होम</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-link" onClick={onBack}>मसाले</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-link" onClick={onBack}>{product.categoryLabelHindi}</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">{product.nameHindi}</span>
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
                <span>100% शुद्ध व प्राकृतिक</span>
              </div>
            </div>

            {/* Quick Feature Badges Under Image */}
            <div className="pdp-trust-pills-row">
              <div className="trust-pill-item">
                <i className="fa-solid fa-leaf"></i>
                <span>कोई मिलावट नहीं</span>
              </div>
              <div className="trust-pill-item">
                <i className="fa-solid fa-vial-circle-check"></i>
                <span>लैब टेस्टेड</span>
              </div>
              <div className="trust-pill-item">
                <i className="fa-solid fa-truck-fast"></i>
                <span>तेज़ डिलीवरी</span>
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
                <span className="reviews-label">({product.reviewCount} प्रमाणित समीक्षाएं)</span>
              </div>
            </div>

            {/* Main Titles */}
            <h1 className="pdp-title-hindi">{product.nameHindi}</h1>
            <h2 className="pdp-title-english">{product.nameEnglish}</h2>

            {/* Short Highlight */}
            <p className="pdp-short-desc">{product.shortDesc}</p>

            {/* Price Box */}
            <div className="pdp-pricing-card">
              <div className="pdp-price-row">
                <span className="pdp-current-price">₹{totalPrice}</span>
                <span className="pdp-mrp-price">MRP ₹{totalMrp}</span>
                {totalSavings > 0 && (
                  <span className="pdp-saving-pill">बचत ₹{totalSavings} ({discountPercent}% OFF)</span>
                )}
              </div>
              <p className="pdp-tax-notice">
                सभी कर सहित (Inclusive of all taxes) • <span className="pdp-stock-status">✓ स्टॉक में उपलब्ध</span>
              </p>
            </div>

            {/* Gram / Weight Variant Selector */}
            <div className="pdp-variant-selector-box">
              <div className="variant-header">
                <span className="variant-title">वजन (Gram / Weight) चुनें:</span>
                <span className="selected-weight-badge">{variant.weight} पैक</span>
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
              <span className="quantity-label">मात्रा (Quantity):</span>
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
              उत्पाद विवरण (Description)
            </button>
            <button
              type="button"
              className={`pdp-tab-btn ${activeTab === 'features' ? 'active' : ''}`}
              onClick={() => setActiveTab('features')}
            >
              विशेषताएं (Highlights)
            </button>
            <button
              type="button"
              className={`pdp-tab-btn ${activeTab === 'ingredients' ? 'active' : ''}`}
              onClick={() => setActiveTab('ingredients')}
            >
              सामग्री (Ingredients)
            </button>
            <button
              type="button"
              className={`pdp-tab-btn ${activeTab === 'howToUse' ? 'active' : ''}`}
              onClick={() => setActiveTab('howToUse')}
            >
              उपयोग विधि (How to Use)
            </button>
          </div>

          <div className="pdp-tab-content-card">
            {activeTab === 'desc' && (
              <div className="tab-pane">
                <h3 className="tab-pane-title">परंपरा और शुद्धता की कहानी</h3>
                <p className="tab-text-large">{product.fullDesc}</p>
                <div className="tab-quote-box">
                  <span className="quote-mark">“</span>
                  <p>1990 से मार्टिन मसाले आपके परिवार के स्वास्थ्य और रसोई के स्वाद के प्रति समर्पित हैं।</p>
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="tab-pane">
                <h3 className="tab-pane-title">मार्टिन मसाला ही क्यों चुनें?</h3>
                <ul className="features-bullet-list">
                  {product.features.map((feat, i) => (
                    <li key={i}>
                      <span className="check-icon">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div className="tab-pane">
                <h3 className="tab-pane-title">100% शुद्ध और प्राकृतिक सामग्री</h3>
                <p className="tab-text-large">{product.ingredients}</p>
                <div className="tab-ingredient-notice">
                  <i className="fa-solid fa-leaf"></i>
                  <span>शुद्ध शाकाहारी (100% Pure Vegetarian). कोई कृत्रिम रंग, स्टार्च या प्रिजर्वेटिव नहीं मिलाया गया है।</span>
                </div>
              </div>
            )}

            {activeTab === 'howToUse' && (
              <div className="tab-pane">
                <h3 className="tab-pane-title">रसोई में उपयोग और स्वाद बढ़ाने के सुझाव</h3>
                <p className="tab-text-large">{product.howToUse}</p>
                <div className="recipe-tip-box">
                  <strong><i className="fa-solid fa-lightbulb"></i> रसोई सुझाव:</strong>
                  <p>मसाले की ताजगी और महक बरकरार रखने के लिए इसे खोलने के बाद किसी सूखे एयरटाइट कंटेनर में रखें।</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Customer Reviews Highlight Section */}
      <section className="pdp-reviews-section">
        <div className="pdp-container">
          <h3 className="reviews-section-heading">ग्राहक समीक्षाएं ({product.reviewCount}+ खरीदार)</h3>
          <div className="reviews-cards-row">
            <div className="review-card">
              <div className="review-stars">★★★★★</div>
              <h4 className="review-title">असली स्वाद और गजब की खुशबू!</h4>
              <p className="review-body">
                "बाजार के दूसरे मसालों से बिल्कुल अलग है। इसका रंग एकदम प्राकृतिक है और खुशबू दाल-सब्जी को लाजवाब बना देती है।"
              </p>
              <span className="review-author">— राजेश शर्मा (प्रमाणित खरीदार, दिल्ली)</span>
            </div>
            <div className="review-card">
              <div className="review-stars">★★★★★</div>
              <h4 className="review-title">100% शुद्ध, पैकिंग बहुत अच्छी है</h4>
              <p className="review-body">
                "मैंने 500g का पैक मंगाया था। जिपर पाउच पैकिंग बहुत बढ़िया है और मसाला बहुत बारीक व साफ है। बार-बार ऑर्डर करूंगी।"
              </p>
              <span className="review-author">— सुनीता वर्मा (प्रमाणित खरीदार, लखनऊ)</span>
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
            <h3 className="showcase-main-heading">अन्य लोकप्रिय मसाले</h3>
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
                  <img src={rel.image} alt={rel.nameHindi} className="related-img" />
                </div>
                <h4 className="related-title">{rel.nameHindi}</h4>
                <div className="related-price">
                  ₹{rel.variants[0].price} <span className="related-mrp">MRP ₹{rel.variants[0].mrp}</span>
                </div>
                <button type="button" className="btn-related-view">
                  देखें →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};