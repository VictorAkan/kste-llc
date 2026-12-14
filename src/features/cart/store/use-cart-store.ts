'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { SEED_PRODUCTS } from '@/shared/data/mock-catalog';
import type { CartItem, Product } from '@/shared/types/domain';

function buildInitialShowcaseCart(): CartItem[] {
  const hoodie = SEED_PRODUCTS.find((p) => p.slug === 'essential-hoodie');
  const beanie = SEED_PRODUCTS.find((p) => p.slug === 'ribbed-knit-beanie');

  const items: CartItem[] = [];
  if (hoodie) {
    items.push({
      key: `${hoodie.id}:Black:M`,
      productId: hoodie.id,
      productName: hoodie.name,
      productImage: hoodie.imageUrl,
      colorName: 'Black',
      colorHex: '#141416',
      size: 'M',
      unitPriceCents: hoodie.priceCents,
      quantity: 1,
    });
  }
  if (beanie) {
    items.push({
      key: `${beanie.id}:Gray:One Size`,
      productId: beanie.id,
      productName: beanie.name,
      productImage: beanie.imageUrl,
      colorName: 'Gray',
      colorHex: '#8E9299',
      size: 'One Size',
      unitPriceCents: beanie.priceCents,
      quantity: 1,
    });
  }
  return items;
}

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (params: {
    product: Product;
    colorName: string;
    colorHex: string;
    size: string;
    quantity?: number;
  }) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: buildInitialShowcaseCart(),
      promoCode: null,
      isDrawerOpen: false,

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),

      addItem: ({ product, colorName, colorHex, size, quantity = 1 }) => {
        const key = `${product.id}:${colorName}:${size}`;
        const existing = get().items.find((item) => item.key === key);

        if (existing) {
          set({
            items: get().items.map((item) =>
              item.key === key
                ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
                : item
            ),
            isDrawerOpen: true,
          });
          return;
        }

        const nextItem: CartItem = {
          key,
          productId: product.id,
          productName: product.name,
          productImage: product.imageUrl,
          colorName,
          colorHex,
          size,
          unitPriceCents: product.priceCents,
          quantity: Math.max(1, quantity),
        };
        set({ items: [...get().items, nextItem], isDrawerOpen: true });
      },

      updateQuantity: (key, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((item) => item.key !== key) });
          return;
        }
        set({
          items: get().items.map((item) =>
            item.key === key ? { ...item, quantity: Math.min(99, quantity) } : item
          ),
        });
      },

      removeItem: (key) => {
        set({ items: get().items.filter((item) => item.key !== key) });
      },

      clearCart: () => set({ items: [], promoCode: null }),

      applyPromoCode: (code) => {
        const normalized = code.trim().toUpperCase();
        if (normalized === 'KSTE10') {
          set({ promoCode: 'KSTE10' });
          return { ok: true, message: '10% discount applied with KSTE10' };
        }
        if (normalized === 'WELCOME15') {
          set({ promoCode: 'WELCOME15' });
          return { ok: true, message: '15% welcome discount applied' };
        }
        return { ok: false, message: 'Invalid promo code. Try KSTE10.' };
      },

      removePromoCode: () => set({ promoCode: null }),
    }),
    {
      name: 'kste-web-cart-store-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items, promoCode: state.promoCode }),
    }
  )
);
