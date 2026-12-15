'use client';

import { Heart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { useWishlistStore } from '@/features/wishlist/store/use-wishlist-store';
import { formatMoney, getDiscountPercent } from '@/shared/lib/formatters';
import type { Product } from '@/shared/types/domain';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const userId = useAuthStore((s) => s.user?.id);
  const wishlistIds = useWishlistStore((s) => s.productIds);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);

  const isWishlisted = wishlistIds.includes(product.id);
  const discountPct = getDiscountPercent(product.priceCents, product.compareAtPriceCents);
  const secondaryImage = product.galleryUrls[1] ?? null;

  return (
    <div className="group relative flex flex-col rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/[0.04] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[0.86] overflow-hidden rounded-[14px] bg-kste-subtle">
        <Link href={`/product/${product.id}`} className="block h-full w-full">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className={`object-cover transition-all duration-500 ${
              secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-[1.04]'
            }`}
          />
          {secondaryImage ? (
            <Image
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover opacity-0 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
            />
          ) : null}
        </Link>

        {product.isOnSale && discountPct ? (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-md bg-kste-sale px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">
            -{discountPct}%
          </span>
        ) : product.isNewArrival ? (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-md bg-kste-navy/90 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">
            NEW SEASON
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
        className="flex flex-1 flex-col justify-between gap-2 px-1 pb-1 pt-3">
        <div>
          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-kste-navy">
            {product.brand ?? 'KSTE STUDIO'}
          </p>
          <p className="mt-0.5 line-clamp-1 text-[13.5px] font-semibold text-kste-text transition-colors group-hover:text-kste-navy">
            {product.name}
          </p>
          {product.subtitle ? (
            <p className="mt-0.5 line-clamp-1 text-[11.5px] text-kste-secondary">
              {product.subtitle}
            </p>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-baseline gap-1.5">
            <span
              className={`text-[16px] font-extrabold ${
                product.isOnSale ? 'text-kste-sale' : 'text-kste-text'
              }`}>
              {formatMoney(product.priceCents, { stripZeroCents: true })}
            </span>
            {product.compareAtPriceCents ? (
              <span className="text-[12.5px] text-kste-muted-text line-through">
                {formatMoney(product.compareAtPriceCents, { stripZeroCents: true })}
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-1" aria-label="Available colors">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-2.5 w-2.5 rounded-full border border-black/15"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
}
