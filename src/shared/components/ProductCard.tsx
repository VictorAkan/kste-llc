'use client';

import { Heart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { useWishlistStore } from '@/features/wishlist/store/use-wishlist-store';
import { formatMoney } from '@/shared/lib/formatters';
import type { Product } from '@/shared/types/domain';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const userId = useAuthStore((s) => s.user?.id);
  const wishlistIds = useWishlistStore((s) => s.productIds);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);

  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <div className="group relative flex flex-col rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/[0.04] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[0.92] overflow-hidden rounded-[14px] bg-kste-subtle">
        <Link href={`/product/${product.id}`} className="block h-full w-full">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {product.isOnSale ? (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-md bg-kste-sale px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">
            SALE
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => void toggleWishlist(product.id, userId)}
          aria-label={
            isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-kste-text shadow-sm backdrop-blur transition-transform hover:scale-105">
          <Heart
            size={16}
            className={isWishlisted ? 'fill-kste-sale text-kste-sale' : 'text-kste-text'}
          />
        </button>
      </div>

      <Link
        href={`/product/${product.id}`}
        className="flex flex-col items-center gap-0.5 px-1 pb-1 pt-3 text-center">
        <div className="flex items-center gap-1.5">
          <span className="text-[17px] font-bold text-kste-text">
            {formatMoney(product.priceCents, { stripZeroCents: true })}
          </span>
          {product.compareAtPriceCents ? (
            <span className="text-[13px] text-kste-muted-text line-through">
              {formatMoney(product.compareAtPriceCents, { stripZeroCents: true })}
            </span>
          ) : null}
        </div>
        <span className="line-clamp-1 text-[13px] font-medium text-kste-secondary transition-colors group-hover:text-kste-text">
          {product.name}
        </span>
      </Link>
    </div>
  );
}
