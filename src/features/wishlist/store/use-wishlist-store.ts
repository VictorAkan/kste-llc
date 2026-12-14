'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { supabase } from '@/shared/lib/supabase';

interface WishlistState {
  productIds: string[];
  toggleWishlist: (productId: string, userId?: string | null) => Promise<void>;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],

      toggleWishlist: async (productId, userId) => {
        const current = get().productIds;
        const exists = current.includes(productId);
        const next = exists
          ? current.filter((id) => id !== productId)
          : [...current, productId];

        set({ productIds: next });

        if (supabase && userId && userId !== 'preview-user') {
          if (exists) {
            await supabase
              .from('wishlist_items')
              .delete()
              .eq('user_id', userId)
              .eq('product_id', productId);
          } else {
            await supabase
              .from('wishlist_items')
              .upsert({ user_id: userId, product_id: productId });
          }
        }
      },

      clearWishlist: () => set({ productIds: [] }),
    }),
    {
      name: 'kste-web-wishlist-store-v1',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
