'use client';

import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { useCartStore } from '@/features/cart/store/use-cart-store';
import {
  calculateOrderPricing,
  formatMoney,
  FREE_SHIPPING_THRESHOLD_CENTS,
} from '@/shared/lib/formatters';

export function CartDrawer() {
  const {
    items,
    promoCode,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCartStore();

  if (!isDrawerOpen) return null;

  const subtotalCents = items.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0
  );
  const pricing = calculateOrderPricing(subtotalCents, promoCode);
  const progress = Math.min(100, Math.round((subtotalCents / FREE_SHIPPING_THRESHOLD_CENTS) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
        onClick={closeDrawer}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-kste-bg shadow-2xl">
        <div className="flex items-center justify-between border-b border-kste-border-warm bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-kste-navy" />
            <h2 className="text-lg font-extrabold text-kste-text">
              Your Bag ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag drawer"
            className="flex h-8 w-8 items-center justify-center rounded-full text-kste-secondary hover:bg-kste-subtle">
            <X size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-kste-tile">
              <ShoppingBag size={28} className="text-kste-navy" />
            </div>
            <p className="text-lg font-bold text-kste-text">Your bag is empty</p>
            <p className="text-sm text-kste-secondary">
              Add hoodies, denim, or seasonal outerwear from KSTE LLC.
            </p>
            <Link
              href="/shop"
              onClick={closeDrawer}
              className="mt-2 rounded-xl bg-kste-navy px-5 py-3 text-sm font-bold text-white hover:bg-kste-navy-pressed">
              Explore Collection
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-kste-border-warm bg-white px-5 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-kste-text">
                <Truck
                  size={15}
                  className={
                    pricing.amountToFreeShippingCents === 0
                      ? 'text-kste-green'
                      : 'text-kste-navy'
                  }
                />
                <span>
                  {pricing.amountToFreeShippingCents === 0
                    ? 'You unlocked Free Standard Shipping!'
                    : `Add ${formatMoney(pricing.amountToFreeShippingCents)} more for Free Shipping`}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-kste-subtle">
                <div
                  className={`h-full rounded-full transition-all ${
                    pricing.amountToFreeShippingCents === 0
                      ? 'bg-kste-green'
                      : 'bg-kste-navy'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm">
                  <Link
                    href={`/product/${item.productId}`}
                    onClick={closeDrawer}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-kste-subtle">
                    <Image
                      src={item.productImage}
                      alt={item.productName}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-kste-text">
                          {item.productName}
                        </p>
                        <p className="text-xs text-kste-secondary">
                          {item.colorName}, Size {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.productName}`}
                        className="text-kste-muted-text hover:text-kste-sale">
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex h-7 items-center gap-2 rounded-lg border border-kste-border bg-kste-bg px-1.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="p-0.5 text-kste-text">
                          <Minus size={12} />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold text-kste-text">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="p-0.5 text-kste-text">
                          <Plus size={12} />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-kste-text">
                        {formatMoney(item.unitPriceCents * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-kste-border bg-white p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-kste-secondary">Subtotal</span>
                <span className="font-bold text-kste-text">
                  {formatMoney(pricing.subtotalCents)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/cart"
                  onClick={closeDrawer}
                  className="flex h-11 items-center justify-center rounded-xl border border-kste-border text-sm font-bold text-kste-text hover:bg-kste-bg">
                  View Bag
                </Link>
                <Link
                  href="/checkout"
                  onClick={closeDrawer}
                  className="flex h-11 items-center justify-center rounded-xl bg-kste-navy text-sm font-bold text-white hover:bg-kste-navy-pressed">
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
