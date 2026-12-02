import { useState, type ImgHTMLAttributes } from 'react';
import { Box } from 'lucide-react';

interface ResilientImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  containerClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  containerClassName = '',
  ...props
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || '3D artwork preview'}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#18191D] via-[#121316] to-[#0C0C0C] border border-[#D7E2EA]/15 text-[#D7E2EA]/70 p-4 text-center ${containerClassName || className}`}
      >
        <Box className="w-7 h-7 opacity-60" strokeWidth={1.5} />
        <span className="text-xs font-medium uppercase tracking-wider line-clamp-2">
          {fallbackTitle || alt || '3D Render Preview'}
        </span>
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
      {...props}
    />
  );
}
