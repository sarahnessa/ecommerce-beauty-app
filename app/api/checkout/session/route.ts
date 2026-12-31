import { z } from 'zod';
import { getShippingCost, products } from '@/app/storefront/catalog-data';
import { getSiteOrigin, getStripeClient } from '@/app/lib/stripe';

export const runtime = 'nodejs';

const ALLOWED_ORIGINS = new Set([
  // Replace <your-github-username> with your actual GitHub org/user
  'https://<your-github-username>.github.io',
  'http://localhost:3000',
]);

function getCorsHeaders(request: Request): HeadersInit {
  const origin = request.headers.get('origin') ?? '';
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };

  if (ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }

  return headers;
}

function jsonWithCors(
  request: Request,
  body: unknown,
  init?: ResponseInit
): Response {
  const headers = new Headers(init?.headers);
  const cors = getCorsHeaders(request);
  for (const [key, value] of Object.entries(cors)) {
    headers.set(key, value);
  }
  return Response.json(body, { ...init, headers });
}

const checkoutSchema = z.object({
  email: z.string().email().max(254),
  shipping: z.enum(['standard', 'expedited']),
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        variantId: z.string().min(1).max(40),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1)
    .max(30),
});

export async function OPTIONS(request: Request): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: getCorsHeaders(request),
  });
}

export async function POST(request: Request): Promise<Response> {
  const stripe = getStripeClient();
  if (!stripe) {
    return jsonWithCors(
      request,
      { error: 'Test checkout is not configured yet.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonWithCors(
      request,
      { error: 'Please submit a valid checkout request.' },
      { status: 400 }
    );
  }
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return jsonWithCors(
      request,
      { error: 'Please check the checkout details and try again.' },
      { status: 400 }
    );
  }

  const lineItems: Array<{
    quantity: number;
    price_data: {
      currency: 'usd';
      unit_amount: number;
      product_data: { name: string };
    };
  }> = [];
  let subtotal = 0;
  for (const requestedItem of parsed.data.items) {
    const product = products.find(
      (item) => item.id === requestedItem.productId
    );
    const variant = product?.variants.find(
      (item) => item.id === requestedItem.variantId
    );
    if (!product || !variant) {
      return jsonWithCors(
        request,
        { error: 'A selected product or size is no longer available.' },
        { status: 400 }
      );
    }
    subtotal += variant.price * requestedItem.quantity;
    lineItems.push({
      quantity: requestedItem.quantity,
      price_data: {
        currency: 'usd',
        unit_amount: Math.round(variant.price * 100),
        product_data: { name: `${product.name} · ${variant.label}` },
      },
    });
  }

  const shippingAmount = getShippingCost(subtotal, parsed.data.shipping);
  if (shippingAmount > 0) {
    lineItems.push({
      quantity: 1,
      price_data: {
        currency: 'usd',
        unit_amount: Math.round(shippingAmount * 100),
        product_data: {
          name:
            parsed.data.shipping === 'expedited'
              ? 'Expedited shipping'
              : 'Standard shipping',
        },
      },
    });
  }

  try {
    const origin = getSiteOrigin();
    if (!origin) {
      return jsonWithCors(
        request,
        { error: 'Test checkout is not configured yet.' },
        { status: 503 }
      );
    }
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      allowed_payment_method_types: ['card'],
      customer_email: parsed.data.email,
      line_items: lineItems,
      shipping_address_collection: { allowed_countries: ['US', 'CA', 'MX'] },
      metadata: { shipping_method: parsed.data.shipping },
      success_url: `${origin}/checkout/success/?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancel/`,
    });
    if (!session.url) {
      return jsonWithCors(
        request,
        { error: 'Test checkout could not be started. Please try again.' },
        { status: 502 }
      );
    }
    return jsonWithCors(request, { url: session.url });
  } catch {
    return jsonWithCors(
      request,
      { error: 'Test checkout could not be started. Please try again.' },
      { status: 502 }
    );
  }
}
