import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

import { SEED_PRODUCTS } from '@/shared/data/mock-catalog';
import { initiateAntomPayment } from '@/shared/lib/antom';
import { calculateOrderPricing } from '@/shared/lib/formatters';
import type { Order, PaymentMethod } from '@/shared/types/domain';

const checkoutRequestSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        productName: z.string().optional(),
        productImage: z.string().optional(),
        colorName: z.string().min(1),
        size: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
        unitPriceCents: z.number().int().min(10000).max(20000).optional(),
      })
    )
    .min(1),
  paymentMethod: z.enum([
    'antom_card',
    'jkopay',
    'alipay_cn',
    'ideal',
    'eps',
    'mb_way',
    'apple_pay',
    'google_pay',
  ]),
  cardBrand: z.string().nullable().optional(),
  cardLast4: z.string().nullable().optional(),
  cardDetails: z
    .object({
      cardNo: z.string(),
      expiryMonth: z.string(),
      expiryYear: z.string(),
      cvv: z.string(),
      holderName: z.string().optional(),
    })
    .optional(),
  promoCode: z.string().nullable().optional(),
  guestEmail: z.string().email().nullable().optional(),
  shippingAddress: z
    .object({
      label: z.string(),
      recipientName: z.string(),
      line1: z.string(),
      line2: z.string().optional(),
      city: z.string(),
      state: z.string(),
      postalCode: z.string(),
      country: z.string(),
      phone: z.string().optional(),
    })
    .nullable()
    .optional(),
});

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = checkoutRequestSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid checkout payload' },
        { status: 400 }
      );
    }

    const { items, paymentMethod, cardBrand, cardLast4, cardDetails, promoCode, guestEmail, shippingAddress } =
      parsed.data;

    // Authoritative server-side catalog lookup & price calculation
    const resolvedItems = items.map((item, idx) => {
      const catalogProduct = SEED_PRODUCTS.find(
        (p) => p.id === item.productId || p.slug === item.productId
      );
      const unitPriceCents = catalogProduct?.priceCents ?? item.unitPriceCents ?? 12500;
      const productName = catalogProduct?.name ?? item.productName ?? 'KSTE Apparel Piece';
      const productImage = catalogProduct?.imageUrl ?? item.productImage ?? null;

      return {
        id: `item-${idx}-${Date.now()}`,
        productId: item.productId,
        productName,
        productImage,
        colorName: item.colorName,
        size: item.size,
        unitPriceCents,
        quantity: item.quantity,
        lineTotalCents: unitPriceCents * item.quantity,
      };
    });

    const subtotalCents = resolvedItems.reduce((sum, item) => sum + item.lineTotalCents, 0);
    const pricing = calculateOrderPricing(subtotalCents, promoCode);
    const orderNumber = String(Math.floor(100000 + Math.random() * 899999));
    const paymentRequestId = `KSTE_${orderNumber}_${Date.now().toString(36).toUpperCase()}`;

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') || request.nextUrl.origin;

    const antomResponse = await initiateAntomPayment({
      paymentRequestId,
      orderNumber,
      amountCents: pricing.totalCents,
      currency: 'USD',
      paymentMethod: paymentMethod as PaymentMethod,
      orderDescription: `KSTE LLC Order #${orderNumber} (${resolvedItems.length} item${resolvedItems.length > 1 ? 's' : ''})`,
      notifyUrl: `${origin}/api/antom/notify`,
      redirectUrl: `${origin}/order-confirmation?orderNumber=${orderNumber}&paymentRequestId=${paymentRequestId}`,
      buyerEmail: guestEmail,
      shippingAddress: shippingAddress ?? null,
      cardDetails,
    });

    if (antomResponse.resultStatus === 'F') {
      return NextResponse.json(
        {
          error: antomResponse.resultMessage || 'Antom declined the payment request',
          resultCode: antomResponse.resultCode,
        },
        { status: 402 }
      );
    }

    const isRedirectPending = Boolean(antomResponse.normalUrl);
    const order: Order = {
      id: `ord-${orderNumber}-${Date.now()}`,
      orderNumber,
      status: isRedirectPending ? 'pending' : 'paid',
      paymentMethod: paymentMethod as PaymentMethod,
      paymentStatus: isRedirectPending ? 'pending' : 'succeeded',
      paymentReference: antomResponse.paymentId ?? paymentRequestId,
      cardBrand: cardBrand ?? (paymentMethod === 'antom_card' ? 'Visa' : null),
      cardLast4: cardLast4 ?? null,
      subtotalCents: pricing.subtotalCents,
      shippingCents: pricing.shippingCents,
      taxCents: pricing.taxCents,
      discountCents: pricing.discountCents,
      totalCents: pricing.totalCents,
      promoCode: promoCode?.trim().toUpperCase() || null,
      shippingAddress: shippingAddress ?? null,
      items: resolvedItems,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      order,
      paymentRequestId,
      mode: antomResponse.mode,
      redirectUrl: antomResponse.normalUrl,
      schemeUrl: antomResponse.schemeUrl,
      resultCode: antomResponse.resultCode,
      resultMessage: antomResponse.resultMessage,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unable to process checkout' },
      { status: 500 }
    );
  }
}
