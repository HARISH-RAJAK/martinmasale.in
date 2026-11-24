import React from 'react';

interface TrustBadge {
  id: number;
  line1: string;
  line2: string;
  iconType: 'leaf-single' | 'mortar' | 'sprout' | 'flask' | 'truck' | 'farm-leaf';
}

const BADGES: TrustBadge[] = [
  {
    id: 1,
    line1: '100%',
    line2: 'शुद्ध मसाले',
    iconType: 'leaf-single',
  },
  {
    id: 2,
    line1: 'पारंपरिक तरीके',
    line2: 'से तैयार',
    iconType: 'mortar',
  },
  {
    id: 3,
    line1: 'बिना मिलावट के',
    line2: '100% भरोसा',
    iconType: 'sprout',
  },
  {
    id: 4,
    line1: 'लैब टेस्टेड',
    line2: 'फॉर प्यूरिटी',
    iconType: 'flask',
  },
  {
    id: 5,
    line1: '₹499 से ऊपर की',
    line2: 'खरीद पर फ्री डिलीवरी',
    iconType: 'truck',
  },
  {
    id: 6,
    line1: 'सीधे भारतीय',
    line2: 'खेतों से',
    iconType: 'farm-leaf',
  },
];

const renderIcon = (type: TrustBadge['iconType']) => {
  switch (type) {
    case 'leaf-single':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="trust-icon-svg">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6" />
        </svg>
      );
    case 'mortar':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="trust-icon-svg">
          <path d="m14 4 4.5-2" />
          <path d="m9 10 5.5-8" />
          <path d="M4 11h16a1 1 0 0 1 1 1c0 5-4.5 9-9 9s-9-4-9-9a1 1 0 0 1 1-1Z" />
          <path d="M7 21h10" />
        </svg>
      );
    case 'sprout':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="trust-icon-svg">
          <path d="M7 20h10" />
          <path d="M12 20v-8" />
          <path d="M12 12c-2.5-3.5-6-3.5-8 0 2 3.5 5.5 3.5 8 0Z" />
          <path d="M12 10c2.5-3.5 6-3.5 8 0-2 3.5-5.5 3.5-8 0Z" />
          <path d="M12 6V3" />
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="trust-icon-svg">
          <path d="M10 2v5.5L4.4 18.2A2 2 0 0 0 6.1 21h11.8a2 2 0 0 0 1.7-2.8L14 7.5V2" />
          <path d="M8.5 2h7" />
          <path d="M6.5 15h11" />
        </svg>
      );
    case 'truck':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="trust-icon-svg">
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M14 8h4.5a1 1 0 0 1 .8.4l3.2 4.3a1 1 0 0 1 .2.6v3.7a1 1 0 0 1-1 1h-2" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
          <path d="M2 10H0" />
          <path d="M1 7h-1" />
          <path d="M2 13H0" />
        </svg>
      );
    case 'farm-leaf':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="trust-icon-svg">
          <path d="M12 22V10" />
          <path d="M12 10c-3-3-6-3-8 0 2 3 5 3 8 0Z" />
          <path d="M12 7c3-3 6-3 8 0-2 3-5 3-8 0Z" />
          <circle cx="12" cy="4" r="1.5" />
        </svg>
      );
  }
};

export const FeaturesBar: React.FC = () => {
  return (
    <section className="trust-badges-ribbon" aria-label="Trust and Heritage Highlights">
      <div className="trust-badges-container">
        {BADGES.map((badge, index) => (
          <React.Fragment key={badge.id}>
            <div className="trust-badge-item">
              <div className="trust-badge-icon-circle">
                {renderIcon(badge.iconType)}
              </div>
              <div className="trust-badge-text">
                <span className="badge-text-line1">{badge.line1}</span>
                <span className="badge-text-line2">{badge.line2}</span>
              </div>
            </div>

            {/* Vertical Divider line between items */}
            {index < BADGES.length - 1 && <div className="trust-badge-divider" aria-hidden="true" />}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};
