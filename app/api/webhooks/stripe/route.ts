import type Stripe from 'stripe';
import { getStripeClient, getStripeWebhookSecret } from '@/app/lib/stripe';

export const runtime = 'nodejs';

type SandboxOrder = {
  eventId: string;
  sessionId: string;
  amountTotal: number | null;
  currency: string | null;
  customerEmail: string | null;
  recordedAt: string;
};

type WebhookState = { orderByEventId: Map<string, SandboxOrder> };
const globalWebhookState = globalThis as typeof globalThis & {
  dazeDewyWebhookState?: WebhookState;
};
const webhookState = (globalWebhookState.dazeDewyWebhookState ??= {
  orderByEventId: new Map<string, SandboxOrder>(),
});

export async function POST(request: Request): Promise<Response> {
  const stripe = getStripeClient();
  const webhookSecret = getStripeWebhookSecret();
  if (!stripe || !webhookSecret) {
    return Response.json(
      { error: 'Webhook test configuration is unavailable.' },
      { status: 503 }
    );
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return Response.json(
      { error: 'Missing Stripe signature.' },
      { status: 400 }
    );
  }

  let event: Stripe.Event;
  try {
    const rawBody = await request.text();
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch {
    return Response.json(
      { error: 'Invalid Stripe webhook signature.' },
      { status: 400 }
    );
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    if (
      session.payment_status === 'paid' &&
      !webhookState.orderByEventId.has(event.id)
    ) {
      const summary: SandboxOrder = {
        eventId: event.id,
        sessionId: session.id,
        amountTotal: session.amount_total,
        currency: session.currency,
        customerEmail:
          session.customer_details?.email ?? session.customer_email ?? null,
        recordedAt: new Date().toISOString(),
      };
      webhookState.orderByEventId.set(event.id, summary);
      console.info('Stripe test order recorded', summary);
    }
  }

  return Response.json({ received: true });
}
