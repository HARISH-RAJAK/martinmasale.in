import React, { useRef, useState } from 'react';

interface StripItem {
  id: number;
  title: string;
}

const SPICE_ITEMS: StripItem[] = [
  { id: 1, title: 'कश्मीरी लाल मिर्च पाउडर' },
  { id: 2, title: 'सुगंधित धनिया पाउडर' },
  { id: 3, title: 'शाही गरम मसाला' },
  { id: 4, title: 'शुद्ध सेलम हल्दी पाउडर' },
  { id: 5, title: 'किचन किंग मसाला' },
  { id: 6, title: 'स्वादिष्ट सब्जी मसाला' },
  { id: 7, title: 'स्पेशल मीट मसाला' },
  { id: 8, title: 'भुना जीरा पाउडर' },
  { id: 9, title: 'कश्मीरी लाल मिर्च (स्पेशल)' },
  { id: 10, title: 'सुगंधित धनिया (प्रीमियम)' },
  { id: 11, title: 'शाही गरम मसाला (शाही दावत)' },
  { id: 12, title: 'शुद्ध सेलम हल्दी (आरोग्य)' },
  { id: 13, title: 'किचन किंग (होटल जैसा स्वाद)' },
  { id: 14, title: 'सब्जी मसाला (जादुई तड़का)' },
  { id: 15, title: 'मीट मसाला (ढाबा स्टाइल)' },
  { id: 16, title: 'जीरा पाउडर (रायता व छाछ)' },
];

const StripCard: React.FC<{ item: StripItem }> = ({ item }) => {
  const [imgError, setImgError] = useState(false);
  const [extIndex, setExtIndex] = useState(0);

  const candidateExtensions = ['jpeg', 'jpg', 'png', 'webp'];

  const handleImgError = () => {
    if (extIndex + 1 < candidateExtensions.length) {
      setExtIndex((prev) => prev + 1);
    } else {
      setImgError(true);
    }
  };

  const imageSrc = `/studentScreens/${item.id}.${candidateExtensions[extIndex]}`;

  return (
    <div className="spice-strip-item" title={item.title}>
      {!imgError ? (
        <img
          src={imageSrc}
          alt={item.title}
          className="spice-strip-img"
          loading={item.id <= 6 ? 'eager' : 'lazy'}
          onError={handleImgError}
        />
      ) : (
        <div className="spice-strip-fallback">
          <i className="fa-solid fa-pepper-hot"></i>
          <h4>{item.title}</h4>
          <span>studentScreens/{item.id}.jpeg</span>
        </div>
      )}
    </div>
  );
};

export const PhoneShowcase: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section className="spice-strip-section" aria-label="Martin Masale Strip Gallery">
      <div className="spice-strip-header-container">
        {/* Section Header */}
        <div className="showcase-header-wrap">
          <div className="ornamental-line-box">
            <span className="ornament-line to-right"></span>
            <span className="ornament-diamond">❖</span>
          </div>

          <div className="showcase-title-box">
            <span className="showcase-eyebrow">मार्टिन मसाले विशेष संग्रह</span>
            <h2 className="showcase-main-heading">100% शुद्ध मसाले गैलरी</h2>
          </div>

          <div className="ornamental-line-box">
            <span className="ornament-diamond">❖</span>
            <span className="ornament-line to-left"></span>
          </div>
        </div>

        <p className="showcase-subheading">
          सभी पैकेट्स एक साथ — जिस मसाले पर कर्सर ले जाएंगे वह ऊपर उठेगा (बाएँ-दाएँ स्क्रॉल करें ↔)
        </p>

        {/* Scroll Control Arrows */}
        <div className="phone-scroll-arrows">
          <button
            type="button"
            onClick={scrollLeft}
            className="btn-phone-arrow"
            aria-label="Scroll left"
            title="बाएँ स्क्रॉल करें"
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <span className="scroll-hint-label">हॉरिजॉन्टल स्क्रॉल करें ↔</span>
          <button
            type="button"
            onClick={scrollRight}
            className="btn-phone-arrow"
            aria-label="Scroll right"
            title="दाएँ स्क्रॉल करें"
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>

      {/* Seamless Edge-to-Edge Horizontal Strip (No gaps, no phone frames) */}
      <div ref={scrollContainerRef} className="spice-strip-viewport">
        <div className="spice-strip-track">
          {SPICE_ITEMS.map((item) => (
            <StripCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
