import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Unmodified brand logo preserving exact form, square aspect ratio, and gold-on-charcoal colors */}
      <span
        className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 border ${
          compact ? 'w-9 h-9' : 'w-11 h-11'
        } ${isLightText ? 'border-white/15 bg-[#242220]' : 'border-[var(--brand-border)] bg-[#242220]'}`}
      >
        <img
          src={BRAND.logoUrl}
          alt={`${BRAND.persianName} - ${BRAND.subBrandName}`}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            className={`text-[10px] font-medium mt-1 whitespace-nowrap ${
              isLightText ? 'text-[var(--brand-gold-light)]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.subBrandName} · <bdi dir="ltr">{BRAND.latinName}</bdi>
          </span>
        )}
      </span>
    </span>
  );
}
