import { motion, useReducedMotion } from 'framer-motion';

/**
 * Wavy SVG divider between major sections.
 */
export function WaveDivider({
  flip = false,
  fill = '#07301a',
  accentStroke = '#66cc99',
  className = '',
}: {
  flip?: boolean;
  fill?: string;
  accentStroke?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 96"
        fill="none"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14 md:h-16"
      >
        <path
          d="M0 48C120 88 240 8 360 48C480 88 600 8 720 48C840 88 960 8 1080 48C1200 88 1320 8 1440 48V96H0V48Z"
          fill={fill}
        />
        <path
          d="M0 48C120 88 240 8 360 48C480 88 600 8 720 48C840 88 960 8 1080 48C1200 88 1320 8 1440 48"
          stroke={accentStroke}
          strokeWidth="3"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  );
}

/**
 * Chunky Zigzag SVG divider for Memphis poster energy.
 */
export function ZigzagDivider({
  stroke = '#F43F7E',
  className = '',
}: {
  stroke?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex w-full justify-center overflow-hidden py-2 ${className}`}
    >
      <svg
        viewBox="0 0 1200 32"
        fill="none"
        preserveAspectRatio="none"
        className="h-5 w-full max-w-6xl sm:h-7"
      >
        <path
          d="M0 26L30 6L60 26L90 6L120 26L150 6L180 26L210 6L240 26L270 6L300 26L330 6L360 26L390 6L420 26L450 6L480 26L510 6L540 26L570 6L600 26L630 6L660 26L690 6L720 26L750 6L780 26L810 6L840 26L870 6L900 26L930 6L960 26L990 6L1020 26L1050 6L1080 26L1110 6L1140 26L1170 6L1200 26"
          stroke={stroke}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
}

/**
 * Isometric 3D-style Memphis Cube (lightweight pure SVG, Three.js-free).
 */
export function MemphisCube({
  className = '',
  topColor = '#F5E942',
  leftColor = '#66cc99',
  rightColor = '#F43F7E',
}: {
  className?: string;
  topColor?: string;
  leftColor?: string;
  rightColor?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 80 88"
      fill="none"
      className={className}
      animate={
        prefersReduced
          ? undefined
          : { y: [0, -10, 0], rotate: [0, 4, 0] }
      }
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <polygon
        points="40,6 74,24 40,42 6,24"
        fill={topColor}
        stroke="#071A11"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="6,24 40,42 40,80 6,62"
        fill={leftColor}
        stroke="#071A11"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="74,24 40,42 40,80 74,62"
        fill={rightColor}
        stroke="#071A11"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

/**
 * Chunky 3D-feel Memphis Torus / Ring.
 */
export function MemphisRing({
  className = '',
  color = '#F43F7E',
  shadowColor = '#071A11',
}: {
  className?: string;
  color?: string;
  shadowColor?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 84 84"
      fill="none"
      className={className}
      animate={
        prefersReduced
          ? undefined
          : { y: [0, 9, 0], rotate: [0, -8, 0] }
      }
      transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle
        cx="45"
        cy="45"
        r="26"
        stroke={shadowColor}
        strokeWidth="16"
      />
      <circle
        cx="40"
        cy="40"
        r="26"
        stroke={color}
        strokeWidth="16"
      />
      <circle
        cx="40"
        cy="40"
        r="26"
        stroke="#d3feea"
        strokeWidth="2.5"
        strokeOpacity="0.6"
        strokeDasharray="12 18"
      />
    </motion.svg>
  );
}

/**
 * Playful squiggle SVG accent.
 */
export function MemphisSquiggle({
  className = '',
  color = '#F5E942',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 36"
      fill="none"
      className={className}
    >
      <path
        d="M6 24C16 8 28 8 38 24C48 40 60 4 70 20C80 36 92 6 102 20C108 28 112 24 114 18"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
