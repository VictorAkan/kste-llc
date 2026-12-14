import Link from 'next/link';

import { BrandLogo } from '@/shared/components/BrandLogo';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-kste-border-warm bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="space-y-3 md:col-span-2">
          <BrandLogo />
          <p className="max-w-sm text-sm leading-relaxed text-kste-secondary">
            Contemporary essentials, heavyweight fleece, tailored denim, and cold-weather
            outerwear crafted for everyday rotation.
          </p>
          <p className="text-xs font-medium text-kste-muted-text">
            kstellc.com • Retail Clothing Store
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-kste-text">Shop</h3>
          <ul className="mt-3 space-y-2 text-sm text-kste-secondary">
            <li>
              <Link href="/shop?category=tops" className="hover:text-kste-text">
                Tops
              </Link>
            </li>
            <li>
              <Link href="/shop?category=bottoms" className="hover:text-kste-text">
                Bottoms
              </Link>
            </li>
            <li>
              <Link href="/shop?category=outerwear" className="hover:text-kste-text">
                Outerwear
              </Link>
            </li>
            <li>
              <Link href="/shop?category=accessories" className="hover:text-kste-text">
                Accessories
              </Link>
            </li>
            <li>
              <Link href="/shop?category=sale" className="font-semibold text-kste-sale">
                Sale
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-kste-text">Customer</h3>
          <ul className="mt-3 space-y-2 text-sm text-kste-secondary">
            <li>
              <Link href="/orders" className="hover:text-kste-text">
                Order Tracking
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className="hover:text-kste-text">
                Saved Wishlist
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-kste-text">
                Shopping Bag
              </Link>
            </li>
            <li>
              <Link href="/account" className="hover:text-kste-text">
                Account & Addresses
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-kste-border px-4 py-5 text-center text-xs text-kste-muted-text">
        © {new Date().getFullYear()} KSTE LLC. Secure payments powered by Antom.
      </div>
    </footer>
  );
}
