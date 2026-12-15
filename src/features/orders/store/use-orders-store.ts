'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Order, ShippingAddress } from '@/shared/types/domain';

const DEFAULT_ADDRESS: ShippingAddress = {
  id: 'addr-default',
  label: 'Home',
  recipientName: 'Alex Morgan',
  line1: '450 Mercer Street, Apt 4B',
  city: 'New York',
  state: 'NY',
  postalCode: '10013',
  country: 'United States',
  phone: '+1 (917) 275-4309',
  isDefault: true,
};

interface OrdersState {
  localOrders: Order[];
  lastCompletedOrder: Order | null;
  addresses: ShippingAddress[];
  selectedAddressId: string;
  addLocalOrder: (order: Order) => void;
  setLastCompletedOrder: (order: Order | null) => void;
  addAddress: (address: Omit<ShippingAddress, 'id'>) => void;
  removeAddress: (id: string) => void;
  selectAddress: (id: string) => void;
}

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set, get) => ({
      localOrders: [],
      lastCompletedOrder: null,
      addresses: [DEFAULT_ADDRESS],
      selectedAddressId: DEFAULT_ADDRESS.id!,

      addLocalOrder: (order) => {
        set({
          localOrders: [order, ...get().localOrders],
          lastCompletedOrder: order,
        });
      },

      setLastCompletedOrder: (order) => set({ lastCompletedOrder: order }),

      addAddress: (address) => {
        const id = `addr-${Date.now()}`;
        const nextAddress: ShippingAddress = { ...address, id };
        const existing = address.isDefault
          ? get().addresses.map((a) => ({ ...a, isDefault: false }))
          : get().addresses;
        set({
          addresses: [...existing, nextAddress],
          selectedAddressId: id,
        });
      },

      removeAddress: (id) => {
        const remaining = get().addresses.filter((a) => a.id !== id);
        const nextSelected =
          get().selectedAddressId === id ? remaining[0]?.id ?? '' : get().selectedAddressId;
        set({ addresses: remaining, selectedAddressId: nextSelected });
      },

      selectAddress: (id) => set({ selectedAddressId: id }),
    }),
    {
      name: 'kste-web-orders-store-v1',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
