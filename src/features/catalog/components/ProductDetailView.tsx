'use client';

import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { useCartStore } from '@/features/cart/store/use-cart-store';
import { useProductQuery } from '@/features/catalog/hooks/use-catalog-queries';
import { useWishlistStore } from '@/features/wishlist/store/use-wishlist-store';
import { AntomPaymentLogos } from '@/shared/components/PaymentMarks';
import { formatMoney, getDiscountPercent } from '@/shared/lib/formatters';

export function ProductDetailView({ id }: { id: string }) {
  const { data: product, isLoading } = useProductQuery(id);
  const addItem = useCartStore((s) => s.addItem);
  const userId = useAuthStore((s) => s.user?.id);
  const wishlistIds = useWishlistStore((s) => s.productIds);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="h-[520px] animate-pulse rounded-3xl bg-white/70" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-lg font-bold text-kste-text">This piece is no longer available.</p>
        <Link
          href="/shop"
          className="mt-4 inline-flex rounded-xl bg-kste-navy px-5 py-3 text-sm font-bold text-white">
          Back to Shop
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const activeSize =
    selectedSize || (product.sizes.includes('M') ? 'M' : product.sizes[0]) || 'One Size';
  const gallery = product.galleryUrls.length ? product.galleryUrls : [product.imageUrl];
  const heroSrc = gallery[selectedImageIdx] ?? product.imageUrl;
  const discountPct = getDiscountPercent(product.priceCents, product.compareAtPriceCents);

  const handleAddToCart = () => {
    addItem({
      product,
      colorName: activeColor.name,
      colorHex: activeColor.hex,
      size: activeSize,
      quantity,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/shop"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-kste-secondary hover:text-kste-text">
        <ArrowLeft size={16} />
        <span>Back to Shop</span>
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div className="space-y-3">
          <div className="relative aspect-[0.9] overflow-hidden rounded-3xl bg-white shadow-sm">
            <Image
              src={heroSrc}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.isOnSale && discountPct ? (
              <span className="absolute left-4 top-4 rounded-lg bg-kste-sale px-3 py-1 text-xs font-bold tracking-wider text-white">
                SAVE {discountPct}%
              </span>
            ) : null}
          </div>

          {gallery.length > 1 ? (
            <div className="flex gap-3">
              {gallery.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 bg-white ${
                    idx === selectedImageIdx ? 'border-kste-navy' : 'border-transparent'
                  }`}>
                  <Image src={url} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-between rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-kste-navy">
                  {product.brand ?? 'KSTE STUDIO'}
                  {product.badgeLabel ? ` • ${product.badgeLabel}` : ''} •{' '}
                  {product.sku ?? 'IN STOCK'}
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-kste-text sm:text-3xl">
                  {product.name}
                </h1>
                {product.subtitle ? (
                  <p className="mt-1 text-sm font-medium text-kste-secondary">
                    {product.subtitle}
                  </p>
                ) : null}
              </div>

              <button
                type="button"
                onClick={() => void toggleWishlist(product.id, userId)}
                aria-label="Toggle wishlist"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-kste-border hover:bg-kste-bg">
                <Heart
                  size={19}
                  className={isWishlisted ? 'fill-kste-sale text-kste-sale' : 'text-kste-text'}
                />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              {product.compareAtPriceCents ? (
                <span className="text-lg text-kste-muted-text line-through">
                  {formatMoney(product.compareAtPriceCents)}
                </span>
              ) : null}
              <span
                className={`text-2xl font-extrabold ${
                  product.isOnSale ? 'text-[#B91C1C]' : 'text-kste-text'
                }`}>
                {formatMoney(product.priceCents)} USD
              </span>
              {discountPct ? (
                <span className="rounded-md bg-[#FEE2E2] px-2 py-0.5 text-xs font-bold text-[#B91C1C]">
                  -{discountPct}%
                </span>
              ) : null}
              <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-bold text-kste-green">
                In Stock
              </span>
            </div>

            <div className="mt-3 flex items-center gap-1.5">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-bold text-kste-text">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-sm text-kste-secondary">
                ({product.reviewCount} verified reviews)
              </span>
            </div>

            {/* Color Picker */}
            <div className="mt-6">
              <p className="text-sm font-bold text-kste-text">
                Color:{' '}
                <span className="font-medium text-kste-secondary">{activeColor.name}</span>
              </p>
              <div className="mt-2.5 flex gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={color.name}
                    className={`h-9 w-9 rounded-full border-2 p-0.5 ${
                      idx === selectedColorIdx ? 'border-kste-navy' : 'border-transparent'
                    }`}>
                    <span
                      className="block h-full w-full rounded-full border border-black/15"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Picker */}
            <div className="mt-6">
              <p className="text-sm font-bold text-kste-text">
                Size: <span className="font-medium text-kste-secondary">{activeSize}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`h-10 min-w-12 rounded-xl border px-3.5 text-sm font-semibold transition-colors ${
                      size === activeSize
                        ? 'border-kste-navy bg-kste-navy text-white'
                        : 'border-kste-border bg-white text-kste-text hover:border-kste-navy'
                    }`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6">
              <p className="text-sm font-bold text-kste-text">Quantity</p>
              <div className="mt-2.5 inline-flex h-11 items-center gap-4 rounded-xl border border-kste-border bg-kste-bg px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white">
                  <Minus size={15} />
                </button>
                <span className="min-w-6 text-center text-sm font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white">
                  <Plus size={15} />
                </button>
              </div>
            </div>

            {/* Description & Composition */}
            <div className="mt-6 space-y-3 border-t border-kste-border pt-5">
              <p className="text-sm font-bold text-kste-text">Details & Craftsmanship</p>
              <p className="text-sm leading-relaxed text-kste-secondary">
                {product.description}
              </p>
              {product.material ? (
                <p className="text-xs text-kste-secondary">
                  <strong className="text-kste-text">Material:</strong> {product.material}
                </p>
              ) : null}
              {product.care ? (
                <p className="text-xs text-kste-secondary">
                  <strong className="text-kste-text">Care:</strong> {product.care}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <button
              type="button"
              onClick={handleAddToCart}
              className={`flex h-13 w-full items-center justify-center gap-2 rounded-2xl text-base font-bold text-white transition-colors ${
                addedFeedback
                  ? 'bg-kste-green'
                  : 'bg-kste-navy hover:bg-kste-navy-pressed'
              }`}>
              {addedFeedback ? (
                <>
                  <Check size={18} />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>Add to Bag • {formatMoney(product.priceCents * quantity)} USD</span>
              )}
            </button>

            <div className="grid gap-2 rounded-2xl bg-kste-bg p-3.5 text-xs text-kste-secondary sm:grid-cols-2">
              <span className="inline-flex items-center gap-1.5">
                <Truck size={14} className="shrink-0 text-kste-green" />
                Free shipping on orders $250+
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw size={14} className="shrink-0 text-kste-navy" />
                <Link href="/refund-policy" className="underline hover:text-kste-text">
                  30-day Returns &amp; Refunds
                </Link>
              </span>
              <span className="inline-flex items-center gap-1.5 sm:col-span-2">
                <ShieldCheck size={14} className="shrink-0 text-kste-navy" />
                Verified checkout via Antom Global Payments:
              </span>
              <div className="sm:col-span-2">
                <AntomPaymentLogos />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
