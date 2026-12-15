import type { Metadata } from 'next';
import './globals.css';

import { CartDrawer } from '@/features/cart/components/CartDrawer';
import { Footer } from '@/shared/components/Footer';
import { Navbar } from '@/shared/components/Navbar';
import { Providers } from '@/shared/components/Providers';

export const metadata: Metadata = {
  title: 'KSTE LLC — Contemporary Retail Clothing Store',
  description:
    'Shop KSTE LLC contemporary outerwear, silk dresses, Italian wool coats, selvedge denim, footwear, and leather accessories ($100–$200 USD) with secure Antom Global Payments.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-kste-bg text-kste-text">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
