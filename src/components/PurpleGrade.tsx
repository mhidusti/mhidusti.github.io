import { motion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { GLOW } from '../data/content';

interface Props {
  mx: MotionValue<number>; // smoothed mouse, -1 … 1
  my: MotionValue<number>;
}

const [C1, C2, C3] = GLOW.colors;

/**
 * Makes the whole video purple without touching its sharpness:
 *  1. `color` blend  – takes the hue from our gradient and keeps the video's own brightness, so every detail survives
 *  2. `soft-light`   – adds violet depth / contrast
 *  3. drifting light patches (screen) – violet, magenta and indigo light slowly moving, they follow the mouse a bit
 *  4. rim light on the right edge
 */
export default function PurpleGrade({ mx, my }: Props) {
  const x = useTransform(mx, (v) => v * GLOW.follow);
  const y = useTransform(my, (v) => v * GLOW.follow * 0.6);
  const x2 = useTransform(mx, (v) => v * -GLOW.follow * 0.7);
  const y2 = useTransform(my, (v) => v * -GLOW.follow * 0.5);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 1 · hue → purple, brightness untouched */}
      <div
        className="absolute inset-0 mix-blend-color"
        style={{ opacity: GLOW.grade, background: `linear-gradient(115deg, ${C3} 0%, ${C1} 45%, ${C2} 100%)` }}
      />
      {/* 2 · depth */}
      <div
        className="absolute inset-0 mix-blend-soft-light"
        style={{ opacity: GLOW.grade * 0.8, background: `linear-gradient(160deg, ${C2}, ${C1} 55%, ${C3})` }}
      />

      {/* 3 · moving light patches */}
      <div className="absolute inset-0 mix-blend-screen" style={{ opacity: GLOW.lights }}>
        <motion.div className="absolute inset-0" style={{ x, y }}>
          <div
            className="drift-a absolute -left-[5%] top-[-10%] h-[80%] w-[55%]"
            style={{ background: `radial-gradient(closest-side, ${C1}, transparent)` }}
          />
          <div
            className="drift-b absolute right-[-8%] top-[15%] h-[85%] w-[50%]"
            style={{ background: `radial-gradient(closest-side, ${C2}, transparent)` }}
          />
        </motion.div>
        <motion.div className="absolute inset-0" style={{ x: x2, y: y2 }}>
          <div
            className="drift-b absolute bottom-[-15%] left-[28%] h-[70%] w-[45%]"
            style={{ background: `radial-gradient(closest-side, ${C3}, transparent)` }}
          />
        </motion.div>
      </div>

      {/* 4 · rim light */}
      <div
        className="absolute inset-y-0 right-0 w-[30%] mix-blend-screen"
        style={{ background: `linear-gradient(270deg, ${C2}59, transparent)` }}
      />
    </div>
  );
}
