export type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
  concerns: string[];
  ingredients: string[];
  rituals: { am: string[]; pm: string[] };
  variants: ProductVariant[];
};

export type ProductVariant = {
  id: string;
  label: string;
  price: number;
};

export type ShippingMethod = 'standard' | 'expedited';

export function getShippingCost(
  subtotal: number,
  method: ShippingMethod
): number {
  if (method === 'expedited') return 18;
  return subtotal >= 75 ? 0 : 6;
}

type BaseProduct = Omit<
  Product,
  'concerns' | 'ingredients' | 'rituals' | 'variants'
>;

const baseProducts: BaseProduct[] = [
  {
    id: 1,
    name: 'Daily Cloud Cream',
    brand: 'Daze & Dewy',
    category: 'Skincare',
    price: 42,
    badge: 'New',
    image: '/products/skincare.svg',
  },
  {
    id: 2,
    name: 'Soft Tint Lip Colour',
    brand: 'Studio Form',
    category: 'Makeup',
    price: 28,
    badge: 'Bestseller',
    image: '/products/makeup.svg',
  },
  {
    id: 3,
    name: 'Dew Drop Serum',
    brand: 'Daze & Dewy',
    category: 'Skincare',
    price: 58,
    image: '/products/serum.svg',
  },
  {
    id: 4,
    name: 'Bonbon Bath Ritual Set',
    brand: 'Bonbon Bloom',
    category: 'Bath & Body',
    price: 64,
    badge: 'Exclusive',
    image: '/products/body.svg',
  },
  {
    id: 5,
    name: 'Quiet Evening Candle',
    brand: 'Soft Ritual',
    category: 'Candles',
    price: 46,
    badge: 'New',
    image: '/products/candle.svg',
  },
  {
    id: 6,
    name: 'Comfort Skin Balm',
    brand: 'Daze & Dewy',
    category: 'Skincare',
    price: 39,
    badge: 'New',
    image: '/products/skincare.svg',
  },
  {
    id: 7,
    name: 'Daydream Colour Palette',
    brand: 'Studio Form',
    category: 'Makeup',
    price: 36,
    image: '/products/makeup.svg',
  },
  {
    id: 8,
    name: 'Smooth Stone Tool',
    brand: 'Daze & Dewy',
    category: 'Tools',
    price: 32,
    image: '/products/tool.svg',
  },
  {
    id: 9,
    name: 'Vanilla Taffy Body Wash',
    brand: 'Bonbon Bloom',
    category: 'Bath & Body',
    price: 36,
    badge: 'Bestseller',
    image: '/products/body.svg',
  },
  {
    id: 10,
    name: 'Daily Soft Body Lotion',
    brand: 'Soft Ritual',
    category: 'Bath & Body',
    price: 38,
    image: '/products/body.svg',
  },
  {
    id: 11,
    name: 'Everyday Deodorant',
    brand: 'Soft Ritual',
    category: 'Bath & Body',
    price: 24,
    badge: 'New',
    image: '/products/body.svg',
  },
  {
    id: 12,
    name: 'Soft Cloud Body Mist',
    brand: 'Soft Ritual',
    category: 'Bath & Body',
    price: 42,
    image: '/products/body.svg',
  },
  {
    id: 13,
    name: 'Marshmallow Melt Hand Cream',
    brand: 'Bonbon Bloom',
    category: 'Skincare',
    price: 22,
    image: '/products/skincare.svg',
  },
  {
    id: 14,
    name: 'Polishing Body Scrub',
    brand: 'Daze & Dewy',
    category: 'Bath & Body',
    price: 32,
    badge: 'Exclusive',
    image: '/products/body.svg',
  },
  {
    id: 15,
    name: 'Rich Day Cream',
    brand: 'Daze & Dewy',
    category: 'Skincare',
    price: 28,
    badge: 'Bestseller',
    image: '/products/skincare.svg',
  },
  {
    id: 16,
    name: 'Gentle Cleansing Bar',
    brand: 'Soft Ritual',
    category: 'Bath & Body',
    price: 18,
    image: '/products/body.svg',
  },
  {
    id: 17,
    name: 'Glow Body Oil',
    brand: 'Daze & Dewy',
    category: 'Bath & Body',
    price: 38,
    badge: 'New',
    image: '/products/serum.svg',
  },
  {
    id: 18,
    name: 'Gentle Body Cleanser',
    brand: 'Soft Ritual',
    category: 'Bath & Body',
    price: 26,
    image: '/products/body.svg',
  },
  {
    id: 19,
    name: 'Sunbeam Candle',
    brand: 'Wick & Wonder',
    category: 'Candles',
    price: 34,
    image: '/products/candle.svg',
  },
  {
    id: 20,
    name: 'Evening Candle Set',
    brand: 'Wick & Wonder',
    category: 'Candles',
    price: 58,
    badge: 'Exclusive',
    image: '/products/candle.svg',
  },
];

const productDetails: Record<
  number,
  Pick<Product, 'concerns' | 'ingredients' | 'rituals' | 'variants'>
> = {
  1: {
    concerns: ['Dryness', 'Sensitivity'],
    ingredients: ['Ceramides', 'Squalane', 'Oat extract'],
    rituals: {
      am: [
        'Warm a pearl-sized amount between fingertips.',
        'Press over face and neck after serum.',
      ],
      pm: [
        'Smooth a generous layer over clean skin.',
        'Let it settle before sleep.',
      ],
    },
    variants: [
      { id: '30ml', label: '30 ml', price: 28 },
      { id: '50ml', label: '50 ml', price: 42 },
    ],
  },
  2: {
    concerns: ['Dullness'],
    ingredients: ['Castor seed oil', 'Vitamin E', 'Plant waxes'],
    rituals: {
      am: [
        'Swipe from the center of lips outward.',
        'Build a second layer for richer color.',
      ],
      pm: [
        'Remove with your preferred gentle cleanser.',
        'Apply a nourishing lip balm.',
      ],
    },
    variants: [
      { id: 'mini-3g', label: '3 g (Mini)', price: 18 },
      { id: 'full-6g', label: '6 g (Full size)', price: 28 },
    ],
  },
  3: {
    concerns: ['Dehydration', 'Dullness'],
    ingredients: ['Hyaluronic acid', 'Niacinamide', 'Glycerin'],
    rituals: {
      am: [
        'Apply two drops to damp, clean skin.',
        'Follow with moisturizer and SPF.',
      ],
      pm: [
        'Press two drops into clean skin.',
        'Layer moisturizer over the serum.',
      ],
    },
    variants: [
      { id: '15ml', label: '15 ml', price: 34 },
      { id: '30ml', label: '30 ml', price: 58 },
    ],
  },
  4: {
    concerns: ['Relaxation'],
    ingredients: ['Cocoa butter', 'Sweet almond oil', 'Sea salt'],
    rituals: {
      am: ['Use the wash in a warm shower.', 'Finish with the body cream.'],
      pm: [
        'Soak with the bath blend as directed.',
        'Follow with a slow body massage.',
      ],
    },
    variants: [
      { id: 'duo-set', label: 'Discovery set', price: 38 },
      { id: 'ritual-set', label: 'Ritual set', price: 64 },
    ],
  },
  5: {
    concerns: ['Relaxation'],
    ingredients: ['Soy wax', 'Coconut wax', 'Cotton wick'],
    rituals: {
      am: [
        'Trim wick to 5 mm before lighting.',
        'Burn within sight on a stable surface.',
      ],
      pm: [
        'Light for a cozy evening ritual.',
        'Extinguish after four hours and let cool.',
      ],
    },
    variants: [{ id: '220g', label: '220 g', price: 46 }],
  },
  6: {
    concerns: ['Dryness', 'Sensitivity'],
    ingredients: ['Ceramides', 'Colloidal oat', 'Squalane'],
    rituals: {
      am: ['Tap a small amount over dry patches.', 'Follow with SPF.'],
      pm: ['Press a thicker layer onto chapped areas overnight.'],
    },
    variants: [
      { id: '30ml', label: '30 ml', price: 26 },
      { id: '75ml', label: '75 ml', price: 39 },
      { id: '150ml', label: '150 ml', price: 58 },
    ],
  },
  9: {
    concerns: ['Dryness', 'Comfort'],
    ingredients: ['Glycerin', 'Shea butter', 'Vanilla bean extract'],
    rituals: {
      am: ['Lather onto wet skin and rinse thoroughly.'],
      pm: ['Massage over damp skin to unwind, then rinse.'],
    },
    variants: [
      { id: '250ml', label: '250 ml', price: 24 },
      { id: '500ml', label: '500 ml', price: 36 },
      { id: '1000ml-refill', label: '1 L Refill pouch', price: 56 },
    ],
  },
  10: {
    concerns: ['Dryness', 'Comfort'],
    ingredients: ['Glycerin', 'Shea butter', 'Jojoba oil'],
    rituals: {
      am: ['Smooth over legs, arms, and shoulders after showering.'],
      pm: ['Reapply to elbows, knees, and shins before bed.'],
    },
    variants: [
      { id: '100ml', label: '100 ml (Travel)', price: 18 },
      { id: '250ml', label: '250 ml', price: 38 },
      { id: '500ml', label: '500 ml', price: 58 },
    ],
  },
  11: {
    concerns: ['Comfort'],
    ingredients: ['Arrowroot powder', 'Coconut oil', 'Magnesium hydroxide'],
    rituals: {
      am: ['Glide 2–3 swipes over clean, dry underarms.'],
      pm: ['Optional: reapply after evening workouts or showers.'],
    },
    variants: [
      { id: '35g', label: '35 g (Mini)', price: 14 },
      { id: '75g', label: '75 g', price: 24 },
    ],
  },
  12: {
    concerns: ['Comfort', 'Relaxation'],
    ingredients: ['Glycerin', 'Aloe leaf juice', 'Chamomile water'],
    rituals: {
      am: ['Mist lightly over pulse points, hair, or clothing.'],
      pm: ['Spray over linens or shoulders for a soft finish.'],
    },
    variants: [
      { id: '50ml', label: '50 ml (Travel)', price: 22 },
      { id: '150ml', label: '150 ml', price: 42 },
      { id: '250ml', label: '250 ml', price: 58 },
    ],
  },
  13: {
    concerns: ['Dryness', 'Sensitivity'],
    ingredients: ['Shea butter', 'Glycerin', 'Marshmallow root extract'],
    rituals: {
      am: ['Massage a pea-sized amount into hands and cuticles.'],
      pm: ['Apply generously before sleep and let absorb.'],
    },
    variants: [
      { id: '30ml', label: '30 ml (Pocket)', price: 14 },
      { id: '75ml', label: '75 ml', price: 22 },
    ],
  },
  14: {
    concerns: ['Dryness', 'Comfort'],
    ingredients: ['Fine sugar', 'Sweet almond oil', 'Shea butter'],
    rituals: {
      am: ['Buff gently in circular motions once or twice a week.'],
      pm: ['Use on damp skin before rinsing, then moisturize.'],
    },
    variants: [
      { id: '150g', label: '150 g', price: 20 },
      { id: '300g', label: '300 g', price: 32 },
      { id: '500g', label: '500 g', price: 46 },
    ],
  },
  15: {
    concerns: ['Dryness', 'Sensitivity'],
    ingredients: ['Squalane', 'Niacinamide', 'Ceramides'],
    rituals: {
      am: ['Smooth over face and neck; finish with sunscreen.'],
      pm: ['Layer over hydrating serum for extra cushion.'],
    },
    variants: [
      { id: '30ml', label: '30 ml', price: 28 },
      { id: '50ml', label: '50 ml', price: 42 },
    ],
  },
  16: {
    concerns: ['Dryness', 'Comfort'],
    ingredients: ['Olive oil saponified', 'Shea butter', 'Kaolin clay'],
    rituals: {
      am: ['Work into a creamy lather between hands and rinse.'],
      pm: ['Store on a draining soap dish between uses.'],
    },
    variants: [
      { id: '100g', label: '100 g', price: 18 },
      { id: '300g-trio', label: '3 × 100 g Trio', price: 46 },
    ],
  },
  17: {
    concerns: ['Dryness', 'Dullness'],
    ingredients: ['Squalane', 'Rosehip oil', 'Vitamin E'],
    rituals: {
      am: ['Warm a few drops in palms and press onto slightly damp skin.'],
      pm: ['Massage over legs and collarbones after bathing.'],
    },
    variants: [
      { id: '50ml', label: '50 ml (Travel)', price: 24 },
      { id: '100ml', label: '100 ml', price: 38 },
      { id: '200ml', label: '200 ml', price: 62 },
    ],
  },
  18: {
    concerns: ['Dryness', 'Comfort'],
    ingredients: ['Glycerin', 'Panthenol', 'Oat amino acids'],
    rituals: {
      am: ['Massage over damp skin and rinse with lukewarm water.'],
      pm: ['Use as a gentle, non-stripping daily wash.'],
    },
    variants: [
      { id: '250ml', label: '250 ml', price: 26 },
      { id: '500ml', label: '500 ml', price: 40 },
    ],
  },
};

const categoryDetails: Record<
  string,
  Pick<Product, 'concerns' | 'ingredients' | 'rituals'>
> = {
  Skincare: {
    concerns: ['Dryness', 'Sensitivity'],
    ingredients: ['Glycerin', 'Plant-derived emollients', 'Vitamin E'],
    rituals: {
      am: ['Apply to clean, dry skin.', 'Layer with SPF as the final step.'],
      pm: [
        'Massage into clean skin.',
        'Use as the final step in your routine.',
      ],
    },
  },
  Makeup: {
    concerns: ['Dullness'],
    ingredients: ['Castor seed oil', 'Vitamin E', 'Plant waxes'],
    rituals: {
      am: [
        'Apply a light first layer.',
        'Build color where you want more definition.',
      ],
      pm: [
        'Remove with a gentle cleanser.',
        'Follow with your usual evening routine.',
      ],
    },
  },
  'Bath & Body': {
    concerns: ['Dryness', 'Comfort'],
    ingredients: ['Glycerin', 'Shea butter', 'Plant oils'],
    rituals: {
      am: [
        'Apply to clean, dry skin.',
        'Allow a moment to absorb before dressing.',
      ],
      pm: [
        'Massage into skin after bathing.',
        'Reapply to areas that feel dry.',
      ],
    },
  },
  Candles: {
    concerns: ['Relaxation'],
    ingredients: ['Soy wax', 'Coconut wax', 'Cotton wick'],
    rituals: {
      am: [
        'Trim wick to 5 mm before lighting.',
        'Burn within sight on a stable surface.',
      ],
      pm: [
        'Light for a cozy evening ritual.',
        'Extinguish after four hours and let cool.',
      ],
    },
  },
  Tools: {
    concerns: ['Tension'],
    ingredients: ['Natural stone', 'Polished surface', 'Reusable design'],
    rituals: {
      am: [
        'Glide gently over clean skin.',
        'Move from the center of the face outward.',
      ],
      pm: ['Use with a facial oil for slip.', 'Clean and dry after each use.'],
    },
  },
};

export const products: Product[] = baseProducts.map((product) => {
  const detail = productDetails[product.id] ?? {
    ...(categoryDetails[product.category] ?? categoryDetails.Skincare),
    variants: [{ id: 'standard', label: 'Standard', price: product.price }],
  };
  return { ...product, ...detail };
});
