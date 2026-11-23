import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { ABOUT } from '../data/content';
import { useFinePointer } from '../lib/hooks';
import { EASE } from '../lib/motion';
import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import { PrimaryButton } from '../components/Buttons';

/** one floating tech icon that drifts with the mouse (depth = how far it moves) */
function Floater({
  f,
  sx,
  sy,
  depth,
  reduce,
}: {
  f: (typeof ABOUT.floaters)[number];
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  depth: number;
  reduce: boolean | null;
}) {
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth);
  return (
    <FadeIn x={f.x} y={0} delay={1.3 + f.delay} duration={1} className={`absolute ${f.pos} ${f.size}`}>
      <motion.div style={{ x, y }}>
        <motion.img
          src={f.src}
          alt={f.alt}
          draggable={false}
          className="w-full rounded-2xl bg-white/90 p-3 shadow-[0_20px_60px_rgba(138,61,255,0.35)]"
          animate={reduce ? undefined : { y: [0, -14, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 6 + f.delay * 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </FadeIn>
  );
}

const CHAR_VARIANTS = {
  hidden: { y: '115%', opacity: 0 },
  show: { y: '0%', opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

/**
 * ABOUT
 * Entrance is a sequence, one thing after another:
 *   1. the heading letters rise one by one  →  2. the portrait fades in  →  3. the paragraph  →  4. button + icons
 * On desktop everything also reacts to the mouse: a purple spotlight follows the cursor, the heading and the
 * portrait drift (portrait also tilts in 3D) and the icons float at different depths.
 */
export default function AboutSection() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const mouse = fine && !reduce;

  const mx = useMotionValue(0); // -1 … 1
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.7 });
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.7 });

  useEffect(() => {
    if (!mouse) {
      mx.set(0);
      my.set(0);
      return;
    }
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mouse, mx, my]);

  const lightX = useTransform(sx, (v) => v * 220);
  const lightY = useTransform(sy, (v) => v * 140);
  const headX = useTransform(sx, (v) => v * -14);
  const headY = useTransform(sy, (v) => v * -8);
  const portX = useTransform(sx, (v) => v * 18);
  const portY = useTransform(sy, (v) => v * 12);
  const rotY = useTransform(sx, (v) => v * 7);
  const rotX = useTransform(sy, (v) => v * -5);

  const chars = ABOUT.title.split('');

  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-5 py-24 sm:px-8 md:px-10"
    >
      {/* purple light – follows the mouse */}
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          className="h-[520px] w-[820px] max-w-full bg-[radial-gradient(ellipse_at_center,rgba(138,61,255,0.26),rgba(255,42,61,0.08)_45%,transparent_70%)]"
          style={{ x: lightX, y: lightY }}
        />
      </div>

      {/* floating icons (come in last) */}
      {ABOUT.floaters.map((f, i) => (
        <Floater key={f.alt} f={f} sx={sx} sy={sy} depth={(i % 2 ? 1 : -1) * (18 + i * 8)} reduce={reduce} />
      ))}

      <div className="relative flex flex-col items-center gap-10 text-center sm:gap-14 md:gap-16">
        <div className="relative">
          {/* 2 · portrait behind the heading (outer div only centres, inner ones animate) */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 w-[min(78vw,430px)] -translate-x-1/2 -translate-y-[46%]" style={{ perspective: 900 }}>
            <FadeIn y={30} delay={0.55} duration={1.2}>
              <motion.div style={{ x: portX, y: portY, rotateX: rotX, rotateY: rotY }}>
                <img
                  src={ABOUT.portrait}
                  alt=""
                  className="w-full opacity-90 [mask-image:linear-gradient(180deg,#000_60%,transparent_100%)] [-webkit-mask-image:linear-gradient(180deg,#000_60%,transparent_100%)]"
                />
              </motion.div>
            </FadeIn>
          </div>

          {/* 1 · heading – letters rise one by one */}
          <motion.div style={{ x: headX, y: headY }}>
            <motion.h2
              aria-label={ABOUT.title}
              className="relative font-display font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
              initial={reduce ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, amount: 0.6 }}
              transition={{ staggerChildren: 0.06 }}
            >
              {chars.map((c, i) => (
                <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <motion.span
                    variants={CHAR_VARIANTS}
                    className="inline-block bg-[linear-gradient(180deg,#8a919a_0%,#e8edf2_100%)] bg-clip-text text-transparent"
                    style={{ WebkitTextFillColor: 'transparent' }}
                  >
                    {c === ' ' ? ' ' : c}
                  </motion.span>
                </span>
              ))}
            </motion.h2>
          </motion.div>
        </div>

        {/* 3 · paragraph */}
        <FadeIn y={30} delay={1.0}>
          <AnimatedText
            text={ABOUT.text}
            className="max-w-[620px] text-center font-medium leading-relaxed text-[#D7E2EA]"
          />
        </FadeIn>

        {/* 4 · button */}
        <FadeIn y={20} delay={1.25}>
          <PrimaryButton href="#contact" label={ABOUT.cta} />
        </FadeIn>
      </div>
    </section>
  );
}
