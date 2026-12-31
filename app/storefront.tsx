'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState, useSyncExternalStore } from 'react';
import type { FormEvent } from 'react';
import {
  Icon,
  products,
  sessionUnlockedEvent,
  subscribeToSessionUnlock,
  getSessionUnlockSnapshot,
  getServerSessionUnlockSnapshot,
} from './storefront/shared';
import type { CartItem, Product, ShippingMethod } from './storefront/shared';
import { Footer } from './storefront/editorial';
import { Header, Home } from './storefront/catalog';
import { BAG_CLEARED_EVENT, loadBag, saveBag } from './storefront/bag-storage';

const AboutPage = dynamic(() =>
  import('./storefront/editorial').then((m) => m.AboutPage)
);
const BlogPage = dynamic(() =>
  import('./storefront/editorial').then((m) => m.BlogPage)
);
const ContactPage = dynamic(() =>
  import('./storefront/editorial').then((m) => m.ContactPage)
);
const PolicyPage = dynamic(() =>
  import('./storefront/editorial').then((m) => m.PolicyPage)
);

const ShopPage = dynamic(() =>
  import('./storefront/catalog').then((m) => m.ShopPage)
);
const ProductPage = dynamic(() =>
  import('./storefront/catalog').then((m) => m.ProductPage)
);

const CartDrawer = dynamic(
  () => import('./storefront/commerce').then((m) => m.CartDrawer),
  { ssr: false }
);
const CheckoutPage = dynamic(() =>
  import('./storefront/commerce').then((m) => m.CheckoutPage)
);

export default function App() {
  const isVercelEnv =
    process.env.NEXT_PUBLIC_VERCEL_ENV === 'production' ||
    process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview';

  const sessionUnlocked = useSyncExternalStore(
    subscribeToSessionUnlock,
    getSessionUnlockSnapshot,
    getServerSessionUnlockSnapshot
  );
  const isAuthenticated = !isVercelEnv || sessionUnlocked;

  const [passwordInput, setPasswordInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [page, setPage] = useState('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartHydrated, setCartHydrated] = useState(false);

  useEffect(() => {
    const onHash = () => setPage(window.location.hash.slice(1) || 'home');
    onHash();
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
    };
  }, []);

  useEffect(() => {
    const hydrateTimer = window.setTimeout(() => {
      setCart(loadBag(window.localStorage));
      setCartHydrated(true);
    }, 0);
    const clearBag = () => setCart([]);
    const syncBag = () => setCart(loadBag(window.localStorage));
    window.addEventListener(BAG_CLEARED_EVENT, clearBag);
    window.addEventListener('storage', syncBag);
    return () => {
      window.clearTimeout(hydrateTimer);
      window.removeEventListener(BAG_CLEARED_EVENT, clearBag);
      window.removeEventListener('storage', syncBag);
    };
  }, []);

  useEffect(() => {
    if (cartHydrated) saveBag(window.localStorage, cart);
  }, [cart, cartHydrated]);

  const handlePasswordSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const expectedPassword = process.env.NEXT_PUBLIC_PREVIEW_PASSWORD;

    if (expectedPassword && passwordInput === expectedPassword) {
      sessionStorage.setItem('site_unlocked', 'true');
      window.dispatchEvent(new Event(sessionUnlockedEvent));
      setErrorMessage('');
    } else {
      setErrorMessage('Incorrect password. Please try again.');
      setPasswordInput('');
    }
  };

  if (isVercelEnv && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-[var(--vanilla-bean)] flex items-center justify-center p-4 font-[family-name:var(--sans)] text-[var(--lavender-label)]">
        <div className="w-full max-w-md bg-[var(--coconut-milk)]/70 backdrop-blur-sm border border-[var(--line)] rounded-2xl p-8 sm:p-10 shadow-sm text-center">
          {/* Soft pastel icon accent */}
          <div className="flex justify-center mb-5">
            <div className="w-14 h-14 rounded-full bg-[var(--cherry-blossom)]/40 border border-[var(--line)] flex items-center justify-center text-[var(--lavender-label)]">
              <Icon name="flower" size={32} />
            </div>
          </div>

          <h1 className="text-3xl font-[family-name:var(--display)] tracking-wide text-[var(--lavender-label)] mb-2 pb-5">
            Daze & Dewy
          </h1>

          <p className="text-sm text-[var(--lavender-label)]/70 leading-relaxed mb-7 max-w-xs mx-auto">
            This preview project is private. Enter the security password to view
            the storefront content.
          </p>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label htmlFor="preview-password" className="sr-only">
                Password
              </label>
              <input
                id="preview-password"
                type="password"
                placeholder="Enter password"
                value={passwordInput}
                autoComplete="username"
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setErrorMessage('');
                }}
                aria-describedby={
                  errorMessage ? 'preview-password-error' : undefined
                }
                aria-invalid={errorMessage ? true : undefined}
                className="w-full px-4 py-3 border border-[var(--line)] rounded-xl text-sm bg-[var(--vanilla-bean)] text-[var(--lavender-label)] placeholder-[var(--lavender-label)]/45 focus:outline-none focus:ring-2 focus:ring-[var(--fresh-lavender)] focus:border-transparent transition-all text-center"
              />
            </div>

            {errorMessage && (
              <p
                id="preview-password-error"
                role="alert"
                className="text-xs text-[var(--raspberry-sorbet)] font-medium"
              >
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[var(--fresh-lavender)] text-[var(--lavender-label)] border border-[var(--line)] py-3 rounded-xl text-sm font-medium hover:bg-[var(--cherry-blossom)]/80 active:scale-[0.99] transition-all tracking-wide cursor-pointer"
            >
              Access Storefront
            </button>
          </form>

          <div className="mt-8 pt-4 border-t border-[var(--line)] text-[10px] text-[var(--lavender-label)]/50 tracking-widest uppercase">
            Protected Preview Environment
          </div>
        </div>
      </div>
    );
  }

  function navigate(next: string) {
    setPage(next);
    window.history.pushState(null, '', `#${next}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function searchProducts(query: string) {
    navigate(`search:${encodeURIComponent(query)}`);
  }

  function addToCart(
    product: Product,
    quantity = 1,
    variantId = product.variants.find((item) => item.price === product.price)
      ?.id ??
      product.variants[0]?.id ??
      'standard'
  ) {
    const variant =
      product.variants.find((item) => item.id === variantId) ??
      product.variants[0];
    const itemPrice = variant?.price ?? product.price;
    const variantLabel = variant?.label ?? 'Standard';
    setCart((current) => {
      const found = current.find(
        (item) => item.id === product.id && item.variantId === variantId
      );
      return found
        ? current.map((item) =>
            item.id === product.id && item.variantId === variantId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...current,
            { ...product, price: itemPrice, quantity, variantId, variantLabel },
          ];
    });
    setCartOpen(true);
  }

  function changeQuantity(cartItem: CartItem, change: number) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === cartItem.id && item.variantId === cartItem.variantId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function addCheckoutSuggestion(product: Product) {
    const variant =
      product.variants.find((item) => item.price === product.price) ??
      product.variants[0];
    if (variant) addToCart(product, 1, variant.id);
  }

  async function startTestCheckout(email: string, shipping: ShippingMethod) {
    if (!cart.length) throw new Error('The bag is empty.');
    const checkoutEndpoint =
      process.env.NEXT_PUBLIC_CHECKOUT_API_URL || '/api/checkout/session/';
    const response = await fetch(checkoutEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        shipping,
        items: cart.map((item) => ({
          productId: item.id,
          variantId: item.variantId,
          quantity: item.quantity,
        })),
      }),
    });
    if (!response.ok) throw new Error('Test checkout is unavailable.');
    const result: unknown = await response.json();
    if (
      !result ||
      typeof result !== 'object' ||
      !('url' in result) ||
      typeof result.url !== 'string'
    ) {
      throw new Error('Test checkout is unavailable.');
    }
    const checkoutUrl = new URL(result.url);
    if (
      checkoutUrl.protocol !== 'https:' ||
      checkoutUrl.hostname !== 'checkout.stripe.com'
    ) {
      throw new Error('Test checkout is unavailable.');
    }
    window.location.assign(checkoutUrl.toString());
  }

  let content;
  if (page === 'home') {
    content = <Home onNavigate={navigate} onAdd={addToCart} />;
  } else if (page === 'about') {
    content = <AboutPage onNavigate={navigate} />;
  } else if (page === 'contact') {
    content = <ContactPage />;
  } else if (page === 'checkout') {
    content = (
      <CheckoutPage
        items={cart}
        onNavigate={navigate}
        onContinue={startTestCheckout}
        onAddSuggestion={addCheckoutSuggestion}
      />
    );
  } else if (page === 'blog') {
    content = <BlogPage onNavigate={navigate} />;
  } else if (page === 'privacy' || page === 'terms' || page === 'shipping') {
    content = <PolicyPage page={page} onNavigate={navigate} />;
  } else if (page === 'new') {
    content = (
      <ShopPage selected="New" onNavigate={navigate} onAdd={addToCart} />
    );
  } else if (page.startsWith('product:')) {
    const productId = Number(page.slice('product:'.length));
    const product = products.find((item) => item.id === productId);
    content = product ? (
      <ProductPage product={product} onNavigate={navigate} onAdd={addToCart} />
    ) : (
      <ShopPage onNavigate={navigate} onAdd={addToCart} />
    );
  } else if (page.startsWith('category:')) {
    content = (
      <ShopPage
        selected={page.replace('category:', '')}
        onNavigate={navigate}
        onAdd={addToCart}
      />
    );
  } else if (page.startsWith('brand:')) {
    content = (
      <ShopPage
        selectedBrand={decodeURIComponent(page.slice('brand:'.length))}
        onNavigate={navigate}
        onAdd={addToCart}
      />
    );
  } else if (page.startsWith('search:')) {
    content = (
      <ShopPage
        searchQuery={decodeURIComponent(page.slice('search:'.length))}
        onNavigate={navigate}
        onAdd={addToCart}
      />
    );
  } else {
    content = <ShopPage onNavigate={navigate} onAdd={addToCart} />;
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-shell">
      <Header
        cartCount={cartCount}
        onCart={() => setCartOpen(true)}
        onNavigate={navigate}
        onSearch={searchProducts}
      />
      {content}
      <Footer onNavigate={navigate} />
      <CartDrawer
        items={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onQuantity={changeQuantity}
        onCheckout={() => {
          setCartOpen(false);
          navigate('checkout');
        }}
      />
    </div>
  );
}
