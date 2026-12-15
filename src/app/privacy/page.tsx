import type { Metadata } from 'next';

import { PolicyShell } from '@/features/compliance/components/PolicyShell';

export const metadata: Metadata = {
  title: 'Privacy Policy — KSTE LLC',
  description: 'How KSTE LLC collects, protects, and uses customer personal information.',
};

export default function PrivacyPage() {
  return (
    <PolicyShell
      eyebrow="Data Protection"
      title="Privacy Policy"
      lastUpdated="December 15, 2026">
      <section className="space-y-2">
        <h2>1. Information We Collect</h2>
        <p>
          KSTE LLC collects only the information necessary to fulfill your apparel orders and
          operate your customer account:
        </p>
        <ul>
          <li>Contact details: full name, email address, phone number, and shipping address.</li>
          <li>Order metadata: purchased SKUs, sizes, colors, order totals, and tracking numbers.</li>
          <li>
            Technical & session data: essential cookies and local bag preferences used to keep
            your shopping bag and wishlist intact.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2>2. Payment Security & Antom Tokenization</h2>
        <p>
          All card and wallet transactions are encrypted with 256-bit TLS and transmitted
          directly to <strong>Antom</strong> using RSA256-signed API requests. KSTE LLC never
          retains full card numbers, expiration dates, or security codes in our database.
        </p>
      </section>

      <section className="space-y-2">
        <h2>3. How We Use & Share Data</h2>
        <p>
          We never sell personal information. Data is shared strictly with essential service
          providers—specifically Antom for payment authorization and fraud prevention, and
          logistics carriers (UPS, FedEx, DHL) for parcel delivery.
        </p>
      </section>

      <section className="space-y-2">
        <h2>4. Your Rights (GDPR / CCPA)</h2>
        <p>
          You may request access to, correction of, or deletion of your personal data at any
          time by contacting{' '}
          <a href="mailto:steedk11@gmail.com" className="font-semibold text-kste-navy underline">
            steedk11@gmail.com
          </a>
          . Requests are fulfilled within 14 business days.
        </p>
      </section>
    </PolicyShell>
  );
}
