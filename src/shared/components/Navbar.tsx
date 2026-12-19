'use client';

import { Bell, Heart, Search, ShoppingBag, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { useCartStore } from '@/features/cart/store/use-cart-store';
import { useNotificationStore } from '@/features/home/store/use-notification-store';
import { useWishlistStore } from '@/features/wishlist/store/use-wishlist-store';
import { BrandLogo } from '@/shared/components/BrandLogo';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop?gender=women', label: 'Women' },
  { href: '/shop?gender=men', label: 'Men' },
  { href: '/shop?category=sale', label: 'Sale' },
  { href: '/orders', label: 'Orders' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [notifOpen, setNotifOpen] = useState(false);

  const user = useAuthStore((s) => s.user);
  const cartCount = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const openDrawer = useCartStore((s) => s.openDrawer);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const { notifications, markAllRead, markRead } = useNotificationStore();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <header className="sticky top-0 z-40 border-b border-kste-border-warm bg-kste-bg/90 backdrop-blur-md">
      <div className="bg-kste-navy px-4 py-1.5 text-center text-xs font-medium text-white/95">
        kstellc.com • Complimentary shipping on orders over $250 USD — Use code{' '}
        <span className="font-bold tracking-wide text-white">KSTE10</span> for 10% off
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <BrandLogo />
          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href.split('?')[0]);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold transition-colors ${
                    item.label === 'Sale'
                      ? 'text-kste-sale hover:opacity-80'
                      : active
                        ? 'text-kste-text'
                        : 'text-kste-secondary hover:text-kste-text'
                  }`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/shop"
            aria-label="Search catalog"
            className="flex h-9 w-9 items-center justify-center rounded-full text-kste-text transition-colors hover:bg-black/5">
            <Search size={19} />
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-kste-text transition-colors hover:bg-black/5">
              <Bell size={19} />
              {unreadCount > 0 ? (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-kste-badge ring-2 ring-kste-bg" />
              ) : null}
            </button>

            {notifOpen ? (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-kste-border bg-white p-4 shadow-xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-bold text-kste-text">Notifications</span>
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="text-xs font-semibold text-kste-navy hover:underline">
                    Mark all read
                  </button>
                </div>
                <div className="max-h-72 space-y-2 overflow-y-auto">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => markRead(n.id)}
                      className={`w-full rounded-xl p-2.5 text-left transition-colors ${
                        n.isRead ? 'bg-kste-bg/60' : 'bg-kste-blue-tint'
                      }`}>
                      <p className="text-xs font-bold text-kste-text">{n.title}</p>
                      <p className="mt-0.5 text-xs text-kste-secondary">{n.body}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-kste-text transition-colors hover:bg-black/5">
            <Heart size={19} />
            {wishlistCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-kste-navy px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            ) : null}
          </Link>

          <Link
            href="/account"
            aria-label="Account"
            className="hidden h-9 items-center gap-1.5 rounded-full border border-kste-border-warm bg-white px-3 text-xs font-semibold text-kste-text transition-colors hover:border-kste-navy sm:inline-flex">
            <User size={15} />
            <span>{user ? user.fullName.split(' ')[0] : 'Account'}</span>
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open bag"
            className="relative inline-flex h-9 items-center gap-2 rounded-full bg-kste-navy px-3.5 text-xs font-bold text-white transition-colors hover:bg-kste-navy-pressed">
            <ShoppingBag size={16} />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 ? (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-kste-badge px-1 text-[11px] font-extrabold text-white">
                {cartCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </header>
  );
}
