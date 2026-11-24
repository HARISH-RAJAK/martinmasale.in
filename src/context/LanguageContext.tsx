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
    topAnnouncement: 'मार्टिन मसाले - 100% शुद्धता व असली स्वाद | ₹499 से अधिक के ऑर्डर पर मुफ्त डिलीवरी!',
    topBadge: 'विरासत 1954 से',
    storeLocator: 'स्टोर लोकेटर',
    trackOrder: 'ट्रैक ऑर्डर',
    helpline: 'हेल्पलाइन: 1800-MARTIN',

    // Navbar
    brandTitle: 'Martin Masale',
    brandSubtitle: 'शुद्धता व स्वाद की विरासत',
    navHome: 'होम',
    navGroundSpices: 'पिसे मसाले',
    navBlendedSpices: 'मिक्स मसाले',
    navWholeSpices: 'खड़े मसाले',
    wishlist: 'मेरी पसंद',
    cart: 'शॉपिंग कार्ट',
    account: 'मेरा खाता',
    contact: 'संपर्क करें',

    // Dropdown Items
    haldiPowder: 'शुद्ध हल्दी पाउडर',
    mirchPowder: 'तीखी कश्मीरी व लाल मिर्च',
    dhaniyaPowder: 'सुगंधित धनिया पाउडर',
    jeeraPowder: 'भुना जीरा पाउडर',
    royalGaram: 'शाही गरम मसाला',
    shahiPaneer: 'शाही पनीर मसाला',
    chholeMasala: 'अमृतसर पिंडी छोले मसाला',
    biryaniMasala: 'लखनवी दम बिरयानी मसाला',
    pavBhajiMasala: 'मुंबई स्पेशल पाव भाजी मसाला',
    sambharMasala: 'मद्रासी सांभर मसाला',

    // Trust Ribbon (Features)
    feature1Line1: '100%',
    feature1Line2: 'शुद्ध मसाले',
    feature2Line1: 'पारंपरिक तरीके',
    feature2Line2: 'से तैयार',
    feature3Line1: 'बिना मिलावट के',
    feature3Line2: '100% भरोसा',
    feature4Line1: 'लैब टेस्टेड',
    feature4Line2: 'फॉर प्यूरिटी',
    feature5Line1: '₹499 से ऊपर',
    feature5Line2: 'फ्री डिलीवरी',
    feature6Line1: 'सीधे भारतीय',
    feature6Line2: 'खेतों से',

    // Categories
    categoriesHeading: 'मार्टिन मसाले श्रेणियां',
    catMirch: 'मिर्च पाउडर',
    catDhaniya: 'धनिया पाउडर',
    catHaldi: 'हल्दी पाउडर',
    catGaram: 'गरम मसाला',
    catKitchenKing: 'किचन किंग',
    catSabji: 'सब्जी मसाला',
    catMeat: 'मीट मसाला',
    catJeera: 'जीरा पाउडर',
    catViewAll: 'सभी देखें',

    // Product Showcase Grid
    showcaseEyebrow: 'शुद्धता और स्वाद का अटूट विश्वास',
    showcaseHeading: 'मार्टिन विशेष मसाले',
    showcaseSubheading: 'सर्वश्रेष्ठ भारतीय खेतों से सीधे आपके घर तक, 100% शुद्ध और असली पारंपरिक स्वाद।',
    filterAll: 'सभी मसाले',
    filterGround: 'पिसे मसाले',
    filterBlend: 'मिक्स मसाले',
    selectWeight: 'वजन चुनें:',
    addToCart: 'जोड़ें',
    viewDetails: 'विवरण देखें →',
    badgeBest: 'लोकप्रिय',
    badgeDiscountOff: 'छूट',

    // Gallery Strip
    galleryEyebrow: 'मार्टिन मसाले विशेष संग्रह',
    galleryHeading: '100% शुद्ध मसाले गैलरी',
    gallerySubheading: 'सभी पैकेट्स एक साथ — जिस मसाले पर कर्सर ले जाएंगे वह ऊपर उठेगा (बाएँ-दाएँ स्क्रॉल करें ↔)',
    scrollHint: 'हॉरिजॉन्टल स्क्रॉल करें ↔',

    // Product Detail Page
    backToCatalog: 'वापस सभी उत्पाद',
    purityGuarantee: '100% शुद्ध व प्राकृतिक',
    noAdulteration: 'कोई मिलावट नहीं',
    labTested: 'लैब टेस्टेड',
    fastDelivery: 'तेज़ डिलीवरी',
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
    footerStrip1: '100% प्राकृतिक व शुद्ध',
    footerStrip2: 'FSSAI लाइसेंस प्रमाणित',
    footerStrip3: 'अखिल भारतीय सुरक्षित डिलीवरी',
    footerStrip4: 'विश्वसनीयता 1990 से',
    footerBrandDesc: '1990 से हम एक ही वादा निभा रहे हैं — चुनिंदा खेतों से लाए गए असली मसाले, पारंपरिक पिसाई और आपके परिवार की सेहत का भरोसा।',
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
    topAnnouncement: 'Martin Masale - 100% Pure & Authentic Spices | Free Delivery on Orders Above ₹499!',
    topBadge: 'Since 1954',
    storeLocator: 'Store Locator',
    trackOrder: 'Track Order',
    helpline: 'Helpline: 1800-MARTIN',

    // Navbar
    brandTitle: 'Martin Masale',
    brandSubtitle: 'Heritage of Purity & Taste',
    navHome: 'Home',
    navGroundSpices: 'Ground Spices',
    navBlendedSpices: 'Blended Spices',
    navWholeSpices: 'Whole Spices',
    wishlist: 'Wishlist',
    cart: 'Shopping Cart',
    account: 'My Account',
    contact: 'Contact Us',

    // Dropdown Items
    haldiPowder: 'Pure Salem Turmeric Powder',
    mirchPowder: 'Royal Kashmiri & Red Chilli',
    dhaniyaPowder: 'Aromatic Coriander Powder',
    jeeraPowder: 'Roasted Cumin Powder',
    royalGaram: 'Royal Garam Masala',
    shahiPaneer: 'Shahi Paneer Masala',
    chholeMasala: 'Amritsari Chhole Masala',
    biryaniMasala: 'Lucknowi Dum Biryani Masala',
    pavBhajiMasala: 'Mumbai Pav Bhaji Masala',
    sambharMasala: 'Madrasi Sambhar Masala',

    // Trust Ribbon (Features)
    feature1Line1: '100%',
    feature1Line2: 'Pure Spices',
    feature2Line1: 'Traditional',
    feature2Line2: 'Slow Milling',
    feature3Line1: 'Zero Impurities',
    feature3Line2: '100% Natural',
    feature4Line1: 'Lab Tested',
    feature4Line2: 'For Purity',
    feature5Line1: 'Orders > ₹499',
    feature5Line2: 'Free Shipping',
    feature6Line1: 'Direct From',
    feature6Line2: 'Indian Farms',

    // Categories
    categoriesHeading: 'Explore Spices By Category',
    catMirch: 'Chilli Powder',
    catDhaniya: 'Coriander Powder',
    catHaldi: 'Turmeric Powder',
    catGaram: 'Garam Masala',
    catKitchenKing: 'Kitchen King',
    catSabji: 'Sabji Masala',
    catMeat: 'Meat Masala',
    catJeera: 'Cumin Powder',
    catViewAll: 'View All',

    // Product Showcase Grid
    showcaseEyebrow: 'Heritage Trust of Purity & Taste',
    showcaseHeading: 'Martin Signature Spices',
    showcaseSubheading: 'Sourced directly from India’s finest spice farms — 100% pure, natural, and rich in natural aroma.',
    filterAll: 'All Spices',
    filterGround: 'Ground Spices',
    filterBlend: 'Blended Spices',
    selectWeight: 'Weight:',
    addToCart: 'Add',
    viewDetails: 'Details →',
    badgeBest: 'Bestseller',
    badgeDiscountOff: 'OFF',

    // Gallery Strip
    galleryEyebrow: 'Martin Masale Special Collection',
    galleryHeading: '100% Pure Spices Gallery',
    gallerySubheading: 'All spice packs at a glance — hover to highlight (scroll horizontally ↔)',
    scrollHint: 'Scroll Horizontally ↔',

    // Product Detail Page
    backToCatalog: '← Back to All Products',
    purityGuarantee: '100% Pure & Natural',
    noAdulteration: 'No Added Preservatives',
    labTested: 'Lab Tested',
    fastDelivery: 'Fast Delivery',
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
    footerStrip1: '100% Natural & Pure',
    footerStrip2: 'FSSAI License Certified',
    footerStrip3: 'All-India Secure Delivery',
    footerStrip4: 'Trusted Since 1990',
    footerBrandDesc: 'Since 1990, we uphold a singular promise: genuine spices picked from fertile farms, slow-ground to preserve essential oils for your family’s well-being.',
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
  language: 'hi',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key: string, fallback?: string) => fallback || key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('mm_lang');
    return saved === 'en' ? 'en' : 'hi';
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
