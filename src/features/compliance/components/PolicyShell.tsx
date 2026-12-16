import Link from 'next/link';
import type { ReactNode } from 'react';

interface PolicyShellProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export function PolicyShell({ eyebrow, title, lastUpdated, children }: PolicyShellProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-kste-navy">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-kste-text">{title}</h1>
        <p className="mt-1 text-xs text-kste-secondary">
          Effective Date: {lastUpdated} • Legal Entity: KSTE LLC (kstellc.com)
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-kste-secondary [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-kste-text [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-kste-border pt-6 text-xs text-kste-secondary">
          <span>Questions? Email steedk11@gmail.com or call +1 (917) 275-4309</span>
          <div className="flex flex-wrap gap-4 font-semibold text-kste-navy">
            <Link href="/contact" className="hover:underline">
              Contact Us
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
            <Link href="/privacy" className="hover:underline">
              Privacy
            </Link>
            <Link href="/refund-policy" className="hover:underline">
              Returns &amp; Refunds
            </Link>
            <Link href="/shipping-policy" className="hover:underline">
              Shipping
            </Link>
            <Link href="/distribution" className="hover:underline">
              Distribution
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
