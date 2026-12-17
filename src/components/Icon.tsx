import { ICON_MANIFEST, IconName } from '../assets/icons';

export interface IconProps {
  /** Typed sprite icon name */
  name: IconName;
  /** Rendered width and height in CSS pixels */
  size?: number;
  /** Accessible label; when omitted, icon is treated as decorative */
  label?: string;
  /** Use lazy loading (set false for above-the-fold icons) */
  lazy?: boolean;
  className?: string;
}

export function Icon({
  name,
  size = 32,
  label,
  lazy = true,
  className = '',
}: IconProps) {
  const entry = ICON_MANIFEST[name];
  const isDecorative = !label;

  return (
    <picture
      className={`inline-flex shrink-0 items-center justify-center ${className}`}
      aria-hidden={isDecorative ? 'true' : undefined}
    >
      <source
        type="image/webp"
        srcSet={`${entry.webp} 1x, ${entry.webp2x} 2x`}
      />
      <img
        src={entry.png}
        srcSet={`${entry.png} 1x, ${entry.png2x} 2x`}
        alt={label ?? ''}
        width={size}
        height={size}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        className="block h-full w-full object-contain select-none"
        style={{ width: size, height: size }}
      />
    </picture>
  );
}
