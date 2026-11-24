import React, { useState, useEffect, useRef, useCallback } from 'react';
import { apiGetBanners } from '../services/api';

interface SlideData {
  id: number;
  image: string;
  mobileImage?: string;
  title: string;
  link: string;
}

const BASE_SLIDES: SlideData[] = [
  {
    id: 1,
    image: '/1.png',
    mobileImage: '/mobile-1.png',
    title: 'Martin Masale Banner 1',
    link: '#banner-1',
  },
  {
    id: 2,
    image: '/2.png',
    mobileImage: '/mobile-2.png',
    title: 'Martin Masale Banner 2',
    link: '#banner-2',
  },
  {
    id: 3,
    image: '/1.png',
    mobileImage: '/mobile-3.png',
    title: 'Martin Masale Banner 3',
    link: '#banner-3',
  },
];

export const HeroSlider: React.FC = () => {
  const [slides, setSlides] = useState<SlideData[]>(BASE_SLIDES);
  const [currentIndex, setCurrentIndex] = useState(0);

  const touchStartXRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);

  const totalSlides = slides.length;
  const slideInterval = 4500; // 4.5 seconds

  // Fetch dynamic banners from backend, fallback to local
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await apiGetBanners('hero');
        if (res.success && res.data && res.data.length > 0) {
          const mapped = res.data.map((b: any, idx: number) => ({
            id: b.id,
            image: b.image_url,
            mobileImage: b.mobile_image_url || `/mobile-${(idx % 3) + 1}.png`,
            title: b.title,
            link: b.link_url || '#',
          }));
          setSlides(mapped);
          return;
        }
      } catch {
        // Fallback
      }

      setSlides(BASE_SLIDES);
    };

    fetchBanners();
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Autoplay Effect
  useEffect(() => {
    if (totalSlides <= 1) return;

    const timer = setInterval(() => {
      if (!isHoveredRef.current) {
        nextSlide();
      }
    }, slideInterval);

    return () => clearInterval(timer);
  }, [totalSlides, nextSlide]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Mobile Touch Swipe Handlers (Right to Left / Left to Right)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartXRef.current - touchEndX;
    const threshold = 45;

    // Swiped left -> Next slide (right to left)
    if (diff > threshold) {
      nextSlide();
    } else if (diff < -threshold) {
      prevSlide();
    }
  };

  // Calculate percentage offset for track translation
  const trackWidthPercentage = totalSlides * 100;
  const slideWidthPercentage = 100 / totalSlides;
  const translateOffset = currentIndex * slideWidthPercentage;

  return (
    <section className="hero-slider-section" aria-label="Featured Spices Carousel">
      <div
        className="slider-viewport"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="slider-track"
          style={{
            width: `${trackWidthPercentage}%`,
            transform: `translateX(-${translateOffset}%)`,
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="slider-slide"
              style={{
                width: `${slideWidthPercentage}%`,
                flex: `0 0 ${slideWidthPercentage}%`,
              }}
            >
              <a href={slide.link} className="slide-link">
                <picture className="slide-picture">
                  {slide.mobileImage && (
                    <source media="(max-width: 768px)" srcSet={slide.mobileImage} />
                  )}
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="slide-image"
                    loading={currentIndex === 0 ? 'eager' : 'lazy'}
                  />
                </picture>
              </a>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        {totalSlides > 1 && (
          <>
            <button
              className="slider-arrow prev"
              onClick={prevSlide}
              aria-label="Previous Slide"
            >
              <i className="fa-solid fa-angle-left"></i>
            </button>
            <button
              className="slider-arrow next"
              onClick={nextSlide}
              aria-label="Next Slide"
            >
              <i className="fa-solid fa-angle-right"></i>
            </button>
          </>
        )}

        {/* Slide Indicator Dots (Clean, no badge or number) */}
        {totalSlides > 1 && (
          <div className="slider-dots">
            {slides.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(i)}
                aria-label={`Slide ${i + 1}`}
              ></span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
