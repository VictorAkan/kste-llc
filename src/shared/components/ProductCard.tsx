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
    <div className="group relative flex flex-col bg-white p-3 transition-shadow duration-200 hover:shadow-md rounded-2xl ring-1 ring-black/[0.04]">
      <div className="relative aspect-[0.86] overflow-hidden rounded-[12px] bg-[#F8F8F8]">
        <Link href={`/product/${product.id}`} className="block h-full w-full">
          <Image
            src={product.imageUrl}
            alt={`${product.brand ?? 'KSTE'} ${product.name}`}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className={`object-cover transition-all duration-500 ${
              secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-[1.03]'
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

        <button
          type="button"
          onClick={() => void toggleWishlist(product.id, userId)}
          aria-label={
            isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-kste-text shadow-sm backdrop-blur transition-transform hover:scale-105">
          <Heart
            size={16}
            className={isWishlisted ? 'fill-[#B91C1C] text-[#B91C1C]' : 'text-kste-text'}
          />
        </button>
      </div>

      <Link
        href={`/product/${product.id}`}
        className="flex flex-1 flex-col justify-between gap-2.5 px-1 pb-1 pt-3 text-left">
        <div>
          {product.badgeLabel ? (
            <p className="mb-0.5 text-[11.5px] font-medium text-kste-secondary">
              {product.badgeLabel}
            </p>
          ) : null}
          <p className="text-[14.5px] font-bold leading-snug text-kste-text group-hover:underline">
            {product.brand ?? 'KSTE STUDIO'}
          </p>
          <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-kste-secondary">
            {product.name}
          </p>
        </div>

        <div className="pt-0.5">
          {product.isOnSale && product.compareAtPriceCents ? (
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-[14px] text-kste-secondary line-through">
                  {formatMoney(product.compareAtPriceCents, { stripZeroCents: true })}
                </span>
                <span className="text-[15px] font-bold text-[#B91C1C]">
                  {formatMoney(product.priceCents, { stripZeroCents: true })}
                </span>
              </div>
              {discountPct ? (
                <p className="text-[12.5px] font-medium text-[#B91C1C]">-{discountPct}%</p>
              ) : null}
            </div>
          ) : (
            <span className="text-[15px] font-bold text-kste-text">
              {formatMoney(product.priceCents, { stripZeroCents: true })}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
