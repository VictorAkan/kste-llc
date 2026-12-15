import crypto from 'node:crypto';

import type { PaymentMethod, ShippingAddress } from '@/shared/types/domain';

export type AntomEnvironment = 'sandbox' | 'live';

export interface AntomConfig {
  configured: boolean;
  environment: AntomEnvironment;
  clientId: string;
  merchantId: string;
  gatewayUrl: string;
  keyVersion: string;
  hasPrivateKey: boolean;
  hasPublicKey: boolean;
}

export const ANTOM_PAYMENT_METHOD_MAP: Record<
  PaymentMethod,
  {
    antomType: string;
    label: string;
    category: 'Global & China Cards' | 'Digital Wallets' | 'Online Banking';
    region: string;
    defaultCurrency: string;
  }
> = {
  antom_card: {
    antomType: 'CARD',
    label: 'Card (Visa / Mastercard / UnionPay / Discover / Diners)',
    category: 'Global & China Cards',
    region: 'Global & China',
    defaultCurrency: 'USD',
  },
  jkopay: {
    antomType: 'JKOPAY',
    label: 'JKOPay',
    category: 'Digital Wallets',
    region: 'Taiwan, China',
    defaultCurrency: 'TWD',
  },
  alipay_cn: {
    antomType: 'ALIPAY_CN',
    label: 'Alipay (China)',
    category: 'Digital Wallets',
    region: 'Mainland China',
    defaultCurrency: 'CNY',
  },
  ideal: {
    antomType: 'IDEAL',
    label: 'iDEAL | Wero',
    category: 'Online Banking',
    region: 'The Netherlands',
    defaultCurrency: 'EUR',
  },
  eps: {
    antomType: 'EPS',
    label: 'EPS',
    category: 'Online Banking',
    region: 'Austria',
    defaultCurrency: 'EUR',
  },
  mb_way: {
    antomType: 'MB_WAY',
    label: 'MB WAY',
    category: 'Digital Wallets',
    region: 'Portugal',
    defaultCurrency: 'EUR',
  },
  apple_pay: {
    antomType: 'APPLEPAY',
    label: 'Apple Pay',
    category: 'Digital Wallets',
    region: 'Global',
    defaultCurrency: 'USD',
  },
  google_pay: {
    antomType: 'GOOGLEPAY',
    label: 'Google Pay',
    category: 'Digital Wallets',
    region: 'Global',
    defaultCurrency: 'USD',
  },
};

function normalizePem(rawKey: string | undefined, kind: 'PRIVATE' | 'PUBLIC'): string {
  if (!rawKey) return '';
  const cleaned = rawKey.trim().replace(/\\n/g, '\n');
  if (cleaned.includes('-----BEGIN')) return cleaned;

  const header = kind === 'PRIVATE' ? '-----BEGIN PRIVATE KEY-----' : '-----BEGIN PUBLIC KEY-----';
  const footer = kind === 'PRIVATE' ? '-----END PRIVATE KEY-----' : '-----END PUBLIC KEY-----';
  const wrapped = cleaned.replace(/\s+/g, '').match(/.{1,64}/g)?.join('\n') ?? cleaned;
  return `${header}\n${wrapped}\n${footer}`;
}

export function getAntomConfig(): AntomConfig {
  const clientId = (process.env.ANTOM_CLIENT_ID ?? '').trim();
  const privateKey = normalizePem(process.env.ANTOM_MERCHANT_PRIVATE_KEY, 'PRIVATE');
  const publicKey = normalizePem(process.env.ANTOM_PUBLIC_KEY, 'PUBLIC');
  const gatewayUrl = (process.env.ANTOM_GATEWAY_URL ?? 'https://open-na-global.alipay.com')
    .trim()
    .replace(/\/+$/, '');
  const merchantId = (process.env.NEXT_PUBLIC_ANTOM_MERCHANT_ID ?? 'kste_llc_antom').trim();
  const keyVersion = (process.env.ANTOM_KEY_VERSION ?? '1').trim();

  const envOverride = (process.env.ANTOM_ENV ?? '').split('#')[0].trim().toLowerCase();
  const environment: AntomEnvironment =
    envOverride === 'live'
      ? 'live'
      : envOverride === 'sandbox'
        ? 'sandbox'
        : clientId && !clientId.startsWith('SANDBOX_')
          ? 'live'
          : 'sandbox';

  const configured = Boolean(clientId) && Boolean(privateKey);

  return {
    configured,
    environment,
    clientId,
    merchantId,
    gatewayUrl,
    keyVersion,
    hasPrivateKey: Boolean(privateKey),
    hasPublicKey: Boolean(publicKey),
  };
}

export function buildAntomContentToSign(params: {
  httpMethod: string;
  httpUri: string;
  clientId: string;
  requestTime: string;
  body: string;
}): string {
  return `${params.httpMethod.toUpperCase()} ${params.httpUri}\n${params.clientId}.${params.requestTime}.${params.body}`;
}

export function signAntomRequest(params: {
  httpMethod: string;
  httpUri: string;
  clientId: string;
  requestTime: string;
  body: string;
  privateKeyPem: string;
  keyVersion?: string;
}): string {
  const content = buildAntomContentToSign(params);
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(content, 'utf8');
  signer.end();
  const signature = signer.sign(params.privateKeyPem, 'base64');
  const keyVersion = params.keyVersion ?? '1';
  return `algorithm=RSA256, keyVersion=${keyVersion}, signature=${signature}`;
}

export function verifyAntomSignature(params: {
  httpMethod: string;
  httpUri: string;
  clientId: string;
  timestamp: string;
  body: string;
  signatureHeader: string;
  publicKeyPem: string;
}): boolean {
  const match = params.signatureHeader.match(/signature=([^,\s]+)/i);
  if (!match?.[1]) return false;

  const signature = decodeURIComponent(match[1]);
  const content = `${params.httpMethod.toUpperCase()} ${params.httpUri}\n${params.clientId}.${params.timestamp}.${params.body}`;

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(content, 'utf8');
  verifier.end();
  return verifier.verify(params.publicKeyPem, signature, 'base64');
}

export interface AntomPayInput {
  paymentRequestId: string;
  orderNumber: string;
  amountCents: number;
  currency?: string;
  paymentMethod: PaymentMethod;
  orderDescription: string;
  notifyUrl: string;
  redirectUrl: string;
  buyerEmail?: string | null;
  shippingAddress?: ShippingAddress | null;
  cardDetails?: {
    cardNo: string;
    expiryMonth: string;
    expiryYear: string;
    cvv: string;
    holderName?: string;
  };
}

export interface AntomPayResult {
  mode: 'antom_live' | 'antom_sandbox' | 'verification_preview';
  paymentId: string | null;
  paymentRequestId: string;
  resultStatus: 'S' | 'F' | 'U';
  resultCode: string;
  resultMessage: string;
  normalUrl: string | null;
  schemeUrl: string | null;
  appLinkUrl: string | null;
  raw?: Record<string, unknown>;
}

/**
 * Initiates a payment via Antom Global Payments API (/ams/api/v1/payments/pay).
 * When ANTOM_CLIENT_ID and ANTOM_MERCHANT_PRIVATE_KEY are configured, performs
 * a live/sandbox RSA256-signed HTTPS request to Antom's gateway and returns
 * the hosted normalUrl or payment confirmation result.
 */
export async function initiateAntomPayment(input: AntomPayInput): Promise<AntomPayResult> {
  const config = getAntomConfig();
  const privateKeyPem = normalizePem(process.env.ANTOM_MERCHANT_PRIVATE_KEY, 'PRIVATE');

  if (!config.configured || !privateKeyPem) {
    return {
      mode: 'verification_preview',
      paymentId: `PREVIEW_${input.paymentRequestId}`,
      paymentRequestId: input.paymentRequestId,
      resultStatus: 'S',
      resultCode: 'PREVIEW_MODE',
      resultMessage:
        'Antom API credentials (ANTOM_CLIENT_ID & ANTOM_MERCHANT_PRIVATE_KEY) are not yet configured in server environment; order recorded in Verification Preview mode.',
      normalUrl: null,
      schemeUrl: null,
      appLinkUrl: null,
    };
  }

  const httpUri = '/ams/api/v1/payments/pay';
  const requestTime = new Date().toISOString();
  const methodMeta = ANTOM_PAYMENT_METHOD_MAP[input.paymentMethod];

  const payload: Record<string, unknown> = {
    productCode: 'CASHIER_PAYMENT',
    paymentRequestId: input.paymentRequestId,
    order: {
      referenceOrderId: input.orderNumber,
      orderDescription: input.orderDescription.slice(0, 256),
      orderAmount: {
        currency: input.currency ?? 'USD',
        value: String(input.amountCents),
      },
      buyer: {
        referenceBuyerId: input.buyerEmail ?? 'guest@kstellc.com',
        buyerEmail: input.buyerEmail ?? undefined,
      },
      ...(input.shippingAddress
        ? {
            shipping: {
              shippingName: {
                fullName: input.shippingAddress.recipientName,
              },
              shippingAddress: {
                region: 'US',
                state: input.shippingAddress.state,
                city: input.shippingAddress.city,
                address1: input.shippingAddress.line1,
                zipCode: input.shippingAddress.postalCode,
              },
            },
          }
        : {}),
    },
    paymentAmount: {
      currency: input.currency ?? 'USD',
      value: String(input.amountCents),
    },
    paymentMethod: {
      paymentMethodType: methodMeta.antomType,
      ...(input.cardDetails
        ? {
            paymentMethodMetaData: {
              cardNo: input.cardDetails.cardNo,
              expiryMonth: input.cardDetails.expiryMonth,
              expiryYear: input.cardDetails.expiryYear,
              cvv: input.cardDetails.cvv,
              cardHolderName: input.cardDetails.holderName ?? 'KSTE Customer',
              is3DSAuthentication: true,
            },
          }
        : {}),
    },
    settlementStrategy: {
      settlementCurrency: 'USD',
    },
    paymentNotifyUrl: input.notifyUrl,
    paymentRedirectUrl: input.redirectUrl,
    env: {
      terminalType: 'WEB',
      osType: 'LINUX',
    },
  };

  const bodyString = JSON.stringify(payload);
  const signatureHeader = signAntomRequest({
    httpMethod: 'POST',
    httpUri,
    clientId: config.clientId,
    requestTime,
    body: bodyString,
    privateKeyPem,
    keyVersion: config.keyVersion,
  });

  const response = await fetch(`${config.gatewayUrl}${httpUri}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      'Client-Id': config.clientId,
      'request-time': requestTime,
      Signature: signatureHeader,
    },
    body: bodyString,
    cache: 'no-store',
  });

  const data = (await response.json()) as Record<string, unknown>;
  const result = (data.result ?? {}) as {
    resultStatus?: 'S' | 'F' | 'U';
    resultCode?: string;
    resultMessage?: string;
  };
  const redirectActionForm = (data.redirectActionForm ?? {}) as {
    redirectUrl?: string;
  };

  return {
    mode: config.environment === 'live' ? 'antom_live' : 'antom_sandbox',
    paymentId: typeof data.paymentId === 'string' ? data.paymentId : null,
    paymentRequestId: input.paymentRequestId,
    resultStatus: result.resultStatus ?? (response.ok ? 'U' : 'F'),
    resultCode: result.resultCode ?? 'UNKNOWN',
    resultMessage: result.resultMessage ?? 'Antom response received',
    normalUrl:
      typeof data.normalUrl === 'string'
        ? data.normalUrl
        : typeof redirectActionForm.redirectUrl === 'string'
          ? redirectActionForm.redirectUrl
          : null,
    schemeUrl: typeof data.schemeUrl === 'string' ? data.schemeUrl : null,
    appLinkUrl: typeof data.applinkUrl === 'string' ? data.applinkUrl : null,
    raw: data,
  };
}

export async function inquiryAntomPayment(paymentRequestId: string): Promise<{
  configured: boolean;
  paymentStatus: string;
  paymentId: string | null;
  resultCode: string;
  resultMessage: string;
}> {
  const config = getAntomConfig();
  const privateKeyPem = normalizePem(process.env.ANTOM_MERCHANT_PRIVATE_KEY, 'PRIVATE');

  if (!config.configured || !privateKeyPem) {
    return {
      configured: false,
      paymentStatus: 'PREVIEW_MODE',
      paymentId: null,
      resultCode: 'PREVIEW_MODE',
      resultMessage: 'Antom API credentials are not configured on server.',
    };
  }

  const httpUri = '/ams/api/v1/payments/inquiryPayment';
  const requestTime = new Date().toISOString();
  const bodyString = JSON.stringify({ paymentRequestId });
  const signatureHeader = signAntomRequest({
    httpMethod: 'POST',
    httpUri,
    clientId: config.clientId,
    requestTime,
    body: bodyString,
    privateKeyPem,
    keyVersion: config.keyVersion,
  });

  const response = await fetch(`${config.gatewayUrl}${httpUri}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      'Client-Id': config.clientId,
      'request-time': requestTime,
      Signature: signatureHeader,
    },
    body: bodyString,
    cache: 'no-store',
  });

  const data = (await response.json()) as Record<string, unknown>;
  const result = (data.result ?? {}) as { resultCode?: string; resultMessage?: string };

  return {
    configured: true,
    paymentStatus: typeof data.paymentStatus === 'string' ? data.paymentStatus : 'PROCESSING',
    paymentId: typeof data.paymentId === 'string' ? data.paymentId : null,
    resultCode: result.resultCode ?? 'UNKNOWN',
    resultMessage: result.resultMessage ?? 'Inquiry complete',
  };
}
