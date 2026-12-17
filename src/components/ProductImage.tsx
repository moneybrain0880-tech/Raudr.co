import { useState } from 'react';
import { Shield } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}

export function ProductImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/5]',
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden bg-[#101010] select-none`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover object-center ${className}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-[#181818] to-[#0A0A0A] p-4 text-center">
          <Shield className="w-7 h-7 text-[#9CA3AF]/60" strokeWidth={1.5} />
          <span className="font-display text-xs tracking-wider text-[#9CA3AF] uppercase">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
