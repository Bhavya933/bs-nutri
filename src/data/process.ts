import { ProcessStep, RecipeItem, ReviewItem, FaqItem } from '../types';

export const bilonaSteps: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Grass-Fed Cow Milk',
    description: 'Fresh whole milk is ethically sourced from healthy, free-grazing indigenous cows nourished with organic green fodder.'
  },
  {
    stepNumber: 2,
    title: 'Natural Curd Culturing',
    description: 'The milk is gently heated in clay vessels and naturally cultured with traditional starter into thick, probiotic-rich curd overnight.'
  },
  {
    stepNumber: 3,
    title: 'Wooden Bilona Churning',
    description: 'Clockwise and counter-clockwise bi-directional churning with wooden bilona separates fresh cultured butter (makhan) from buttermilk.'
  },
  {
    stepNumber: 4,
    title: 'Slow Simmer on Mild Flame',
    description: 'The makhan is gently melted in heavy brass vessels, slowly evaporating moisture without scorching delicate vital nutrients.'
  },
  {
    stepNumber: 5,
    title: 'Granular Aromatic Ghee',
    description: 'Gradual cooling crystallizes the golden liquid into authentic granular texture, sealed in sterilized, food-grade luxury glass jars.'
  }
];

export const kolhuSteps: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Sun-Dried Mustard Seeds',
    description: 'Selected premium organic black and yellow mustard seeds are sun-dried to maintain optimal natural moisture and purity.'
  },
  {
    stepNumber: 2,
    title: 'Wooden Kolhu Cold Pressing',
    description: 'Seeds are crushed slowly inside traditional wooden pestles at low RPM, keeping extraction temperature strictly below 40°C.'
  },
  {
    stepNumber: 3,
    title: 'Natural Cotton Cloth Filtering',
    description: 'Zero chemical bleaching, deodorization, or high-heat processing. Naturally filtered through multi-layer cotton mesh.'
  },
  {
    stepNumber: 4,
    title: 'Dark Glass Bottling',
    description: 'Packed in UV-protected glass bottles to lock in fresh natural pungency, essential oils, and unoxidized natural vitamins.'
  }
];

export const recipesData: RecipeItem[] = [
  {
    id: 'dal-baati',
    title: 'Traditional Royal Dal Baati Churma',
    tag: 'Heritage Specialty',
    category: 'ghee',
    prepTime: '45 Mins',
    difficulty: 'Traditional Authentic',
    serves: '4-5 Persons',
    description: 'Crispy golden baked baatis cracked open and drenched in fragrant, warm BS Nutri Danedar Desi Ghee with cardamom churma.',
    productUsed: 'Vedic Desi Ghee',
    image: '/assets/images/culinary_feast.jpg'
  },
  {
    id: 'mango-pickle',
    title: 'Artisanal Sun-Cured Mango Pickle',
    tag: 'Homestyle Preserves',
    category: 'mustard',
    prepTime: '30 Mins',
    difficulty: 'Easy Preserves',
    serves: 'Family Jar',
    description: 'Fresh raw mangoes and whole hand-ground spices steeped in pungent Kachi Ghani Mustard Oil for unmatched flavor and natural preservation.',
    productUsed: 'Kachi Ghani Mustard Oil',
    image: '/assets/images/mustard_oil.jpg'
  },
  {
    id: 'moong-halwa',
    title: 'Royal Golden Moong Dal Halwa',
    tag: 'Festive Dessert',
    category: 'ghee',
    prepTime: '50 Mins',
    difficulty: 'Slow-Cooked',
    serves: '6 Persons',
    description: 'Slow-roasted yellow lentils browned in pure desi ghee, infused with saffron strands, crushed almonds, and rich natural aroma.',
    productUsed: 'Vedic Desi Ghee',
    image: '/assets/images/ghee.jpg'
  },
  {
    id: 'sev-tameta',
    title: 'Kathiyawadi Sev Tameta Shaak',
    tag: 'Gujarati Heritage',
    category: 'groundnut',
    prepTime: '20 Mins',
    difficulty: 'Quick & Savory',
    serves: '3-4 Persons',
    description: 'Tangy, juicy tomatoes simmered with authentic spices in fragrant Wood-Pressed Groundnut Oil, garnished with crisp Ratlami sev.',
    productUsed: 'Wood-Pressed Groundnut Oil',
    image: '/assets/images/mustard_pour.jpg'
  },
  {
    id: 'pindi-chole',
    title: 'Amritsari Pindi Chole Tadka',
    tag: 'Punjab Royal Tadka',
    category: 'mustard',
    prepTime: '40 Mins',
    difficulty: 'Medium Chef',
    serves: '4 Persons',
    description: 'Dark, spice-infused chickpeas simmered with whole amla, tempered with sizzling Kachi Ghani Mustard Oil, ginger juliennes and green chilies.',
    productUsed: 'Kachi Ghani Mustard Oil',
    image: '/assets/images/culinary_feast.jpg'
  },
  {
    id: 'methi-thepla',
    title: 'Authentic Saurashtra Methi Thepla',
    tag: 'Everyday Wellness',
    category: 'groundnut',
    prepTime: '25 Mins',
    difficulty: 'Quick & Healthy',
    serves: '12 Theplas',
    description: 'Soft, aromatic fenugreek flatbreads kneaded with mild spices and pan-roasted with cold-pressed Groundnut Oil for supreme softness.',
    productUsed: 'Wood-Pressed Groundnut Oil',
    image: '/assets/images/mustard_oil.jpg'
  },
  {
    id: 'shahi-tukda',
    title: 'Shahi Awadhi Tukda with Rabdi',
    tag: 'Royal Banquet Sweet',
    category: 'ghee',
    prepTime: '35 Mins',
    difficulty: 'Gourmet Dessert',
    serves: '5-6 Persons',
    description: 'Crisp golden bread rounds shallow fried in Danedar Vedic Ghee, soaked in fragrant cardamom sugar syrup, and draped in saffron malai rabdi.',
    productUsed: 'Vedic Desi Ghee',
    image: '/assets/images/ghee_texture.jpg'
  },
  {
    id: 'bhindi-masala',
    title: 'Kachi Ghani Kurkuri Bhindi',
    tag: 'Homestyle Crunch',
    category: 'mustard',
    prepTime: '20 Mins',
    difficulty: 'Quick Crunch',
    serves: '3-4 Persons',
    description: 'Tender okra crisped to golden perfection with ajwain, amchur, and rock salt in authentic raw Lakdi Kolhu Mustard Oil.',
    productUsed: 'Kachi Ghani Mustard Oil',
    image: '/assets/images/culinary_feast.jpg'
  }
];

export const reviewsData: ReviewItem[] = [
  {
    id: '1',
    name: 'Pooja Sharma',
    city: 'Jaipur, Rajasthan',
    purchase: '5L Vedic Bilona Desi Ghee',
    quote: 'The aroma of this Desi Ghee took me back to my childhood memories. As soon as you unseal the jar, the sweet, nutty bilona fragrance fills the entire kitchen. The granular texture is 100% authentic!',
    rating: 5,
    initials: 'PS'
  },
  {
    id: '2',
    name: 'Rajesh Kumar',
    city: 'New Delhi',
    purchase: '5L Kachi Ghani Mustard Oil',
    quote: 'Finally found genuine cold-pressed mustard oil! It has that sharp, authentic natural pungency that commercial plastic pouches completely lack. Made traditional pickles and the taste is remarkable.',
    rating: 5,
    initials: 'RK'
  },
  {
    id: '3',
    name: 'Dr. Meenakshi Dave',
    city: 'Ahmedabad, Gujarat',
    purchase: '2L Vedic Ghee & 2L Mustard Oil',
    quote: 'As a holistic nutritionist, I am very strict about cooking fats for my family and patients. BS Nutri passed all purity and fatty acid profile tests. Very light on digestion and excellent stability.',
    rating: 5,
    initials: 'MD'
  },
  {
    id: '4',
    name: 'Vikramaditya Rathore',
    city: 'Jodhpur, Rajasthan',
    purchase: '5L Family Pack',
    quote: 'For authentic traditional recipes, you simply cannot compromise on ghee and oil quality. BS Nutri has become our household staple for everyday meals and festive occasions.',
    rating: 5,
    initials: 'VR'
  },
  {
    id: '5',
    name: 'Ananya Deshmukh',
    city: 'Pune, Maharashtra',
    purchase: '1L Danedar Desi Ghee',
    quote: 'Ordered the 1L glass jar to test, and immediately set up a monthly recurring order. My children love it on hot rotis and rice. Very secure packaging and prompt courier delivery.',
    rating: 5,
    initials: 'AD'
  },
  {
    id: '6',
    name: 'Suresh Patel',
    city: 'Surat, Gujarat',
    purchase: '5L Mustard Oil Can',
    quote: 'Real wood-pressed oil has a distinct golden viscosity and aroma. When making tadka, you immediately notice the difference with zero smoke irritation. Outstanding quality by BS Nutri.',
    rating: 5,
    initials: 'SP'
  }
];

export const faqsData: FaqItem[] = [
  {
    question: 'What makes Vedic Bilona Ghee superior to commercial market ghee?',
    category: 'bilona-ghee',
    answer: 'Commercial market ghee is produced quickly by boiling industrial cream separated through high-speed mechanical cream separators. In contrast, BS Nutri Vedic Ghee is made from cultured whole curd churned bi-directionally with wooden bilona to isolate makhan, then simmered slowly on mild flame. It takes over 30 litres of pure milk to make 1 litre of Bilona ghee, delivering rich granules, easy digestibility, and high nutritional density.'
  },
  {
    question: 'Why does cold-pressed Mustard Oil have a strong pungent aroma?',
    category: 'cold-pressed-oils',
    answer: 'The authentic pungency and sharp kick come from natural Allyl Isothiocyanate present in pure mustard seeds. Because we crush seeds at low RPM below 40°C in wooden kolhus without chemical bleaching or high-heat deodorization, this natural pungency and essential volatile oils remain 100% intact.'
  },
  {
    question: 'What is the benefit of Wood-Pressed (Lakdi Ghani) Groundnut Oil for everyday cooking?',
    category: 'cold-pressed-oils',
    answer: 'Wood-pressed Groundnut Oil is extracted from premium single-origin Saurashtra peanuts without chemical solvents or high heat. It has a high smoke point (approx 225°C), making it ideal for deep frying, sautéing, and curries while preserving natural vitamin E, monounsaturated fatty acids (MUFA), and zero cholesterol.'
  },
  {
    question: 'What is the shelf life and how should I store these products?',
    category: 'storage',
    answer: 'Our Vedic Desi Ghee has a shelf life of 12 months when stored in a cool, dry place away from direct sunlight (no refrigeration required; always use a clean, dry spoon). Our Kachi Ghani Mustard Oil and Wood-Pressed Groundnut Oil have a shelf life of 12 months in their dark protective glass and food-grade packaging.'
  },
  {
    question: 'How does shipping work and do you deliver across India?',
    category: 'shipping',
    answer: 'Yes! We ship across 20,000+ pin codes in India via premium air and surface courier partners (BlueDart, Delhivery, DTDC). Orders above ₹999 qualify for 100% FREE Express Delivery. All glass bottles and jars are packed in multi-layered shatter-proof protective air-cushion boxes.'
  },
  {
    question: 'Can I place orders directly on WhatsApp?',
    category: 'shipping',
    answer: 'Absolutely! You can click any "WhatsApp Order" button on the website. It will automatically prepare your selected product, pack size, quantity, and total amount into a formatted message. Our customer desk confirms your address and dispatches your parcel promptly.'
  },
  {
    question: 'Are all batches tested in accredited NABL laboratories?',
    category: 'quality',
    answer: 'Yes, every batch undergoes mandatory testing for RM value, Baudouin test, cottonseed adulteration test, zero Argemone oil, heavy metals, and free fatty acid (FFA) levels. You can view our certified NABL laboratory reports directly on our Quality page.'
  },
  {
    question: 'Why does your Ghee look granular (Danedar) rather than smooth like industrial ghee?',
    category: 'bilona-ghee',
    answer: 'The authentic grainy (danedar) texture is the hallmark of genuine curd-churned Bilona Ghee. When cultured butter is simmered slowly and allowed to cool gradually at room temperature, natural fatty acid chains crystallize into distinct golden granules.'
  },
  {
    question: 'Do you use plastic bottles for hot oil packaging?',
    category: 'storage',
    answer: 'Never. Hot packaging in cheap plastics causes harmful phthalates and microplastics to leach into cooking fats. BS Nutri uses food-grade UV-shielded dark glass bottles and recyclable tin containers for safe, chemical-free storage.'
  },
  {
    question: 'Is COD (Cash on Delivery) available for online orders?',
    category: 'shipping',
    answer: 'Yes! We provide Cash on Delivery (COD) as well as instant UPI, credit/debit cards, and net banking. Verified prepaid orders also receive instant priority dispatch and special promotional gifts.'
  }
];
