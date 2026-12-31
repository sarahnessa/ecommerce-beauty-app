import Stripe from 'stripe';

let stripeClient: Stripe | null = null;

export function getStripeClient(): Stripe | null {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (
    !secretKey?.startsWith('sk_test_') ||
    secretKey.length <= 'sk_test_'.length
  )
    return null;
  stripeClient ??= new Stripe(secretKey);
  return stripeClient;
}

export function getStripeWebhookSecret(): string | null {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  return secret?.startsWith('whsec_') && secret.length > 'whsec_'.length
    ? secret
    : null;
}

export function getSiteOrigin(): string | null {
  const raw = process.env.SITE_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/+$/, '');
}
