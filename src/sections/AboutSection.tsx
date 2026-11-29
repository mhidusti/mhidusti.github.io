import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Layers, Server, Sparkles } from 'lucide-react';
import { ABOUT } from '../data/content';
import { EASE } from '../lib/motion';
import { useFinePointer } from '../lib/hooks';
import { PORTRAIT } from '../assets/aboutImages';

/* ────────────────────────────────────────────────────────────────
   About – dark stage. Giant gradient "ABOUT" wordmark behind a colour
   portrait (screen-blended, so the black photo background melts into
   the page). A soft spotlight follows the cursor and lights the photo
   (+ violet / red rim glow), the portrait and the wordmark drift in
   opposite directions, hit-zone tags open glass tooltips, and a
   rotating badge + tech chips finish the composition.
   Needs only ../assets/aboutImages.ts and ABOUT.text / floaters / cta.
   ──────────────────────────────────────────────────────────────── */

const STYLE = `
.ab-bg{background:
  radial-gradient(900px 600px at 72% 30%, rgba(138,61,255,.22), transparent 70%),
  radial-gradient(700px 500px at 95% 80%, rgba(255,42,61,.14), transparent 70%),
  radial-gradient(600px 420px at 5% 90%, rgba(138,61,255,.10), transparent 70%),
  #050507;}
.ab-grid{background-image:
  linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
  linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
  background-size:72px 72px;
  mask-image:radial-gradient(ellipse at 60% 35%,#000 15%,transparent 70%);
  -webkit-mask-image:radial-gradient(ellipse at 60% 35%,#000 15%,transparent 70%);}
.ab-glass{background:rgba(255,255,255,.06);backdrop-filter:blur(22px) saturate(1.3);
  -webkit-backdrop-filter:blur(22px) saturate(1.3);
  border:1px solid rgba(255,255,255,.14);
  box-shadow:0 20px 50px -20px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.12);}
.ab-photo{mask-image:
  linear-gradient(to bottom,#000 80%,transparent 100%),
  linear-gradient(to right,transparent 0%,#000 14%);
  mask-composite:intersect;
  -webkit-mask-image:
  linear-gradient(to bottom,#000 80%,transparent 100%),
  linear-gradient(to right,transparent 0%,#000 14%);
  -webkit-mask-composite:source-in;}
.ab-word{font-family:Syne,Inter,sans-serif;font-weight:800;letter-spacing:-.045em;line-height:.8;}
@keyframes ab-spin{to{transform:rotate(360deg)}}
@keyframes ab-pulse{0%,100%{opacity:.4;transform:scale(1)}50%{opacity:1;transform:scale(1.25)}}
`;

const PILLARS = [
  { icon: Layers, title: 'Front-end', text: 'React interfaces that feel smooth and look sharp on every screen.' },
  { icon: Server, title: 'Back-end', text: 'Django and FastAPI services with clean, solid and well-documented APIs.' },
  { icon: Sparkles, title: 'The details', text: 'Clean code and the small touches that make a product feel right.' },
];

/* hit zones in % of the portrait box: id = index in PILLARS */
const ZONES = [
  // x/y/w/h = hover area; cx/cy = where the tag sits (kept OFF the face)
  { id: 0, x: 44, y: 8, w: 30, h: 42, cx: 90, cy: 8 }, // face  -> tag beside the head
  { id: 1, x: 62, y: 66, w: 36, h: 34, cx: 80, cy: 82 }, // jacket
  { id: 2, x: 30, y: 48, w: 28, h: 26, cx: 25, cy: 60 }, // hand  -> tag left of the hand
];

const RATIO = 1402 / 1122;
const BADGE = 'FULL STACK DEVELOPER • REACT • DJANGO • FASTAPI • ';

export default function AboutSection() {
  const reduce = !!useReducedMotion();
  const fine = useFinePointer();

  const stageRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [zone, setZone] = useState<number | null>(null);
  const [tipPos, setTipPos] = useState({ x: 0, y: 0 });
  const [inView, setInView] = useState(false);

  /* spotlight position (0‒1 inside the portrait box), smoothed in rAF */
  const target = useRef({ x: 0.6, y: 0.35, on: false });
  const lx = useMotionValue(60);
  const ly = useMotionValue(35);
  const light = useMotionTemplate`radial-gradient(circle at ${lx}% ${ly}%, rgba(0,0,0,1) 0%, rgba(0,0,0,.85) 14%, rgba(0,0,0,0) 38%)`;
  const glow = useMotionTemplate`radial-gradient(circle at ${lx}% ${ly}%, rgba(138,61,255,.35) 0%, rgba(255,42,61,.14) 22%, transparent 46%)`;

  /* parallax (opposite directions) */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const portraitX = useTransform(sx, (v) => -v * 20);
  const portraitY = useTransform(sy, (v) => -v * 12);
  const wordX = useTransform(sx, (v) => v * 34);
  const wordY = useTransform(sy, (v) => v * 14);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* animate the light: follows the cursor, drifts on its own otherwise */
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    let t = 0;
    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      t += now - last;
      last = now;
      const g = target.current;
      const tx = g.on ? g.x * 100 : 60 + Math.sin(t / 1800) * 16;
      const ty = g.on ? g.y * 100 : 34 + Math.sin(t / 1250 + 1) * 14;
      lx.set(lx.get() + (tx - lx.get()) * 0.12);
      ly.set(ly.get() + (ty - ly.get()) * 0.12);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [inView, lx, ly]);

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (!fine || reduce) return;
      const stage = stageRef.current?.getBoundingClientRect();
      const box = boxRef.current?.getBoundingClientRect();
      if (!stage || !box) return;
      mx.set(((e.clientX - stage.left) / stage.width - 0.5) * 2);
      my.set(((e.clientY - stage.top) / stage.height - 0.5) * 2);

      const nx = (e.clientX - box.left) / box.width;
      const ny = (e.clientY - box.top) / box.height;
      const inside = nx >= -0.1 && nx <= 1.1 && ny >= -0.1 && ny <= 1.1;
      target.current = { x: nx, y: ny, on: inside };

      const hit = ZONES.find(
        (z) => nx * 100 >= z.x && nx * 100 <= z.x + z.w && ny * 100 >= z.y && ny * 100 <= z.y + z.h,
      );
      setZone(hit ? hit.id : null);
      setTipPos({ x: e.clientX - stage.left, y: e.clientY - stage.top });
    },
    [fine, reduce, mx, my],
  );

  const onLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
    target.current = { ...target.current, on: false };
    setZone(null);
  }, [mx, my]);

  const up = (delay = 0) => ({
    initial: reduce ? false : ({ opacity: 0, y: 28 } as const),
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  const activePillar = zone === null ? null : PILLARS[zone];

  return (
    <section id="about" className="relative overflow-hidden bg-ink text-white">
      <style>{STYLE}</style>
      <div aria-hidden className="ab-bg absolute inset-0" />
      <div aria-hidden className="ab-grid pointer-events-none absolute inset-0" />

      <div
        ref={stageRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative mx-auto flex min-h-[100svh] max-w-[1500px] flex-col px-6 pt-28 lg:px-12"
      >
        {/* eyebrow */}
        <motion.div
          {...up(0)}
          className="relative z-30 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-white/70"
        >
          <span className="h-px w-10 bg-white/50" />
          01 — About me
          <span
            aria-hidden
            className="ml-2 h-1.5 w-1.5 rounded-full bg-brand-red shadow-[0_0_12px_#ff2a3d]"
            style={{ animation: reduce ? undefined : 'ab-pulse 2s ease-in-out infinite' }}
          />
        </motion.div>

        {/* giant wordmark – solid gradient + bright outline, clearly readable */}
        <motion.div
          aria-hidden
          style={reduce ? undefined : { x: wordX, y: wordY }}
          className="pointer-events-none absolute inset-x-0 top-[11%] z-0 select-none px-4 text-center lg:px-12 lg:text-left"
        >
          <motion.div
            initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)', y: 50 }}
            whileInView={{ clipPath: 'inset(0 0 -10% 0)', y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: EASE }}
            className="ab-word text-[clamp(5rem,16.5vw,16.5rem)]"
            style={{
              color: 'transparent',
              backgroundImage: 'linear-gradient(180deg,#ffffff 8%,#c9b6ff 45%,#ff2a3d 110%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextStroke: '1px rgba(255,255,255,.55)',
              filter: 'drop-shadow(0 0 40px rgba(138,61,255,.35))',
            }}
          >
            ABOUT
          </motion.div>
        </motion.div>

        {/* portrait */}
        <motion.div
          style={reduce ? undefined : { x: portraitX, y: portraitY }}
          className="pointer-events-none absolute bottom-0 right-[-8vw] z-10 w-[min(125vw,1000px)] mix-blend-screen lg:-bottom-[16vh] lg:right-0"
        >
          <motion.div
            ref={boxRef}
            initial={reduce ? false : { opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, delay: 0.25, ease: EASE }}
            className="ab-photo relative w-full"
            style={{ aspectRatio: String(RATIO) }}
          >
            {/* dimmed base (the black photo background melts into the page) */}
            <img
              src={PORTRAIT}
              alt="Mohadese Doosti"
              draggable={false}
              className="absolute inset-0 h-full w-full select-none object-cover mix-blend-screen"
              style={{ filter: 'brightness(.78) saturate(.95)' }}
            />
            {/* bright layer revealed by the spotlight */}
            <motion.img
              src={PORTRAIT}
              alt=""
              aria-hidden
              draggable={false}
              className="absolute inset-0 h-full w-full select-none object-cover mix-blend-screen"
              style={{
                filter: 'brightness(1.25) contrast(1.05) saturate(1.15)',
                WebkitMaskImage: light,
                maskImage: light,
              }}
            />
            {/* coloured glow that travels with the light */}
            <motion.div
              aria-hidden
              className="absolute inset-0 mix-blend-screen"
              style={{ backgroundImage: glow }}
            />

            {/* hit-zone tags (desktop) */}
            {fine &&
              ZONES.map((z) => (
                <span
                  key={z.id}
                  aria-hidden
                  className={`absolute whitespace-nowrap rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur-md transition-all duration-500 ${
                    zone === z.id
                      ? 'scale-110 border-brand-red bg-brand-red text-white shadow-[0_0_24px_rgba(255,42,61,.6)]'
                      : 'border-white/25 bg-black/40 text-white/70'
                  }`}
                  style={{ left: `${z.cx}%`, top: `${z.cy}%`, transform: 'translate(-50%,-50%)' }}
                >
                  {PILLARS[z.id].title}
                </span>
              ))}
          </motion.div>
        </motion.div>

        {/* rotating badge */}
        <motion.div
          {...up(0.7)}
          aria-hidden
          className="pointer-events-none absolute right-6 top-[calc(40%+16vh)] z-20 hidden h-32 w-32 items-center justify-center lg:right-14 lg:flex xl:h-36 xl:w-36"
        >
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 h-full w-full"
            style={{ animation: reduce ? undefined : 'ab-spin 22s linear infinite' }}
          >
            <defs>
              <path id="ab-circle" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
            </defs>
            <text fontSize="9.2" letterSpacing="2.2" fill="rgba(255,255,255,.8)" fontFamily="Inter,sans-serif" fontWeight="500">
              <textPath href="#ab-circle">{BADGE}</textPath>
            </text>
          </svg>
          <span className="ab-glass flex h-14 w-14 items-center justify-center rounded-full">
            <ArrowUpRight size={20} />
          </span>
        </motion.div>

        {/* copy card */}
        <div className="relative z-20 mt-auto pb-10 pt-[52vw] sm:pt-[40vw] lg:mt-24 lg:max-w-[620px] lg:pb-20 lg:pt-[22vh]">
          <motion.div {...up(0.35)} className="ab-glass rounded-[2rem] p-7 sm:p-10">
            <h2 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-tight sm:text-[2.7rem]">
              I turn ideas into <span className="text-white/45">fast, reliable &amp;</span> beautiful web products.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/75 sm:text-base">{ABOUT.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                data-cursor
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition-transform duration-500 hover:-translate-y-0.5"
              >
                {ABOUT.cta}
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#projects"
                data-cursor
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium transition-colors hover:bg-white/10"
              >
                View my work
              </a>
            </div>
          </motion.div>
        </div>

        {/* hover tip */}
        <AnimatePresence>
          {fine && activePillar && (
            <motion.div
              key={zone}
              role="tooltip"
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="ab-glass pointer-events-none absolute z-40 w-64 rounded-2xl p-4"
              style={{ left: tipPos.x + 18, top: tipPos.y + 18 }}
            >
              <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-red">
                <activePillar.icon size={13} />
                {activePillar.title}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/75">{activePillar.text}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* bottom: pillars + tech chips */}
      <div className="relative z-20 px-6 pb-20 pt-6 lg:px-12">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-4 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                {...up(i * 0.1)}
                className="ab-glass rounded-3xl p-6 transition-colors duration-500 hover:bg-white/[0.09]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                  <p.icon size={18} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{p.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.ul {...up(0.2)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {ABOUT.floaters.map((f, i) => (
              <motion.li
                key={f.alt}
                className="ab-glass flex items-center gap-2.5 rounded-full py-2 pl-2 pr-5"
                animate={reduce ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 4 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
              >
                <img src={f.src} alt="" draggable={false} className="h-8 w-8 rounded-full bg-white/90 p-1.5" />
                <span className="text-xs font-medium tracking-wide text-white/85">{f.alt}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
