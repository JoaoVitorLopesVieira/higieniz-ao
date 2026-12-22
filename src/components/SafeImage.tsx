import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  width?: number;
  height?: number;
}

const IMAGE_DIMENSIONS: Record<string, { w: number; h: number }> = {
  hero_sofa_hygiene_1797968011393: { w: 1376, h: 768 },
  before_sofa_used_1797968638979: { w: 1376, h: 768 },
  service_sofa_cleaning_1797968010928: { w: 1200, h: 896 },
  service_mattress_cleaning_1797968012015: { w: 1200, h: 896 },
  before_mattress_used_1797968639696: { w: 1200, h: 896 },
  service_armchair_chairs_1797968012453: { w: 1200, h: 896 },
  before_armchair_used_1797968639277: { w: 1200, h: 896 },
  service_rug_carpet_1797968013049: { w: 1200, h: 896 },
  service_car_seats_1797968013440: { w: 1200, h: 896 },
  before_car_seats_used_1797968645014: { w: 1200, h: 896 },
};

function getWebpSources(src: string) {
  if (!src.startsWith('/src/assets/images/') || !src.endsWith('.jpg')) {
    return null;
  }
  const base = src.slice(0, -4);
  const fileKey = base.split('/').pop() ?? '';
  const dims = IMAGE_DIMENSIONS[fileKey] ?? { w: 1200, h: 896 };
  return {
    srcSet: `${base}-800.webp 800w, ${base}.webp ${dims.w}w`,
    w: dims.w,
    h: dims.h,
  };
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  width,
  height,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#e9f0f7] to-[#dce7f3] text-[#0c2340] p-6 text-center ${className}`}
      >
        <Sparkles className="w-8 h-8 text-[#1660b2] mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-[#2c4660] max-w-xs">{alt}</span>
      </div>
    );
  }

  const webp = getWebpSources(src);
  const finalWidth = width ?? webp?.w;
  const finalHeight = height ?? webp?.h;

  if (webp) {
    return (
      <picture className="contents">
        <source type="image/webp" srcSet={webp.srcSet} sizes={sizes} />
        <img
          src={src}
          alt={alt}
          width={finalWidth}
          height={finalHeight}
          loading={loading}
          decoding={loading === 'eager' ? 'sync' : 'async'}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={finalWidth}
      height={finalHeight}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
