import { Building2, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';

import { ContactForm } from '@/features/compliance/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us — KSTE LLC',
  description:
    'Contact KSTE LLC customer support, merchant compliance, and fulfillment teams.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-kste-navy">
          Customer Support & Corporate Information
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-kste-text">
          Contact KSTE LLC
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-kste-secondary">
          Reach our retail support and order fulfillment team for sizing advice, shipment
          tracking, returns, or payment inquiries.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <div className="space-y-4 rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <Building2 size={18} className="mt-0.5 shrink-0 text-kste-navy" />
              <div>
                <p className="text-xs font-bold uppercase text-kste-secondary">Legal Entity</p>
                <p className="text-sm font-bold text-kste-text">KSTE LLC</p>
                <p className="text-xs text-kste-secondary">
                  Contemporary Retail Clothing & Accessories (kstellc.com)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-kste-navy" />
              <div>
                <p className="text-xs font-bold uppercase text-kste-secondary">
                  Business Operating Address
                </p>
                <p className="text-sm font-medium text-kste-text">
                  857 E 227th St
                  <br />
                  Bronx, NY 10466, United States
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-kste-navy" />
              <div>
                <p className="text-xs font-bold uppercase text-kste-secondary">Support Email</p>
                <a
                  href="mailto:steedk11@gmail.com"
                  className="text-sm font-semibold text-kste-navy underline">
                  steedk11@gmail.com
                </a>
                <p className="text-xs text-kste-secondary">Compliance: steedk11@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-kste-navy" />
              <div>
                <p className="text-xs font-bold uppercase text-kste-secondary">Phone</p>
                <p className="text-sm font-medium text-kste-text">+1 (917) 275-4309</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-kste-navy" />
              <div>
                <p className="text-xs font-bold uppercase text-kste-secondary">
                  Customer Care Hours
                </p>
                <p className="text-xs text-kste-secondary">
                  Monday – Friday: 9:00 AM – 6:00 PM EST
                  <br />
                  Saturday: 10:00 AM – 4:00 PM EST
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-kste-border pt-4">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-kste-green" />
              <p className="text-xs text-kste-secondary">
                All payments on kstellc.com are processed securely via{' '}
                <strong className="text-kste-text">Antom Global Payments</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
          <h2 className="mb-4 text-lg font-bold text-kste-text">Send Us a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
