import { afterEach, describe, expect, it } from 'vitest';
import { BAG_STORAGE_KEY, loadBag, saveBag } from './bag-storage';
import { products } from './catalog-data';
import type { CartItem } from './shared';

describe('shopping bag persistence', () => {
  afterEach(() => window.localStorage.clear());

  it('persists only product IDs, variant IDs, and quantities, then restores catalog prices', () => {
    const product = products[0];
    const variant = product.variants[1];
    const item: CartItem = {
      ...product,
      price: variant.price,
      variantId: variant.id,
      variantLabel: variant.label,
      quantity: 2,
    };

    saveBag(window.localStorage, [item]);
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    expect(raw).toBe(
      JSON.stringify({
        version: 1,
        items: [{ productId: 1, variantId: '50ml', quantity: 2 }],
      })
    );
    expect(loadBag(window.localStorage)).toEqual([item]);
  });

  it('clears corrupt JSON and rejects stale or invalid product data', () => {
    window.localStorage.setItem(BAG_STORAGE_KEY, '{not-json');
    expect(loadBag(window.localStorage)).toEqual([]);
    expect(window.localStorage.getItem(BAG_STORAGE_KEY)).toBeNull();

    window.localStorage.setItem(
      BAG_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        items: [{ productId: 999, variantId: 'missing', quantity: 1 }],
      })
    );
    expect(loadBag(window.localStorage)).toEqual([]);
  });
});
