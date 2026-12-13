import { Product } from '../types';

export const initialProductsData: Product[] = [
  // 1. PURE DESI COW GHEE (Flagship 1L)
  {
    id: 'ghee-pure-desi-1l',
    name: 'Pure Desi Cow Ghee (A2 Bilona)',
    shortName: 'Pure Desi Cow Ghee',
    category: 'A2 Vedic Desi Ghee',
    categorySlug: 'ghee',
    subtitle: '100% Curd (Dahi) Churned Bilona Makhan • Danedar Golden Texture',
    rating: 4.9,
    reviewsCount: 1331,
    image: '/assets/images/products/Cow Ghee/Artboard 2.webp',
    images: [
      '/assets/images/products/Cow Ghee/Artboard 2.webp',
      '/assets/images/products/Cow Ghee/Artboard 3.webp',
      '/assets/images/products/Cow Ghee/Artboard 1.webp',
      '/assets/images/products/Cow Ghee/Artboard 4.webp'
    ],
    description: 'Crafted following the sacred 5-step Vedic Bilona method from pure milk of free-grazing indigenous cows. Naturally granular (Danedar), aromatic, and rich in fat-soluble vitamins A, D, E & K.',
    perks: [
      '100% Curd (Dahi) Churned Vedic Bilona Method',
      'Rich in Natural CLA & Gut-Friendly Butyric Acid',
      'High Smoke Point (250°C) for Safe Healthy Cooking',
      'Naturally Granular (Danedar) Golden Aromatic Texture'
    ],
    variants: [
      { id: '1L', size: '1 Litre', price: 1699, originalPrice: 2100, saveText: '19% OFF', badge: '⭐ Best Seller' },
      { id: '500ml', size: '500 ml', price: 899, originalPrice: 1100, saveText: '18% OFF' }
    ],
    tag: '⭐ Best Seller',
    tagColor: 'gold'
  },

  // 2. PURE DESI COW GHEE 500ML
  {
    id: 'ghee-pure-desi-500ml',
    name: 'Pure Desi Cow Ghee (Starter Pack)',
    shortName: 'Pure Desi Cow Ghee',
    category: 'A2 Vedic Desi Ghee',
    categorySlug: 'ghee',
    subtitle: 'Traditional Wooden Bilona Churned • 100% Pure Indigenous Cow Curd',
    rating: 4.9,
    reviewsCount: 1331,
    image: '/assets/images/products/Cow Ghee/Artboard 2.webp',
    images: [
      '/assets/images/products/Cow Ghee/Artboard 2.webp',
      '/assets/images/products/Cow Ghee/Artboard 3.webp',
      '/assets/images/products/Cow Ghee/Artboard 4.webp',
      '/assets/images/products/Cow Ghee/Artboard 1.webp'
    ],
    description: 'Fresh milk from free-grazing indigenous cows cultured into curd and hand-churned with bi-directional wooden bilona.',
    perks: [
      'Handcrafted Vedic Bilona Churning',
      'Naturally Rich in A2 Beta-Casein',
      'Golden Granular (Danedar) Texture'
    ],
    variants: [
      { id: '500ml', size: '500 ml', price: 899, originalPrice: 1100, saveText: '18% OFF', badge: '⭐ Best Seller' },
      { id: '1L', size: '1 Litre', price: 1699, originalPrice: 2100, saveText: '19% OFF' }
    ],
    tag: '⭐ Best Seller',
    tagColor: 'gold'
  },

  // 4. YELLOW MUSTARD OIL (Peeli Sarson)
  {
    id: 'oil-mustard-1l',
    name: 'Cold-Pressed Yellow Mustard Oil (Peeli Sarson)',
    shortName: 'Yellow Mustard Oil',
    category: 'Wood-Pressed Oils',
    categorySlug: 'oils',
    subtitle: 'Extracted in Traditional Lakdi Kolhu Below 40°C • High Natural Pungency',
    rating: 4.9,
    reviewsCount: 2890,
    image: '/assets/images/products/Yellow Mustred/Artboard 1.webp',
    images: [
      '/assets/images/products/Yellow Mustred/Artboard 1.webp',
      '/assets/images/products/Yellow Mustred/Artboard 3.webp',
      '/assets/images/products/Yellow Mustred/Artboard 4.webp',
      '/assets/images/products/Yellow Mustred/Artboard 2.webp'
    ],
    description: '100% cold-pressed raw yellow mustard oil crushed in traditional wooden Lakdi Kolhu at room temperature. Packed with natural omega-3, antioxidants, and a pungent aroma.',
    perks: [
      '100% Cold-Pressed Lakdi Kolhu Extraction (<40°C)',
      'Rich in Natural Omega-3 and Omega-6 Fatty Acids',
      'Zero Preservatives, Zero Hexane Solvent Extraction'
    ],
    variants: [
      { id: '500ml', size: '500 ml', price: 250, originalPrice: 310, saveText: '19% OFF' },
      { id: '1L', size: '1 Litre', price: 399, originalPrice: 499, saveText: '20% OFF', badge: '⭐ Best Seller' },
      { id: '5L', size: '5 Litre', price: 1699, originalPrice: 2100, saveText: '19% OFF', badge: 'Best Value 🔥' }
    ],
    tag: '⭐ Best Seller',
    tagColor: 'green'
  },

  // 5. BLACK MUSTARD OIL (Kali Sarson)
  {
    id: 'oil-black-mustard-1l',
    name: 'Wood-Pressed Black Mustard Oil (Kali Sarson)',
    shortName: 'Black Mustard Oil',
    category: 'Wood-Pressed Oils',
    categorySlug: 'oils',
    subtitle: 'Authentic Kali Sarson Cold Pressed Below 40°C • High Pungency Indian Tadka',
    rating: 4.8,
    reviewsCount: 1650,
    image: '/assets/images/products/Black mustred/Artboard 1.webp',
    images: [
      '/assets/images/products/Black mustred/Artboard 1.webp',
      '/assets/images/products/Black mustred/Artboard 3.webp',
      '/assets/images/products/Black mustred/Artboard 4.webp',
      '/assets/images/products/Black mustred/Artboard 2.webp'
    ],
    description: 'Traditional Marachekku wooden expeller pressed strictly from native black mustard (Kali Sarson) seeds. Ideal for authentic Indian pickles, robust tadkas, and traditional cooking.',
    perks: [
      'Authentic High Pungency & Rich Earthy Flavor',
      'Traditional Slow Cold-Pressed (<40°C)',
      'Naturally Preserves Glucosinolates and Vitamins'
    ],
    variants: [
      { id: '500ml', size: '500 ml', price: 240, originalPrice: 299, saveText: '20% OFF' },
      { id: '1L', size: '1 Litre', price: 350, originalPrice: 420, saveText: '17% OFF', badge: '⭐ Popular' },
      { id: '5L', size: '5 Litre', price: 1499, originalPrice: 1850, saveText: '19% OFF', badge: 'Best Value 🔥' }
    ],
    tag: '⭐ High Pungency',
    tagColor: 'green'
  },

  // 6. COCONUT OIL (Nariyal Tel)
  {
    id: 'oil-coconut-1l',
    name: 'Cold-Pressed Virgin Coconut Oil',
    shortName: 'Virgin Coconut Oil',
    category: 'Wood-Pressed Oils',
    categorySlug: 'oils',
    subtitle: '100% Pure Extra Virgin Cold-Pressed from Fresh Sun-Dried Coconuts',
    rating: 4.9,
    reviewsCount: 1420,
    image: '/assets/images/products/Coconut oil/Artboard 3.webp',
    images: [
      '/assets/images/products/Coconut oil/Artboard 3.webp',
      '/assets/images/products/Coconut oil/Artboard 1.webp',
      '/assets/images/products/Coconut oil/Artboard 4.webp',
      '/assets/images/products/Coconut oil/Artboard 2.webp'
    ],
    description: 'Extracted from whole sun-dried coconuts without heat or chemicals. Naturally rich in Lauric Acid (MCTs), promotes heart health, immunity, and radiant skin & hair.',
    perks: [
      '100% Pure Raw Extra Virgin Cold-Pressed',
      'Rich in Medium Chain Triglycerides (MCTs) & Lauric Acid',
      'Multi-Purpose: Superfood Cooking, Skin Glow & Hair Care'
    ],
    variants: [
      { id: '200ml', size: '200 ml', price: 349, originalPrice: 420, saveText: '17% OFF' },
      { id: '500ml', size: '500 ml', price: 499, originalPrice: 620, saveText: '20% OFF' },
      { id: '1L', size: '1 Litre', price: 799, originalPrice: 999, saveText: '20% OFF', badge: '⭐ Best Seller' }
    ],
    tag: '⭐ 100% Virgin',
    tagColor: 'teal'
  },

  // 7. GROUNDNUT OIL (Moongfali Tel)
  {
    id: 'oil-groundnut-1l',
    name: 'Wood-Pressed Groundnut Oil (Moongfali Tel)',
    shortName: 'Groundnut Oil',
    category: 'Wood-Pressed Oils',
    categorySlug: 'oils',
    subtitle: '100% Saurashtra Native Peanuts • Extracted in Traditional Lakdi Kolhu Below 40°C',
    rating: 4.9,
    reviewsCount: 1780,
    image: '/assets/images/products/Groundnut oil/Artboard 1.webp',
    images: [
      '/assets/images/products/Groundnut oil/Artboard 1.webp',
      '/assets/images/products/Groundnut oil/Artboard 3.webp',
      '/assets/images/products/Groundnut oil/Artboard 4.webp',
      '/assets/images/products/Groundnut oil/Artboard 2.webp'
    ],
    description: 'Extracted from premium native Saurashtra peanuts in traditional wooden Lakdi Kolhu at room temperature. Naturally rich in monounsaturated fats (MUFA), plant phytosterols, and sweet nutty aroma for authentic Indian cooking.',
    perks: [
      '100% Cold-Pressed Lakdi Kolhu Extraction (<40°C)',
      'Rich in Natural MUFA & Heart-Healthy Vitamin E',
      'Zero Palm Oil, Zero Hexane Solvents & Zero Bleach'
    ],
    variants: [
      { id: '500ml', size: '500 ml', price: 300, originalPrice: 375, saveText: '20% OFF' },
      { id: '1L', size: '1 Litre', price: 450, originalPrice: 550, saveText: '18% OFF', badge: '⭐ Popular Choice' },
      { id: '5L', size: '5 Litre', price: 1999, originalPrice: 2450, saveText: '18% OFF', badge: 'Best Value 🔥' }
    ],
    tag: '⭐ Wood-Pressed',
    tagColor: 'gold'
  },

  // 8. SESAME OIL (Kala Til Tel)
  {
    id: 'oil-sesame-1l',
    name: 'Wood-Pressed Black Sesame Oil (Kala Til Tel)',
    shortName: 'Black Sesame Oil',
    category: 'Wood-Pressed Oils',
    categorySlug: 'oils',
    subtitle: 'Cold-Pressed in Traditional Wooden Kolhu • Rich Nutty Aroma & Ayurvedic Pure',
    rating: 4.9,
    reviewsCount: 1120,
    image: '/assets/images/products/Sesame oil/Artboard 1.webp',
    images: [
      '/assets/images/products/Sesame oil/Artboard 1.webp',
      '/assets/images/products/Sesame oil/Artboard 3.webp',
      '/assets/images/products/Sesame oil/Artboard 4.webp',
      '/assets/images/products/Sesame oil/Artboard 2.webp'
    ],
    description: 'Extracted from organically harvested black sesame seeds in traditional wooden Lakdi Kolhu below 38°C. Natural source of zinc, iron, copper, and sesamol antioxidants for culinary perfection and Ayurvedic health.',
    perks: [
      '100% Cold-Pressed Lakdi Kolhu Extraction (<38°C)',
      'Naturally Rich in Calcium, Zinc & Healthy Sesamol',
      'Zero Solvents, Zero Bleach & Zero Argemone',
      'Deep Nutty Aroma & Heart-Healthy Unsaturated Fats'
    ],
    variants: [
      { id: '500ml', size: '500 ml', price: 300, originalPrice: 375, saveText: '20% OFF' },
      { id: '1L', size: '1 Litre', price: 450, originalPrice: 550, saveText: '18% OFF', badge: '⭐ Popular' },
      { id: '5L', size: '5 Litre', price: 1999, originalPrice: 2450, saveText: '18% OFF', badge: 'Mega Saver' }
    ],
    tag: 'Ayurvedic Pure',
    tagColor: 'green'
  },

  // 9. COMBO: PURE DESI GHEE & MUSTARD OIL DUO
  {
    id: 'combo-ghee-mustard-oil',
    name: 'Pure Desi Cow Ghee & Cold-Pressed Mustard Oil Duo',
    shortName: 'Ghee & Mustard Oil Duo',
    category: 'Value Combos',
    categorySlug: 'combos',
    subtitle: '500ml Pure Desi Bilona Ghee + 1L Wood-Pressed Kachi Ghani Mustard Oil',
    rating: 4.9,
    reviewsCount: 520,
    image: '/assets/images/products/Cow Ghee/Artboard 2.webp',
    images: [
      '/assets/images/products/Cow Ghee/Artboard 2.webp',
      '/assets/images/products/Yellow Mustred/Artboard 1.webp',
      '/assets/images/products/Black mustred/Artboard 1.webp',
      '/assets/images/products/Cow Ghee/Artboard 3.webp'
    ],
    description: 'The ultimate Indian kitchen starter kit: aromatic golden curd-churned bilona ghee for rotis & dals, paired with authentic cold-pressed mustard oil for aromatic daily curries.',
    perks: [
      'Complete Kitchen Purity Duo Pack',
      'Exclusive Bundle Savings (23% OFF)',
      '100% Native Pure & Chemical-Free'
    ],
    variants: [
      { id: 'combo-500-1l', size: '500ml Ghee + 1L Oil', price: 1149, originalPrice: 1500, saveText: '23% OFF', badge: 'Healthy Combo' },
      { id: 'combo-1l-5l', size: '1L Ghee + 5L Oil', price: 2999, originalPrice: 3800, saveText: '21% OFF', badge: 'Mega Saver' }
    ],
    tag: 'Healthy Combo',
    tagColor: 'teal'
  }
];

// Map of canonical image sets for each product (Front shot ALWAYS primary)
const PRODUCT_ARTBOARDS: Record<string, { image: string; images: string[] }> = {
  'ghee-pure-desi-1l': {
    image: '/assets/images/products/Cow Ghee/Artboard 2.webp',
    images: [
      '/assets/images/products/Cow Ghee/Artboard 2.webp',
      '/assets/images/products/Cow Ghee/Artboard 3.webp',
      '/assets/images/products/Cow Ghee/Artboard 4.webp',
      '/assets/images/products/Cow Ghee/Artboard 1.webp'
    ]
  },
  'ghee-pure-desi-500ml': {
    image: '/assets/images/products/Cow Ghee/Artboard 2.webp',
    images: [
      '/assets/images/products/Cow Ghee/Artboard 2.webp',
      '/assets/images/products/Cow Ghee/Artboard 3.webp',
      '/assets/images/products/Cow Ghee/Artboard 4.webp',
      '/assets/images/products/Cow Ghee/Artboard 1.webp'
    ]
  },
  'oil-mustard-1l': {
    image: '/assets/images/products/Yellow Mustred/Artboard 1.webp',
    images: [
      '/assets/images/products/Yellow Mustred/Artboard 1.webp',
      '/assets/images/products/Yellow Mustred/Artboard 3.webp',
      '/assets/images/products/Yellow Mustred/Artboard 4.webp',
      '/assets/images/products/Yellow Mustred/Artboard 2.webp'
    ]
  },
  'oil-black-mustard-1l': {
    image: '/assets/images/products/Black mustred/Artboard 1.webp',
    images: [
      '/assets/images/products/Black mustred/Artboard 1.webp',
      '/assets/images/products/Black mustred/Artboard 3.webp',
      '/assets/images/products/Black Mustred/Artboard 3.webp',
      '/assets/images/products/Black mustred/Artboard 4.webp',
      '/assets/images/products/Black mustred/Artboard 2.webp'
    ].filter((v, i, a) => a.indexOf(v) === i)
  },
  'oil-coconut-1l': {
    image: '/assets/images/products/Coconut oil/Artboard 3.webp',
    images: [
      '/assets/images/products/Coconut oil/Artboard 3.webp',
      '/assets/images/products/Coconut oil/Artboard 1.webp',
      '/assets/images/products/Coconut oil/Artboard 4.webp',
      '/assets/images/products/Coconut oil/Artboard 2.webp'
    ]
  },
  'oil-groundnut-1l': {
    image: '/assets/images/products/Groundnut oil/Artboard 1.webp',
    images: [
      '/assets/images/products/Groundnut oil/Artboard 1.webp',
      '/assets/images/products/Groundnut oil/Artboard 3.webp',
      '/assets/images/products/Groundnut oil/Artboard 4.webp',
      '/assets/images/products/Groundnut oil/Artboard 2.webp'
    ]
  },
  'oil-sesame-1l': {
    image: '/assets/images/products/Sesame oil/Artboard 1.webp',
    images: [
      '/assets/images/products/Sesame oil/Artboard 1.webp',
      '/assets/images/products/Sesame oil/Artboard 3.webp',
      '/assets/images/products/Sesame oil/Artboard 4.webp',
      '/assets/images/products/Sesame oil/Artboard 2.webp'
    ]
  },
  'combo-ghee-mustard-oil': {
    image: '/assets/images/products/Cow Ghee/Artboard 2.webp',
    images: [
      '/assets/images/products/Cow Ghee/Artboard 2.webp',
      '/assets/images/products/Yellow Mustred/Artboard 1.webp',
      '/assets/images/products/Black mustred/Artboard 1.webp',
      '/assets/images/products/Cow Ghee/Artboard 3.webp'
    ]
  }
};

export const getStoredProducts = (): Product[] => {
  try {
    const saved = localStorage.getItem('bs_nutri_products');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        let needsSync = false;

        // Strip removed ghee-5l-dolchi or invalid products
        const sanitized = parsed.filter((p: Product) => p.id !== 'ghee-5l-dolchi' && !p.id?.includes('5l-dolchi'));
        if (sanitized.length !== parsed.length) {
          needsSync = true;
        }

        // Upgrade and sync existing saved products with new high-res artboards & official verified pricing
        const migrated = sanitized.map((p: Product) => {
          let updated = { ...p };

          // Match seed product for latest verified price variants (strictly remove 5L if not in seed)
          const seedMatch = initialProductsData.find((ip) => ip.id === p.id);
          if (seedMatch) {
            if (JSON.stringify(updated.variants) !== JSON.stringify(seedMatch.variants)) {
              updated.variants = seedMatch.variants;
              needsSync = true;
            }
          }

          // 1. Direct ID match
          if (PRODUCT_ARTBOARDS[p.id]) {
            const canonical = PRODUCT_ARTBOARDS[p.id];
            const seedMatch = initialProductsData.find((item) => item.id === p.id);
            if (
              seedMatch &&
              updated.name &&
              (updated.name.includes('- 1L') || updated.name.includes('- 500ml'))
            ) {
              updated.name = seedMatch.name;
              updated.shortName = seedMatch.shortName;
              needsSync = true;
            }
            if (
              updated.image !== canonical.image ||
              !updated.images ||
              updated.images.length === 0 ||
              updated.images[0] !== canonical.images[0] ||
              updated.image.includes('Balck') ||
              (updated.image.includes('Artboard 1.png') && (p.id.includes('ghee') || p.id.includes('coconut')))
            ) {
              updated.image = canonical.image;
              updated.images = canonical.images;
              needsSync = true;
            }
            return updated;
          }

          // 2. Keyword based match if ID was customized
          const nameLower = (p.name || '').toLowerCase();
          if (nameLower.includes('sesame') || nameLower.includes('til')) {
            updated.image = PRODUCT_ARTBOARDS['oil-sesame-1l'].image;
            updated.images = PRODUCT_ARTBOARDS['oil-sesame-1l'].images;
            needsSync = true;
          } else if (nameLower.includes('groundnut') || nameLower.includes('moongfali') || nameLower.includes('peanut')) {
            updated.image = PRODUCT_ARTBOARDS['oil-groundnut-1l'].image;
            updated.images = PRODUCT_ARTBOARDS['oil-groundnut-1l'].images;
            needsSync = true;
          } else if (nameLower.includes('coconut') || nameLower.includes('nariyal')) {
            updated.image = PRODUCT_ARTBOARDS['oil-coconut-1l'].image;
            updated.images = PRODUCT_ARTBOARDS['oil-coconut-1l'].images;
            needsSync = true;
          } else if (nameLower.includes('black mustard') || nameLower.includes('kali sarson')) {
            updated.image = PRODUCT_ARTBOARDS['oil-black-mustard-1l'].image;
            updated.images = PRODUCT_ARTBOARDS['oil-black-mustard-1l'].images;
            needsSync = true;
          } else if (nameLower.includes('yellow mustard') || nameLower.includes('peeli') || (nameLower.includes('mustard') && !nameLower.includes('black'))) {
            updated.image = PRODUCT_ARTBOARDS['oil-mustard-1l'].image;
            updated.images = PRODUCT_ARTBOARDS['oil-mustard-1l'].images;
            needsSync = true;
          } else if (nameLower.includes('ghee')) {
            updated.image = PRODUCT_ARTBOARDS['ghee-pure-desi-1l'].image;
            updated.images = PRODUCT_ARTBOARDS['ghee-pure-desi-1l'].images;
            needsSync = true;
          }

          return updated;
        });

        // Ensure sesame oil product is present in migrated list
        const hasSesame = migrated.some((p: Product) => p.id === 'oil-sesame-1l' || (p.name || '').toLowerCase().includes('sesame'));
        if (!hasSesame) {
          const sesameSeed = initialProductsData.find(p => p.id === 'oil-sesame-1l');
          if (sesameSeed) {
            migrated.splice(5, 0, sesameSeed);
            needsSync = true;
          }
        }

        if (needsSync && typeof window !== 'undefined') {
          try {
            localStorage.setItem('bs_nutri_products', JSON.stringify(migrated));
          } catch {}
        }
        return migrated;
      }
    }
  } catch {}
  return initialProductsData;
};

// Global products reference kept in sync
export const productsData: Product[] = getStoredProducts();

export const updateProductsData = (newProducts: Product[]) => {
  try {
    localStorage.setItem('bs_nutri_products', JSON.stringify(newProducts));
  } catch (e) {
    console.warn(e);
  }
  // Mutate in-place so all active imports reflect the latest items immediately
  productsData.length = 0;
  productsData.push(...newProducts);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('bs_nutri_products_updated', { detail: newProducts }));
  }
};

