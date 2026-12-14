'use client';

import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { useOrdersQuery } from '@/features/orders/hooks/use-orders-queries';
import { formatMoney } from '@/shared/lib/formatters';

const TIMELINE_STEPS = [
  { key: 'paid', label: 'Payment Verified (Antom)' },
  { key: 'processing', label: 'Preparing & Quality Check' },
  { key: 'shipped', label: 'In Transit' },
  { key: 'delivered', label: 'Delivered' },
] as const;

export function OrderDetailView({ id }: { id: string }) {
  const { data: orders } = useOrdersQuery();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-base font-semibold text-kste-secondary">Order not found.</p>
        <Link
          href="/orders"
          className="mt-4 inline-flex rounded-xl bg-kste-navy px-5 py-2.5 text-sm font-bold text-white">
          Back to Orders
        </Link>
      </div>
    );
  }

  const activeIdx = Math.max(
    0,
    TIMELINE_STEPS.findIndex((s) => s.key === order.status)
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/orders"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-kste-secondary hover:text-kste-text">
        <ArrowLeft size={16} />
        <span>Back to Orders</span>
      </Link>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold text-kste-text sm:text-3xl">
          Order #{order.orderNumber}
        </h1>
        <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-kste-green">
          {order.status.toUpperCase()}
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-base font-bold text-kste-text">Fulfillment Progress</h2>
          <div className="space-y-3.5">
            {TIMELINE_STEPS.map((step, idx) => {
              const reached = idx <= activeIdx;
              return (
                <div key={step.key} className="flex items-center gap-3">
                  {reached ? (
                    <CheckCircle2 size={20} className="text-kste-green" />
                  ) : (
                    <Circle size={20} className="text-kste-border" />
                  )}
                  <span
                    className={`text-sm ${
                      reached ? 'font-semibold text-kste-text' : 'text-kste-muted-text'
                    }`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-2 text-base font-bold text-kste-text">Payment Summary</h2>
          <div className="flex justify-between text-sm">
            <span className="text-kste-secondary">Subtotal</span>
            <span className="font-semibold">{formatMoney(order.subtotalCents)}</span>
          </div>
          {order.discountCents > 0 ? (
            <div className="flex justify-between text-sm">
              <span className="text-kste-secondary">Discount</span>
              <span className="font-semibold text-kste-green">
                -{formatMoney(order.discountCents)}
              </span>
            </div>
          ) : null}
          <div className="flex justify-between text-sm">
            <span className="text-kste-secondary">Shipping</span>
            <span
              className={`font-semibold ${
                order.shippingCents === 0 ? 'text-kste-green' : 'text-kste-text'
              }`}>
              {order.shippingCents === 0 ? 'Free' : formatMoney(order.shippingCents)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-kste-secondary">Tax</span>
            <span className="font-semibold">{formatMoney(order.taxCents)}</span>
          </div>
          <div className="flex justify-between border-t border-kste-border pt-2.5 text-base font-extrabold text-kste-navy">
            <span className="text-kste-text">Total Paid</span>
            <span>{formatMoney(order.totalCents)}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-base font-bold text-kste-text">Items</h2>
        <div className="divide-y divide-kste-border">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-3.5 py-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-kste-subtle">
                {item.productImage ? (
                  <Image
                    src={item.productImage}
                    alt={item.productName}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-kste-text">{item.productName}</p>
                <p className="text-xs text-kste-secondary">
                  {item.colorName}, Size {item.size} ×{item.quantity}
                </p>
              </div>
              <span className="text-sm font-bold text-kste-text">
                {formatMoney(item.lineTotalCents)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
