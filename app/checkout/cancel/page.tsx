import Link from 'next/link';

export default function CheckoutCancelPage() {
  return (
    <main className="checkout-return-page">
      <p className="kicker">Daze & Dewy · Stripe Test Mode</p>
      <h1>Checkout paused.</h1>
      <p>Your bag is still saved, and no test payment was completed.</p>
      <Link href="/">Return to your bag</Link>
    </main>
  );
}
