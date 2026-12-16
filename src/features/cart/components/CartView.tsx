'use client';

import { Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { useCartStore } from '@/features/cart/store/use-cart-store';
import { MajorCardLogos } from '@/shared/components/PaymentMarks';
import {
  calculateOrderPricing,
  formatMoney,
  FREE_SHIPPING_THRESHOLD_CENTS,
} from '@/shared/lib/formatters';

export function CartView() {
  const {
    items,
    promoCode,
    updateQuantity,
    removeItem,
    applyPromoCode,
    removePromoCode,
  } = useCartStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const subtotalCents = items.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0
  );
  const pricing = calculateOrderPricing(subtotalCents, promoCode);
  const progress = Math.min(100, Math.round((subtotalCents / FREE_SHIPPING_THRESHOLD_CENTS) * 100));

  const handleApplyPromo = () => {
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-kste-tile">
          <ShoppingBag size={34} className="text-kste-navy" />
        </div>
        <h1 className="text-2xl font-extrabold text-kste-text">Your bag is empty</h1>
        <p className="mt-2 text-sm text-kste-secondary">
          Discover heavyweight hoodies, tailored denim, and seasonal outerwear from KSTE LLC.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-2xl bg-kste-navy px-6 py-3.5 text-sm font-bold text-white hover:bg-kste-navy-pressed">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-kste-text">
        Your Bag ({items.reduce((sum, i) => sum + i.quantity, 0)})
      </h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {/* Free Shipping Progress */}
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-kste-text">
              <Truck
                size={18}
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
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-kste-subtle">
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

          {/* Items */}
          {items.map((item) => (
            <div
              key={item.key}
              className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
              <Link
                href={`/product/${item.productId}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-kste-subtle">
                <Image
                  src={item.productImage}
                  alt={item.productName}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/product/${item.productId}`}
                      className="text-base font-bold text-kste-text hover:underline">
                      {item.productName}
                    </Link>
                    <p className="mt-0.5 text-sm text-kste-secondary">
                      {item.colorName}, Size {item.size}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    aria-label={`Remove ${item.productName}`}
                    className="text-kste-muted-text hover:text-kste-sale">
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="inline-flex h-9 items-center gap-3 rounded-xl border border-kste-border bg-kste-bg px-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      className="p-1 text-kste-text">
                      <Minus size={14} />
                    </button>
                    <span className="min-w-4 text-center text-sm font-bold text-kste-text">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      className="p-1 text-kste-text">
                      <Plus size={14} />
                    </button>
                  </div>

                  <span className="text-base font-bold text-kste-text">
                    {formatMoney(item.unitPriceCents * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary & Promo */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Tag size={17} className="text-kste-secondary" />
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (try KSTE10)"
                className="h-10 flex-1 bg-transparent text-sm uppercase text-kste-text outline-none placeholder:normal-case placeholder:text-kste-muted-text"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="rounded-xl bg-kste-navy px-4 py-2 text-xs font-bold text-white hover:bg-kste-navy-pressed">
                Apply
              </button>
            </div>

            {promoCode ? (
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-kste-green">
                <span>{promoCode} applied</span>
                <button type="button" onClick={removePromoCode} aria-label="Remove promo">
                  <X size={13} />
                </button>
              </div>
            ) : promoFeedback ? (
              <p
                className={`mt-2 text-xs font-medium ${
                  promoFeedback.ok ? 'text-kste-green' : 'text-kste-sale'
                }`}>
                {promoFeedback.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-3 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-kste-text">Order Summary</h2>
            <div className="flex justify-between text-sm">
              <span className="text-kste-secondary">Subtotal</span>
              <span className="font-semibold text-kste-text">
                {formatMoney(pricing.subtotalCents)}
              </span>
            </div>
            {pricing.discountCents > 0 ? (
              <div className="flex justify-between text-sm">
                <span className="text-kste-secondary">Discount ({promoCode})</span>
                <span className="font-bold text-kste-green">
                  -{formatMoney(pricing.discountCents)}
                </span>
              </div>
            ) : null}
            <div className="flex justify-between text-sm">
              <span className="text-kste-secondary">Shipping</span>
              <span
                className={
                  pricing.shippingCents === 0
                    ? 'font-bold text-kste-green'
                    : 'font-semibold text-kste-text'
                }>
                {pricing.shippingCents === 0 ? 'Free' : formatMoney(pricing.shippingCents)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-kste-secondary">Estimated Tax</span>
              <span className="font-semibold text-kste-text">
                {formatMoney(pricing.taxCents)}
              </span>
            </div>
            <div className="h-px bg-kste-border" />
            <div className="flex justify-between text-lg font-extrabold text-kste-text">
              <span>Total</span>
              <span>{formatMoney(pricing.totalCents)}</span>
            </div>

            <Link
              href="/checkout"
              className="mt-2 flex h-13 w-full items-center justify-center rounded-2xl bg-kste-navy text-base font-bold text-white hover:bg-kste-navy-pressed">
              Checkout • {formatMoney(pricing.totalCents)}
            </Link>

            <div className="space-y-2 border-t border-kste-border pt-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-kste-secondary">
                  Accepted cards:
                </span>
                <MajorCardLogos />
              </div>
              <p className="text-center text-[11px] text-kste-secondary">
                Protected by our{' '}
                <Link href="/refund-policy" className="font-semibold text-kste-navy underline">
                  30-Day Returns &amp; Refunds Policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
