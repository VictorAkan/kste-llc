'use client';

import { ArrowRight, ChevronRight, RotateCcw, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import {
  useCategoriesQuery,
  useProductsQuery,
} from '@/features/catalog/hooks/use-catalog-queries';
import { CategoryIcon } from '@/shared/components/CategoryIcon';
import { AntomPaymentLogos } from '@/shared/components/PaymentMarks';
import { ProductCard } from '@/shared/components/ProductCard';
import { ProductCardSkeletonGrid } from '@/shared/components/StoreLoaders';
import { HERO_BANNER_IMAGE } from '@/shared/data/mock-catalog';

export function HomeView() {
  const [activeCategorySlug, setActiveCategorySlug] = useState('bags');
  const { data: categories = [] } = useCategoriesQuery();
  const {
    allProducts,
    data: popularProducts,
    isLoading: isPopularLoading,
  } = useProductsQuery({ onlyPopular: true });
  const { data: saleProducts, isLoading: isSaleLoading } = useProductsQuery({
    categorySlug: 'sale',
    sortBy: 'discount-desc',
  });
  const { data: watchProducts, isLoading: isWatchLoading } = useProductsQuery({
    categorySlug: 'watches',
  });
  const { data: homeProducts, isLoading: isHomeLoading } = useProductsQuery({
    categorySlug: 'home',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#1E1E22] shadow-md">
        <div className="relative h-[340px] w-full sm:h-[400px] lg:h-[440px]">
          <Image
            src={HERO_BANNER_IMAGE}
            alt="KSTE LLC Global Designer Fashion & Luxury Archive"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111318]/85 via-[#111318]/60 to-transparent" />

          <div className="relative flex h-full flex-col justify-between p-7 sm:p-12">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                <Sparkles size={13} />
                KSTE LLC • Global Designer &amp; Archive Luxury
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                DESIGNER SEASON EDIT
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Pre-owned icons from Louis Vuitton, Goyard, CHANEL &amp; Loewe alongside new
                season Zegna, Rick Owens DRKSHDW, HOKA, D1 Milano &amp; Ralph Lauren Home.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/shop?gender=women"
                className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-black/45 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-kste-text">
                <span>Shop Women</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/shop?gender=men"
                className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-black/45 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-kste-text">
                <span>Shop Men</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/shop?category=sale"
                className="inline-flex items-center gap-2 rounded-full bg-kste-sale px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                Shop Sale (Up to 80% Off)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Strip */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-kste-text sm:text-2xl">
            Shop by Category
          </h2>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-sm font-medium text-kste-secondary hover:text-kste-text">
            <span>View all {allProducts.length} pieces</span>
            <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
          {categories.map((category) => {
            const isSale = category.isHighlight;
            const isActive = activeCategorySlug === category.slug && !isSale;
            return (
              <Link
                key={category.id}
                href={`/shop?category=${category.slug}`}
                onMouseEnter={() => setActiveCategorySlug(category.slug)}
                className={`flex h-24 flex-col items-center justify-center gap-2 rounded-2xl px-2 text-center transition-all ${
                  isSale
                    ? 'bg-kste-sale text-white shadow-sm hover:opacity-95'
                    : isActive
                      ? 'bg-white text-kste-text shadow-sm ring-1 ring-black/5'
                      : 'bg-kste-tile text-kste-text hover:bg-white hover:shadow-sm'
                }`}>
                <CategoryIcon
                  iconName={category.iconName}
                  color={isSale ? '#FFFFFF' : '#2E2E32'}
                  size={24}
                />
                <span className="text-[11.5px] font-semibold leading-tight sm:text-xs">
                  {category.name}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Luxury & Archive Icons */}
      <section className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-kste-text sm:text-2xl">
              Popular Luxury &amp; Archive Icons
            </h2>
            <p className="text-xs text-kste-secondary">
              Curated handbags, timepieces, runway denim, knitwear, and performance sneakers
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-sm font-medium text-kste-secondary hover:text-kste-text">
            <span>View all</span>
            <ChevronRight size={16} />
          </Link>
        </div>

        {isPopularLoading ? (
          <ProductCardSkeletonGrid count={8} />
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {popularProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Value Pillars & Antom Verification Strip */}
      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/[0.04]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kste-tile text-kste-navy">
            <Truck size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-kste-text">Complimentary Courier $250+</h3>
            <p className="mt-1 text-xs leading-relaxed text-kste-secondary">
              Dispatched within 1–2 business days with insured DHL/UPS tracked delivery worldwide.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/[0.04]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kste-blue-tint text-kste-blue">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-kste-text">Global &amp; China Payments via Antom</h3>
            <p className="mt-1 text-xs leading-relaxed text-kste-secondary">
              Pay with Visa, Mastercard, American Express, Discover, UnionPay, JKOPay, Alipay,
              Diners, iDEAL | Wero, EPS, MB WAY, Apple Pay &amp; Google Pay.
            </p>
            <div className="mt-2.5">
              <AntomPaymentLogos />
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/[0.04]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kste-tile text-kste-navy">
            <RotateCcw size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-kste-text">30-Day Hassle-Free Returns</h3>
            <p className="mt-1 text-xs leading-relaxed text-kste-secondary">
              Transparent{' '}
              <Link href="/refund-policy" className="font-semibold text-kste-navy underline">
                Returns &amp; Refunds Policy
              </Link>{' '}
              and dedicated customer care at{' '}
              <Link href="/contact" className="font-semibold text-kste-navy underline">
                steedk11@gmail.com
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Watches & Homeware Highlights */}
      <section className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-kste-text">
              Timepieces &amp; Watches
            </h2>
            <Link
              href="/shop?category=watches"
              className="inline-flex items-center gap-1 text-sm font-medium text-kste-secondary hover:text-kste-text">
              <span>Shop Watches</span>
              <ChevronRight size={16} />
            </Link>
          </div>
          {isWatchLoading ? (
            <div className="grid grid-cols-2 gap-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex flex-col rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/[0.04]">
                  <div className="kste-shimmer-bar aspect-[0.86] w-full rounded-[12px]" />
                  <div className="space-y-2 px-1 pb-1 pt-3">
                    <div className="kste-shimmer-bar h-3.5 w-2/3 rounded-full" />
                    <div className="kste-shimmer-bar h-3 w-1/2 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {watchProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-kste-text">
              Homeware &amp; Textiles
            </h2>
            <Link
              href="/shop?category=home"
              className="inline-flex items-center gap-1 text-sm font-medium text-kste-secondary hover:text-kste-text">
              <span>Shop Homeware</span>
              <ChevronRight size={16} />
            </Link>
          </div>
          {isHomeLoading ? (
            <div className="grid grid-cols-2 gap-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex flex-col rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/[0.04]">
                  <div className="kste-shimmer-bar aspect-[0.86] w-full rounded-[12px]" />
                  <div className="space-y-2 px-1 pb-1 pt-3">
                    <div className="kste-shimmer-bar h-3.5 w-2/3 rounded-full" />
                    <div className="kste-shimmer-bar h-3 w-1/2 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {homeProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Curated Sale Edit */}
      {isSaleLoading ? (
        <section className="mt-12">
          <div className="mb-4">
            <h2 className="text-xl font-bold tracking-tight text-kste-text sm:text-2xl">
              The Designer Sale Edit
            </h2>
          </div>
          <ProductCardSkeletonGrid count={8} />
        </section>
      ) : saleProducts.length > 0 ? (
        <section className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-kste-text sm:text-2xl">
                The Designer Sale Edit
              </h2>
              <p className="text-xs text-kste-secondary">
                Markdowns up to 80% off on watches, pre-owned luxury bags, outerwear, and knitwear
              </p>
            </div>
            <Link
              href="/shop?category=sale"
              className="inline-flex items-center gap-1 text-sm font-medium text-kste-sale hover:opacity-80">
              <span>Shop all sale ({saleProducts.length})</span>
              <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {saleProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
