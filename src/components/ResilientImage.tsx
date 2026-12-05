import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackLabel = 'ZURI & CROWN',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3E9EE] to-[#E6D6DF] text-[#23141E] p-6 text-center ${className}`}
      >
        <Scissors className="w-6 h-6 text-[#9E2A5B] mb-2" aria-hidden="true" />
        <span className="font-display text-lg font-semibold text-[#23141E]">{fallbackLabel}</span>
        <span className="text-xs text-[#6B5662] mt-1 max-w-[22ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
