import { useState } from 'react';
import { Home } from 'lucide-react';

interface VillaImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function VillaImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: VillaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECEAE4] via-[#E4E1D8] to-[#D9D5CA] text-[#545852] p-6 text-center ${className}`}
      >
        <Home className="w-8 h-8 mb-3 text-[#2C4434]/70" strokeWidth={1.5} />
        <span className="font-editorial text-xl font-medium text-[#181A18]">
          {title || 'Vila Kameni Dvor'}
        </span>
        <span className="mt-1 text-xs text-[#545852] max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
