import type { Metadata } from 'next';
import './globals.css';

import { CartDrawer } from '@/features/cart/components/CartDrawer';
import { Footer } from '@/shared/components/Footer';
import { Navbar } from '@/shared/components/Navbar';
import { Providers } from '@/shared/components/Providers';

export const metadata: Metadata = {
  title: 'KSTE LLC — Global Luxury & Contemporary Clothing Store',
  description:
    'Shop KSTE LLC designer apparel, pre-owned luxury handbags, watches, footwear, outerwear, and homeware with secure Antom Global Payments.',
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
