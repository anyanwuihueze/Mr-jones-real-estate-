import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  className?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallbackTitle = 'Site Documentation Slot',
  fallbackSubtitle = 'Upload genuine project photography',
  className = 'h-full w-full object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F1F3F5] via-[#FAFAF8] to-[#E5E8EC] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-md border border-slate-300 bg-white text-[#172B45]">
          <Building2 className="h-5 w-5 text-[#B89A62]" aria-hidden="true" />
        </div>
        <p className="mt-3 text-sm font-semibold text-[#172B45]">{fallbackTitle}</p>
        <p className="mt-1 max-w-xs text-xs text-slate-600">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
