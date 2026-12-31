import Link from 'next/link';
import { getStripeClient } from '@/app/lib/stripe';
import ClearBagAfterPaidCheckout from './clear-bag';

export const dynamic = 'force-dynamic';

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  const sessionId =
    typeof params.session_id === 'string' ? params.session_id : '';
  const stripe = getStripeClient();
  let paid = false;
  if (stripe && sessionId.startsWith('cs_test_')) {
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      paid = session.mode === 'payment' && session.payment_status === 'paid';
    } catch {
      paid = false;
    }
  }

  return (
    <main className="checkout-return-page">
      <ClearBagAfterPaidCheckout paid={paid} />
      <p className="kicker">Daze & Dewy · Stripe Test Mode</p>
      <h1>
        {paid
          ? 'Your test order is complete.'
          : 'We could not confirm payment yet.'}
      </h1>
      <p>
        {paid
          ? 'Thanks for trying the portfolio checkout. Your shopping bag has been cleared.'
          : 'Your bag is still saved. If you completed payment, refresh this page in a moment or return to checkout.'}
      </p>
      <Link href="/">Back to the storefront</Link>
    </main>
  );
}
