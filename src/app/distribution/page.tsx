import type { Metadata } from 'next';

import { PolicyShell } from '@/features/compliance/components/PolicyShell';

export const metadata: Metadata = {
  title: 'Sourcing & Distribution Policy — KSTE LLC',
  description:
    'Authorized sourcing, brand authenticity, and retail distribution standards for KSTE LLC.',
};

export default function DistributionPolicyPage() {
  return (
    <PolicyShell
      eyebrow="Supply Chain & Authenticity"
      title="Sourcing & Distribution Policy"
      lastUpdated="December 15, 2026">
      <section className="space-y-2">
        <h2>1. Authorized Retail & Distribution Model</h2>
        <p>
          <strong>KSTE LLC</strong> (857 E 227th St, Bronx, NY 10466, United States) operates{' '}
          <strong>kstellc.com</strong> as a direct-to-consumer retail clothing and accessories
          storefront. All apparel, footwear, and accessories offered on our site are sourced
          exclusively through authorized manufacturing partners and vetted wholesale
          distributors.
        </p>
      </section>

      <section className="space-y-2">
        <h2>2. Product Authenticity & Quality Assurance</h2>
        <ul>
          <li>
            Every garment and accessory listed under KSTE ATELIER, KSTE STUDIO, KSTE DENIM,
            KSTE FOOTWEAR, and KSTE ESSENTIALS undergoes pre-dispatch quality inspection at our
            fulfillment facility.
          </li>
          <li>
            KSTE LLC maintains strict anti-counterfeit compliance: we do not sell unauthorized
            replicas, counterfeit goods, or unverified third-party dropshipped merchandise.
          </li>
          <li>
            Full material composition, SKU identifiers, and care instructions are disclosed on
            every product detail page prior to purchase.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2>3. Wholesale & Distribution Inquiries</h2>
        <p>
          Authorized retail partners, brand licensors, and wholesale buyers seeking
          distribution terms or commercial documentation with KSTE LLC may contact our
          management team directly:
        </p>
        <ul>
          <li>
            <strong>Entity:</strong> KSTE LLC
          </li>
          <li>
            <strong>Address:</strong> 857 E 227th St, Bronx, NY 10466, United States
          </li>
          <li>
            <strong>Email:</strong>{' '}
            <a
              href="mailto:steedk11@gmail.com"
              className="font-semibold text-kste-navy underline">
              steedk11@gmail.com
            </a>
          </li>
          <li>
            <strong>Phone:</strong> +1 (212) 555-0194
          </li>
        </ul>
      </section>
    </PolicyShell>
  );
}
