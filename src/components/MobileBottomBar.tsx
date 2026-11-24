import React from 'react';

interface MobileBottomBarProps {
  onOpenDrawer: () => void;
  onGoHome: () => void;
  cartCount?: number;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  onOpenDrawer,
  onGoHome,
  cartCount = 2,
}) => {
  return (
    <nav className="mobile-bottom-bar" aria-label="Mobile Quick Navigation">
      {/* 1. Home Button */}
      <button
        type="button"
        className="mobile-bar-btn active"
        onClick={onGoHome}
        aria-label="Home"
      >
        <i className="fa-solid fa-house"></i>
        <span>होम</span>
      </button>

      {/* 2. All Spices / Shop */}
      <a
        href="#product-catalog"
        className="mobile-bar-btn"
        aria-label="Spices Catalog"
      >
        <i className="fa-solid fa-mortar-pestle"></i>
        <span>मसाले</span>
      </a>

      {/* 3. WhatsApp Direct Order */}
      <a
        href="https://wa.me/919876543210?text=नमस्ते%20Martin%20Masale!%20मुझे%20मसाले%20ऑर्डर%20करने%20हैं।"
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-bar-btn mobile-bar-whatsapp"
        aria-label="Order on WhatsApp"
      >
        <div className="mobile-bar-whatsapp-circle">
          <i className="fa-brands fa-whatsapp"></i>
        </div>
        <span>ऑर्डर</span>
      </a>

      {/* 4. Cart Button */}
      <a
        href="#cart"
        className="mobile-bar-btn mobile-bar-cart"
        aria-label="Shopping Cart"
      >
        <div className="mobile-cart-icon-wrap">
          <i className="fa-solid fa-bag-shopping"></i>
          {cartCount > 0 && <span className="mobile-cart-badge">{cartCount}</span>}
        </div>
        <span>कार्ट</span>
      </a>

      {/* 5. Menu Drawer Button */}
      <button
        type="button"
        className="mobile-bar-btn"
        onClick={onOpenDrawer}
        aria-label="Open Navigation Menu"
      >
        <i className="fa-solid fa-bars-staggered"></i>
        <span>मेनू</span>
      </button>
    </nav>
  );
};
