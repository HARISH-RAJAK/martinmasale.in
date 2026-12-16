import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();
  const isEn = language === 'en';

  return (
    <footer className="site-footer" aria-label="Site Footer">
      {/* Top Heritage Ribbon */}
      <div className="footer-top-strip">
        <div className="footer-container footer-strip-content">
          <div className="strip-item">
            <i className="fa-solid fa-leaf"></i>
            <span>{t('footerStrip1')}</span>
          </div>
          <span className="strip-divider">❖</span>
          <div className="strip-item">
            <i className="fa-solid fa-shield-halved"></i>
            <span>{t('footerStrip2')}</span>
          </div>
          <span className="strip-divider">❖</span>
          <div className="strip-item">
            <i className="fa-solid fa-truck-fast"></i>
            <span>{t('footerStrip3')}</span>
          </div>
          <span className="strip-divider">❖</span>
          <div className="strip-item">
            <i className="fa-solid fa-award"></i>
            <span>{t('footerStrip4')}</span>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="footer-main-section">
        <div className="footer-container footer-grid">
          {/* Column 1: Brand & Official White Logo */}
          <div className="footer-col footer-col-brand">
            <div className="footer-logo-wrap" title="Martin Masala™">
              <a href="#" className="footer-brand-logo-link">
                <img src="/logo-white.png" alt="Martin Masala™ Logo" className="footer-logo-img" />
              </a>
            </div>

            <p className="footer-brand-desc">
              {t('footerBrandDesc')}
            </p>

            {/* Social Media Links */}
            <div className="footer-social-wrap">
              <span className="social-label">{t('footerSocialLabel')}</span>
              <div className="social-icons-row">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn whatsapp"
                  title="WhatsApp"
                  aria-label="WhatsApp"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn instagram"
                  title="Instagram"
                  aria-label="Instagram"
                >
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn facebook"
                  title="Facebook"
                  aria-label="Facebook"
                >
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn youtube"
                  title="YouTube"
                  aria-label="YouTube"
                >
                  <i className="fa-brands fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links / Categories */}
          <div className="footer-col">
            <h4 className="footer-col-title">
              <span>{t('footerColSpices')}</span>
              <span className="title-underline"></span>
            </h4>
            <ul className="footer-links-list">
              <li><a href="#product/red-chilli-powder">{isEn ? 'Organic Red Chilli Powder' : 'ऑर्गेनिक लाल मिर्च पाउडर'}</a></li>
              <li><a href="#product/turmeric-powder">{isEn ? 'Organic Turmeric Powder' : 'ऑर्गेनिक हल्दी पाउडर'}</a></li>
              <li><a href="#product/coriander-powder">{isEn ? 'Organic Coriander (Dhania) Powder' : 'ऑर्गेनिक धनिया पाउडर'}</a></li>
              <li><a href="#product/ginger-powder">{isEn ? 'Organic Ginger (Sonth) Powder' : 'ऑर्गेनिक अदरक (सोंठ) पाउडर'}</a></li>
              <li><a href="#product/amchur-powder">{isEn ? 'Organic Mango (Amchur) Powder' : 'ऑर्गेनिक आमचूर (मैंगो) पाउडर'}</a></li>
            </ul>
          </div>

          {/* Column 3: Customer Care & Policies */}
          <div className="footer-col">
            <h4 className="footer-col-title">
              <span>{t('footerColPolicies')}</span>
              <span className="title-underline"></span>
            </h4>
            <ul className="footer-links-list">
              <li><a href="#about">{isEn ? 'Our Story (About Us)' : 'हमारी कहानी (About Us)'}</a></li>
              <li><a href="#recipes">{isEn ? 'Healthy Recipes' : 'स्वादिष्ट रेसिपी (Recipes)'}</a></li>
              <li><a href="#bulk">{isEn ? 'B2B & Wholesale Orders' : 'थोक व्यापार (B2B Orders)'}</a></li>
              <li><a href="#shipping">{isEn ? 'Shipping & Delivery Policy' : 'शिपिंग व डिलीवरी नीति'}</a></li>
              <li><a href="#returns">{isEn ? 'Returns & Refunds' : 'रिटर्न एवं रिफंड'}</a></li>
              <li><a href="#privacy">{isEn ? 'Privacy Policy' : 'गोपनीयता नीति (Privacy Policy)'}</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="footer-col footer-col-contact">
            <h4 className="footer-col-title">
              <span>{t('footerColContact')}</span>
              <span className="title-underline"></span>
            </h4>

            <div className="footer-contact-items">
              {/* Phone */}
              <a href="tel:+919876543210" className="contact-item-link" title="Call Us">
                <div className="contact-icon-box">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="contact-item-text">
                  <span className="contact-sub-label">{t('footerCustomerCare')}</span>
                  <span className="contact-value">+91 98765 43210</span>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item-link"
                title="WhatsApp Us"
              >
                <div className="contact-icon-box" style={{ background: 'rgba(37, 211, 102, 0.15)', borderColor: '#25D366' }}>
                  <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }}></i>
                </div>
                <div className="contact-item-text">
                  <span className="contact-sub-label">{t('footerWhatsAppUs')}</span>
                  <span className="contact-value">+91 98765 43210</span>
                </div>
              </a>

              {/* Email */}
              <a href="mailto:care@martinmasale.com" className="contact-item-link" title="Email Us">
                <div className="contact-icon-box">
                  <i className="fa-regular fa-envelope"></i>
                </div>
                <div className="contact-item-text">
                  <span className="contact-sub-label">{t('footerEmailUs')}</span>
                  <span className="contact-value">care@martinmasale.com</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Credit Strip */}
      <div className="footer-bottom-bar">
        <div className="footer-container footer-bottom-content">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Martin Masala™. {isEn ? 'All Rights Reserved.' : 'सर्वाधिकार सुरक्षित।'}
          </p>

          <div className="made-by-box">
            <span>{t('footerMadeBy')}</span>
            <a
              href="https://clickncult.com"
              target="_blank"
              rel="noopener noreferrer"
              className="clickncult-link"
              title="ClicknCult"
            >
              clickncult.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
