import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'hi' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: (lang: Language) => void;
  t: (key: string, fallback?: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  hi: {
    // Top Announcement Bar
    topAnnouncement: 'मार्टिन मसाला™ - गुड स्पाइसेस. ऑनेस्ट टेस्ट. | ₹499 से अधिक के ऑर्डर पर मुफ्त डिलीवरी!',
    topBadge: '100% ऑर्गेनिक',
    storeLocator: 'स्टोर लोकेटर',
    trackOrder: 'ट्रैक ऑर्डर',
    helpline: 'हेल्पलाइन: 1800-MARTIN',

    // Navbar
    brandTitle: 'Martin Masala™',
    brandSubtitle: 'Good Spices. Honest Taste.',
    navHome: 'होम',
    navGroundSpices: 'ऑर्गेनिक मसाले',
    navBlendedSpices: 'स्पेशल पाउडर',
    navWholeSpices: 'सभी उत्पाद',
    wishlist: 'मेरी पसंद',
    cart: 'शॉपिंग कार्ट',
    account: 'मेरा खाता',
    contact: 'संपर्क करें',

    // Dropdown Items
    haldiPowder: 'ऑर्गेनिक हल्दी पाउडर',
    mirchPowder: 'ऑर्गेनिक लाल मिर्च पाउडर',
    dhaniyaPowder: 'ऑर्गेनिक धनिया पाउडर',
    gingerPowder: 'ऑर्गेनिक अदरक (सोंठ) पाउडर',
    amchurPowder: 'ऑर्गेनिक आमचूर (मैंगो) पाउडर',

    // Trust Ribbon (Features)
    feature1Line1: '100%',
    feature1Line2: 'ऑर्गेनिक व शुद्ध',
    feature2Line1: 'रोग प्रतिरोधक क्षमता',
    feature2Line2: 'बढ़ाता है',
    feature3Line1: 'बिना मिलावट के',
    feature3Line2: '100% शाकाहारी',
    feature4Line1: 'पाचन तंत्र में',
    feature4Line2: 'सहायक',
    feature5Line1: '₹499 से ऊपर',
    feature5Line2: 'फ्री डिलीवरी',
    feature6Line1: 'सीधे भारतीय',
    feature6Line2: 'खेतों से',

    // Categories
    categoriesHeading: 'मार्टिन मसाला श्रेणियां',
    catMirch: 'लाल मिर्च पाउडर',
    catDhaniya: 'धनिया पाउडर',
    catHaldi: 'हल्दी पाउडर',
    catGinger: 'अदरक (सोंठ) पाउडर',
    catAmchur: 'आमचूर पाउडर',
    catViewAll: 'सभी देखें',

    // Product Showcase Grid
    showcaseEyebrow: 'GOOD SPICES. HONEST TASTE.',
    showcaseHeading: 'मार्टिन ऑर्गेनिक मसाले',
    showcaseSubheading: 'चुनिंदा भारतीय खेतों से सीधे आपके घर तक — बिना किसी कृत्रिम रंग या प्रिजर्वेटिव के 100% शुद्ध मसाले।',
    filterAll: 'सभी मसाले',
    filterGround: 'रोज़मर्रा के मसाले',
    filterBlend: 'स्पेशल पाउडर',
    selectWeight: 'वजन चुनें:',
    addToCart: 'जोड़ें',
    viewDetails: 'विवरण देखें →',
    badgeBest: 'लोकप्रिय',
    badgeDiscountOff: 'छूट',

    // Gallery Strip
    galleryEyebrow: 'मार्टिन मसाला™ विशेष संग्रह',
    galleryHeading: '100% शुद्ध मसाले गैलरी',
    gallerySubheading: 'सभी पैकेट्स एक साथ — जिस मसाले पर कर्सर ले जाएंगे वह ऊपर उठेगा (बाएँ-दाएँ स्क्रॉल करें ↔)',
    scrollHint: 'हॉरिजॉन्टल स्क्रॉल करें ↔',

    // Product Detail Page
    backToCatalog: 'वापस सभी उत्पाद',
    purityGuarantee: '100% शुद्ध व शाकाहारी',
    noAdulteration: 'कोई कृत्रिम रंग नहीं',
    labTested: 'कोई प्रिजर्वेटिव नहीं',
    fastDelivery: 'जिप-पैक ताजगी',
    verifiedReviews: 'प्रमाणित समीक्षाएं',
    taxNotice: 'सभी कर सहित (Inclusive of all taxes) • स्टॉक में उपलब्ध',
    selectVariantTitle: 'वजन / पैक का आकार चुनें:',
    quantityLabel: 'मात्रा:',
    totalPriceLabel: 'कुल कीमत:',
    btnAddToCart: 'कार्ट में जोड़ें',
    btnAddedNotice: '✓ कार्ट में जोड़ा गया!',
    btnOrderWhatsApp: 'WhatsApp पर ऑर्डर करें',
    tabDesc: 'विवरण',
    tabFeatures: 'विशेषताएं',
    tabIngredients: 'सामग्री',
    tabHowToUse: 'उपयोग विधि',
    customerReviewsTitle: 'ग्राहक समीक्षाएं',
    relatedProductsTitle: 'आपको यह भी पसंद आ सकता है',

    // Footer
    footerStrip1: '100% ऑर्गेनिक व शुद्ध',
    footerStrip2: '100% शाकाहारी (Veg)',
    footerStrip3: 'अखिल भारतीय सुरक्षित डिलीवरी',
    footerStrip4: 'विश्वसनीय गुणवत्ता गारंटी',
    footerBrandDesc: 'मार्टिन मसाला™ (Good Spices. Honest Taste.) — चुनिंदा खेतों से लाए गए 100% शुद्ध ऑर्गेनिक मसाले, बिना किसी कृत्रिम रंग या मिलावट के।',
    footerSocialLabel: 'हमसे जुड़ें:',
    footerColSpices: 'हमारे मसाले',
    footerColPolicies: 'सहायता एवं नीतियां',
    footerColContact: 'संपर्क सूत्र',
    footerCustomerCare: 'ग्राहक सेवा:',
    footerWhatsAppUs: 'व्हाट्सएप सपोर्ट:',
    footerEmailUs: 'ईमेल संपर्क:',
    footerMadeBy: 'डिज़ाइन व विकसित',

    // Bottom Navigation Bar
    bottomHome: 'होम',
    bottomSpices: 'मसाले',
    bottomOrder: 'ऑर्डर',
    bottomCart: 'कार्ट',
    bottomMenu: 'मेनू',
  },
  en: {
    // Top Announcement Bar
    topAnnouncement: 'Martin Masala™ — Good Spices. Honest Taste. | Free Delivery on Orders Above ₹499!',
    topBadge: '100% Organic',
    storeLocator: 'Store Locator',
    trackOrder: 'Track Order',
    helpline: 'Helpline: 1800-MARTIN',

    // Navbar
    brandTitle: 'Martin Masala™',
    brandSubtitle: 'Good Spices. Honest Taste.',
    navHome: 'Home',
    navGroundSpices: 'Organic Spices',
    navBlendedSpices: 'Specialty Powders',
    navWholeSpices: 'All Products',
    wishlist: 'Wishlist',
    cart: 'Shopping Cart',
    account: 'My Account',
    contact: 'Contact Us',

    // Dropdown Items
    haldiPowder: 'Organic Turmeric Powder',
    mirchPowder: 'Organic Red Chilli Powder',
    dhaniyaPowder: 'Organic Coriander (Dhania) Powder',
    gingerPowder: 'Organic Ginger (Sonth) Powder',
    amchurPowder: 'Organic Mango (Amchur) Powder',

    // Trust Ribbon (Features)
    feature1Line1: '100%',
    feature1Line2: 'Pure & Organic',
    feature2Line1: 'Boosts',
    feature2Line2: 'Immunity',
    feature3Line1: 'Zero Fillers',
    feature3Line2: '100% Veg',
    feature4Line1: 'Supports',
    feature4Line2: 'Digestion',
    feature5Line1: 'Orders > ₹499',
    feature5Line2: 'Free Shipping',
    feature6Line1: 'Direct From',
    feature6Line2: 'Indian Farms',

    // Categories
    categoriesHeading: 'Shop By Category',
    catMirch: 'Red Chilli Powder',
    catDhaniya: 'Coriander Powder',
    catHaldi: 'Turmeric Powder',
    catGinger: 'Ginger (Sonth)',
    catAmchur: 'Mango (Amchur)',
    catViewAll: 'View All',

    // Product Showcase Grid
    showcaseEyebrow: 'GOOD SPICES. HONEST TASTE.',
    showcaseHeading: 'Martin Organic Spices',
    showcaseSubheading: 'Carefully selected and stone-ground to deliver rich colour, bold aroma, and honest taste — with no added colour or preservatives.',
    filterAll: 'All Spices',
    filterGround: 'Everyday Essentials',
    filterBlend: 'Specialty Powders',
    selectWeight: 'Weight:',
    addToCart: 'Add',
    viewDetails: 'Details →',
    badgeBest: '100% Pure',
    badgeDiscountOff: 'OFF',

    // Gallery Strip
    galleryEyebrow: 'Martin Masala™ Special Collection',
    galleryHeading: '100% Pure Spices Gallery',
    gallerySubheading: 'Explore all packs at a glance — hover to highlight (scroll horizontally ↔)',
    scrollHint: 'Scroll Horizontally ↔',

    // Product Detail Page
    backToCatalog: '← Back to All Products',
    purityGuarantee: '100% Pure & 100% Veg',
    noAdulteration: 'No Added Colour',
    labTested: 'No Preservatives',
    fastDelivery: 'Zip-Lock Fresh Pack',
    verifiedReviews: 'verified customer reviews',
    taxNotice: 'Inclusive of all taxes • In Stock & Ready to Ship',
    selectVariantTitle: 'Select Weight / Pack Size:',
    quantityLabel: 'Quantity:',
    totalPriceLabel: 'Total Price:',
    btnAddToCart: 'Add to Cart',
    btnAddedNotice: '✓ Added to Cart!',
    btnOrderWhatsApp: 'Order via WhatsApp',
    tabDesc: 'Description',
    tabFeatures: 'Key Features',
    tabIngredients: 'Ingredients',
    tabHowToUse: 'How to Use',
    customerReviewsTitle: 'Customer Reviews',
    relatedProductsTitle: 'You May Also Like',

    // Footer
    footerStrip1: '100% Pure & Organic',
    footerStrip2: 'No Added Colour or Preservatives',
    footerStrip3: 'All-India Secure Delivery',
    footerStrip4: '100% Quality Guaranteed',
    footerBrandDesc: 'Martin Masala™ — Good Spices. Honest Taste. Pure vegetarian organic spices packed in airtight zip-lock pouches to preserve farm-fresh aroma and natural goodness.',
    footerSocialLabel: 'Follow Us:',
    footerColSpices: 'Our Spices',
    footerColPolicies: 'Help & Policies',
    footerColContact: 'Contact Us',
    footerCustomerCare: 'Customer Care:',
    footerWhatsAppUs: 'WhatsApp Support:',
    footerEmailUs: 'Email Support:',
    footerMadeBy: 'Designed & Developed by',

    // Bottom Navigation Bar
    bottomHome: 'Home',
    bottomSpices: 'Spices',
    bottomOrder: 'Order',
    bottomCart: 'Cart',
    bottomMenu: 'Menu',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key: string, fallback?: string) => fallback || key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('mm_lang');
    return saved === 'hi' ? 'hi' : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('mm_lang', lang);
    document.documentElement.lang = lang;
  };

  const toggleLanguage = (lang: Language) => {
    setLanguage(lang);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string, fallback?: string): string => {
    return translations[language][key] || fallback || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
