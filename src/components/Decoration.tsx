import { motion, useReducedMotion } from 'framer-motion';

import ringWebp from '../assets/decorations/deco-ring.webp';
import ringPng from '../assets/decorations/deco-ring.png';
import cubeWebp from '../assets/decorations/deco-cube.webp';
import cubePng from '../assets/decorations/deco-cube.png';
import squiggleWebp from '../assets/decorations/deco-squiggle.webp';
import squigglePng from '../assets/decorations/deco-squiggle.png';
import triangleWebp from '../assets/decorations/deco-triangle-halftone.webp';
import trianglePng from '../assets/decorations/deco-triangle-halftone.png';
import blobWebp from '../assets/decorations/deco-blob-halftone.webp';
import blobPng from '../assets/decorations/deco-blob-halftone.png';
import zigzagPlusWebp from '../assets/decorations/deco-zigzag-plus.webp';
import zigzagPlusPng from '../assets/decorations/deco-zigzag-plus.png';

export type DecorationName =
  | 'ring'
  | 'cube'
  | 'squiggle'
  | 'triangle-halftone'
  | 'blob-halftone'
  | 'zigzag-plus';

const DECO_MANIFEST: Record<
  DecorationName,
  { webp: string; png: string; width: number; height: number }
> = {
  ring: { webp: ringWebp, png: ringPng, width: 768, height: 710 },
  cube: { webp: cubeWebp, png: cubePng, width: 732, height: 768 },
  squiggle: { webp: squiggleWebp, png: squigglePng, width: 768, height: 612 },
  'triangle-halftone': { webp: triangleWebp, png: trianglePng, width: 768, height: 695 },
  'blob-halftone': { webp: blobWebp, png: blobPng, width: 768, height: 706 },
  'zigzag-plus': { webp: zigzagPlusWebp, png: zigzagPlusPng, width: 768, height: 652 },
};

export interface DecorationProps {
  name: DecorationName;
  /** Desktop size in px (scales down on mobile automatically) */
  size?: number;
  /** Rotation in degrees */
  rotation?: number;
  /** Gentle float animation (disabled under prefers-reduced-motion) */
  float?: boolean;
  /** Hide completely on small mobile screens */
  hideOnMobile?: boolean;
  className?: string;
}

export function Decoration({
  name,
  size = 84,
  rotation = 0,
  float = true,
  hideOnMobile = false,
  className = '',
}: DecorationProps) {
  const prefersReduced = useReducedMotion();
  const asset = DECO_MANIFEST[name];

  const visibilityClass = hideOnMobile ? 'hidden md:block' : 'block';

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${visibilityClass} ${className}`}
      style={{ rotate: rotation, width: size }}
      animate={
        float && !prefersReduced
          ? { y: [0, -8, 0], rotate: [rotation, rotation + 4, rotation] }
          : undefined
      }
      transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <picture>
        <source type="image/webp" srcSet={asset.webp} />
        <img
          src={asset.png}
          alt=""
          width={asset.width}
          height={asset.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full object-contain drop-shadow-[0_10px_18px_rgba(2,10,6,0.45)]"
        />
      </picture>
    </motion.div>
  );
}
