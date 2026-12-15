'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { useNotificationStore } from '@/features/home/store/use-notification-store';
import {
  createCheckoutOrder,
  fetchUserOrders,
  type CheckoutPayload,
} from '@/features/orders/api/orders.api';
import { useOrdersStore } from '@/features/orders/store/use-orders-store';
import type { Order } from '@/shared/types/domain';

export const orderKeys = {
  all: ['orders'] as const,
  list: (userId?: string | null) => [...orderKeys.all, 'list', userId ?? 'guest'] as const,
};

export function useOrdersQuery() {
  const userId = useAuthStore((s) => s.user?.id);
  const localOrders = useOrdersStore((s) => s.localOrders);

  const remoteQuery = useQuery({
    queryKey: orderKeys.list(userId),
    queryFn: () => fetchUserOrders(userId),
    enabled: Boolean(userId && userId !== 'preview-user'),
  });

  const mergedOrders: Order[] = (() => {
    const remote = remoteQuery.data ?? [];
    const seenNumbers = new Set(remote.map((o) => o.orderNumber));
    const uniqueLocal = localOrders.filter((o) => !seenNumbers.has(o.orderNumber));
    return [...uniqueLocal, ...remote].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  })();

  return {
    ...remoteQuery,
    data: mergedOrders,
  };
}

export function useCheckoutMutation() {
  const qc = useQueryClient();
  const userId = useAuthStore((s) => s.user?.id);
  const addLocalOrder = useOrdersStore((s) => s.addLocalOrder);
  const addNotification = useNotificationStore((s) => s.addNotification);

  return useMutation({
    mutationFn: (payload: Omit<CheckoutPayload, 'userId'>) =>
      createCheckoutOrder({ ...payload, userId }),
    onSuccess: (res) => {
      addLocalOrder(res.order);
      addNotification({
        title: `Order #${res.order.orderNumber} ${res.redirectUrl ? 'Initiated' : 'Confirmed'}`,
        body: res.redirectUrl
          ? 'Redirecting to Antom secure payment authorization.'
          : 'Your KSTE LLC order is confirmed and being prepared for dispatch.',
        type: 'order',
      });
      void qc.invalidateQueries({ queryKey: orderKeys.list(userId) });
    },
  });
}
