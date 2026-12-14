'use client';

import { Heart } from 'lucide-react';
import Link from 'next/link';

import { useProductsQuery } from '@/features/catalog/hooks/use-catalog-queries';
import { useWishlistStore } from '@/features/wishlist/store/use-wishlist-store';
import { ProductCard } from '@/shared/components/ProductCard';

export function WishlistView() {
  const wishlistIds = useWishlistStore((s) => s.productIds);
  const { allProducts } = useProductsQuery();

  const savedProducts = allProducts.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-kste-text">
          Saved Items
        </h1>
        <p className="mt-1 text-sm text-kste-secondary">
          {savedProducts.length} {savedProducts.length === 1 ? 'piece' : 'pieces'} saved
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mx-auto max-w-md rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
          <Heart size={36} className="mx-auto text-kste-muted-text" strokeWidth={1.6} />
          <h2 className="mt-3 text-lg font-bold text-kste-text">No saved pieces yet</h2>
          <p className="mt-1.5 text-sm text-kste-secondary">
            Click the heart icon on any product to build your personal KSTE LLC edit.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex rounded-xl bg-kste-navy px-6 py-3 text-sm font-bold text-white hover:bg-kste-navy-pressed">
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
