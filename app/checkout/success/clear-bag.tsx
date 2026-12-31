'use client';

import { useEffect } from 'react';
import {
  BAG_CLEARED_EVENT,
  BAG_STORAGE_KEY,
} from '@/app/storefront/bag-storage';

export default function ClearBagAfterPaidCheckout({ paid }: { paid: boolean }) {
  useEffect(() => {
    if (!paid) return;
    window.localStorage.removeItem(BAG_STORAGE_KEY);
    window.dispatchEvent(new Event(BAG_CLEARED_EVENT));
  }, [paid]);
  return null;
}
