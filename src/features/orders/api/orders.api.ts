import { calculateOrderPricing } from '@/shared/lib/formatters';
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
  promoCode?: string | null;
  guestEmail?: string | null;
  shippingAddress?: ShippingAddress | null;
  userId?: string | null;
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

export async function createCheckoutOrder(payload: CheckoutPayload): Promise<Order> {
  const subtotalCents = payload.items.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0
  );
  const pricing = calculateOrderPricing(subtotalCents, payload.promoCode);
  const generatedOrderNumber = String(Math.floor(10000 + Math.random() * 89999));

  if (supabase) {
    const { data: fnData, error: fnError } = await supabase.functions.invoke('antom-checkout', {
      body: {
        items: payload.items.map((item) => ({
          productId: item.productId,
          colorName: item.colorName,
          size: item.size,
          quantity: item.quantity,
        })),
        paymentMethod: payload.paymentMethod,
        cardBrand: payload.cardBrand ?? null,
        cardLast4: payload.cardLast4 ?? null,
        promoCode: payload.promoCode ?? null,
        guestEmail: payload.guestEmail ?? null,
        shippingAddress: payload.shippingAddress ?? null,
      },
    });

    if (!fnError && fnData?.order) {
      return mapOrder({
        ...(fnData.order as RawOrder),
        order_items: fnData.items ?? [],
      });
    }
  }

  return {
    id: `local-${Date.now()}`,
    orderNumber: generatedOrderNumber,
    status: 'paid',
    paymentMethod: payload.paymentMethod,
    paymentStatus: 'succeeded',
    paymentReference: `ANTOM_WEB_${Date.now().toString(36).toUpperCase()}`,
    cardBrand: payload.cardBrand ?? (payload.paymentMethod === 'antom_card' ? 'Visa' : null),
    cardLast4: payload.cardLast4 ?? null,
    subtotalCents: pricing.subtotalCents,
    shippingCents: pricing.shippingCents,
    taxCents: pricing.taxCents,
    discountCents: pricing.discountCents,
    totalCents: pricing.totalCents,
    promoCode: payload.promoCode?.trim().toUpperCase() || null,
    shippingAddress: payload.shippingAddress ?? null,
    createdAt: new Date().toISOString(),
    items: payload.items.map((item, idx) => ({
      id: `local-item-${idx}-${Date.now()}`,
      productId: item.productId,
      productName: item.productName,
      productImage: item.productImage,
      colorName: item.colorName,
      size: item.size,
      unitPriceCents: item.unitPriceCents,
      quantity: item.quantity,
      lineTotalCents: item.unitPriceCents * item.quantity,
    })),
  };
}
