import { useState } from 'react';
import { LOGO_URL } from '../data/catalogue';

interface BrandLogoProps {
  sizeClass?: string;
  alt?: string;
}

export function BrandLogo({ sizeClass = 'w-9 h-9', alt = 'RAUDR emblem' }: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`${sizeClass} relative rounded-full overflow-hidden bg-[#0A0A0A] border border-[#2A2A2A] shrink-0 flex items-center justify-center`}
    >
      {!hasError ? (
        <img
          src={LOGO_URL}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full raudr-logo-crop select-none"
        />
      ) : (
        <span className="font-display text-xs font-bold tracking-widest text-[#E5E5E5]">R</span>
      )}
    </div>
  );
}
