'use client';

import { CheckCircle2, PackageCheck, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import { useOrdersStore } from '@/features/orders/store/use-orders-store';
import { formatMoney } from '@/shared/lib/formatters';

export function OrderConfirmationView() {
  const searchParams = useSearchParams();
  const lastOrder = useOrdersStore((s) => s.lastCompletedOrder);

  const displayOrderNumber =
    lastOrder?.orderNumber ?? searchParams.get('orderNumber') ?? '92841';
  const paymentLabel =
    lastOrder?.paymentMethod === 'apple_pay'
      ? 'Apple Pay'
      : lastOrder?.paymentMethod === 'google_pay'
        ? 'Google Pay'
        : `Card via Antom${lastOrder?.cardLast4 ? ` •••• ${lastOrder.cardLast4}` : ''}`;

  return (
    <div className="mx-auto max-w-lg px-4 py-14 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#ECFDF5] text-kste-green">
        <CheckCircle2 size={46} strokeWidth={1.8} />
      </div>

      <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-kste-text">
        Order Confirmed!
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-kste-secondary">
        Thank you for shopping with KSTE LLC. Your order #{displayOrderNumber} is paid and
        queued for fulfillment.
      </p>

      <div className="mt-6 space-y-3 rounded-2xl bg-white p-5 text-left shadow-sm">
        <div className="flex items-center justify-between text-sm">
          <span className="text-kste-secondary">Order Number</span>
          <span className="font-semibold text-kste-text">#{displayOrderNumber}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-kste-secondary">Payment</span>
          <span className="font-semibold text-kste-text">{paymentLabel}</span>
        </div>
        {lastOrder?.paymentReference ? (
          <div className="flex items-center justify-between text-sm">
            <span className="text-kste-secondary">Antom Reference</span>
            <span className="font-mono text-xs font-semibold text-kste-secondary">
              {lastOrder.paymentReference}
            </span>
          </div>
        ) : null}
        {lastOrder ? (
          <div className="flex items-center justify-between border-t border-kste-border pt-3 text-base font-extrabold text-kste-navy">
            <span className="text-kste-text">Total Paid</span>
            <span>{formatMoney(lastOrder.totalCents)}</span>
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-kste-border-warm bg-white p-4 text-left">
        <PackageCheck size={20} className="shrink-0 text-kste-navy" />
        <div>
          <p className="text-sm font-bold text-kste-text">
            Estimated Delivery: 3–5 Business Days
          </p>
          <p className="text-xs text-kste-secondary">
            We will notify you once your parcel leaves our warehouse.
          </p>
        </div>
      </div>

      <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-kste-secondary">
        <ShieldCheck size={15} />
        <span>Protected by KSTE LLC Buyer Guarantee</span>
      </p>

      <div className="mt-6 flex flex-col gap-3">
        {lastOrder ? (
          <Link
            href={`/orders/${lastOrder.id}`}
            className="flex h-12 items-center justify-center rounded-2xl border-[1.5px] border-kste-navy bg-white text-sm font-bold text-kste-navy hover:bg-kste-bg">
            Track Order
          </Link>
        ) : null}
        <Link
          href="/"
          className="flex h-12 items-center justify-center rounded-2xl bg-kste-navy text-sm font-bold text-white hover:bg-kste-navy-pressed">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
