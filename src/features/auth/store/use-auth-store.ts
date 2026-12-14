'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { isSupabaseConfigured, supabase } from '@/shared/lib/supabase';
import type { UserProfile } from '@/shared/types/domain';

interface AuthState {
  user: UserProfile | null;
  isInitialized: boolean;
  isLoading: boolean;
  error: string | null;
  initialize: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (email: string, password: string, fullName: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  updateProfile: (patch: Partial<Pick<UserProfile, 'fullName' | 'phone'>>) => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isInitialized: false,
      isLoading: false,
      error: null,

      initialize: async () => {
        if (!supabase) {
          set({ isInitialized: true });
          return;
        }
        try {
          const { data } = await supabase.auth.getSession();
          const authUser = data.session?.user;
          if (authUser) {
            const { data: profile } = await supabase
              .from('profiles')
              .select('id, email, full_name, phone, avatar_url')
              .eq('id', authUser.id)
              .maybeSingle();

            set({
              user: {
                id: authUser.id,
                email: profile?.email ?? authUser.email ?? '',
                fullName:
                  profile?.full_name ??
                  (authUser.user_metadata?.full_name as string | undefined) ??
                  'KSTE Member',
                phone: profile?.phone ?? undefined,
                avatarUrl: profile?.avatar_url ?? undefined,
              },
              isInitialized: true,
            });
          } else {
            set({ user: null, isInitialized: true });
          }

          supabase.auth.onAuthStateChange((_event, session) => {
            if (!session?.user) {
              set({ user: null });
              return;
            }
            const u = session.user;
            set({
              user: {
                id: u.id,
                email: u.email ?? '',
                fullName: (u.user_metadata?.full_name as string | undefined) ?? 'KSTE Member',
              },
            });
          });
        } catch {
          set({ isInitialized: true });
        }
      },

      signIn: async (email, password) => {
        set({ isLoading: true, error: null });
        const normalizedEmail = email.trim().toLowerCase();

        if (!isSupabaseConfigured || !supabase) {
          set({
            user: {
              id: 'preview-user',
              email: normalizedEmail,
              fullName: normalizedEmail.split('@')[0] || 'KSTE Member',
            },
            isLoading: false,
          });
          return true;
        }

        const { data, error } = await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password,
        });

        if (error || !data.user) {
          set({ error: error?.message ?? 'Unable to sign in', isLoading: false });
          return false;
        }

        set({
          user: {
            id: data.user.id,
            email: data.user.email ?? normalizedEmail,
            fullName:
              (data.user.user_metadata?.full_name as string | undefined) ??
              normalizedEmail.split('@')[0],
          },
          isLoading: false,
        });
        return true;
      },

      signUp: async (email, password, fullName) => {
        set({ isLoading: true, error: null });
        const normalizedEmail = email.trim().toLowerCase();

        if (!isSupabaseConfigured || !supabase) {
          set({
            user: {
              id: 'preview-user',
              email: normalizedEmail,
              fullName: fullName.trim() || 'KSTE Member',
            },
            isLoading: false,
          });
          return true;
        }

        const { data, error } = await supabase.auth.signUp({
          email: normalizedEmail,
          password,
          options: {
            data: { full_name: fullName.trim() },
          },
        });

        if (error || !data.user) {
          set({ error: error?.message ?? 'Unable to create account', isLoading: false });
          return false;
        }

        set({
          user: {
            id: data.user.id,
            email: data.user.email ?? normalizedEmail,
            fullName: fullName.trim() || 'KSTE Member',
          },
          isLoading: false,
        });
        return true;
      },

      signOut: async () => {
        if (supabase) {
          await supabase.auth.signOut();
        }
        set({ user: null, error: null });
      },

      updateProfile: async (patch) => {
        const current = get().user;
        if (!current) return;

        const updated: UserProfile = {
          ...current,
          ...patch,
        };
        set({ user: updated });

        if (supabase && current.id !== 'preview-user') {
          await supabase
            .from('profiles')
            .update({
              full_name: updated.fullName,
              phone: updated.phone ?? null,
            })
            .eq('id', current.id);
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'kste-web-auth-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
    }
  )
);
