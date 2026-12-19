export const FREE_SHIPPING_THRESHOLD_CENTS = 25000;
export const STANDARD_SHIPPING_CENTS = 1500;
export const TAX_RATE = 0.08;

export function formatMoney(cents: number, options?: { stripZeroCents?: boolean }): string {
  const dollars = cents / 100;
  const isWhole = cents % 100 === 0;
  if (options?.stripZeroCents && isWhole) {
    return `$${Math.round(dollars).toLocaleString('en-US')}`;
  }
  return `$${dollars.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getDiscountPercent(
  priceCents: number,
  compareAtPriceCents: number | null
): number | null {
  if (!compareAtPriceCents || compareAtPriceCents <= priceCents) return null;
  return Math.round(((compareAtPriceCents - priceCents) / compareAtPriceCents) * 100);
}

export interface OrderPricingBreakdown {
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
  amountToFreeShippingCents: number;
}

export function calculateOrderPricing(
  subtotalCents: number,
  promoCode?: string | null
): OrderPricingBreakdown {
  const normalized = promoCode?.trim().toUpperCase() ?? '';
  let discountCents = 0;

  if (normalized === 'KSTE10') {
    discountCents = Math.round(subtotalCents * 0.1);
  } else if (normalized === 'WELCOME15') {
    discountCents = Math.round(subtotalCents * 0.15);
  }

  const discountedSubtotal = Math.max(0, subtotalCents - discountCents);
  const shippingCents =
    subtotalCents === 0 || subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS
      ? 0
      : STANDARD_SHIPPING_CENTS;
  const taxCents = Math.round(discountedSubtotal * TAX_RATE);
  const totalCents = discountedSubtotal + shippingCents + taxCents;
  const amountToFreeShippingCents = Math.max(0, FREE_SHIPPING_THRESHOLD_CENTS - subtotalCents);

  return {
    subtotalCents,
    discountCents,
    shippingCents,
    taxCents,
    totalCents,
    amountToFreeShippingCents,
  };
}

export function formatCardNumberInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 19);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function formatExpiryInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
}

export type DetectedCardBrand =
  | 'Visa'
  | 'Mastercard'
  | 'UnionPay'
  | 'Discover'
  | 'Diners'
  | 'Amex'
  | 'Card';

export function detectCardBrand(cardNumber: string): DetectedCardBrand {
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.startsWith('62')) return 'UnionPay';
  if (/^(6011|65|64[4-9])/.test(digits)) return 'Discover';
  if (/^(30[0-5]|36|38|39)/.test(digits)) return 'Diners';
  if (digits.startsWith('4')) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'Amex';
  return 'Card';
}
