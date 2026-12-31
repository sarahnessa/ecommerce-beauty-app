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
    variants: [{ id: 'standard', label: 'Standard', price: 28 }],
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
    variants: [{ id: 'set', label: 'Ritual set', price: 64 }],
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
