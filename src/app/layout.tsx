import type { Metadata } from 'next';
import './globals.css';

import { CartDrawer } from '@/features/cart/components/CartDrawer';
import { Footer } from '@/shared/components/Footer';
import { Navbar } from '@/shared/components/Navbar';
import { Providers } from '@/shared/components/Providers';

export const metadata: Metadata = {
  title: 'KSTE LLC — Retail Clothing Store',
  description:
    'Shop KSTE LLC contemporary essentials, heavyweight fleece, tailored denim, and outerwear with secure Antom checkout.',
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
