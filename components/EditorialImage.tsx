'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Layers } from 'lucide-react';

interface EditorialImageProps {
  src: StaticImageData | string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  fallbackLabel?: string;
}

export default function EditorialImage({
  src,
  alt,
  priority = false,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  fallbackLabel = 'Gabriani Atelier Nayón',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#ECE7DF] text-[#5C544B] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="mb-3 h-7 w-7 text-[#8C5A3C]" strokeWidth={1.5} />
        <span className="font-serif text-lg tracking-wide text-[#1A1714]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
