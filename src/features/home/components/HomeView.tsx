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
import {
  AlipayBadge,
  DinersBadge,
  DiscoverBadge,
  EpsBadge,
  IdealWeroBadge,
  JKOPayBadge,
  MastercardBadge,
  MbWayBadge,
  UnionPayBadge,
  VisaBadge,
} from '@/shared/components/PaymentMarks';
import { ProductCard } from '@/shared/components/ProductCard';
import { HERO_BANNER_IMAGE } from '@/shared/data/mock-catalog';

export function HomeView() {
  const [activeCategorySlug, setActiveCategorySlug] = useState('tops');
  const { data: categories = [] } = useCategoriesQuery();
  const { data: popularProducts } = useProductsQuery({ onlyPopular: true });
  const { data: saleProducts } = useProductsQuery({ categorySlug: 'sale' });

  return (
    <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#1E1E22] shadow-md">
        <div className="relative h-[340px] w-full sm:h-[400px] lg:h-[440px]">
          <Image
            src={HERO_BANNER_IMAGE}
            alt="KSTE LLC New Season Luxury & Contemporary Apparel"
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
                KSTE LLC • Global Contemporary Apparel ($100–$200)
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                NEW SEASON EDIT
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Italian virgin wool coats, mulberry silk dresses, Goodyear-welted boots, and
                480gsm French terry essentials — curated between $100 and $200 USD.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-black/45 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-kste-text">
                <span>Explore 24 Pieces</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/shop?category=sale"
                className="inline-flex items-center gap-2 rounded-full bg-kste-sale px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                Shop Sale Edit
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
            <span>View all 24 styles</span>
            <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {categories.map((category) => {
            const isSale = category.isHighlight;
            const isActive = activeCategorySlug === category.slug && !isSale;
            return (
              <Link
                key={category.id}
                href={`/shop?category=${category.slug}`}
                onMouseEnter={() => setActiveCategorySlug(category.slug)}
                className={`flex h-24 flex-col items-center justify-center gap-2 rounded-2xl px-3 transition-all ${
                  isSale
                    ? 'bg-kste-sale text-white shadow-sm hover:opacity-95'
                    : isActive
                      ? 'bg-white text-kste-text shadow-sm ring-1 ring-black/5'
                      : 'bg-kste-tile text-kste-text hover:bg-white hover:shadow-sm'
                }`}>
                <CategoryIcon
                  iconName={category.iconName}
                  color={isSale ? '#FFFFFF' : '#2E2E32'}
                  size={26}
                />
                <span className="text-xs font-semibold sm:text-sm">{category.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Now */}
      <section className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-kste-text sm:text-2xl">
              Popular Now
            </h2>
            <p className="text-xs text-kste-secondary">
              Most-saved pieces across outerwear, denim, silk, footwear, and leather goods
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-sm font-medium text-kste-secondary hover:text-kste-text">
            <span>View all</span>
            <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {popularProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Value Pillars & Antom Verification Strip */}
      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/[0.04]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kste-tile text-kste-navy">
            <Truck size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-kste-text">Complimentary Shipping $150+</h3>
            <p className="mt-1 text-xs leading-relaxed text-kste-secondary">
              Dispatched within 1–2 business days with tracked 3–5 day US delivery & global
              express options.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/[0.04]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kste-blue-tint text-kste-blue">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-kste-text">Global & China Payments via Antom</h3>
            <p className="mt-1 text-xs leading-relaxed text-kste-secondary">
              Pay with UnionPay, JKOPay, Alipay, Visa, Mastercard, Discover, Diners, iDEAL | Wero,
              EPS, MB WAY, Apple Pay & Google Pay.
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1">
              <UnionPayBadge />
              <JKOPayBadge />
              <AlipayBadge />
              <VisaBadge />
              <MastercardBadge />
              <DiscoverBadge />
              <DinersBadge />
              <IdealWeroBadge />
              <EpsBadge />
              <MbWayBadge />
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
                refund policy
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

      {/* Curated Sale Edit */}
      {saleProducts.length > 0 ? (
        <section className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-kste-text sm:text-2xl">
                The Sale Edit
              </h2>
              <p className="text-xs text-kste-secondary">
                Seasonal markdowns on outerwear, silk dresses, knitwear, and leather goods
              </p>
            </div>
            <Link
              href="/shop?category=sale"
              className="inline-flex items-center gap-1 text-sm font-medium text-kste-sale hover:opacity-80">
              <span>Shop all sale</span>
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
