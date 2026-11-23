import { motion } from 'framer-motion';
import { darken, lighten } from '../lib/color';

interface RibbonProps {
  accent: string;
  /** thinner ribbon that passes in front of the portrait */
  front?: boolean;
}

const BACK_PATH =
  'M -60 520 C 120 650, 380 660, 560 540 C 740 420, 760 230, 930 170 C 1050 128, 1160 170, 1270 120';
const FRONT_PATH =
  'M 160 700 C 380 600, 640 650, 820 560 C 960 495, 1030 395, 1260 420';

/**
 * Glossy "glass" ribbon drawn with stacked strokes (shadow, body, highlight)
 * and a blurred glow. It draws itself in when mounted.
 */
export default function Ribbon({ accent, front = false }: RibbonProps) {
  const scale = front ? 0.55 : 1;
  const d = front ? FRONT_PATH : BACK_PATH;

  const layers = [
    { w: 58 * scale, color: darken(accent, 0.55), dx: 0, dy: 0, o: 1 },
    { w: 44 * scale, color: accent, dx: 0, dy: 0, o: 1 },
    { w: 22 * scale, color: lighten(accent, 0.25), dx: -4 * scale, dy: -6 * scale, o: 0.85 },
    { w: 7 * scale, color: '#ffffff', dx: -9 * scale, dy: -12 * scale, o: 0.7 },
  ];

  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      transition={{ duration: 0.6 }}
    >
      <motion.svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full overflow-visible"
        animate={{ y: front ? [0, 10, 0] : [0, -14, 0], rotate: front ? [0, -0.8, 0] : [0, 0.8, 0] }}
        transition={{ duration: front ? 6 : 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          <filter id={front ? 'rb-glow-f' : 'rb-glow-b'} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={front ? 8 : 16} />
          </filter>
        </defs>

        {/* glow */}
        <motion.path
          d={d}
          fill="none"
          stroke={accent}
          strokeWidth={70 * scale}
          strokeLinecap="round"
          opacity={0.5}
          filter={`url(#${front ? 'rb-glow-f' : 'rb-glow-b'})`}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />

        {layers.map((l, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke={l.color}
            strokeWidth={l.w}
            strokeLinecap="round"
            opacity={l.o}
            transform={`translate(${l.dx} ${l.dy})`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </motion.svg>
    </motion.div>
  );
}
