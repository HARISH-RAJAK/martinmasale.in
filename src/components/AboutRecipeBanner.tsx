import React from 'react';

export const AboutRecipeBanner: React.FC = () => {
  return (
    <section className="about-recipe-banner-section" aria-label="About Martin Masale & Recipes">
      <div className="about-recipe-banner-container">
        <div className="banner-image-wrapper">
          <img
            src="/about-recipes-banner.jpg"
            alt="About Martin Masale - परंपरा से स्वाद तक | स्वादिष्ट रेसिपी"
            className="about-recipe-banner-img"
          />

          {/* Clickable Overlay Link to Recipes */}
          <a
            href="#recipes"
            className="banner-recipes-hotspot"
            title="Explore Recipes - स्वादिष्ट रेसिपी देखें"
            aria-label="Explore Recipes"
          ></a>

          {/* Clickable Overlay Link to About */}
          <a
            href="#about"
            className="banner-about-hotspot"
            title="About Martin Masale - परंपरा से स्वाद तक"
            aria-label="About Martin Masale"
          ></a>
        </div>
      </div>
    </section>
  );
};
