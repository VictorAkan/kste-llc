import Link from 'next/link';

import { BrandLogo } from '@/shared/components/BrandLogo';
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

export function Footer() {
  return (
    <footer className="mt-16 border-t border-kste-border-warm bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-5 lg:px-8">
        <div className="space-y-3 md:col-span-2">
          <BrandLogo />
          <p className="max-w-sm text-sm leading-relaxed text-kste-secondary">
            Contemporary luxury-grade apparel, Italian wool outerwear, Japanese selvedge denim,
            and fine leather goods curated at $100–$200 USD.
          </p>
          <div className="space-y-1 text-xs text-kste-secondary">
            <p className="font-bold text-kste-text">KSTE LLC — Registered Retail Clothing Store</p>
            <p>857 E 227th St, Bronx, NY 10466, United States</p>
            <p>
              Support:{' '}
              <a href="mailto:steedk11@gmail.com" className="font-semibold text-kste-navy underline">
                steedk11@gmail.com
              </a>{' '}
              • Tel: +1 (212) 555-0194
            </p>
          </div>

          <div className="pt-2">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-kste-secondary">
              Accepted Antom Payment Methods
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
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

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-kste-text">Shop</h3>
          <ul className="mt-3 space-y-2 text-sm text-kste-secondary">
            <li>
              <Link href="/shop?category=tops" className="hover:text-kste-text">
                Tops & Knitwear
              </Link>
            </li>
            <li>
              <Link href="/shop?category=bottoms" className="hover:text-kste-text">
                Bottoms & Denim
              </Link>
            </li>
            <li>
              <Link href="/shop?category=outerwear" className="hover:text-kste-text">
                Outerwear & Coats
              </Link>
            </li>
            <li>
              <Link href="/shop?category=dresses" className="hover:text-kste-text">
                Dresses
              </Link>
            </li>
            <li>
              <Link href="/shop?category=footwear" className="hover:text-kste-text">
                Footwear
              </Link>
            </li>
            <li>
              <Link href="/shop?category=accessories" className="hover:text-kste-text">
                Bags & Accessories
              </Link>
            </li>
            <li>
              <Link href="/shop?category=sale" className="font-semibold text-kste-sale">
                Sale Edit
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-kste-text">Customer Care</h3>
          <ul className="mt-3 space-y-2 text-sm text-kste-secondary">
            <li>
              <Link href="/contact" className="hover:text-kste-text">
                Contact Us
              </Link>
            </li>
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

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-kste-text">
            Policies & Compliance
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-kste-secondary">
            <li>
              <Link href="/terms" className="hover:text-kste-text">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-kste-text">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/refund-policy" className="hover:text-kste-text">
                Refund & Return Policy
              </Link>
            </li>
            <li>
              <Link href="/shipping-policy" className="hover:text-kste-text">
                Shipping & Delivery Policy
              </Link>
            </li>
            <li>
              <Link href="/distribution" className="hover:text-kste-text">
                Sourcing & Distribution
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-kste-border px-4 py-5 text-center text-xs text-kste-muted-text">
        © {new Date().getFullYear()} KSTE LLC (kstellc.com). All prices in USD. Secure global
        payments powered by Antom.
      </div>
    </footer>
  );
}
