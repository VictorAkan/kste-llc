'use client';

import { ChevronRight, Package } from 'lucide-react';
import Link from 'next/link';

import { useOrdersQuery } from '@/features/orders/hooks/use-orders-queries';
import { formatMoney } from '@/shared/lib/formatters';

export function OrdersListView() {
  const { data: orders } = useOrdersQuery();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-kste-text">My Orders</h1>
        <p className="mt-1 text-sm text-kste-secondary">
          Track shipments and view receipts from KSTE LLC
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
          <Package size={38} className="mx-auto text-kste-muted-text" strokeWidth={1.6} />
          <h2 className="mt-3 text-lg font-bold text-kste-text">No orders yet</h2>
          <p className="mt-1.5 text-sm text-kste-secondary">
            When you place an order at KSTE LLC, your receipt and tracking updates will appear
            here.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex rounded-xl bg-kste-navy px-6 py-3 text-sm font-bold text-white">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const itemCount = order.items.reduce((sum, i) => sum + i.quantity, 0);
            return (
              <Link
                key={order.id}
                href={`/orders/${order.id}`}
                className="block rounded-2xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-kste-text">
                    Order #{order.orderNumber}
                  </span>
                  <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-kste-green">
                    {order.status.toUpperCase()}
                  </span>
                </div>
                <p className="mt-1 text-sm text-kste-secondary">
                  {new Date(order.createdAt).toLocaleDateString()} • {itemCount}{' '}
                  {itemCount === 1 ? 'item' : 'items'}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-kste-border pt-3">
                  <span className="text-base font-extrabold text-kste-text">
                    {formatMoney(order.totalCents)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-kste-navy">
                    <span>View Details</span>
                    <ChevronRight size={15} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
