import { useEffect, useRef } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { HERO, SITE, STATS } from '../data/content';
import { useFinePointer } from '../lib/hooks';
import { EASE } from '../lib/motion';
import { DownloadButton, PrimaryButton } from '../components/Buttons';
import CountUp from '../components/CountUp';
import PurpleGrade from '../components/PurpleGrade';

/**
 * HERO
 * ─ AI video in a small cinematic frame with a purple ring-light overlay (muted / plays once and holds its last frame; restarts from the first frame every time you scroll back / playsInline)
 * ─ load sequence: video fades in from black → text elements one after another
 * ─ desktop: very soft mouse parallax (video max 15px, text moves a little the other way)
 * ─ scroll: video eases 1.04 → 1 and gets darker, the text moves up and fades out
 * Only transform + opacity are animated.
 */
export default function HeroSection() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const parallax = fine && !reduce;

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });

  /* ---------------- video: make sure it plays, pause when off-screen ---------------- */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true; // React doesn't always reflect the `muted` attribute – autoplay needs it
    if (reduce) {
      v.pause();
    } else if (inView) {
      // coming back to the hero → play from the very first frame again
      if (v.ended || v.currentTime > 0.1) v.currentTime = 0;
      v.play().catch(() => {
        /* autoplay blocked – the poster stays visible */
      });
    } else {
      // hero scrolled away → pause and rewind, ready for the next visit
      v.pause();
      v.currentTime = 0;
    }
  }, [inView, reduce]);

  /* ---------------- scroll effects ---------------- */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });

  const videoScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.04, 1]);
  const videoDark = useTransform(scrollYProgress, [0, 0.9], reduce ? [0, 0] : [0, 0.85]);
  const textY = useTransform(scrollYProgress, [0, 0.6], reduce ? [0, 0] : [0, -110]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], reduce ? [1, 1] : [1, 0]);

  /* ---------------- mouse parallax (desktop only, lerped with springs) ---------------- */
  const mx = useMotionValue(0); // -1 … 1
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 45, damping: 20, mass: 0.8 });
  const smoothY = useSpring(my, { stiffness: 45, damping: 20, mass: 0.8 });

  const videoX = useTransform(smoothX, (v) => v * 15);
  const videoY = useTransform(smoothY, (v) => v * 15);
  const textX = useTransform(smoothX, (v) => v * -5);
  const textShiftY = useTransform(smoothY, (v) => v * -4);

  useEffect(() => {
    if (!parallax) {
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
  }, [parallax, mx, my]);

  /* ---------------- helper for the staggered load animation ---------------- */
  const enter = (delay: number, y = 28) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: EASE },
  });

  const lineMask = (delay: number) => ({
    initial: reduce ? false : { y: '112%' },
    animate: { y: '0%' },
    transition: { duration: 1.1, delay, ease: EASE },
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-ink"
    >
      {/* ───────────── VIDEO ───────────── */}
      {/* Desktop: the clip is sized by the hero HEIGHT (never cropped top / bottom, so no heavy zoom)
          and placed so the face lands at ~56 % of the width – the left side stays free for the text.
          Mobile: simple full-bleed cover. */}
      <div className="hero-video-box absolute inset-0 lg:inset-auto lg:left-[calc(56vw_-_71.1vh)] lg:top-0 lg:h-full lg:w-[177.78vh]">
        <motion.div className="absolute -inset-4" style={{ x: videoX, y: videoY }}>
          <motion.div className="h-full w-full" style={{ scale: videoScale }}>
            <video
              ref={videoRef}
              className="h-full w-full object-cover object-[40%_50%]"
              poster="/hero-poster.jpg"
              autoPlay={!reduce}
              muted
              playsInline
              preload="auto"
              aria-hidden
            >
              <source src="/hero.mp4" type="video/mp4" />
            </video>
          </motion.div>
        </motion.div>
        {/* purple colour grade + moving violet lights (detail stays sharp) */}
        <PurpleGrade mx={smoothX} my={smoothY} />
      </div>

      {/* fade in from black (0.8s) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-black"
        initial={reduce ? false : { opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      />

      {/* gets darker while scrolling */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[2] bg-black" style={{ opacity: videoDark }} />

      {/* readability gradients */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,rgba(0,0,0,0.78),transparent_62%)] lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(0deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.6)_42%,transparent_80%)] lg:hidden"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-40 bg-gradient-to-b from-black/60 to-transparent" />
      {/* blend into the next section + hides the corner of the video where the watermark sits */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-1/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 z-[3] h-48 w-[40vw] bg-[radial-gradient(ellipse_at_bottom_right,#050507_35%,transparent_72%)]"
      />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 z-[4]" />

      {/* ───────────── CONTENT ───────────── */}
      <motion.div
        className="relative z-10 h-full"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.div
          className="relative mx-auto flex h-full max-w-[1700px] flex-col justify-end px-6 pb-10 pt-28 lg:justify-center lg:px-10 xl:px-16"
          style={{ x: textX, y: textShiftY }}
        >
          <div className="max-w-[760px] lg:-mt-10">
            {/* small tag */}
            <motion.p
              {...enter(0.6, 16)}
              className="mb-5 text-[10px] font-medium tracking-[0.3em] text-white/50 sm:text-[11px] lg:mb-7"
            >
              {HERO.tag}
            </motion.p>

            {/* headline – line by line mask reveal */}
            <h1
              className="font-display leading-[0.95] tracking-[-0.035em]"
              style={{ fontSize: 'clamp(2.8rem, min(5.6vw, 10.5vh), 7rem)' }}
            >
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span className="block font-medium text-white/60" {...lineMask(0.75)}>
                  {HERO.line1}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.12em]">
                <motion.span className="block font-bold text-white" {...lineMask(0.85)}>
                  {HERO.line2}
                </motion.span>
              </span>
            </h1>

            <motion.p
              {...enter(1.0)}
              className="mt-6 font-display text-lg font-medium text-white/90 md:text-xl"
            >
              {HERO.subtitle}
            </motion.p>

            <motion.p
              {...enter(1.05)}
              className="mt-3 max-w-[440px] text-sm leading-[1.7] text-white/60 md:text-[15px]"
            >
              {HERO.description}
            </motion.p>

            <motion.div {...enter(1.15)} className="mt-9 flex items-center gap-4">
              <PrimaryButton href="#projects" label={HERO.primaryCta} />
              <DownloadButton href={SITE.links.resume} tooltip={HERO.resumeTooltip} />
            </motion.div>
          </div>

          {/* stats */}
          <motion.dl
            {...enter(1.3, 40)}
            className="mt-9 flex gap-8 sm:gap-12 lg:absolute lg:bottom-10 lg:left-10 lg:mt-0 xl:left-16"
          >
            {STATS.map((s, i) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-semibold leading-none tracking-tight text-white lg:text-[28px]">
                  <CountUp to={s.value} suffix={s.suffix} delay={1.5 + i * 0.12} />
                </dt>
                <dd className="mt-2 max-w-[8rem] text-[10px] uppercase leading-snug tracking-[0.2em] text-white/45">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* social icons (bottom right) */}
        <motion.div
          {...enter(1.5, 20)}
          className="absolute bottom-10 right-6 hidden gap-3 md:flex lg:right-10 xl:right-16"
        >
          {[
            { label: 'GitHub', href: SITE.links.github, Icon: Github },
            { label: 'LinkedIn', href: SITE.links.linkedin, Icon: Linkedin },
            { label: 'Email', href: SITE.links.email, Icon: Mail },
          ].map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              data-cursor
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-white/15 hover:text-white"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>

        {/* scroll indicator (bottom centre) */}
        <motion.a
          href="#about"
          aria-label="Scroll down"
          data-cursor
          {...enter(1.9, 10)}
          className="absolute bottom-9 left-1/2 hidden -translate-x-1/2 lg:block"
        >
          <span className="flex h-11 w-6 justify-center overflow-hidden rounded-full border border-white/40">
            <span className="mt-2 block h-3 w-px animate-scroll-line bg-white" />
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}
