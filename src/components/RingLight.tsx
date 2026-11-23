import { motion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { GLOW } from '../data/content';

interface RingLightProps {
  mx: MotionValue<number>; // smoothed mouse, -1 … 1
  my: MotionValue<number>;
}

const [C1, C2, C3] = GLOW.colors;

/**
 * Only LIGHT is added – no blur, no veil, no darkening, no colour grade.
 * Everything uses mix-blend-mode: screen, so it can only brighten: the video underneath stays fully readable.
 *  · a thin rotating ring light around the head (the inside of the ring is empty)
 *  · soft violet bloom hugging the ring
 *  · violet rim light on the right edge
 *  · a slow light streak that sweeps across
 */
export default function RingLight({ mx, my }: RingLightProps) {
  const x = useTransform(mx, (v) => v * GLOW.follow);
  const y = useTransform(my, (v) => v * GLOW.follow * 0.6);

  const conic = `conic-gradient(from 0deg, ${C1}, ${C2}, ${C3}, ${C2}, ${C1})`;
  const glowMask = 'radial-gradient(circle, transparent 62%, #000 69%, #000 73%, transparent 82%)';
  const coreMask = 'radial-gradient(circle, transparent 68%, #000 70%, #000 72%, transparent 74%)';

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen" style={{ opacity: GLOW.intensity }}>
      {/* rim light on the right edge */}
      <div className="absolute inset-y-0 right-0 w-[38%]" style={{ background: `linear-gradient(270deg, ${C1}66, ${C2}1f 45%, transparent)` }} />
      {/* soft light from the top-left corner of the ring */}
      <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse 40% 55% at ${GLOW.center.x + 18}% ${GLOW.center.y - 6}%, ${C3}33, transparent 70%)` }} />

      <div
        className="absolute aspect-square"
        style={{ left: `${GLOW.center.x}%`, top: `${GLOW.center.y}%`, width: `${GLOW.ringSize}%`, transform: 'translate(-50%, -50%)' }}
      >
        <motion.div className="absolute inset-0" style={{ x, y }}>
          {/* bloom only around the ring, transparent in the middle so the face stays clear */}
          <div
            className="ring-breathe absolute -inset-[10%]"
            style={{
              background: `radial-gradient(circle, transparent 52%, ${C1}59 64%, ${C2}40 72%, transparent 84%)`,
            }}
          />
          {/* ring glow */}
          <div className="ring-spin absolute inset-0" style={{ background: conic, WebkitMaskImage: glowMask, maskImage: glowMask, opacity: 0.55 }} />
          {/* ring core */}
          <div
            className="ring-spin-rev absolute inset-0"
            style={{ background: conic, WebkitMaskImage: coreMask, maskImage: coreMask, filter: `drop-shadow(0 0 8px ${C2})` }}
          />
        </motion.div>
      </div>

      {/* light streak */}
      <div className="absolute inset-y-0 left-0 w-full overflow-hidden">
        <div className="light-sweep absolute inset-y-0 left-0 w-1/3" style={{ background: `linear-gradient(90deg, transparent, ${C2}30, transparent)` }} />
      </div>
    </div>
  );
}
