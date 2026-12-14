'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { INITIAL_NOTIFICATIONS } from '@/shared/data/mock-catalog';
import type { AppNotification } from '@/shared/types/domain';

interface NotificationState {
  notifications: AppNotification[];
  addNotification: (input: Omit<AppNotification, 'id' | 'isRead' | 'createdAt'>) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: INITIAL_NOTIFICATIONS,

      addNotification: (input) => {
        const next: AppNotification = {
          ...input,
          id: `notif-${Date.now()}`,
          isRead: false,
          createdAt: new Date().toISOString(),
        };
        set({ notifications: [next, ...get().notifications] });
      },

      markRead: (id) => {
        set({
          notifications: get().notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n
          ),
        });
      },

      markAllRead: () => {
        set({
          notifications: get().notifications.map((n) => ({ ...n, isRead: true })),
        });
      },
    }),
    {
      name: 'kste-web-notifications-store-v1',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
