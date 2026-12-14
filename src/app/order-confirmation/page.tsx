import { Suspense } from 'react';

import { OrderConfirmationView } from '@/features/checkout/components/OrderConfirmationView';

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-lg px-4 py-14 text-center text-sm text-kste-secondary">
          Loading receipt...
        </div>
      }>
      <OrderConfirmationView />
    </Suspense>
  );
}
