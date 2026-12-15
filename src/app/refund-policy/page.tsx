import type { Metadata } from 'next';

import { PolicyShell } from '@/features/compliance/components/PolicyShell';

export const metadata: Metadata = {
  title: 'Refund & Return Policy — KSTE LLC',
  description: '30-day return, exchange, and cancellation policy for KSTE LLC.',
};

export default function RefundPolicyPage() {
  return (
    <PolicyShell
      eyebrow="Buyer Protection"
      title="Refund, Return & Cancellation Policy"
      lastUpdated="December 15, 2026">
      <section className="space-y-2">
        <h2>1. 30-Day Return Window</h2>
        <p>
          KSTE LLC offers a <strong>30-day return and exchange guarantee</strong> from the date
          your order is delivered. Returned garments, footwear, and accessories must be unworn,
          unwashed, in original condition, and accompanied by all original tags and dust bags.
        </p>
      </section>

      <section className="space-y-2">
        <h2>2. Order Cancellations</h2>
        <p>
          Orders may be cancelled for a full 100% refund within <strong>24 hours</strong> of
          placement or at any time prior to carrier dispatch. Email{' '}
          <a href="mailto:steedk11@gmail.com" className="font-semibold text-kste-navy underline">
            steedk11@gmail.com
          </a>{' '}
          with your order number to request immediate cancellation.
        </p>
      </section>

      <section className="space-y-2">
        <h2>3. How Refunds Are Issued</h2>
        <ul>
          <li>
            Once your return parcel arrives at our New York inspection facility, returns are
            verified within 2 business days.
          </li>
          <li>
            Full or partial refunds are issued directly back to your{' '}
            <strong>original Antom payment method</strong> (Visa, Mastercard, UnionPay, Discover,
            Diners, JKOPay, Alipay, iDEAL | Wero, EPS, MB WAY, Apple Pay, or Google Pay).
          </li>
          <li>
            Depending on your card issuer or wallet provider, funds settle within{' '}
            <strong>5–10 business days</strong>.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2>4. Defective or Incorrect Items</h2>
        <p>
          If an item arrives damaged or incorrect, KSTE LLC covers all return shipping costs
          and dispatches a priority replacement or full refund immediately upon verification.
        </p>
      </section>
    </PolicyShell>
  );
}
