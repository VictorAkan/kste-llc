import { NextResponse } from 'next/server';

import { ANTOM_PAYMENT_METHOD_MAP, getAntomConfig } from '@/shared/lib/antom';

export async function GET() {
  const config = getAntomConfig();
  return NextResponse.json({
    configured: config.configured,
    environment: config.environment,
    merchantId: config.merchantId,
    gatewayUrl: config.gatewayUrl,
    supportedMethods: Object.entries(ANTOM_PAYMENT_METHOD_MAP).map(([id, meta]) => ({
      id,
      ...meta,
    })),
  });
}
