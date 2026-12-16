export interface ProductVariant {
  weight: string; // e.g. "100g", "200g", "500g", "1kg"
  price: number; // in INR
  mrp: number; // in INR
  inStock: boolean;
}

export interface Product {
  id: string;
  nameHindi: string;
  nameEnglish: string;
  category: 'ground' | 'blend';
  categoryLabelHindi: string;
  tag?: string;
  tagEn?: string;
  image: string;
  rating: number;
  reviewCount: number;
  shortDesc: string;
  shortDescEn?: string;
  fullDesc: string;
  fullDescEn?: string;
  features: string[];
  featuresEn?: string[];
  ingredients: string;
  ingredientsEn?: string;
  howToUse: string;
  howToUseEn?: string;
  perfectForEn?: string[];
  fssaiNumber: string;
  shelfLife: string;
  shelfLifeEn?: string;
  variants: ProductVariant[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'red-chilli-powder',
    nameHindi: 'मार्टिन ऑर्गेनिक लाल मिर्च पाउडर',
    nameEnglish: 'Martin Organic Red Chilli Powder',
    category: 'ground',
    categoryLabelHindi: 'ऑर्गेनिक मसाले',
    tag: 'बेस्टसेलर',
    tagEn: 'Bestseller',
    image: '/packets/red-chilli-powder.png',
    rating: 4.9,
    reviewCount: 214,
    shortDesc: 'सर्वश्रेष्ठ लाल मिर्चों से तैयार, गहरा प्राकृतिक रंग, तीखापन और हर व्यंजन में असली खुशबू।',
    shortDescEn: 'Boldly Spicy • Naturally Red. Boosts Immunity & Supports Digestion with 100% Pure quality.',
    fullDesc: 'मार्टिन ऑर्गेनिक लाल मिर्च पाउडर बेहतरीन गुणवत्ता वाली लाल मिर्चों को सावधानीपूर्वक चुनकर और बारीक पीसकर तैयार किया गया है ताकि हर भोजन में समृद्ध रंग, कड़क तीखापन और प्रामाणिक सुगंध मिले। बिना किसी कृत्रिम रंग या प्रिजर्वेटिव के।',
    fullDescEn: 'Made from the finest quality red chillies, carefully selected and ground to perfection to deliver rich colour, bold heat, and authentic aroma in every meal. 100% Pure & Veg with no added colour and no preservatives, sealed in an airtight Zip Pack for lasting freshness.',
    features: [
      '100% शुद्ध और शाकाहारी (100% VEG)',
      'रोग प्रतिरोधक क्षमता बढ़ाता है व पाचन में सहायक',
      'कोई कृत्रिम रंग या प्रिजर्वेटिव नहीं',
      'एयरटाइट ज़िप-पैक (Zip Pack) ताजगी बरकरार रखे'
    ],
    featuresEn: [
      '100% Pure Organic & 100% Vegetarian',
      'Boosts Immunity & Supports Digestion',
      'No Added Colour • No Preservatives',
      'Convenient Resealable Zip Pack for Lasting Aroma'
    ],
    ingredients: '100% शुद्ध ऑर्गेनिक लाल मिर्च (Pure Organic Red Chillies)',
    ingredientsEn: '100% Pure Organic Whole Red Chillies (No Added Colour or Preservatives)',
    howToUse: 'सब्ज़ी, दाल, स्नैक्स, सूप, करी और BBQ व ग्रिल्स में स्वादानुसार डालें। तड़के में शानदार रंग और स्वाद के लिए उपयोग करें।',
    howToUseEn: 'Perfect for Snacks, Soups, Curries, and BBQ & Grills. Add ½ to 1 teaspoon while cooking or tempering to infuse bold heat and vibrant natural colour.',
    perfectForEn: ['Snacks', 'Soups', 'Curries', 'BBQ & Grills'],
    fssaiNumber: '10020051003421',
    shelfLife: 'निर्माण तिथि से 12 महीने',
    shelfLifeEn: '12 Months from MFG',
    variants: [
      { weight: '100g', price: 55, mrp: 70, inStock: true },
      { weight: '200g', price: 105, mrp: 135, inStock: true },
      { weight: '500g', price: 245, mrp: 310, inStock: true },
      { weight: '1kg', price: 470, mrp: 590, inStock: true },
    ],
  },
  {
    id: 'turmeric-powder',
    nameHindi: 'मार्टिन ऑर्गेनिक हल्दी पाउडर',
    nameEnglish: 'Martin Organic Turmeric Powder',
    category: 'ground',
    categoryLabelHindi: 'ऑर्गेनिक मसाले',
    tag: 'इम्युनिटी बूस्टर',
    tagEn: 'Immunity Rich',
    image: '/packets/turmeric-powder.png',
    rating: 4.9,
    reviewCount: 248,
    shortDesc: 'प्राकृतिक करक्यूमिन से भरपूर शुद्ध हल्दी — रोग प्रतिरोधक क्षमता बढ़ाए और पाचन को बेहतर बनाए।',
    shortDescEn: 'Earthy, Golden & Pure. Boosts Immunity & Supports Digestion with natural curcumin richness.',
    fullDesc: 'मार्टिन ऑर्गेनिक हल्दी पाउडर चुनिंदा उच्च-करक्यूमिन हल्दी की गांठों से तैयार किया गया है। बिना किसी पॉलिश या मिलावट के, यह आपके भोजन को प्राकृतिक सुनहरा रंग और परिवार को रोज़मर्रा का स्वास्थ्य व पोषण प्रदान करता है।',
    fullDescEn: 'Crafted from handpicked high-curcumin turmeric rhizomes, sun-dried and ground hygienically to preserve its natural golden pigment, warm earthy flavour, and wellness benefits. 100% Pure with zero added colour or preservatives.',
    features: [
      'प्राकृतिक करक्यूमिन से भरपूर (Boosts Immunity)',
      'पाचन तंत्र को मजबूत बनाता है (Supports Digestion)',
      '100% शुद्ध, बिना मिलावट व पॉलिश-मुक्त',
      'हल्दी दूध और दैनिक भारतीय रसोई के लिए सर्वोत्तम'
    ],
    featuresEn: [
      'Naturally High Curcumin — Boosts Immunity',
      'Supports Healthy Digestion & Everyday Wellness',
      '100% Pure Organic — Zero Lead or Artificial Polish',
      'Resealable Zip Pack Retains Aroma & Freshness'
    ],
    ingredients: '100% शुद्ध ऑर्गेनिक हल्दी की गांठें (Pure Organic Turmeric Rhizomes)',
    ingredientsEn: '100% Pure Organic Turmeric Rhizomes (No Added Colour or Preservatives)',
    howToUse: 'दैनिक करी, दाल, सब्ज़ी, सूप और गर्म दूध (हल्दी दूध) में आधा चम्मच डालें।',
    howToUseEn: 'Ideal for Curries, Dal, Soups, Vegetables, and Golden Turmeric Milk. Add ¼ to ½ teaspoon during cooking for warm aroma and vibrant golden hue.',
    perfectForEn: ['Daily Curries', 'Golden Milk', 'Soups', 'Marinades'],
    fssaiNumber: '10020051003421',
    shelfLife: 'निर्माण तिथि से 12 महीने',
    shelfLifeEn: '12 Months from MFG',
    variants: [
      { weight: '100g', price: 48, mrp: 60, inStock: true },
      { weight: '200g', price: 92, mrp: 115, inStock: true },
      { weight: '500g', price: 215, mrp: 270, inStock: true },
      { weight: '1kg', price: 410, mrp: 510, inStock: true },
    ],
  },
  {
    id: 'coriander-powder',
    nameHindi: 'मार्टिन ऑर्गेनिक धनिया पाउडर',
    nameEnglish: 'Martin Organic Coriander (Dhania) Powder',
    category: 'ground',
    categoryLabelHindi: 'ऑर्गेनिक मसाले',
    tag: 'ताज़ा सुगंध',
    tagEn: 'Fresh Aroma',
    image: '/packets/coriander-powder.png',
    rating: 4.8,
    reviewCount: 165,
    shortDesc: 'ताज़े साबुत धनिए के बीजों से पिसा हुआ सुगंधित पाउडर — ग्रेवी को दे लाजवाब स्वाद और महक।',
    shortDescEn: 'Fragrant & Wholesome. Stone-ground whole coriander seeds that support digestion & enrich every curry.',
    fullDesc: 'मार्टिन ऑर्गेनिक धनिया (Dhania) पाउडर सुनहरे-हरे साबुत धनिए के बीजों से धीमी पिसाई द्वारा तैयार किया जाता है ताकि इसके प्राकृतिक तेल और सौंधी खुशबू सुरक्षित रहें। यह हर तरीदार और सूखी सब्ज़ी में ताज़गी और गाढ़ापन लाता है।',
    fullDescEn: 'Made from carefully selected aromatic whole coriander seeds, ground slowly at low temperature so essential oils remain intact. Brings a subtle citrusy warmth, natural thickening, and authentic aroma to everyday Indian meals.',
    features: [
      'ताज़ा और सौंधी प्राकृतिक खुशबू (Rich Natural Aroma)',
      'पाचन में सहायक व रोग प्रतिरोधक गुणों से युक्त',
      'कोई कृत्रिम रंग या फिलर नहीं (100% Pure)',
      'सब्ज़ी और ग्रेवी को प्राकृतिक गाढ़ापन दे'
    ],
    featuresEn: [
      'Aromatic Whole Coriander Seeds — Rich Essential Oils',
      'Boosts Immunity & Supports Healthy Digestion',
      '100% Pure Veg • No Added Colour or Preservatives',
      'Sealed in Resealable Zip Pack for Freshness'
    ],
    ingredients: '100% शुद्ध ऑर्गेनिक साबुत धनिया बीज (Whole Organic Coriander Seeds)',
    ingredientsEn: '100% Pure Organic Whole Coriander Seeds',
    howToUse: 'सब्ज़ी, दाल, चटनी, करी और ग्रिल मैरिनेशन में 1 से 2 छोटे चम्मच डालें।',
    howToUseEn: 'Perfect for Curries, Dry Sabzi, Soups, Chutneys, and Marinades. Use 1 to 2 teaspoons while sautéing spices for rich depth of flavour.',
    perfectForEn: ['Curries', 'Soups', 'Marinades', 'Everyday Sabzi'],
    fssaiNumber: '10020051003421',
    shelfLife: 'निर्माण तिथि से 12 महीने',
    shelfLifeEn: '12 Months from MFG',
    variants: [
      { weight: '100g', price: 45, mrp: 58, inStock: true },
      { weight: '200g', price: 86, mrp: 110, inStock: true },
      { weight: '500g', price: 205, mrp: 255, inStock: true },
      { weight: '1kg', price: 390, mrp: 485, inStock: true },
    ],
  },
  {
    id: 'ginger-powder',
    nameHindi: 'मार्टिन ऑर्गेनिक अदरक (सोंठ) पाउडर',
    nameEnglish: 'Martin Organic Ginger (Sonth) Powder',
    category: 'blend',
    categoryLabelHindi: 'स्पेशल पाउडर',
    tag: 'आयुर्वेदिक गुण',
    tagEn: 'Immunity Special',
    image: '/packets/ginger-powder.png',
    rating: 4.9,
    reviewCount: 152,
    shortDesc: 'धूप में सुखाई गई शुद्ध अदरक से निर्मित सोंठ पाउडर — चाय, काढ़ा, पाचन और मसालेदार व्यंजनों के लिए श्रेष्ठ।',
    shortDescEn: 'Warm, Zesty & Invigorating. 100% pure sun-dried ginger (Sonth) powder for tea, curries & wellness.',
    fullDesc: 'मार्टिन ऑर्गेनिक अदरक (सोंठ) पाउडर चुनिंदा ताज़ा अदरक की जड़ों को स्वच्छता से सुखाकर और पीसकर तैयार किया गया है। यह रोग प्रतिरोधक क्षमता बढ़ाने, पाचन सुधारने और मसाला चाय व करी में गर्माहट और तीखा स्वाद घोलने के लिए आदर्श है।',
    fullDescEn: 'Prepared from naturally sun-dried, finest organic ginger roots ground into a fine, aromatic powder. Packed with natural gingerol warmth that boosts immunity, aids digestion, and elevates masala chai, curries, baking, and herbal kadhas.',
    features: [
      'इम्युनिटी और गले की राहत के लिए उत्तम',
      'पाचन क्रिया को तेज व तंदुरुस्त बनाए',
      '100% शुद्ध अदरक — बिना किसी स्टार्च या मिलावट के',
      'चाय, सूप, करी और बेकिंग के लिए उपयोगी'
    ],
    featuresEn: [
      'Rich in Natural Gingerol — Boosts Immunity',
      'Supports Digestion & Natural Gut Comfort',
      '100% Pure Sun-Dried Ginger — Zero Fillers',
      'Versatile for Masala Chai, Soups, Curries & Baking'
    ],
    ingredients: '100% शुद्ध ऑर्गेनिक सूखा अदरक / सोंठ (Pure Sun-Dried Organic Ginger)',
    ingredientsEn: '100% Pure Organic Dried Ginger (Sonth)',
    howToUse: 'मसाला चाय, काढ़ा, सूप, करी या लड्डू/बेकरी में ¼ से ½ छोटा चम्मच उपयोग करें।',
    howToUseEn: 'Add ¼ teaspoon to Masala Chai, Soups, Curries, Herbal Infusions, or Winter Sweets for warm zest and aromatic punch.',
    perfectForEn: ['Masala Chai', 'Soups', 'Curries', 'Herbal Kadha'],
    fssaiNumber: '10020051003421',
    shelfLife: 'निर्माण तिथि से 12 महीने',
    shelfLifeEn: '12 Months from MFG',
    variants: [
      { weight: '100g', price: 65, mrp: 85, inStock: true },
      { weight: '200g', price: 125, mrp: 160, inStock: true },
      { weight: '500g', price: 295, mrp: 375, inStock: true },
    ],
  },
  {
    id: 'amchur-powder',
    nameHindi: 'मार्टिन ऑर्गेनिक आमचूर (मैंगो) पाउडर',
    nameEnglish: 'Martin Organic Mango (Amchur) Powder',
    category: 'blend',
    categoryLabelHindi: 'स्पेशल पाउडर',
    tag: 'चटपटा स्वाद',
    tagEn: 'Tangy Zest',
    image: '/packets/amchur-powder.png',
    rating: 4.8,
    reviewCount: 138,
    shortDesc: 'कच्चे हरे आम की खटास से भरपूर 100% प्राकृतिक आमचूर पाउडर — चाट, समोसा, छोले और सब्ज़ियों की जान।',
    shortDescEn: 'Tangy, Fruity & Zesty. 100% natural raw dried mango powder — adds vibrant sourness to snacks & curries.',
    fullDesc: 'मार्टिन ऑर्गेनिक आमचूर (मैंगो) पाउडर धूप में सुखाए गए कच्चे हरे आम के स्लाइस से तैयार किया गया है। यह बिना किसी साइट्रिक एसिड या केमिकल के आपके स्नैक्स, छोले, समोसा फिलिंग, दाल और BBQ में शुद्ध प्राकृतिक खट्टापन और खुशबू देता है।',
    fullDescEn: 'Crafted from sun-dried slices of handpicked raw green mangoes, finely milled without any synthetic citric acid or fillers. Delivers crisp, fruity tanginess that brings Chaat, Chhole, Samosas, Curries, and BBQ marinades alive.',
    features: [
      '100% असली कच्चे आम से निर्मित — कोई साइट्रिक एसिड नहीं',
      'इम्युनिटी और पाचन में प्राकृतिक रूप से सहायक',
      'चाट, पकोड़े, छोले और सब्ज़ियों को दे चटपटा ज़ायका',
      'एयरटाइट ज़िप पैक नमी से सुरक्षा के लिए'
    ],
    featuresEn: [
      '100% Real Sun-Dried Raw Green Mangoes — No Citric Acid',
      'Boosts Immunity & Supports Healthy Digestion',
      'Authentic Fruity Tanginess Without Excess Moisture',
      'Moisture-Locked Zip Pack Keeps Powder Free-Flowing'
    ],
    ingredients: '100% शुद्ध ऑर्गेनिक सूखा कच्चा आम (Sun-Dried Organic Raw Green Mango)',
    ingredientsEn: '100% Pure Organic Dried Raw Green Mango',
    howToUse: 'छोले, चाट, भिंडी, आलू की सब्ज़ी, सूप या टिक्का मैरिनेशन में ½ से 1 छोटा चम्मच छिड़कें।',
    howToUseEn: 'Perfect for Snacks, Chaat, Curries, Dry Sabzi, and BBQ & Grills. Sprinkle ½ to 1 teaspoon towards the end of cooking for bright tanginess.',
    perfectForEn: ['Snacks & Chaat', 'Curries', 'Dry Sabzi', 'BBQ & Grills'],
    fssaiNumber: '10020051003421',
    shelfLife: 'निर्माण तिथि से 12 महीने',
    shelfLifeEn: '12 Months from MFG',
    variants: [
      { weight: '100g', price: 62, mrp: 80, inStock: true },
      { weight: '200g', price: 118, mrp: 150, inStock: true },
      { weight: '500g', price: 280, mrp: 350, inStock: true },
    ],
  },
];
