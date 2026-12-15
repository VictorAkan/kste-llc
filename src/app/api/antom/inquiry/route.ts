import { NextRequest, NextResponse } from 'next/server';

import { inquiryAntomPayment } from '@/shared/lib/antom';

export async function GET(request: NextRequest) {
  const paymentRequestId = request.nextUrl.searchParams.get('paymentRequestId')?.trim();
  if (!paymentRequestId) {
    return NextResponse.json({ error: 'paymentRequestId is required' }, { status: 400 });
  }

  try {
    const result = await inquiryAntomPayment(paymentRequestId);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Inquiry failed' },
      { status: 500 }
    );
  }
}
