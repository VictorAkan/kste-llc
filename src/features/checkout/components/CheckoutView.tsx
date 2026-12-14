'use client';

import {
  ArrowLeft,
  Check,
  ChevronRight,
  CreditCard,
  HelpCircle,
  Lock,
  MapPin,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { z } from 'zod';

import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { useCartStore } from '@/features/cart/store/use-cart-store';
import { useCheckoutMutation } from '@/features/orders/hooks/use-orders-queries';
import { useOrdersStore } from '@/features/orders/store/use-orders-store';
import {
  AppleLogo,
  GoogleGLogo,
  MastercardBadge,
  VisaBadge,
} from '@/shared/components/PaymentMarks';
import {
  calculateOrderPricing,
  detectCardBrand,
  formatCardNumberInput,
  formatExpiryInput,
  formatMoney,
} from '@/shared/lib/formatters';
import type { PaymentMethod } from '@/shared/types/domain';

const cardSchema = z.object({
  cardNumber: z
    .string()
    .transform((v) => v.replace(/\s+/g, ''))
    .refine((v) => v.length >= 15 && v.length <= 16, 'Enter a valid 16-digit card number'),
  expiry: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/, 'Enter expiry in MM / YY format'),
  cvv: z.string().regex(/^\d{3,4}$/, 'Enter a 3 or 4 digit CVV'),
});

export function CheckoutView() {
  const router = useRouter();
  const { items, promoCode, clearCart } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const addresses = useOrdersStore((s) => s.addresses);
  const selectedAddressId = useOrdersStore((s) => s.selectedAddressId);
  const checkoutMutation = useCheckoutMutation();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('antom_card');
  const [cardNumber, setCardNumber] = useState('1234 5678 9012 3456');
  const [expiry, setExpiry] = useState('08 / 26');
  const [cvv, setCvv] = useState('428');
  const [showCvvHelp, setShowCvvHelp] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const draftOrderRef = useMemo(
    () => String(Math.floor(90000 + (items.length * 2841) % 9999)),
    [items.length]
  );

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0] ?? null;

  const subtotalCents = items.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0
  );
  const pricing = calculateOrderPricing(subtotalCents, promoCode);

  const handlePay = async (overrideMethod?: PaymentMethod) => {
    if (!items.length) return;
    setFormError(null);

    const activeMethod = overrideMethod ?? paymentMethod;
    setPaymentMethod(activeMethod);

    let cardBrand: string | null = null;
    let cardLast4: string | null = null;

    if (activeMethod === 'antom_card') {
      const parsed = cardSchema.safeParse({ cardNumber, expiry, cvv });
      if (!parsed.success) {
        setFormError(parsed.error.issues[0]?.message ?? 'Check your card details');
        return;
      }
      cardBrand = detectCardBrand(parsed.data.cardNumber);
      cardLast4 = parsed.data.cardNumber.slice(-4);
    }

    try {
      const order = await checkoutMutation.mutateAsync({
        items,
        paymentMethod: activeMethod,
        cardBrand,
        cardLast4,
        promoCode,
        guestEmail: user?.email ?? 'guest@kstellc.com',
        shippingAddress: selectedAddress,
      });

      clearCart();
      router.replace(`/order-confirmation?orderNumber=${order.orderNumber}`);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Payment could not be completed. Try again.'
      );
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="text-xl font-bold text-kste-text">Your bag is empty</p>
        <p className="mt-2 text-sm text-kste-secondary">
          Add garments to your bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-flex rounded-xl bg-kste-navy px-6 py-3 text-sm font-bold text-white">
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between border-b border-kste-border-warm pb-4">
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-kste-secondary hover:text-kste-text">
          <ArrowLeft size={16} />
          <span>Back to Bag</span>
        </Link>
        <h1 className="text-2xl font-extrabold tracking-tight text-kste-text">Checkout</h1>
        <span className="text-xs font-medium text-kste-secondary">
          KSTE LLC • Order #{draftOrderRef}
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Left Column: Order Summary & Shipping */}
        <div className="space-y-5">
          <div>
            <h2 className="mb-3 text-lg font-bold text-kste-text">Order Summary</h2>
            <div className="divide-y divide-kste-border rounded-2xl bg-white px-4 shadow-sm">
              {items.map((item) => (
                <div key={item.key} className="flex items-center gap-3.5 py-3.5">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-kste-subtle">
                    <Image
                      src={item.productImage}
                      alt={item.productName}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-[15px] font-semibold text-kste-text">
                      {item.productName}
                    </p>
                    <p className="text-xs text-kste-secondary">
                      {item.colorName}, Size {item.size} ×{item.quantity}
                    </p>
                  </div>
                  <span className="text-[15px] font-semibold text-kste-text">
                    {formatMoney(item.unitPriceCents * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex justify-between text-sm">
              <span className="text-kste-secondary">Subtotal</span>
              <span className="font-medium text-kste-text">
                {formatMoney(pricing.subtotalCents)}
              </span>
            </div>
            {pricing.discountCents > 0 ? (
              <div className="flex justify-between text-sm">
                <span className="text-kste-secondary">Promo ({promoCode})</span>
                <span className="font-semibold text-kste-green">
                  -{formatMoney(pricing.discountCents)}
                </span>
              </div>
            ) : null}
            <div className="flex justify-between text-sm">
              <span className="text-kste-secondary">Shipping</span>
              <span
                className={
                  pricing.shippingCents === 0
                    ? 'font-semibold text-kste-green'
                    : 'font-medium text-kste-text'
                }>
                {pricing.shippingCents === 0 ? 'Free' : formatMoney(pricing.shippingCents)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-kste-secondary">Tax</span>
              <span className="font-medium text-kste-text">
                {formatMoney(pricing.taxCents)}
              </span>
            </div>
            <div className="h-px bg-kste-border" />
            <div className="flex justify-between pt-1 text-lg font-extrabold text-kste-text">
              <span>Total</span>
              <span>{formatMoney(pricing.totalCents)}</span>
            </div>
          </div>

          <Link
            href="/account"
            className="flex items-center gap-3 rounded-2xl border border-kste-border-warm bg-white p-4 transition-colors hover:border-kste-navy">
            <MapPin size={18} className="shrink-0 text-kste-navy" />
            <div className="flex-1">
              <p className="text-xs font-bold text-kste-text">
                Deliver to {selectedAddress?.label ?? 'Address'}
              </p>
              <p className="text-xs text-kste-secondary">
                {selectedAddress
                  ? `${selectedAddress.recipientName} — ${selectedAddress.line1}, ${selectedAddress.city}, ${selectedAddress.state}`
                  : 'Add shipping address in Account'}
              </p>
            </div>
            <ChevronRight size={17} className="text-kste-secondary" />
          </Link>
        </div>

        {/* Right Column: Payment Method (Antom) */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-kste-text">Payment Method</h2>

          <button
            type="button"
            onClick={() => setPaymentMethod('antom_card')}
            className={`flex w-full items-center justify-between rounded-2xl border-[1.5px] p-4 text-left shadow-sm transition-colors ${
              paymentMethod === 'antom_card'
                ? 'border-kste-blue bg-kste-blue-tint'
                : 'border-kste-border bg-white'
            }`}>
            <div>
              <p className="text-[15.5px] font-bold text-kste-text">Card via Antom</p>
              <p className="text-xs text-kste-secondary">
                Secure payment powered by Antom
              </p>
            </div>
            <div className="flex items-center gap-2">
              <VisaBadge />
              <MastercardBadge />
              <span
                className={`ml-1 flex h-5 w-5 items-center justify-center rounded-full ${
                  paymentMethod === 'antom_card'
                    ? 'bg-kste-blue text-white'
                    : 'border border-kste-border'
                }`}>
                {paymentMethod === 'antom_card' ? <Check size={12} strokeWidth={3} /> : null}
              </span>
            </div>
          </button>

          {paymentMethod === 'antom_card' ? (
            <div className="overflow-hidden rounded-2xl border border-kste-border bg-white shadow-sm">
              <div className="px-4 py-3">
                <label className="block text-xs font-medium text-kste-secondary">
                  Card number
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumberInput(e.target.value))}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full bg-transparent text-base font-medium text-kste-text outline-none"
                  />
                  <CreditCard size={20} className="shrink-0 text-kste-text" />
                </div>
              </div>

              <div className="h-px bg-kste-border" />

              <div className="grid grid-cols-2 divide-x divide-kste-border">
                <div className="px-4 py-3">
                  <label className="block text-xs font-medium text-kste-secondary">
                    Expiry
                  </label>
                  <input
                    type="text"
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiryInput(e.target.value))}
                    placeholder="MM / YY"
                    maxLength={7}
                    className="mt-1 w-full bg-transparent text-base font-medium text-kste-text outline-none"
                  />
                </div>

                <div className="px-4 py-3">
                  <label className="block text-xs font-medium text-kste-secondary">
                    CVV
                  </label>
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      type="password"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="•••"
                      maxLength={4}
                      className="w-full bg-transparent text-base font-medium text-kste-text outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCvvHelp((v) => !v)}
                      aria-label="CVV info"
                      className="text-kste-secondary hover:text-kste-text">
                      <HelpCircle size={17} />
                    </button>
                  </div>
                </div>
              </div>

              {showCvvHelp ? (
                <div className="border-t border-kste-border bg-kste-bg px-4 py-2 text-xs text-kste-secondary">
                  The 3-digit (or 4-digit on Amex) security number printed on the back of your
                  card.
                </div>
              ) : null}
            </div>
          ) : null}

          {formError ? (
            <p className="text-sm font-semibold text-kste-sale">{formError}</p>
          ) : null}

          <div className="flex items-center gap-3 py-1">
            <div className="h-px flex-1 bg-kste-border" />
            <span className="text-xs font-medium text-kste-secondary">Or pay with</span>
            <div className="h-px flex-1 bg-kste-border" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => void handlePay('apple_pay')}
              disabled={checkoutMutation.isPending}
              className={`flex h-12 items-center justify-center gap-2 rounded-xl bg-[#111111] text-sm font-semibold text-white transition-opacity hover:opacity-90 ${
                paymentMethod === 'apple_pay' ? 'ring-2 ring-kste-blue' : ''
              }`}>
              <AppleLogo color="#FFFFFF" size={16} />
              <span>Apple Pay</span>
            </button>

            <button
              type="button"
              onClick={() => void handlePay('google_pay')}
              disabled={checkoutMutation.isPending}
              className={`flex h-12 items-center justify-center gap-2 rounded-xl border border-kste-border bg-white text-sm font-semibold text-kste-text transition-colors hover:bg-kste-bg ${
                paymentMethod === 'google_pay' ? 'ring-2 ring-kste-blue' : ''
              }`}>
              <GoogleGLogo size={16} />
              <span>Google Pay</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => void handlePay()}
            disabled={checkoutMutation.isPending}
            className="mt-2 flex h-13 w-full items-center justify-center rounded-2xl bg-kste-navy text-base font-bold text-white transition-colors hover:bg-kste-navy-pressed disabled:opacity-70">
            {checkoutMutation.isPending
              ? 'Processing with Antom...'
              : `Pay ${formatMoney(pricing.totalCents, { stripZeroCents: true })}`}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-kste-secondary">
            <Lock size={13} />
            <span>Your payment is secure & encrypted</span>
          </p>
        </div>
      </div>
    </div>
  );
}
