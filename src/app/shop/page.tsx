import { Suspense } from 'react';

import { ShopView } from '@/features/catalog/components/ShopView';
import { KsteInlineLoader, ProductCardSkeletonGrid } from '@/shared/components/StoreLoaders';

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <KsteInlineLoader label="Loading Designer Edit..." />
          <ProductCardSkeletonGrid count={8} />
        </div>
      }>
      <ShopView />
    </Suspense>
  );
}
