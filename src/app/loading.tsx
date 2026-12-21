import { KsteInlineLoader, ProductCardSkeletonGrid } from '@/shared/components/StoreLoaders';

export default function GlobalLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <KsteInlineLoader />
      <ProductCardSkeletonGrid count={8} />
    </div>
  );
}
