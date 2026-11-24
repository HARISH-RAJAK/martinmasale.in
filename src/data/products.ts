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
  tag?: string; // e.g. "बेस्टसेलर", "100% शुद्ध", "पारंपरिक"
  image: string;
  rating: number;
  reviewCount: number;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  ingredients: string;
  howToUse: string;
  variants: ProductVariant[];
  fssaiNumber: string;
  shelfLife: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'lal-mirch-powder',
    nameHindi: 'मार्टिन तीखी लाल मिर्च पाउडर',
    nameEnglish: 'Martin Royal Red Chilli Powder',
    category: 'ground',
    categoryLabelHindi: 'पिसे मसाले',
    tag: 'बेस्टसेलर',
    image: '/categories/lalmirch.png',
    rating: 4.9,
    reviewCount: 184,
    shortDesc: 'चुनिंदा गुंटूर मिर्चों से तैयार, प्राकृतिक तीखापन और गहरा लाल रंग। बिना किसी कृत्रिम रंग या मिलावट के।',
    fullDesc: 'मार्टिन लाल मिर्च पाउडर पारंपरिक रूप से चुनी गई सर्वश्रेष्ठ मिर्चियों को धीमी गति से कूटकर तैयार किया जाता है। इसकी विशेष ग्राइंडिंग तकनीक मिर्च के प्राकृतिक आवश्यक तेलों को सुरक्षित रखती है, जिससे आपके भोजन को मिलता है लाजवाब तीखापन और समृद्ध प्राकृतिक लाल रंग।',
    features: [
      '100% प्राकृतिक और बिना मिलावट',
      'कोई कृत्रिम रंग या केमिकल नहीं (No Added Colors)',
      'कोल्ड-प्रेस्ड ग्राइंडिंग से प्राकृतिक तेल सुरक्षित',
      'FSSAI प्रमाणित और लैब टेस्टेड'
    ],
    ingredients: '100% शुद्ध साबुत लाल मिर्च (Whole Red Chillies)',
    howToUse: 'दाल, सब्ज़ी, करी या मैरिनेशन में स्वादानुसार ½ से 1 छोटा चम्मच डालें। तड़के में डालने से लाजवाब रंग और खुशबू मिलती है।',
    fssaiNumber: '10020051003421',
    shelfLife: 'पैकिंग की तारीख से 12 महीने',
    variants: [
      { weight: '100g', price: 48, mrp: 60, inStock: true },
      { weight: '200g', price: 92, mrp: 115, inStock: true },
      { weight: '500g', price: 220, mrp: 270, inStock: true },
      { weight: '1kg', price: 420, mrp: 520, inStock: true },
    ],
  },
  {
    id: 'dhaniya-powder',
    nameHindi: 'मार्टिन सुगंधित धनिया पाउडर',
    nameEnglish: 'Martin Aromatic Coriander Powder',
    category: 'ground',
    categoryLabelHindi: 'पिसे मसाले',
    tag: 'प्राकृतिक सुगंध',
    image: '/categories/dhaniya.png',
    rating: 4.8,
    reviewCount: 142,
    shortDesc: 'मध्य भारत के उच्च श्रेणी साबुत धनिए से निर्मित, ताजगी और महक से भरपूर।',
    fullDesc: 'मार्टिन धनिया पाउडर खास तरह से चुने गए सुगंधित धनिया के बीजों से तैयार किया जाता है। इसकी हल्की, प्राकृतिक मिठास और खुशबू सब्ज़ियों और तरीदार व्यंजनों में एक अनूठा स्वाद और गाढ़ापन घोल देती है।',
    features: [
      'ताज़ा भुने हुए धनिए की भीनी महक',
      'ग्रेवी को गाढ़ा और स्वादिष्ट बनाता है',
      'पाचन क्रिया के लिए उत्तम और ठंडा मसाला',
      'फाइबर और एंटी-ऑक्सीडेंट्स से भरपूर'
    ],
    ingredients: '100% शुद्ध साबुत धनिया बीज (Whole Coriander Seeds)',
    howToUse: 'सब्जी या दाल बनाते समय हल्दी और मिर्च के साथ 1 से 2 चम्मच धनिया पाउडर डालें।',
    fssaiNumber: '10020051003421',
    shelfLife: 'पैकिंग की तारीख से 12 महीने',
    variants: [
      { weight: '100g', price: 42, mrp: 55, inStock: true },
      { weight: '200g', price: 80, mrp: 100, inStock: true },
      { weight: '500g', price: 190, mrp: 240, inStock: true },
      { weight: '1kg', price: 360, mrp: 450, inStock: true },
    ],
  },
  {
    id: 'haldi-powder',
    nameHindi: 'मार्टिन शुद्ध सेलम हल्दी पाउडर',
    nameEnglish: 'Martin Pure Salem Turmeric Powder',
    category: 'ground',
    categoryLabelHindi: 'पिसे मसाले',
    tag: 'उच्च करक्यूमिन',
    image: '/categories/haldi.png',
    rating: 4.9,
    reviewCount: 215,
    shortDesc: '3%+ प्राकृतिक करक्यूमिन युक्त सेलम हल्दी, स्वास्थ्य और सुनहरे रंग का संगम।',
    fullDesc: 'मार्टिन हल्दी पाउडर में पाई जाती है भारतीय सेलम हल्दी की असली शक्ति। बिना किसी पॉलिश या मिलावट के, यह हल्दी आपके भोजन को देती है शुद्ध सुनहरा रंग और परिवार को देती है प्राकृतिक प्रतिरोधक क्षमता (Immunity)।',
    features: [
      '3% से अधिक प्राकृतिक करक्यूमिन (Curcumin Rich)',
      'बिना किसी लेड या आर्टिफिशियल पॉलिश के',
      'दूध में हल्दी या रोजाना खाना बनाने के लिए सर्वोत्तम',
      'एंटी-इन्फ्लेमेटरी और औषधीय गुणों से युक्त'
    ],
    ingredients: '100% शुद्ध हल्दी की गांठें (Pure Turmeric Rhizomes)',
    howToUse: 'दैनिक भोजन में ½ छोटा चम्मच या गर्म दूध में ¼ चम्मच डालकर सेवन करें।',
    fssaiNumber: '10020051003421',
    shelfLife: 'पैकिंग की तारीख से 18 महीने',
    variants: [
      { weight: '100g', price: 45, mrp: 58, inStock: true },
      { weight: '200g', price: 85, mrp: 110, inStock: true },
      { weight: '500g', price: 200, mrp: 255, inStock: true },
      { weight: '1kg', price: 380, mrp: 480, inStock: true },
    ],
  },
  {
    id: 'garam-masala',
    nameHindi: 'मार्टिन शाही गरम मसाला',
    nameEnglish: 'Martin Shahi Garam Masala',
    category: 'blend',
    categoryLabelHindi: 'मिश्रित मसाले',
    tag: '16 साबुत मसाले',
    image: '/categories/garam.png',
    rating: 5.0,
    reviewCount: 268,
    shortDesc: 'लौंग, इलायची, दालचीनी व जावित्री सहित 16 खड़े मसालों का शाही मिश्रण।',
    fullDesc: 'मार्टिन शाही गरम मसाला हमारी 1990 से चली आ रही गुप्त पारंपरिक रेसिपी पर आधारित है। 16 दुर्लभ खड़े मसालों को सटीक अनुपात में धीमी आंच पर भूनकर पीसा जाता है ताकि हर निवाले में शाही दावतों जैसी महक और स्वाद मिले।',
    features: [
      '16 दुर्लभ खड़े मसालों का जादुई संतुलन',
      'छोटी इलायची, बड़ी इलायची, लौंग व चक्रफूल युक्त',
      'खाने के अंत में छिड़कने से दोगुना होता है स्वाद',
      'शाही पनीर, छोले और पुलाव के लिए अनिवार्य'
    ],
    ingredients: 'धनिया, जीरा, काली मिर्च, लौंग, दालचीनी, तेजपत्ता, बड़ी इलायची, छोटी इलायची, जावित्री, जायफल, सौंफ, चक्रफूल, कसूरी मेथी।',
    howToUse: 'सब्जी, दाल या बिरयानी तैयार होने से 2 मिनट पहले आधा चम्मच छिड़कें और ढक दें।',
    fssaiNumber: '10020051003421',
    shelfLife: 'पैकिंग की तारीख से 12 महीने',
    variants: [
      { weight: '50g', price: 55, mrp: 70, inStock: true },
      { weight: '100g', price: 105, mrp: 130, inStock: true },
      { weight: '200g', price: 200, mrp: 250, inStock: true },
      { weight: '500g', price: 480, mrp: 590, inStock: true },
    ],
  },
  {
    id: 'kitchen-king-masala',
    nameHindi: 'मार्टिन किचन किंग मसाला',
    nameEnglish: 'Martin All-in-One Kitchen King Masala',
    category: 'blend',
    categoryLabelHindi: 'मिश्रित मसाले',
    tag: 'हर सब्जी की जान',
    image: '/categories/kitchenking.png',
    rating: 4.8,
    reviewCount: 176,
    shortDesc: 'सूखी या तरीदार किसी भी सब्जी को दे रेस्टोरेंट जैसा रिच स्वाद और रंगत।',
    fullDesc: 'किचन किंग मसाला भारतीय रसोई का सर्वगुण संपन्न मसाला है। आलू गोभी, मटर पनीर, मिक्स वेज या कोफ्ता करी - एक चम्मच मार्टिन किचन किंग मसाला साधारण घरेलू सब्जी को भी होटल जैसी स्पेशल डिश में बदल देता है।',
    features: [
      'सर्व-उद्देश्यीय सब्जी मसाला',
      'संतुलित चटपटापन और रिच ग्रेवी फ्लेवर',
      'प्याज-लहसुन युक्त व सात्विक दोनों तरह के भोजन के लिए उपयुक्त',
      'स्वादिष्ट और आसान कुकिंग'
    ],
    ingredients: 'धनिया, जीरा, हल्दी, लाल मिर्च, अमचूर, काली मिर्च, सौंठ, दालचीनी, कसूरी मेथी, हींग, नमक।',
    howToUse: 'सब्जी मसाला भूनते समय 1 बड़ा चम्मच किचन किंग मसाला डालें और अच्छी तरह पकाएं।',
    fssaiNumber: '10020051003421',
    shelfLife: 'पैकिंग की तारीख से 12 महीने',
    variants: [
      { weight: '50g', price: 48, mrp: 60, inStock: true },
      { weight: '100g', price: 92, mrp: 115, inStock: true },
      { weight: '200g', price: 175, mrp: 220, inStock: true },
      { weight: '500g', price: 420, mrp: 510, inStock: true },
    ],
  },
  {
    id: 'meat-masala',
    nameHindi: 'मार्टिन स्पेशल मीट मसाला',
    nameEnglish: 'Martin Special Meat & Curry Masala',
    category: 'blend',
    categoryLabelHindi: 'मिश्रित मसाले',
    tag: 'पारंपरिक ज़ायका',
    image: '/categories/meat.png',
    rating: 4.9,
    reviewCount: 198,
    shortDesc: 'मटन, चिकन और करी के लिए पारंपरिक गाढ़ापन, तीखापन और सौंधी महक।',
    fullDesc: 'मार्टिन मीट मसाला विशेष रूप से नॉन-वेज प्रेमियों और तरीदार स्पाइसी व्यंजनों के लिए तैयार किया गया है। तेजपत्ता, जावित्री, कस्तूरी मेथी और भुनी हुई काली मिर्च का यह खास मेल गोश्त को अंदर तक रसदार और मसालेदार बनाता है।',
    features: [
      'मीट को बनाए कोमल, रसीला और लजीज',
      'ढाबा और पुरानी दिल्ली स्टाइल रिच ग्रेवी',
      'शुद्ध शाकाहारी सामग्री से तैयार (Pure Vegetarian Ingredients)',
      'कड़क तीखापन और खुशबूदार तड़का'
    ],
    ingredients: 'धनिया, जीरा, लाल मिर्च, काली मिर्च, लौंग, जावित्री, दालचीनी, सौंठ, लहसुन पाउडर, प्याज पाउडर, कसूरी मेथी।',
    howToUse: 'ग्रेवी में मीट या चिकन भूनते समय 2 चम्मच मार्टिन मीट मसाला डालकर धीमी आंच पर पकाएं।',
    fssaiNumber: '10020051003421',
    shelfLife: 'पैकिंग की तारीख से 12 महीने',
    variants: [
      { weight: '50g', price: 52, mrp: 65, inStock: true },
      { weight: '100g', price: 98, mrp: 125, inStock: true },
      { weight: '200g', price: 190, mrp: 240, inStock: true },
      { weight: '500g', price: 460, mrp: 570, inStock: true },
    ],
  },
];
