'use client';

import {
  ArrowLeft,
  Check,
  ChevronRight,
  CreditCard,
  Globe,
  HelpCircle,
  Lock,
  MapPin,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { z } from 'zod';

import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { useCartStore } from '@/features/cart/store/use-cart-store';
import { useCheckoutMutation } from '@/features/orders/hooks/use-orders-queries';
import { useOrdersStore } from '@/features/orders/store/use-orders-store';
import {
  AlipayBadge,
  AmexBadge,
  AppleLogo,
  DinersBadge,
  DiscoverBadge,
  EpsBadge,
  GoogleGLogo,
  IdealWeroBadge,
  JKOPayBadge,
  MastercardBadge,
  MbWayBadge,
  UnionPayBadge,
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
  holderName: z.string().trim().min(2, 'Enter the cardholder name'),
  cardNumber: z
    .string()
    .transform((v) => v.replace(/\s+/g, ''))
    .refine(
      (v) => v.length >= 14 && v.length <= 19,
      'Enter a valid card number (Visa, Mastercard, UnionPay, Discover, Diners)'
    ),
  expiry: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/, 'Enter expiry in MM / YY format'),
  cvv: z.string().regex(/^\d{3,4}$/, 'Enter a 3 or 4 digit CVV'),
});

interface AntomStatusResponse {
  configured: boolean;
  environment: 'sandbox' | 'live';
  merchantId: string;
}

const DIGITAL_AND_BANK_METHODS: {
  id: Exclude<PaymentMethod, 'antom_card' | 'apple_pay' | 'google_pay'>;
  title: string;
  subtitle: string;
  region: string;
  badge: React.ReactNode;
}[] = [
  {
    id: 'jkopay',
    title: 'JKOPay (街口支付)',
    subtitle: 'Digital Wallet • Primary China / Taiwan Partner',
    region: 'Taiwan, China',
    badge: <JKOPayBadge />,
  },
  {
    id: 'alipay_cn',
    title: 'Alipay (支付宝)',
    subtitle: 'Digital Wallet • Mainland China & Alipay+',
    region: 'China',
    badge: <AlipayBadge />,
  },
  {
    id: 'ideal',
    title: 'iDEAL | Wero',
    subtitle: 'Online Banking • Instant Dutch Bank Authorization',
    region: 'The Netherlands',
    badge: <IdealWeroBadge />,
  },
  {
    id: 'eps',
    title: 'EPS',
    subtitle: 'Online Banking • Austrian Bank Transfer',
    region: 'Austria',
    badge: <EpsBadge />,
  },
  {
    id: 'mb_way',
    title: 'MB WAY',
    subtitle: 'Digital Wallet • Instant Mobile Authorization',
    region: 'Portugal',
    badge: <MbWayBadge />,
  },
];

export function CheckoutView() {
  const router = useRouter();
  const { items, promoCode, clearCart } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const addresses = useOrdersStore((s) => s.addresses);
  const selectedAddressId = useOrdersStore((s) => s.selectedAddressId);
  const checkoutMutation = useCheckoutMutation();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('antom_card');
  const [holderName, setHolderName] = useState(user?.fullName ?? '');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [buyerEmail, setBuyerEmail] = useState(user?.email ?? '');
  const [showCvvHelp, setShowCvvHelp] = useState(false);
  const [acceptedPolicies, setAcceptedPolicies] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [antomStatus, setAntomStatus] = useState<AntomStatusResponse | null>(null);

  useEffect(() => {
    fetch('/api/antom/status')
      .then((res) => res.json())
      .then((data: AntomStatusResponse) => setAntomStatus(data))
      .catch(() => null);
  }, []);

  const draftOrderRef = useMemo(
    () => String(Math.floor(100000 + (items.length * 2841) % 899999)),
    [items.length]
  );

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0] ?? null;

  const subtotalCents = items.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0
  );
  const pricing = calculateOrderPricing(subtotalCents, promoCode);
  const detectedBrand = detectCardBrand(cardNumber);

  const handlePay = async (overrideMethod?: PaymentMethod) => {
    if (!items.length) return;
    setFormError(null);

    if (!acceptedPolicies) {
      setFormError('Please review and accept our Terms & Conditions and Refund Policy.');
      return;
    }

    const activeMethod = overrideMethod ?? paymentMethod;
    setPaymentMethod(activeMethod);

    let cardBrand: string | null = null;
    let cardLast4: string | null = null;
    let cardDetails:
      | {
          cardNo: string;
          expiryMonth: string;
          expiryYear: string;
          cvv: string;
          holderName?: string;
        }
      | undefined;

    if (activeMethod === 'antom_card') {
      const parsed = cardSchema.safeParse({ holderName, cardNumber, expiry, cvv });
      if (!parsed.success) {
        setFormError(parsed.error.issues[0]?.message ?? 'Check your card details');
        return;
      }
      const [expMonth, expYear] = parsed.data.expiry.split('/').map((part) => part.trim());
      cardBrand = detectCardBrand(parsed.data.cardNumber);
      cardLast4 = parsed.data.cardNumber.slice(-4);
      cardDetails = {
        cardNo: parsed.data.cardNumber,
        expiryMonth: expMonth,
        expiryYear: `20${expYear}`,
        cvv: parsed.data.cvv,
        holderName: parsed.data.holderName,
      };
    }

    try {
      const response = await checkoutMutation.mutateAsync({
        items,
        paymentMethod: activeMethod,
        cardBrand,
        cardLast4,
        cardDetails,
        promoCode,
        guestEmail: buyerEmail.trim() || user?.email || 'customer@kstellc.com',
        shippingAddress: selectedAddress,
      });

      clearCart();
      if (response.redirectUrl) {
        window.location.assign(response.redirectUrl);
        return;
      }

      const params = new URLSearchParams({
        orderNumber: response.order.orderNumber,
        mode: response.mode,
      });
      if (response.paymentRequestId) {
        params.set('paymentRequestId', response.paymentRequestId);
      }
      router.replace(`/order-confirmation?${params.toString()}`);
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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-kste-border-warm pb-4">
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-kste-secondary hover:text-kste-text">
          <ArrowLeft size={16} />
          <span>Back to Bag</span>
        </Link>
        <h1 className="text-2xl font-extrabold tracking-tight text-kste-text">
          Secure Checkout
        </h1>
        <div className="flex items-center gap-2 text-xs font-medium text-kste-secondary">
          <ShieldCheck size={15} className="text-kste-green" />
          <span>
            KSTE LLC • Order #{draftOrderRef} •{' '}
            {antomStatus?.configured
              ? `Antom ${antomStatus.environment === 'live' ? 'Live' : 'Sandbox'} Active`
              : 'Antom Verification Ready'}
          </span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Column: Order Summary & Shipping */}
        <div className="space-y-5 lg:col-span-5">
          <div>
            <h2 className="mb-3 text-lg font-bold text-kste-text">Order Summary (USD)</h2>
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
                    <p className="text-[14.5px] font-semibold text-kste-text">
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
              <span className="text-kste-secondary">Estimated Tax (8%)</span>
              <span className="font-medium text-kste-text">
                {formatMoney(pricing.taxCents)}
              </span>
            </div>
            <div className="h-px bg-kste-border" />
            <div className="flex justify-between pt-1 text-lg font-extrabold text-kste-text">
              <span>Total (USD)</span>
              <span>{formatMoney(pricing.totalCents)}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <label className="block text-xs font-bold text-kste-text">
              Receipt & Order Notification Email
            </label>
            <input
              type="email"
              value={buyerEmail}
              onChange={(e) => setBuyerEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 h-10 w-full rounded-xl border border-kste-border bg-kste-bg px-3 text-sm text-kste-text outline-none focus:border-kste-navy"
            />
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

        {/* Right Column: Payment Method (Antom Global & China Methods) */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-kste-text">Payment Method</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-kste-blue-tint px-2.5 py-1 text-[11px] font-bold text-kste-blue">
              <Globe size={12} />
              <span>Powered by Antom Global Payments</span>
            </span>
          </div>

          {/* 1. Cards (Global & China Cards: UnionPay, Visa, Mastercard, Discover, Diners) */}
          <button
            type="button"
            onClick={() => setPaymentMethod('antom_card')}
            className={`flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] p-4 text-left shadow-sm transition-colors ${
              paymentMethod === 'antom_card'
                ? 'border-kste-blue bg-kste-blue-tint'
                : 'border-kste-border bg-white'
            }`}>
            <div>
              <p className="text-[15.5px] font-bold text-kste-text">
                Global & China Cards via Antom
              </p>
              <p className="text-xs text-kste-secondary">
                Visa, Mastercard, American Express, Discover, UnionPay, Diners Club & 3DS Secure
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <VisaBadge />
              <MastercardBadge />
              <AmexBadge />
              <DiscoverBadge />
              <UnionPayBadge />
              <DinersBadge />
              <span
                className={`ml-1 flex h-5 w-5 items-center justify-center rounded-full ${
                  paymentMethod === 'antom_card'
                    ? 'bg-kste-blue text-white'
                    : 'border border-kste-border bg-white'
                }`}>
                {paymentMethod === 'antom_card' ? <Check size={12} strokeWidth={3} /> : null}
              </span>
            </div>
          </button>

          {paymentMethod === 'antom_card' ? (
            <div className="overflow-hidden rounded-2xl border border-kste-border bg-white shadow-sm">
              <div className="border-b border-kste-border px-4 py-3">
                <label className="block text-xs font-medium text-kste-secondary">
                  Cardholder name
                </label>
                <input
                  type="text"
                  value={holderName}
                  onChange={(e) => setHolderName(e.target.value)}
                  placeholder="Full name as shown on card"
                  autoComplete="cc-name"
                  className="mt-1 w-full bg-transparent text-sm font-medium text-kste-text outline-none placeholder:text-kste-muted-text"
                />
              </div>

              <div className="px-4 py-3">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-medium text-kste-secondary">
                    Card number
                  </label>
                  {cardNumber.replace(/\D/g, '').length >= 2 ? (
                    <span className="text-[11px] font-bold text-kste-blue">
                      Detected: {detectedBrand}
                    </span>
                  ) : null}
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumberInput(e.target.value))}
                    placeholder="Enter 16–19 digit card number"
                    autoComplete="cc-number"
                    maxLength={23}
                    className="w-full bg-transparent text-base font-medium text-kste-text outline-none placeholder:text-kste-muted-text"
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
                    autoComplete="cc-exp"
                    maxLength={7}
                    className="mt-1 w-full bg-transparent text-base font-medium text-kste-text outline-none placeholder:text-kste-muted-text"
                  />
                </div>

                <div className="px-4 py-3">
                  <label className="block text-xs font-medium text-kste-secondary">
                    CVV / Security Code
                  </label>
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      type="password"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="•••"
                      autoComplete="cc-csc"
                      maxLength={4}
                      className="w-full bg-transparent text-base font-medium text-kste-text outline-none placeholder:text-kste-muted-text"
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
                  3-digit security code on the back of Visa, Mastercard, UnionPay, Discover, or
                  Diners cards (4 digits on front of Amex).
                </div>
              ) : null}
            </div>
          ) : null}

          {/* 2. Active Antom Wallets & Online Banking (JKOPay, Alipay, iDEAL | Wero, EPS, MB WAY) */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 pt-1 text-xs font-bold uppercase tracking-wider text-kste-secondary">
              <Wallet size={13} />
              <span>Regional Wallets & Online Banking (Antom Active)</span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {DIGITAL_AND_BANK_METHODS.map((method) => {
                const selected = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex items-center justify-between gap-2 rounded-2xl border-[1.5px] p-3.5 text-left shadow-sm transition-colors ${
                      selected
                        ? 'border-kste-blue bg-kste-blue-tint'
                        : 'border-kste-border bg-white hover:border-kste-navy/40'
                    }`}>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-kste-text">{method.title}</p>
                      <p className="truncate text-[11px] text-kste-secondary">{method.region}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {method.badge}
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full ${
                          selected
                            ? 'bg-kste-blue text-white'
                            : 'border border-kste-border bg-white'
                        }`}>
                        {selected ? <Check size={10} strokeWidth={3} /> : null}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {paymentMethod !== 'antom_card' &&
          paymentMethod !== 'apple_pay' &&
          paymentMethod !== 'google_pay' ? (
            <div className="rounded-2xl border border-kste-border bg-white p-4 text-xs leading-relaxed text-kste-secondary">
              You will be securely redirected via <strong className="text-kste-text">Antom</strong>{' '}
              to authorize your payment with{' '}
              <strong className="text-kste-text">
                {DIGITAL_AND_BANK_METHODS.find((m) => m.id === paymentMethod)?.title}
              </strong>{' '}
              and returned automatically to your KSTE LLC order confirmation page.
            </div>
          ) : null}

          {formError ? (
            <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-kste-sale">
              {formError}
            </p>
          ) : null}

          {/* Policy Acceptance (Required for Antom Merchant Underwriting) */}
          <label className="flex items-start gap-2.5 rounded-2xl border border-kste-border-warm bg-white p-3.5 text-xs text-kste-secondary">
            <input
              type="checkbox"
              checked={acceptedPolicies}
              onChange={(e) => setAcceptedPolicies(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-kste-border accent-kste-navy"
            />
            <span>
              I agree to the KSTE LLC{' '}
              <Link href="/terms" className="font-semibold text-kste-navy underline">
                Terms & Conditions
              </Link>
              ,{' '}
              <Link href="/privacy" className="font-semibold text-kste-navy underline">
                Privacy Policy
              </Link>
              ,{' '}
              <Link href="/refund-policy" className="font-semibold text-kste-navy underline">
                30-Day Refund & Return Policy
              </Link>
              , and{' '}
              <Link href="/shipping-policy" className="font-semibold text-kste-navy underline">
                Shipping Policy
              </Link>
              .
            </span>
          </label>

          <button
            type="button"
            onClick={() => void handlePay()}
            disabled={checkoutMutation.isPending}
            className="flex h-13 w-full items-center justify-center rounded-2xl bg-kste-navy text-base font-bold text-white transition-colors hover:bg-kste-navy-pressed disabled:opacity-70">
            {checkoutMutation.isPending
              ? 'Connecting to Antom Gateway...'
              : `Pay ${formatMoney(pricing.totalCents)} USD`}
          </button>

          <div className="flex items-center gap-3 py-1">
            <div className="h-px flex-1 bg-kste-border" />
            <span className="text-xs font-medium text-kste-secondary">Or Express Pay</span>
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

          <p className="flex items-center justify-center gap-1.5 text-xs text-kste-secondary">
            <Lock size={13} />
            <span>
              256-bit TLS encrypted & RSA256 signed checkout processed by Antom
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
