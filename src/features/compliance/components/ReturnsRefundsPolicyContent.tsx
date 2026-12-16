import { PolicyShell } from '@/features/compliance/components/PolicyShell';

export function ReturnsRefundsPolicyContent() {
  return (
    <PolicyShell
      eyebrow="Buyer Protection"
      title="Returns & Refunds Policy"
      lastUpdated="December 16, 2026">
      <section className="space-y-2">
        <h2>1. 30-Day Return & Exchange Window</h2>
        <p>
          KSTE LLC offers a <strong>30-day return and exchange guarantee</strong> from the date
          your order is delivered. Returned garments, footwear, and accessories must be unworn,
          unwashed, in original condition, and accompanied by all original tags and dust bags.
        </p>
      </section>

      <section className="space-y-2">
        <h2>2. How to Start a Return</h2>
        <p>
          To request a return authorization and prepaid return label, email{' '}
          <a href="mailto:steedk11@gmail.com" className="font-semibold text-kste-navy underline">
            steedk11@gmail.com
          </a>{' '}
          or call <strong>+1 (917) 275-4309</strong> with your order number and the item(s) you
          wish to return or exchange. Returns should be sent to our New York warehouse at{' '}
          <strong>857 E 227th St, Bronx, NY 10466, United States</strong>.
        </p>
      </section>

      <section className="space-y-2">
        <h2>3. Order Cancellations</h2>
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
        <h2>4. How Refunds Are Issued</h2>
        <ul>
          <li>
            Once your return parcel arrives at our New York inspection facility, returns are
            verified within 2 business days.
          </li>
          <li>
            Full or partial refunds are issued directly back to your{' '}
            <strong>original payment method</strong> (Visa, Mastercard, American Express,
            Discover, UnionPay, Diners Club, JKOPay, Alipay, iDEAL | Wero, EPS, MB WAY, Apple
            Pay, or Google Pay).
          </li>
          <li>
            Depending on your card issuer or wallet provider, funds settle within{' '}
            <strong>5–10 business days</strong>.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2>5. Defective or Incorrect Items</h2>
        <p>
          If an item arrives damaged or incorrect, KSTE LLC covers all return shipping costs
          and dispatches a priority replacement or full refund immediately upon verification.
        </p>
      </section>
    </PolicyShell>
  );
}
