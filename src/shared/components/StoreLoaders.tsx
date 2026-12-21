'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

import { useProductsQuery } from '@/features/catalog/hooks/use-catalog-queries';

/**
 * Luxury brand emblem spinner used across Suspense fallbacks, route transitions,
 * and initial store hydration.
 */
export function KsteInlineLoader({
  label = 'Curating KSTE LLC Collection...',
  sublabel = 'Preparing designer pieces & live Antom checkout',
}: {
  label?: string;
  sublabel?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-5 py-12 text-center">
      <div className="relative flex h-20 w-20 items-center justify-center">
        {/* Outer rotating gold-accent ring */}
        <span
          aria-hidden="true"
          className="kste-orbit-ring absolute inset-0 rounded-full border-2 border-[#E6E2DC] border-t-[#C59B4A] border-r-[#13294B]"
        />
        {/* Inner static crest */}
        <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-black/5">
          <Image
            src="/icon.png"
            alt="KSTE LLC"
            width={44}
            height={44}
            priority
            className="object-contain"
          />
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-kste-text">
          {label}
        </p>
        <p className="text-xs text-kste-secondary">{sublabel}</p>
      </div>

      <div className="h-[2px] w-44 overflow-hidden rounded-full bg-[#E6E2DC]">
        <div className="kste-progress-track h-full w-1/2 rounded-full bg-gradient-to-r from-[#13294B] via-[#C59B4A] to-[#13294B]" />
      </div>
    </div>
  );
}

/**
 * Initial storefront preloader shown briefly when a shopper first opens the
 * website and while the product catalog is being fetched.
 */
export function KsteInitialSiteLoader() {
  const { isLoading, isFetching, data } = useProductsQuery();
  const [minDelayPassed, setMinDelayPassed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMinDelayPassed(true);
    }, 650);
    return () => window.clearTimeout(timer);
  }, []);

  const productsReady = !isLoading && (!isFetching || data.length > 0);
  const shouldHide = minDelayPassed && productsReady;

  useEffect(() => {
    if (!shouldHide) return;
    const fadeTimer = window.setTimeout(() => {
      setDismissed(true);
    }, 420);
    return () => window.clearTimeout(fadeTimer);
  }, [shouldHide]);

  if (dismissed) return null;

  return (
    <div
      aria-hidden={shouldHide}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-kste-bg px-6 transition-opacity duration-400 ${
        shouldHide ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}>
      <div className="flex flex-col items-center text-center">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <span
            aria-hidden="true"
            className="kste-orbit-ring absolute inset-0 rounded-full border-2 border-[#E6E2DC] border-t-[#C59B4A] border-r-[#111827]"
          />
          <div className="flex h-[74px] w-[74px] items-center justify-center overflow-hidden rounded-full bg-white shadow-md ring-1 ring-black/5">
            <Image
              src="/icon.png"
              alt="KSTE LLC"
              width={56}
              height={56}
              priority
              className="object-contain"
            />
          </div>
        </div>

        <p className="mt-6 text-sm font-extrabold uppercase tracking-[0.28em] text-kste-text">
          KSTE LLC
        </p>
        <p className="mt-1.5 text-xs font-medium tracking-wide text-kste-secondary">
          Loading Designer &amp; Contemporary Edit…
        </p>

        <div className="mt-5 h-[2px] w-48 overflow-hidden rounded-full bg-[#E6E2DC]">
          <div className="kste-progress-track h-full w-1/2 rounded-full bg-gradient-to-r from-[#111827] via-[#C59B4A] to-[#13294B]" />
        </div>
      </div>
    </div>
  );
}

/**
 * Editorial shimmer product card grid matching Farfetch-style card geometry.
 */
export function ProductCardSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div
      aria-label="Loading products"
      className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="flex flex-col rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/[0.04]">
          <div className="kste-shimmer-bar aspect-[0.86] w-full rounded-[12px]" />
          <div className="space-y-2 px-1 pb-1 pt-3.5">
            <div className="kste-shimmer-bar h-2.5 w-16 rounded-full" />
            <div className="kste-shimmer-bar h-3.5 w-2/3 rounded-full" />
            <div className="kste-shimmer-bar h-3 w-5/6 rounded-full" />
            <div className="flex items-center gap-2 pt-1.5">
              <div className="kste-shimmer-bar h-3.5 w-12 rounded-full" />
              <div className="kste-shimmer-bar h-4 w-16 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="kste-shimmer-bar mb-6 h-4 w-28 rounded-full" />
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="kste-shimmer-bar aspect-[0.9] w-full rounded-3xl" />
          <div className="flex gap-3">
            <div className="kste-shimmer-bar h-20 w-20 rounded-xl" />
            <div className="kste-shimmer-bar h-20 w-20 rounded-xl" />
          </div>
        </div>
        <div className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <div className="kste-shimmer-bar h-3 w-40 rounded-full" />
          <div className="kste-shimmer-bar h-8 w-3/4 rounded-full" />
          <div className="kste-shimmer-bar h-4 w-1/2 rounded-full" />
          <div className="kste-shimmer-bar h-7 w-32 rounded-full" />
          <div className="pt-4">
            <div className="kste-shimmer-bar mb-3 h-3 w-20 rounded-full" />
            <div className="flex gap-2">
              <div className="kste-shimmer-bar h-10 w-12 rounded-xl" />
              <div className="kste-shimmer-bar h-10 w-12 rounded-xl" />
              <div className="kste-shimmer-bar h-10 w-12 rounded-xl" />
              <div className="kste-shimmer-bar h-10 w-12 rounded-xl" />
            </div>
          </div>
          <div className="kste-shimmer-bar mt-6 h-13 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
