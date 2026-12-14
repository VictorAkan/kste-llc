'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';

import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { makeQueryClient } from '@/shared/lib/query-client';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => makeQueryClient());
  const initializeAuth = useAuthStore((s) => s.initialize);

  useEffect(() => {
    void initializeAuth();
  }, [initializeAuth]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
