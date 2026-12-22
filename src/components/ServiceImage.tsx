import { useState } from 'react';
import { Briefcase } from 'lucide-react';

interface ServiceImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ServiceImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  fallbackTitle,
  loading = 'lazy',
}: ServiceImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClass} ${className} flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-800 dark:to-slate-900 text-slate-500 dark:text-slate-400 p-6 text-center`}
      >
        <Briefcase className="w-8 h-8 mb-2 text-blue-800 dark:text-blue-400" aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`${aspectClass} overflow-hidden bg-slate-100 dark:bg-slate-800 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
