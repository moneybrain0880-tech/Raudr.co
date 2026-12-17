export type Language = 'en' | 'hi';

export type Category = 'All' | 'Bracelets' | 'Pendants' | 'Rings' | 'Couple Sets';

export interface Product {
  id: string;
  sku: string;
  name: string;
  nameHi: string;
  category: Exclude<Category, 'All'>;
  categoryHi: string;
  mrp: number;
  price: number;
  badge: string;
  badgeHi: string;
  urgencyTag?: string;
  urgencyTagHi?: string;
  specLine: string;
  specLineHi: string;
  variants: string[];
  variantsHi: string[];
  variantLabel: string;
  variantLabelHi: string;
  image: string;
  description: string;
  descriptionHi: string;
}

export interface CartItem {
  product: Product;
  variantIndex: number;
  quantity: number;
}

export const LOGO_URL = 'https://i.postimg.cc/z3mxP8Mm/Screenshot-2026-1217-232006.png';

export const CATEGORIES: Category[] = [
  'All',
  'Bracelets',
  'Pendants',
  'Rings',
  'Couple Sets',
];

export const CATEGORY_LABELS: Record<Category, { en: string; hi: string }> = {
  All: { en: 'All', hi: 'सभी' },
  Bracelets: { en: 'Bracelets', hi: 'ब्रेसलेट' },
  Pendants: { en: 'Pendants', hi: 'पेंडेंट' },
  Rings: { en: 'Rings', hi: 'अंगूठी' },
  'Couple Sets': { en: 'Couple Sets', hi: 'कपल सेट' },
};

export const UI_COPY = {
  en: {
    brandWordmark: 'RAUDR',
    heroKicker: 'रौद्र · Unisex Drop · Chandigarh',
    heroHeadline: 'BORN TO BE RARE.',
    heroSubheadline:
      'Dark aesthetic unisex jewellery & accessories forged to stand apart.',
    shopTheDrop: 'Shop The Drop',
    trustLine: 'Pan-India Shipping • COD / UPI • Direct WhatsApp Orders',
    searchPlaceholder: 'Search pendants, bracelets, dragon, skull...',
    clear: 'Clear',
    pieceSingular: 'piece',
    piecePlural: 'pieces',
    selectAndView: 'Select & View',
    quickAdd: '+ Add',
    shareOnWhatsApp: 'Share on WhatsApp',
    tapToZoom: 'Tap image to zoom',
    noResultsTitle: 'No pieces match your filter',
    noResultsDesc: 'Try clearing your search or switching back to All pieces.',
    resetFilters: 'Reset Filters',
    savePrefix: 'Save',
    quantity: 'Quantity',
    addToBag: 'Add to Bag',
    orderWhatsAppNow: 'Order on WhatsApp Now',
    yourBag: 'Your Bag',
    itemSingular: 'item',
    itemPlural: 'items',
    emptyBagTitle: 'Your bag is empty',
    emptyBagDesc:
      'Add pieces from the drop to check out in one tap on WhatsApp.',
    browseDrop: 'Browse The Drop',
    deliveryDetails: 'Delivery Details (Optional)',
    namePlaceholder: 'Your Name',
    locationPlaceholder: 'City / Pincode',
    totalMrpSavings: 'Total MRP Savings',
    subtotal: 'Subtotal',
    checkoutWhatsApp: 'Checkout on WhatsApp',
    whatsappNote: 'Pan-India Shipping • COD / UPI accepted via WhatsApp',
    addedPrefix: 'Added',
    viewBag: 'View Bag',
    footerTagline: 'BORN TO BE RARE.',
    footerLocation: 'Chandigarh, India',
    footerDirectOrders: 'Direct Orders via WhatsApp',
    zoomHint: 'Pinch, scroll or double-tap to zoom · Drag to pan',
    resetZoom: 'Reset',
    close: 'Close',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    trustLocation: 'Chandigarh, India',
    trustShipping: 'Pan-India Shipping',
    trustPayments: 'UPI • Bank Transfer • COD Available',
    qualityGuaranteeBadge: 'Quality Finish Guarantee',
    reviewsHeading: 'Trusted Across India',
    helpWhatsAppLabel: 'Quick WhatsApp Help',
    shareProduct: 'Share Product',
    copyLink: 'Copy Link',
    linkCopied: 'Link copied!',
    emailLabel: 'Email',
    smsLabel: 'SMS',
  },
  hi: {
    brandWordmark: 'रौद्र (RAUDR)',
    heroKicker: 'रौद्र · यूनिसेक्स कलेक्शन · चंडीगढ़',
    heroHeadline: 'भीड़ से अलग, ख़ास पहचान।',
    heroSubheadline:
      'डार्क एस्थेटिक यूनिसेक्स ज्वेलरी और एक्सेसरीज़, जो हर लुक को दमदार बनाए।',
    shopTheDrop: 'कलेक्शन देखें',
    trustLine: 'पूरे भारत में डिलीवरी • COD / UPI उपलब्ध • सीधे WhatsApp ऑर्डर',
    searchPlaceholder: 'पेंडेंट, ब्रेसलेट, ड्रैगन या स्कल खोजें...',
    clear: 'साफ़ करें',
    pieceSingular: 'प्रोडक्ट',
    piecePlural: 'प्रोडक्ट्स',
    selectAndView: 'देखें और चुनें',
    quickAdd: '+ जोड़ें',
    shareOnWhatsApp: 'WhatsApp पर शेयर करें',
    tapToZoom: 'ज़ूम के लिए फोटो दबाएँ',
    noResultsTitle: 'कोई प्रोडक्ट नहीं मिला',
    noResultsDesc: 'अपनी खोज साफ़ करें या सभी प्रोडक्ट्स देखें।',
    resetFilters: 'फ़िल्टर हटाएँ',
    savePrefix: 'बचत',
    quantity: 'मात्रा',
    addToBag: 'बैग में जोड़ें',
    orderWhatsAppNow: 'अभी WhatsApp पर ऑर्डर करें',
    yourBag: 'आपका बैग',
    itemSingular: 'आइटम',
    itemPlural: 'आइटम्स',
    emptyBagTitle: 'आपका बैग खाली है',
    emptyBagDesc:
      'WhatsApp पर एक क्लिक में ऑर्डर करने के लिए कलेक्शन से प्रोडक्ट जोड़ें।',
    browseDrop: 'कलेक्शन देखें',
    deliveryDetails: 'डिलीवरी की जानकारी (वैकल्पिक)',
    namePlaceholder: 'आपका नाम',
    locationPlaceholder: 'शहर / पिनकोड',
    totalMrpSavings: 'कुल MRP बचत',
    subtotal: 'कुल राशि',
    checkoutWhatsApp: 'WhatsApp पर ऑर्डर पूरा करें',
    whatsappNote: 'पूरे भारत में शिपिंग • WhatsApp पर COD और UPI उपलब्ध',
    addedPrefix: 'बैग में जोड़ा गया:',
    viewBag: 'बैग देखें',
    footerTagline: 'भीड़ से अलग, ख़ास पहचान।',
    footerLocation: 'चंडीगढ़, भारत',
    footerDirectOrders: 'सीधे WhatsApp द्वारा ऑर्डर',
    zoomHint: 'ज़ूम करने के लिए दो बार टैप करें या स्क्रॉल करें · घुमाने के लिए खींचें',
    resetZoom: 'रीसेट',
    close: 'बंद करें',
    zoomIn: 'ज़ूम इन',
    zoomOut: 'ज़ूम आउट',
    trustLocation: 'चंडीगढ़, भारत',
    trustShipping: 'पूरे भारत में शिपिंग',
    trustPayments: 'UPI • बैंक ट्रांसफर • COD उपलब्ध',
    qualityGuaranteeBadge: 'क्वालिटी फ़िनिश गारंटी',
    reviewsHeading: 'ग्राहकों का भरोसा',
    helpWhatsAppLabel: 'WhatsApp पर तुरंत मदद',
    shareProduct: 'प्रोडक्ट शेयर करें',
    copyLink: 'लिंक कॉपी करें',
    linkCopied: 'लिंक कॉपी हो गया!',
    emailLabel: 'ईमेल',
    smsLabel: 'SMS',
  },
} as const;

export interface ReviewItem {
  id: string;
  authorEn: string;
  authorHi: string;
  quoteEn: string;
  quoteHi: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    authorEn: 'Rohan • Delhi',
    authorHi: 'रोहन • दिल्ली',
    quoteEn:
      'Heavy oxidized finish looks even sharper in person. Ordered on WhatsApp and got tracking within hours.',
    quoteHi:
      'ऑक्सीडाइज़्ड फ़िनिश हाथ में लेने पर और भी प्रीमियम और भारी लगती है। WhatsApp से ऑर्डर बहुत आसान और तेज़ रहा।',
  },
  {
    id: 'rev-2',
    authorEn: 'Karan • Chandigarh',
    authorHi: 'करण • चंडीगढ़',
    quoteEn:
      'The Dragon Forge clasp feels solid and weighty. Zero cheap shine, proper dark luxury vibe.',
    quoteHi:
      'ड्रैगन फ़ोर्ज का क्लैस्प काफ़ी मज़बूत और वज़नदार है। बिल्कुल असली डार्क लग्ज़री फील देता है।',
  },
  {
    id: 'rev-3',
    authorEn: 'Aman • Jaipur',
    authorHi: 'अमन • जयपुर',
    quoteEn:
      'Super quick COD confirmation on WhatsApp and clean packaging. Already eyeing the Skull Link next.',
    quoteHi:
      'WhatsApp पर COD कन्फर्मेशन तुरंत मिल गया और पैकिंग भी बेहतरीन थी। क्वालिटी लाजवाब है।',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'demon-king-pendant',
    sku: 'RDR-01',
    name: 'Demon King Pendant',
    nameHi: 'डीमन किंग पेंडेंट',
    category: 'Pendants',
    categoryHi: 'पेंडेंट',
    mrp: 599,
    price: 399,
    badge: '-33%',
    badgeHi: '-33% छूट',
    urgencyTag: 'New Arrival',
    urgencyTagHi: 'नया कलेक्शन',
    specLine: 'Oxidized Metal • Box Chain Included',
    specLineHi: 'ऑक्सीडाइज़्ड मेटल • बॉक्स चेन साथ में',
    variants: ['20 inch chain', '22 inch chain', '24 inch chain'],
    variantsHi: ['20 इंच चेन', '22 इंच चेन', '24 इंच चेन'],
    variantLabel: 'Chain Length',
    variantLabelHi: 'चेन की लंबाई',
    image: 'https://i.postimg.cc/nhXL1ZxR/Screenshot-2026-1217-230233.jpg',
    description:
      'Fierce horned demon pendant in an oxidized metallic finish on a sturdy silver-tone box chain. Bold look. Dark aesthetic. Pure RAUDR attitude.',
    descriptionHi:
      'मज़बूत सिल्वर-टोन बॉक्स चेन के साथ ऑक्सीडाइज़्ड मेटैलिक फ़िनिश में दमदार सींगों वाला डीमन पेंडेंट। बोल्ड लुक, डार्क एस्थेटिक और असली रौद्र अंदाज़।',
  },
  {
    id: 'dragon-forge-bracelet',
    sku: 'RDR-02',
    name: 'Dragon Forge Bracelet',
    nameHi: 'ड्रैगन फ़ोर्ज ब्रेसलेट',
    category: 'Bracelets',
    categoryHi: 'ब्रेसलेट',
    mrp: 3999,
    price: 1999,
    badge: 'SAVE ₹2,000',
    badgeHi: '₹2,000 की बचत',
    urgencyTag: 'Limited Stock',
    urgencyTagHi: 'सीमित स्टॉक',
    specLine: 'Antique Silver-Tone • Braided Clasp',
    specLineHi: 'एंटीक सिल्वर-टोन • ब्रेडेड क्लैस्प',
    variants: ['7.5 inch', '8.0 inch', '8.5 inch'],
    variantsHi: ['7.5 इंच', '8.0 इंच', '8.5 इंच'],
    variantLabel: 'Wrist Size',
    variantLabelHi: 'कलाई का साइज',
    image: 'https://i.postimg.cc/MpnGYxw5/Screenshot-2026-1217-230300.jpg',
    description:
      'Heavy woven antique silver-tone chain bracelet featuring twin sculpted dragon heads gripping a solid ring clasp. Forged with power, built for the untamed.',
    descriptionHi:
      'मज़बूत रिंग क्लैस्प को थामे हुए दो नक्काशीदार ड्रैगन सिरों के साथ भारी बुनी हुई एंटीक सिल्वर-टोन चेन ब्रेसलेट। ताकत और बेबाक स्टाइल के लिए तराशा गया।',
  },
  {
    id: 'skull-link-bracelet',
    sku: 'RDR-03',
    name: 'Skull Link Bracelet',
    nameHi: 'स्कल लिंक ब्रेसलेट',
    category: 'Bracelets',
    categoryHi: 'ब्रेसलेट',
    mrp: 3999,
    price: 1999,
    badge: 'OPENING OFFER',
    badgeHi: 'ओपनिंग ऑफर',
    specLine: 'Antique Silver-Tone • Twin Skull Clasp',
    specLineHi: 'एंटीक सिल्वर-टोन • ट्विन स्कल क्लैस्प',
    variants: ['7.5 inch', '8.0 inch', '8.5 inch'],
    variantsHi: ['7.5 इंच', '8.0 इंच', '8.5 इंच'],
    variantLabel: 'Wrist Size',
    variantLabelHi: 'कलाई का साइज',
    image: 'https://i.postimg.cc/bwZvR8P3/Screenshot-2026-1217-230330.jpg',
    description:
      'Rugged braided silver-tone chain bracelet anchored by twin sculpted skulls locking onto a central ring clasp. Rebellious energy, unmatched attitude.',
    descriptionHi:
      'केंद्रीय रिंग क्लैस्प से जुड़े दो नक्काशीदार स्कल डिज़ाइन के साथ रग्ड ब्रेडेड सिल्वर-टोन चेन ब्रेसलेट। दमदार और अलग पहचान के लिए बेजोड़ डिज़ाइन।',
  },
  {
    id: 'dragon-flame-ring',
    sku: 'RDR-04',
    name: 'Dragon Flame Ring',
    nameHi: 'ड्रैगन फ्लेम रिंग',
    category: 'Rings',
    categoryHi: 'अंगूठी',
    mrp: 399,
    price: 199,
    badge: '-50%',
    badgeHi: '-50% छूट',
    urgencyTag: 'New Arrival',
    urgencyTagHi: 'नया कलेक्शन',
    specLine: 'Oxidized Finish • Adjustable Fit',
    specLineHi: 'ऑक्सीडाइज़्ड फ़िनिश • एडजस्टेबल फिट',
    variants: ['Adjustable (Free Size)'],
    variantsHi: ['एडजस्टेबल (फ्री साइज)'],
    variantLabel: 'Ring Size',
    variantLabelHi: 'अंगूठी का साइज',
    image: 'https://i.postimg.cc/L8JsVRSx/Screenshot-2026-1217-230354.jpg',
    description:
      'Chunky oxidized silver-tone statement ring with fierce dragon and flame detailing. Adjustable fit designed for bold streetwear looks.',
    descriptionHi:
      'ड्रैगन और आग की बारीक नक्काशी के साथ चंकी ऑक्सीडाइज़्ड सिल्वर-टोन स्टेटमेंट अंगूठी। बोल्ड स्ट्रीटवियर लुक के लिए एडजस्टेबल फिट।',
  },
  {
    id: 'better-together-couple-set',
    sku: 'RDR-05',
    name: 'Better Together Couple Set',
    nameHi: 'बेटर टुगेदर कपल सेट',
    category: 'Couple Sets',
    categoryHi: 'कपल सेट',
    mrp: 599,
    price: 299,
    badge: '-50%',
    badgeHi: '-50% छूट',
    specLine: 'Matte & Marble Beads • 2-Piece Set',
    specLineHi: 'मैट और मार्बल बीड्स • 2-पीस सेट',
    variants: ['Standard Pair (2 Bracelets)'],
    variantsHi: ['स्टैंडर्ड जोड़ी (2 ब्रेसलेट)'],
    variantLabel: 'Set Option',
    variantLabelHi: 'सेट विकल्प',
    image: 'https://i.postimg.cc/9QDfBV2p/Screenshot-2026-1217-230428.jpg',
    description:
      'Matching pair featuring one matte black bead bracelet and one veined white marble-effect bead bracelet, finished with a split-heart silver charm that connects as one.',
    descriptionHi:
      'एक मैट ब्लैक बीड ब्रेसलेट और एक सफेद मार्बल-इफेक्ट बीड ब्रेसलेट की मैचिंग जोड़ी, जिसमें एक-दूसरे से जुड़ने वाला स्प्लिट-हार्ट सिल्वर चार्म लगा है।',
  },
  {
    id: 'triple-skull-forge-bracelet',
    sku: 'RDR-06',
    name: 'Triple Skull Forge Bracelet',
    nameHi: 'ट्रिपल स्कल फ़ोर्ज ब्रेसलेट',
    category: 'Bracelets',
    categoryHi: 'ब्रेसलेट',
    mrp: 3999,
    price: 1999,
    badge: 'SAVE ₹2,000',
    badgeHi: '₹2,000 की बचत',
    urgencyTag: 'Limited Stock',
    urgencyTagHi: 'सीमित स्टॉक',
    specLine: 'Braided Metal • 3-Skull Detail',
    specLineHi: 'ब्रेडेड मेटल • 3-स्कल डिज़ाइन',
    variants: ['7.5 inch', '8.0 inch', '8.5 inch'],
    variantsHi: ['7.5 इंच', '8.0 इंच', '8.5 इंच'],
    variantLabel: 'Wrist Size',
    variantLabelHi: 'कलाई का साइज',
    image: 'https://i.postimg.cc/P5CqMhH6/Screenshot-2026-1217-230441-2.jpg',
    description:
      'Intricate braided metal chain with three sculpted antique silver skull beads and engraved end clasps. Three skulls. One attitude. Zero compromise.',
    descriptionHi:
      'तीन नक्काशीदार एंटीक सिल्वर स्कल बीड्स और उभरी हुई क्लैस्प के साथ बारीक बुनी हुई मेटल चेन। तीन स्कल, एक अंदाज़ — बिना किसी समझौते के।',
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getProductTitle(product: Product, lang: Language): string {
  return lang === 'hi' ? product.nameHi : product.name;
}

export function getProductCategory(product: Product, lang: Language): string {
  return lang === 'hi' ? product.categoryHi : product.category;
}

export function getProductBadge(product: Product, lang: Language): string {
  return lang === 'hi' ? product.badgeHi : product.badge;
}

export function getProductUrgencyTag(product: Product, lang: Language): string | undefined {
  return lang === 'hi' ? product.urgencyTagHi : product.urgencyTag;
}

export function getProductSpecLine(product: Product, lang: Language): string {
  return lang === 'hi' ? product.specLineHi : product.specLine;
}

export function getProductShareUrl(product: Product): string {
  if (typeof window === 'undefined') return `https://raudr.in/#product-${product.sku}`;
  return `${window.location.origin}${window.location.pathname}#product-${product.sku}`;
}

export function getProductShareText(product: Product, lang: Language): string {
  if (lang === 'hi') {
    return `RAUDR — Born to be Rare पर ${product.nameHi} (₹${product.price}) देखें।`;
  }
  return `Check out ${product.name} (₹${product.price}) on RAUDR — Born to be Rare.`;
}

export function buildProductShareWhatsAppUrl(product: Product, lang: Language): string {
  const pageUrl = getProductShareUrl(product);
  const message = `${getProductShareText(product, lang)} ${pageUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function getProductDescription(product: Product, lang: Language): string {
  return lang === 'hi' ? product.descriptionHi : product.description;
}

export function getVariantLabel(product: Product, lang: Language): string {
  return lang === 'hi' ? product.variantLabelHi : product.variantLabel;
}

export function getVariantName(
  product: Product,
  variantIndex: number,
  lang: Language
): string {
  const list = lang === 'hi' ? product.variantsHi : product.variants;
  return list[variantIndex] ?? list[0] ?? '';
}

export function buildWhatsAppHelpUrl(whatsappNumber: string, lang: Language): string {
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
  const message =
    lang === 'hi'
      ? 'नमस्ते RAUDR, मुझे साइज, डिलीवरी या COD के बारे में एक छोटा सा सवाल पूछना है।'
      : 'Hi RAUDR, I have a quick question about sizing, delivery, or COD.';
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildSingleItemWhatsAppUrl(
  whatsappNumber: string,
  product: Product,
  variantIndex: number,
  quantity: number,
  lang: Language
): string {
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
  const total = product.price * quantity;
  const title = getProductTitle(product, lang);
  const variant = getVariantName(product, variantIndex, lang);
  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';

  const lines =
    lang === 'hi'
      ? [
          'नमस्ते RAUDR, मैं यह प्रोडक्ट ऑर्डर करना चाहता/चाहती हूँ:',
          '',
          `• प्रोडक्ट: ${title} (${product.name})`,
          `• प्रोडक्ट कोड (SKU): ${product.sku}`,
          `• साइज / विकल्प: ${variant}`,
          `• मात्रा: ${quantity}`,
          `• कीमत: ${formatINR(product.price)} × ${quantity} = ${formatINR(total)}`,
          ...(pageUrl ? [`• लिंक: ${pageUrl}`] : []),
          '',
          'कृपया पेमेंट (UPI / COD) और डिलीवरी की जानकारी साझा करें।',
        ]
      : [
          'Hello RAUDR, I want to place an order:',
          '',
          `• Product: ${product.name}`,
          `• Code (SKU): ${product.sku}`,
          `• Variant/Size: ${variant}`,
          `• Quantity: ${quantity}`,
          `• Price: ${formatINR(product.price)} x ${quantity} = ${formatINR(total)}`,
          ...(pageUrl ? [`• Link: ${pageUrl}`] : []),
          '',
          'Please share payment (UPI / COD) & dispatch details.',
        ];

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildCartWhatsAppUrl(
  whatsappNumber: string,
  items: CartItem[],
  customerName: string,
  customerLocation: string,
  lang: Language
): string {
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalMrp = items.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);
  const savings = Math.max(0, totalMrp - subtotal);
  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';

  const itemLines = items.map((item, index) => {
    const title = getProductTitle(item.product, lang);
    const variant = getVariantName(item.product, item.variantIndex, lang);
    return `${index + 1}. [${item.product.sku}] ${title} (${variant}) × ${item.quantity} — ${formatINR(
      item.product.price * item.quantity
    )}`;
  });

  const trimmedName = customerName.trim();
  const trimmedLocation = customerLocation.trim();

  const lines =
    lang === 'hi'
      ? [
          'नमस्ते RAUDR, मैं ये आइटम्स ऑर्डर करना चाहता/चाहती हूँ:',
          '',
          ...itemLines,
          '',
          `कुल राशि: ${formatINR(subtotal)}`,
          ...(savings > 0 ? [`कुल बचत: ${formatINR(savings)}`] : []),
          ...(trimmedName || trimmedLocation
            ? [
                '',
                ...(trimmedName ? [`नाम: ${trimmedName}`] : []),
                ...(trimmedLocation ? [`शहर / पिनकोड: ${trimmedLocation}`] : []),
              ]
            : []),
          ...(pageUrl ? ['', `स्टोर लिंक: ${pageUrl}`] : []),
          '',
          'कृपया उपलब्धता कन्फर्म करें और UPI / COD जानकारी साझा करें।',
        ]
      : [
          'Hello RAUDR, I want to order the following items:',
          '',
          ...itemLines,
          '',
          `Subtotal: ${formatINR(subtotal)}`,
          ...(savings > 0 ? [`Total Savings: ${formatINR(savings)}`] : []),
          ...(trimmedName || trimmedLocation
            ? [
                '',
                ...(trimmedName ? [`Name: ${trimmedName}`] : []),
                ...(trimmedLocation ? [`City / Pincode: ${trimmedLocation}`] : []),
              ]
            : []),
          ...(pageUrl ? ['', `Store Link: ${pageUrl}`] : []),
          '',
          'Please confirm availability & share UPI / COD details.',
        ];

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
