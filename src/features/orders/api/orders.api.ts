import { supabase } from '@/shared/lib/supabase';
import type {
  CartItem,
  Order,
  PaymentMethod,
  ShippingAddress,
} from '@/shared/types/domain';

export interface CheckoutPayload {
  items: CartItem[];
  paymentMethod: PaymentMethod;
  cardBrand?: string | null;
  cardLast4?: string | null;
  cardDetails?: {
    cardNo: string;
    expiryMonth: string;
    expiryYear: string;
    cvv: string;
    holderName?: string;
  };
  promoCode?: string | null;
  guestEmail?: string | null;
  shippingAddress?: ShippingAddress | null;
  userId?: string | null;
}

export interface CheckoutResponse {
  order: Order;
  redirectUrl: string | null;
  mode: 'antom_live' | 'antom_sandbox' | 'verification_preview';
  paymentRequestId: string | null;
  resultMessage?: string;
}

interface RawOrderItem {
  id: string;
  product_id: string | null;
  product_name: string;
  product_image: string | null;
  color_name: string;
  size: string;
  unit_price_cents: number;
  quantity: number;
  line_total_cents: number;
}

interface RawOrder {
  id: string;
  order_number: string;
  status: Order['status'];
  payment_method: PaymentMethod;
  payment_status: Order['paymentStatus'];
  payment_reference: string | null;
  card_brand: string | null;
  card_last4: string | null;
  subtotal_cents: number;
  shipping_cents: number;
  tax_cents: number;
  discount_cents: number;
  total_cents: number;
  promo_code: string | null;
  shipping_address: ShippingAddress | null;
  created_at: string;
  order_items?: RawOrderItem[] | null;
}

function mapOrder(raw: RawOrder): Order {
  return {
    id: raw.id,
    orderNumber: raw.order_number,
    status: raw.status,
    paymentMethod: raw.payment_method,
    paymentStatus: raw.payment_status,
    paymentReference: raw.payment_reference,
    cardBrand: raw.card_brand,
    cardLast4: raw.card_last4,
    subtotalCents: raw.subtotal_cents,
    shippingCents: raw.shipping_cents,
    taxCents: raw.tax_cents,
    discountCents: raw.discount_cents,
    totalCents: raw.total_cents,
    promoCode: raw.promo_code,
    shippingAddress: raw.shipping_address,
    createdAt: raw.created_at,
    items: (raw.order_items ?? []).map((item) => ({
      id: item.id,
      productId: item.product_id,
      productName: item.product_name,
      productImage: item.product_image,
      colorName: item.color_name,
      size: item.size,
      unitPriceCents: item.unit_price_cents,
      quantity: item.quantity,
      lineTotalCents: item.line_total_cents,
    })),
  };
}

export async function fetchUserOrders(userId: string | null | undefined): Promise<Order[]> {
  if (!supabase || !userId || userId === 'preview-user') return [];

  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error || !data) return [];
  return (data as RawOrder[]).map(mapOrder);
}

export async function createCheckoutOrder(payload: CheckoutPayload): Promise<CheckoutResponse> {
  const response = await fetch('/api/antom/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: payload.items,
      paymentMethod: payload.paymentMethod,
      cardBrand: payload.cardBrand ?? null,
      cardLast4: payload.cardLast4 ?? null,
      cardDetails: payload.cardDetails,
      promoCode: payload.promoCode ?? null,
      guestEmail: payload.guestEmail ?? null,
      shippingAddress: payload.shippingAddress ?? null,
    }),
  });

  const data = (await response.json()) as {
    order?: Order;
    redirectUrl?: string | null;
    mode?: CheckoutResponse['mode'];
    paymentRequestId?: string | null;
    resultMessage?: string;
    error?: string;
  };

  if (!response.ok || !data.order) {
    throw new Error(data.error ?? 'Antom checkout could not be initiated.');
  }

  return {
    order: data.order,
    redirectUrl: data.redirectUrl ?? null,
    mode: data.mode ?? 'verification_preview',
    paymentRequestId: data.paymentRequestId ?? null,
    resultMessage: data.resultMessage,
  };
}
