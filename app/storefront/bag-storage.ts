import { products } from './catalog-data';
import type { CartItem } from './shared';

export const BAG_STORAGE_KEY = 'daze-dewy:shopping-bag:v1';
export const BAG_CLEARED_EVENT = 'daze-dewy:bag-cleared';

type StoredBag = {
  version: 1;
  items: Array<{ productId: number; variantId: string; quantity: number }>;
};

export function loadBag(storage: Storage): CartItem[] {
  const raw = storage.getItem(BAG_STORAGE_KEY);
  if (!raw) return [];

  try {
    const value: unknown = JSON.parse(raw);
    if (!isStoredBag(value)) {
      storage.removeItem(BAG_STORAGE_KEY);
      return [];
    }
    return value.items.flatMap((storedItem) => {
      const product = products.find((item) => item.id === storedItem.productId);
      const variant = product?.variants.find(
        (item) => item.id === storedItem.variantId
      );
      if (!product || !variant) return [];
      return [
        {
          ...product,
          price: variant.price,
          variantId: variant.id,
          variantLabel: variant.label,
          quantity: storedItem.quantity,
        },
      ];
    });
  } catch {
    storage.removeItem(BAG_STORAGE_KEY);
    return [];
  }
}

export function saveBag(storage: Storage, items: CartItem[]): void {
  const bag: StoredBag = {
    version: 1,
    items: items.map(({ id, variantId, quantity }) => ({
      productId: id,
      variantId,
      quantity,
    })),
  };
  storage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
}

function isStoredBag(value: unknown): value is StoredBag {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  if (record.version !== 1 || !Array.isArray(record.items)) return false;
  return record.items.every((item: unknown) => {
    if (!item || typeof item !== 'object') return false;
    const entry = item as Record<string, unknown>;
    return (
      Number.isInteger(entry.productId) &&
      typeof entry.variantId === 'string' &&
      Number.isInteger(entry.quantity) &&
      Number(entry.quantity) > 0 &&
      Number(entry.quantity) <= 20
    );
  });
}
