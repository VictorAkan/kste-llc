import { NextRequest, NextResponse } from 'next/server';

import { verifyAntomSignature } from '@/shared/lib/antom';

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signatureHeader = request.headers.get('signature') ?? '';
    const clientId = request.headers.get('client-id') ?? '';
    const requestTime = request.headers.get('request-time') ?? '';
    const publicKey = (process.env.ANTOM_PUBLIC_KEY ?? '').trim().replace(/\\n/g, '\n');

    if (publicKey && signatureHeader) {
      const formattedKey = publicKey.includes('-----BEGIN')
        ? publicKey
        : `-----BEGIN PUBLIC KEY-----\n${publicKey}\n-----END PUBLIC KEY-----`;

      const valid = verifyAntomSignature({
        httpMethod: 'POST',
        httpUri: '/api/antom/notify',
        clientId,
        timestamp: requestTime,
        body: rawBody,
        signatureHeader,
        publicKeyPem: formattedKey,
      });

      if (!valid) {
        return NextResponse.json(
          {
            result: {
              resultCode: 'INVALID_SIGNATURE',
              resultStatus: 'F',
              resultMessage: 'Signature verification failed',
            },
          },
          { status: 401 }
        );
      }
    }

    // Antom requires an explicit SUCCESS acknowledgement payload
    return NextResponse.json({
      result: {
        resultCode: 'SUCCESS',
        resultStatus: 'S',
        resultMessage: 'success',
      },
    });
  } catch {
    return NextResponse.json(
      {
        result: {
          resultCode: 'SYSTEM_ERROR',
          resultStatus: 'F',
          resultMessage: 'Failed to process Antom notification',
        },
      },
      { status: 500 }
    );
  }
}
