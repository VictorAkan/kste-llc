import type { Metadata } from 'next';

import { ReturnsRefundsPolicyContent } from '@/features/compliance/components/ReturnsRefundsPolicyContent';

export const metadata: Metadata = {
  title: 'Returns & Refunds Policy — KSTE LLC',
  description: '30-day return, exchange, refund, and cancellation policy for KSTE LLC.',
};

export default function ReturnsPolicyPage() {
  return <ReturnsRefundsPolicyContent />;
}
