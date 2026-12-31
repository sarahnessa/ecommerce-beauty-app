'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Action, Heading, Icon, NavLink, withBasePath } from './shared';
import type { CartItem, Product, ShippingMethod } from './shared';
import { getShippingCost, products } from './shared';

export function CartDrawer({
  items,
  open,
  onClose,
  onQuantity,
  onCheckout,
}: {
  items: CartItem[];
  open: boolean;
  onClose: () => void;
  onQuantity: (item: CartItem, change: number) => void;
  onCheckout: () => void;
}) {
  useEffect(() => {
    if (!open) return;

    const closeCartOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', closeCartOnEscape);
    return () => document.removeEventListener('keydown', closeCartOnEscape);
  }, [onClose, open]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const remaining = Math.max(0, 75 - subtotal);
  return (
    <>
      <button
        type="button"
        className={`cart-overlay ${open ? 'visible' : ''}`}
        onClick={onClose}
        aria-label="Close shopping bag"
      />
      <aside
        className={`cart-drawer ${open ? 'open' : ''}`}
        aria-label="Shopping bag"
        role="dialog"
        aria-modal="true"
        inert={!open}
      >
        <div className="cart-header">
          <div>
            <p className="kicker">Your selection</p>
            <Heading className="cart-title">Shopping bag</Heading>
          </div>
          <Action
            className="drawer-close"
            onClick={onClose}
            ariaLabel="Close bag"
          >
            <Icon name="close" />
          </Action>
        </div>
        {items.length === 0 ? (
          <div className="empty-cart">
            <Heading className="cart-title">Your bag is waiting.</Heading>
            <p>Add something lovely to begin your ritual.</p>
            <Action className="form-submit" onClick={onClose}>
              Continue shopping
            </Action>
          </div>
        ) : (
          <>
            <div className="shipping-meter">
              <p>
                {remaining > 0
                  ? `You're $${remaining.toFixed(0)} away from complimentary shipping.`
                  : "You've unlocked complimentary shipping."}
              </p>
              <div>
                <span
                  style={{ width: `${Math.min(100, (subtotal / 75) * 100)}%` }}
                />
              </div>
            </div>
            <div className="cart-items">
              {items.map((item) => (
                <article
                  className="cart-item"
                  key={`${item.id}-${item.variantId}`}
                >
                  <Image
                    width={900}
                    height={900}
                    src={withBasePath(item.image)}
                    alt={item.name}
                    loading="eager"
                  />
                  <div>
                    <p className="eyebrow">{item.brand}</p>
                    <Heading as="subsection">{item.name}</Heading>
                    <p className="cart-item-variant">{item.variantLabel}</p>
                    <p>${item.price}</p>
                    <div className="quantity">
                      <Action
                        onClick={() => onQuantity(item, -1)}
                        ariaLabel={`Remove one ${item.name}`}
                      >
                        <Icon name="minus" size={14} />
                      </Action>
                      <span>{item.quantity}</span>
                      <Action
                        onClick={() => onQuantity(item, 1)}
                        ariaLabel={`Add one ${item.name}`}
                      >
                        <Icon name="plus" size={14} />
                      </Action>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="cart-footer">
              <div className="subtotal">
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <p>
                Shipping is confirmed at checkout. Taxes are not configured in
                this demo.
              </p>
              <Action className="checkout-button" onClick={onCheckout}>
                Checkout <Icon name="arrow" size={18} />
              </Action>
              <div className="cart-assurance">
                <span>SECURE CHECKOUT</span>
                <span>EASY RETURNS</span>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

export function CheckoutPage({
  items,
  onNavigate,
  onContinue,
  onAddSuggestion,
}: {
  items: CartItem[];
  onNavigate: (page: string) => void;
  onContinue: (email: string, shipping: ShippingMethod) => Promise<void>;
  onAddSuggestion: (product: Product) => void;
}) {
  const [shipping, setShipping] = useState<ShippingMethod>('standard');
  const [checkoutPending, setCheckoutPending] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [cardCopied, setCardCopied] = useState(false);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const suggestions = products
    .filter((product) => !items.some((item) => item.id === product.id))
    .slice(0, 3);

  return (
    <main className="checkout-page">
      <div className="checkout-topline">
        <NavLink page="shop" onNavigate={onNavigate} className="checkout-back">
          ← Continue shopping
        </NavLink>
        <span className="checkout-wordmark">Daze & Dewy</span>
        <span className="checkout-secure">Secure checkout</span>
      </div>
      <div className="checkout-layout">
        <form
          className="checkout-form"
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            setCheckoutPending(true);
            setCheckoutError('');
            void onContinue(String(formData.get('checkout_email')), shipping)
              .catch(() =>
                setCheckoutError(
                  'Test checkout could not be started. Please try again.'
                )
              )
              .finally(() => setCheckoutPending(false));
          }}
        >
          <p className="kicker">Your ritual, nearly there</p>
          <Heading as="page" className="checkout-title">
            Checkout
          </Heading>
          <section>
            <Heading as="subsection">Contact</Heading>
            <label>
              Email address
              <input
                name="checkout_email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
            </label>
          </section>
          <section>
            <Heading as="subsection">Shipping method</Heading>
            <div className="shipping-options">
              <label className="shipping-option">
                <input
                  type="radio"
                  name="shipping_method"
                  value="standard"
                  checked={shipping === 'standard'}
                  onChange={() => setShipping('standard')}
                />
                <span>
                  <strong>Standard shipping</strong>
                  <small>5–7 business days · USPS</small>
                </span>
                <b>{subtotal >= 75 ? 'Free' : '$6.00'}</b>
              </label>
              <label className="shipping-option">
                <input
                  type="radio"
                  name="shipping_method"
                  value="expedited"
                  checked={shipping === 'expedited'}
                  onChange={() => setShipping('expedited')}
                />
                <span>
                  <strong>Expedited shipping</strong>
                  <small>2–3 business days · FedEx</small>
                </span>
                <b>$18.00</b>
              </label>
            </div>
            <p className="shipping-free-note">
              Standard shipping is on us when your order is $75 or more.
            </p>
          </section>
          <aside
            className="stripe-demo-note"
            aria-label="Stripe test card guidance"
          >
            <strong className="text-[16px]">Demo / Stripe Test Mode</strong>
            <p>
              Successful test payment: <code>4242 4242 4242 4242</code> · any
              future expiry · any CVC
            </p>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText('4242424242424242');
                  setCardCopied(true);
                } catch {
                  setCardCopied(false);
                }
              }}
            >
              Copy test card number
            </button>
            <span
              role="status"
              aria-live="polite"
              className="italic text-[13px]"
            >
              {cardCopied ? 'Test card number copied.' : ''}
            </span>
            <p>
              Decline test: <code>4000 0000 0000 0002</code>
            </p>
          </aside>
          {checkoutError && (
            <p className="checkout-error" role="alert">
              {checkoutError}
            </p>
          )}
          <Action
            className="checkout-button checkout-continue"
            type="submit"
            disabled={checkoutPending || items.length === 0}
          >
            {checkoutPending
              ? 'Opening secure checkout…'
              : 'Continue to Stripe Test Checkout'}{' '}
            <Icon name="arrow" size={18} />
          </Action>
        </form>
        <aside className="checkout-summary">
          <Heading as="subsection">Your bag</Heading>
          {items.length ? (
            items.map((item) => (
              <div
                className="checkout-summary-item"
                key={`${item.id}-${item.variantId}`}
              >
                <Image
                  width={900}
                  height={900}
                  src={withBasePath(item.image)}
                  alt=""
                  loading="eager"
                />
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.variantLabel}</small>
                  <span>
                    {item.quantity} × ${item.price.toFixed(2)}
                  </span>
                </div>
                <span>${(item.quantity * item.price).toFixed(2)}</span>
              </div>
            ))
          ) : (
            <p>Your bag is empty.</p>
          )}
          <div className="checkout-summary-total">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <div className="checkout-summary-total checkout-shipping-total">
            <span>Shipping</span>
            <strong>
              {getShippingCost(subtotal, shipping) === 0
                ? 'Free'
                : `$${getShippingCost(subtotal, shipping).toFixed(2)}`}
            </strong>
          </div>
          <p className="checkout-summary-note">
            Taxes are not configured in this demo checkout.
          </p>
          {suggestions.length > 0 && (
            <section className="checkout-suggestions">
              <p className="kicker">A little something extra</p>
              <Heading as="subsection">You might love</Heading>
              {suggestions.map((product) => (
                <article className="checkout-suggestion" key={product.id}>
                  <Image
                    src={withBasePath(product.image)}
                    width={900}
                    height={900}
                    alt=""
                    loading="eager"
                  />
                  <div>
                    <strong>{product.name}</strong>
                    <span>${product.price.toFixed(2)}</span>
                  </div>
                  <Action
                    className="checkout-add-suggestion"
                    onClick={() => onAddSuggestion(product)}
                  >
                    Add
                  </Action>
                </article>
              ))}
            </section>
          )}
        </aside>
      </div>
    </main>
  );
}
