import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer" aria-label="Site Footer">
      {/* Top Heritage Ribbon */}
      <div className="footer-top-strip">
        <div className="footer-container footer-strip-content">
          <div className="strip-item">
            <i className="fa-solid fa-leaf"></i>
            <span>100% प्राकृतिक व शुद्ध</span>
          </div>
          <span className="strip-divider">❖</span>
          <div className="strip-item">
            <i className="fa-solid fa-shield-halved"></i>
            <span>FSSAI लाइसेंस प्रमाणित</span>
          </div>
          <span className="strip-divider">❖</span>
          <div className="strip-item">
            <i className="fa-solid fa-truck-fast"></i>
            <span>अखिल भारतीय सुरक्षित डिलीवरी</span>
          </div>
          <span className="strip-divider">❖</span>
          <div className="strip-item">
            <i className="fa-solid fa-award"></i>
            <span>विश्वसनीयता 1990 से</span>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="footer-main-section">
        <div className="footer-container footer-grid">
          {/* Column 1: Brand & Logo Placeholder */}
          <div className="footer-col footer-col-brand">
            {/* Brand Logo with official logo.png */}
            <div className="footer-logo-wrap" title="मार्टिन मसाले - Martin Masale">
              <a href="#" className="footer-brand-logo-link">
                <img src="/logo.png" alt="Martin Masale Logo" className="footer-logo-img" />
                <div className="footer-brand-text">
                  <span className="footer-brand-title">Martin Masale</span>
                  <span className="footer-brand-subtitle">शुद्धता व स्वाद की विरासत</span>
                </div>
              </a>
            </div>

            <p className="footer-brand-desc">
              1990 से हम एक ही वादा निभा रहे हैं — चुनिंदा खेतों से लाए गए असली मसाले, पारंपरिक पिसाई और आपके परिवार की सेहत का भरोसा।
            </p>

            {/* Social Media Links */}
            <div className="footer-social-wrap">
              <span className="social-label">हमसे जुड़ें:</span>
              <div className="social-icons-row">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn whatsapp"
                  title="WhatsApp पर चैट करें"
                  aria-label="WhatsApp"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn instagram"
                  title="Instagram पर फॉलो करें"
                  aria-label="Instagram"
                >
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn facebook"
                  title="Facebook पर जुड़ें"
                  aria-label="Facebook"
                >
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn youtube"
                  title="YouTube पर रेसिपी देखें"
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
              <span>हमारे मसाले</span>
              <span className="title-underline"></span>
            </h4>
            <ul className="footer-links-list">
              <li><a href="#product/lal-mirch-powder">कश्मीरी लाल मिर्च पाउडर</a></li>
              <li><a href="#product/dhaniya-powder">सुगंधित धनिया पाउडर</a></li>
              <li><a href="#product/haldi-powder">शुद्ध सेलम हल्दी पाउडर</a></li>
              <li><a href="#product/garam-masala">शाही गरम मसाला</a></li>
              <li><a href="#product/kitchen-king-masala">किचन किंग मसाला</a></li>
              <li><a href="#product/meat-masala">स्पेशल मीट मसाला</a></li>
            </ul>
          </div>

          {/* Column 3: Customer Care & Policies */}
          <div className="footer-col">
            <h4 className="footer-col-title">
              <span>सहायता एवं नीतियां</span>
              <span className="title-underline"></span>
            </h4>
            <ul className="footer-links-list">
              <li><a href="#about">हमारी विरासत (About Us)</a></li>
              <li><a href="#recipes">स्वादिष्ट रेसिपी (Recipes)</a></li>
              <li><a href="#bulk">थोक व्यापार (B2B Orders)</a></li>
              <li><a href="#shipping">शिपिंग व डिलीवरी नीति</a></li>
              <li><a href="#returns">रिटर्न एवं रिफंड</a></li>
              <li><a href="#privacy">गोपनीयता नीति (Privacy Policy)</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="footer-col footer-col-contact">
            <h4 className="footer-col-title">
              <span>संपर्क सूत्र</span>
              <span className="title-underline"></span>
            </h4>

            <div className="footer-contact-items">
              {/* Phone */}
              <a href="tel:+919876543210" className="contact-item-link" title="कॉल करें">
                <div className="contact-icon-box">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="contact-item-text">
                  <span className="contact-sub-label">ग्राहक सेवा:</span>
                  <span className="contact-value">+91 98765 43210</span>
                </div>
              </a>

              {/* WhatsApp */}
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="contact-item-link" title="WhatsApp करें">
                <div className="contact-icon-box whatsapp">
                  <i className="fa-brands fa-whatsapp"></i>
                </div>
                <div className="contact-item-text">
                  <span className="contact-sub-label">व्हाट्सएप ऑर्डर:</span>
                  <span className="contact-value">+91 91234 56789</span>
                </div>
              </a>

              {/* Email */}
              <a href="mailto:contact@martinmasale.com" className="contact-item-link" title="ईमेल भेजें">
                <div className="contact-icon-box">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="contact-item-text">
                  <span className="contact-sub-label">ईमेल:</span>
                  <span className="contact-value">contact@martinmasale.com</span>
                </div>
              </a>

              {/* Address */}
              <div className="contact-address-box">
                <i className="fa-solid fa-location-dot"></i>
                <span>मार्टिन मसाले प्राइवेट लिमिटेड, पुरानी दिल्ली - 110006, भारत</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Made By clickncult */}
      <div className="footer-bottom-bar">
        <div className="footer-container footer-bottom-content">
          <p className="copyright-text">
            © {new Date().getFullYear()} मार्टिन मसाले (Martin Masale). सर्वाधिकार सुरक्षित।
          </p>

          <div className="made-by-box">
            <span>Made by </span>
            <a
              href="https://clickncult.com"
              target="_blank"
              rel="noopener noreferrer"
              className="clickncult-link"
              title="ClicknCult - Website & Digital Solutions"
            >
              clickncult.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};