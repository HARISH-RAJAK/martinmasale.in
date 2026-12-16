import React, { useEffect, useState } from 'react';
import { apiGetBanners } from '../services/api';

export const AboutRecipeBanner: React.FC = () => {
  const [bannerImg, setBannerImg] = useState('/about-recipes-banner.jpg');
  const [bannerLink, setBannerLink] = useState('#recipes');

  useEffect(() => {
    const loadPromoBanner = async () => {
      try {
        const res = await apiGetBanners('promo');
        if (res.success && res.data && res.data.length > 0 && res.data[0].image_url) {
          setBannerImg(res.data[0].image_url);
          if (res.data[0].link_url) setBannerLink(res.data[0].link_url);
        }
      } catch {
        // Fallback to local /about-recipes-banner.jpg
      }
    };
    loadPromoBanner();
  }, []);

  return (
    <section className="about-recipe-banner-section" aria-label="About Martin Masala & Recipes">
      <div className="about-recipe-banner-container">
        <div className="banner-image-wrapper">
          <img
            src={bannerImg}
            alt="About Martin Masala™ — Good Spices. Honest Taste. | Explore Recipes"
            className="about-recipe-banner-img"
            loading="lazy"
          />

          {/* Clickable Overlay Link to Recipes */}
          <a
            href={bannerLink}
            className="banner-recipes-hotspot"
            title="Explore Recipes"
            aria-label="Explore Recipes"
          ></a>

          {/* Clickable Overlay Link to About */}
          <a
            href="#product-catalog"
            className="banner-about-hotspot"
            title="About Martin Masala™"
            aria-label="About Martin Masala™"
          ></a>
        </div>
      </div>
    </section>
  );
};
