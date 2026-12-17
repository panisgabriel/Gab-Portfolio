export type LogoVariant = 'main' | 'wordmark' | 'tile' | 'mono';

export interface LogoProps {
  variant?: LogoVariant;
  /** Optional tone when variant is 'mono' */
  monoTone?: 'mint' | 'deep-on-mint';
  /** Rendered height in pixels (width scales proportionally) */
  height?: number;
  /** Accessible alt text */
  alt?: string;
  className?: string;
}

const LOGO_SPECS: Record<
  string,
  { webp: string; png: string; svg?: string; width: number; height: number }
> = {
  main: {
    webp: '/brand/logo-main.webp',
    png: '/brand/logo-main.png',
    width: 1023,
    height: 838,
  },
  wordmark: {
    webp: '/brand/logo-wordmark.webp',
    png: '/brand/logo-wordmark.png',
    width: 1023,
    height: 617,
  },
  tile: {
    webp: '/brand/logo-app-tile.webp',
    png: '/brand/logo-app-tile.png',
    width: 1024,
    height: 1024,
  },
  'mono-mint': {
    svg: '/brand/logo-mono-mint.svg',
    webp: '/brand/logo-mono-mint.webp',
    png: '/brand/logo-mono-mint.png',
    width: 1024,
    height: 1024,
  },
  'mono-deep-on-mint': {
    webp: '/brand/logo-mono-deep-on-mint.webp',
    png: '/brand/logo-mono-deep-on-mint.png',
    width: 1024,
    height: 1024,
  },
};

export function Logo({
  variant = 'main',
  monoTone = 'mint',
  height = 40,
  alt = 'Gabriel S. Panis logo',
  className = '',
}: LogoProps) {
  const key = variant === 'mono' ? `mono-${monoTone}` : variant;
  const spec = LOGO_SPECS[key] ?? LOGO_SPECS.main;

  if (spec.svg) {
    return (
      <img
        src={spec.svg}
        alt={alt}
        width={spec.width}
        height={spec.height}
        decoding="async"
        className={`block w-auto select-none object-contain ${className}`}
        style={{ height }}
      />
    );
  }

  return (
    <picture className={`inline-flex shrink-0 items-center ${className}`}>
      <source type="image/webp" srcSet={spec.webp} />
      <img
        src={spec.png}
        alt={alt}
        width={spec.width}
        height={spec.height}
        decoding="async"
        className="block w-auto select-none object-contain"
        style={{ height }}
      />
    </picture>
  );
}
