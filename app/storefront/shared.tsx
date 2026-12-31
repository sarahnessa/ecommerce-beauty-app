'use client';
import type { ReactNode } from 'react';
import type { Product } from './catalog-data';

const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '');

export function withBasePath(path: string): string {
  if (!path.startsWith('/')) return path;
  if (!BASE_PATH) return path;

  const normalized = path.replace(new RegExp(`^(?:${BASE_PATH})+`), '');
  return `${BASE_PATH}${normalized.startsWith('/') ? normalized : `/${normalized}`}`;
}

export { products, getShippingCost } from './catalog-data';
export type { Product, ProductVariant } from './catalog-data';
export type CartItem = Product & {
  quantity: number;
  variantId: string;
  variantLabel: string;
};
export type { ShippingMethod } from './catalog-data';
export const categories = [
  'New',
  'Skincare',
  'Makeup',
  'Bath & Body',
  'Candles',
  'Tools',
];
export const marqueePhrases = [
  'SMALL-BATCH BEAUTY',
  'CULT-FAVORITE BRANDS',
  'RITUALS FOR REAL LIFE',
  'GOOD SKIN DAYS',
  'COLOR OUTSIDE THE LINES',
  'YOUR DAILY DOSE OF JOY',
];

export const sessionUnlockedEvent = 'daze-dewy:session-unlocked';

export function subscribeToSessionUnlock(onChange: () => void) {
  window.addEventListener(sessionUnlockedEvent, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(sessionUnlockedEvent, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function getSessionUnlockSnapshot() {
  return window.sessionStorage.getItem('site_unlocked') === 'true';
}

export function getServerSessionUnlockSnapshot() {
  return false;
}

export function Icon({
  name,
  size = 20,
}: {
  name:
    'bag' | 'arrow' | 'menu' | 'close' | 'plus' | 'minus' | 'search' | 'flower';
  size?: number;
}) {
  const paths: Record<string, ReactNode> = {
    bag: (
      <>
        <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" />
        <path d="M6.5 8h11l1 9.5a2 2 0 0 1-2 2.2h-9a2 2 0 0 1-2-2.2L6.5 8Z" />
        <path d="M10.5 12.5c0-.9 1.1-1.2 1.5-.4.4-.8 1.5-.5 1.5.4 0 .7-.6 1.2-1.5 2-.9-.8-1.5-1.3-1.5-2Z" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    menu: (
      <>
        <path d="M4 8h16M4 16h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    search: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 4 4" />
      </>
    ),
    flower: (
      <>
        <path d="M12 18.5C8.8 15.3 4.2 11.7 4.2 7.7c0-3.4 4.3-4.4 7.8 3.3" />
        <path d="M12 18.5c3.2-3.2 7.8-6.8 7.8-10.8 0-3.4-4.3-4.4-7.8 3.3" />
        <path d="M12 11c-3.2-5.8-1.9-7.5 0-7.5s3.2 1.7 0 7.5Z" />
        <path d="M12 18.5c-2-3.7-3.7-7.3-3.7-11.4M12 18.5c2-3.7 3.7-7.3 3.7-11.4" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function Action({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
  ariaExpanded,
  disabled = false,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  ariaLabel?: string;
  ariaExpanded?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function NavLink({
  children,
  page,
  onNavigate,
  className = '',
}: {
  children: ReactNode;
  page: string;
  onNavigate: (page: string) => void;
  className?: string;
}) {
  return (
    <a
      href={`#${page}`}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(page);
      }}
      className={className}
    >
      {children}
    </a>
  );
}

export function Heading({
  as = 'section',
  children,
  className = '',
  id,
}: {
  as?: 'page' | 'section' | 'subsection';
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const level = as === 'page' ? 1 : as === 'section' ? 2 : 3;
  if (level === 1)
    return (
      <h1 id={id} className={className}>
        {children}
      </h1>
    );
  if (level === 2)
    return (
      <h2 id={id} className={className}>
        {children}
      </h2>
    );
  return (
    <h3 id={id} className={className}>
      {children}
    </h3>
  );
}
