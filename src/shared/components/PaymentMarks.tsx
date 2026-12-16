export function VisaBadge() {
  return (
    <span
      role="img"
      aria-label="Visa"
      className="inline-flex h-6 items-center rounded-[5px] border border-kste-border bg-white px-2">
      <svg width={32} height={11} viewBox="0 0 48 16" aria-hidden="true">
        <text
          x="24"
          y="13"
          textAnchor="middle"
          fill="#1A1F71"
          fontSize="14"
          fontWeight="900"
          fontStyle="italic"
          fontFamily="Arial, Helvetica, sans-serif">
          VISA
        </text>
      </svg>
    </span>
  );
}

export function MastercardBadge() {
  return (
    <span
      role="img"
      aria-label="Mastercard"
      className="inline-flex h-6 items-center rounded-[5px] border border-kste-border bg-white px-1.5">
      <svg width={26} height={16} viewBox="0 0 30 20" aria-hidden="true">
        <circle cx={11} cy={10} r={8.5} fill="#EB001B" />
        <circle cx={19} cy={10} r={8.5} fill="#F79E1B" fillOpacity={0.92} />
      </svg>
    </span>
  );
}

export function AmexBadge() {
  return (
    <span
      role="img"
      aria-label="American Express"
      className="inline-flex h-6 items-center rounded-[5px] border border-[#016FD0] bg-[#016FD0] px-1.5">
      <svg width={34} height={12} viewBox="0 0 46 16" aria-hidden="true">
        <text
          x="23"
          y="12"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11.5"
          fontWeight="900"
          letterSpacing="0.5"
          fontFamily="Arial, Helvetica, sans-serif">
          AMEX
        </text>
      </svg>
    </span>
  );
}

export function DiscoverBadge() {
  return (
    <span
      role="img"
      aria-label="Discover"
      className="inline-flex h-6 items-center rounded-[5px] border border-kste-border bg-white px-1.5 text-[9.5px] font-extrabold tracking-tight text-[#231F20]">
      DISC
      <span
        aria-hidden="true"
        className="mx-[0.5px] inline-block h-2.5 w-2.5 rounded-full bg-[#FF6000]"
      />
      VER
    </span>
  );
}

export function UnionPayBadge() {
  return (
    <span
      role="img"
      aria-label="UnionPay"
      className="inline-flex h-6 items-center gap-0.5 rounded-[5px] border border-kste-border bg-white px-1.5 text-[10px] font-extrabold tracking-tight">
      <span className="rounded-[2px] bg-[#E21836] px-1 py-[1px] text-[9px] text-white">Union</span>
      <span className="rounded-[2px] bg-[#00447C] px-1 py-[1px] text-[9px] text-white">Pay</span>
    </span>
  );
}

export function DinersBadge() {
  return (
    <span
      role="img"
      aria-label="Diners Club"
      className="inline-flex h-6 items-center gap-1 rounded-[5px] border border-kste-border bg-white px-1.5 text-[9.5px] font-bold text-[#004A97]">
      <span className="inline-block h-3 w-3 rounded-full border-2 border-[#004A97]" />
      <span>DINERS</span>
    </span>
  );
}

export function JKOPayBadge() {
  return (
    <span className="inline-flex h-6 items-center gap-1 rounded-[5px] border border-[#FECACA] bg-[#DC2626] px-2 text-[10px] font-extrabold tracking-wide text-white">
      <span>JKOPay</span>
    </span>
  );
}

export function AlipayBadge() {
  return (
    <span className="inline-flex h-6 items-center rounded-[5px] border border-[#BFDBFE] bg-[#1677FF] px-2 text-[10px] font-extrabold tracking-wide text-white">
      Alipay
    </span>
  );
}

export function IdealWeroBadge() {
  return (
    <span className="inline-flex h-6 items-center gap-1 rounded-[5px] border border-[#FBCFE8] bg-[#CC0066] px-1.5 text-[9.5px] font-extrabold text-white">
      <span>iDEAL</span>
      <span className="opacity-75">|</span>
      <span>Wero</span>
    </span>
  );
}

export function EpsBadge() {
  return (
    <span className="inline-flex h-6 items-center rounded-[5px] border border-[#E9D5FF] bg-[#7E22CE] px-2 text-[10px] font-extrabold tracking-wider text-white">
      EPS
    </span>
  );
}

export function MbWayBadge() {
  return (
    <span className="inline-flex h-6 items-center rounded-[5px] border border-[#CBD5E1] bg-[#1E293B] px-1.5 text-[9.5px] font-extrabold tracking-wide text-white">
      MB WAY
    </span>
  );
}

export function MajorCardLogos() {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <VisaBadge />
      <MastercardBadge />
      <AmexBadge />
      <DiscoverBadge />
    </div>
  );
}

export function AntomPaymentLogos() {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <VisaBadge />
      <MastercardBadge />
      <AmexBadge />
      <DiscoverBadge />
      <UnionPayBadge />
      <DinersBadge />
      <JKOPayBadge />
      <AlipayBadge />
      <IdealWeroBadge />
      <EpsBadge />
      <MbWayBadge />
    </div>
  );
}

export function AppleLogo({ color = '#FFFFFF', size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"
        fill={color}
      />
    </svg>
  );
}

export function GoogleGLogo({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21.8 12.23c0-.7-.06-1.4-.18-2.07H12v3.92h5.5a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.49Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.75 0 5.06-.91 6.75-2.48l-3.3-2.56c-.91.61-2.08.97-3.45.97-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0 0 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.3 13.73a6 6 0 0 1 0-3.46V7.63H2.89a10 10 0 0 0 0 8.74l3.41-2.64Z"
        fill="#FBBC05"
      />
      <path
        d="M12 6.07c1.5 0 2.84.51 3.9 1.52l2.92-2.92C17.05 3.02 14.74 2 12 2a10 10 0 0 0-9.11 5.63l3.41 2.64c.8-2.41 3.05-4.2 5.7-4.2Z"
        fill="#EA4335"
      />
    </svg>
  );
}
