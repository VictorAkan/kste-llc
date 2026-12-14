import { Suspense } from 'react';

import { ShopView } from '@/features/catalog/components/ShopView';

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-kste-secondary">
          Loading catalog...
        </div>
      }>
      <ShopView />
    </Suspense>
  );
}
