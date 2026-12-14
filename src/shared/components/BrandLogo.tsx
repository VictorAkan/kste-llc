import Link from 'next/link';

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5 select-none">
      {!compact && (
        <span className="flex flex-col items-center justify-center leading-none">
          <span className="text-[15px] font-semibold tracking-[1.6px] text-kste-text">
            KS
          </span>
          <span className="text-[15px] font-semibold tracking-[1.6px] text-kste-text">
            TE
          </span>
        </span>
      )}
      <span className="rounded-xl border-2 border-kste-text bg-white px-2.5 py-1 text-[15px] font-extrabold tracking-[0.8px] text-kste-text transition-colors group-hover:bg-kste-navy group-hover:border-kste-navy group-hover:text-white">
        KSTE
      </span>
      <span className="text-[17px] font-bold tracking-[-0.3px] text-kste-text">
        KSTE LLC
      </span>
    </Link>
  );
}
