import type { Metadata } from 'next';

import { PolicyShell } from '@/features/compliance/components/PolicyShell';

export const metadata: Metadata = {
  title: 'Terms & Conditions — KSTE LLC',
  description: 'Terms and Conditions governing purchases on KSTE LLC (kstellc.com).',
};

export default function TermsPage() {
  return (
    <PolicyShell
      eyebrow="Legal Agreement"
      title="Terms & Conditions"
      lastUpdated="December 15, 2026">
      <section className="space-y-2">
        <h2>1. Merchant Identity & Scope</h2>
        <p>
          These Terms & Conditions govern all access to and purchases made through{' '}
          <strong>kstellc.com</strong>, operated by <strong>KSTE LLC</strong>, a registered
          retail clothing and accessories merchant located at 857 E 227th St, Bronx, NY
          10466, United States. By placing an order, you agree to be bound by these
          terms.
        </p>
      </section>

      <section className="space-y-2">
        <h2>2. Product Descriptions & Transparent USD Pricing</h2>
        <p>
          All apparel, footwear, and accessories displayed on KSTE LLC include detailed
          material specifications, sizing options, and pricing listed in{' '}
          <strong>United States Dollars (USD)</strong>. Applicable sales tax (8% where
          required) and shipping fees (free on orders of $250.00 USD or more; $15.00 USD
          standard shipping under $250.00) are calculated transparently before payment
          authorization.
        </p>
      </section>

      <section className="space-y-2">
        <h2>3. Payment Processing via Antom</h2>
        <p>
          Payments are securely processed through <strong>Antom Global Payments</strong>.
          Supported methods include Global &amp; China Cards (Visa, Mastercard, American
          Express, Discover, UnionPay, Diners Club), Digital Wallets (JKOPay, Alipay, MB WAY,
          Apple Pay, Google Pay), and Online Banking (iDEAL | Wero, EPS). KSTE LLC does not store raw card numbers or CVV
          codes on its servers.
        </p>
      </section>

      <section className="space-y-2">
        <h2>4. Order Acceptance & Fulfillment</h2>
        <p>
          Orders are subject to inventory availability and fraud/3DS authorization checks.
          Once authorized, orders are dispatched within 1–2 business days. You will receive an
          order confirmation number and tracking link immediately upon dispatch.
        </p>
      </section>

      <section className="space-y-2">
        <h2>5. Intellectual Property & Governing Law</h2>
        <p>
          All KSTE LLC brand marks, photography, product copy, and site design are the
          property of KSTE LLC. These Terms are governed by the laws of the State of New York,
          United States, without regard to conflict-of-law principles.
        </p>
      </section>
    </PolicyShell>
  );
}
