import type { Metadata } from 'next';

import { PolicyShell } from '@/features/compliance/components/PolicyShell';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy — KSTE LLC',
  description: 'Processing times, domestic US rates, and international shipping details.',
};

export default function ShippingPolicyPage() {
  return (
    <PolicyShell
      eyebrow="Fulfillment & Logistics"
      title="Shipping & Delivery Policy"
      lastUpdated="December 15, 2026">
      <section className="space-y-2">
        <h2>1. Order Processing Time</h2>
        <p>
          All in-stock KSTE LLC orders are inspected, packaged, and handed to our carriers
          within <strong>1–2 business days</strong> (Monday through Friday, excluding US
          federal holidays).
        </p>
      </section>

      <section className="space-y-2">
        <h2>2. Shipping Rates & Delivery Timeframes</h2>
        <ul>
          <li>
            <strong>United States Standard Shipping:</strong> Complimentary on orders of{' '}
            <strong>$150.00 USD or more</strong> ($12.00 USD flat rate under $150.00).
            Estimated delivery: <strong>3–5 business days</strong>.
          </li>
          <li>
            <strong>International Shipping (Europe, Asia-Pacific, China, Taiwan):</strong>{' '}
            Delivered via tracked DHL Express or FedEx International Priority in{' '}
            <strong>5–10 business days</strong>.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2>3. Shipment Tracking</h2>
        <p>
          As soon as your parcel leaves our warehouse, tracking details appear in your{' '}
          <strong>My Orders</strong> dashboard and are sent to your checkout email address.
        </p>
      </section>

      <section className="space-y-2">
        <h2>4. Customs & Delivery Support</h2>
        <p>
          For international shipments, any local import duties are clearly communicated by the
          carrier. If a parcel is delayed or lost in transit, contact{' '}
          <a href="mailto:steedk11@gmail.com" className="font-semibold text-kste-navy underline">
            steedk11@gmail.com
          </a>{' '}
          and our logistics team will resolve or replace your order promptly.
        </p>
      </section>
    </PolicyShell>
  );
}
