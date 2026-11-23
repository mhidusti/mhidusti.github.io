import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, X, ZoomIn } from 'lucide-react';
import { EASE } from '../lib/motion';

/* ─────────────────────────────────────────────────────────────
   YOUR IMAGES – one line per image. Just add / remove lines.
   (put the files in /public and write the path here)
   · src   = the cover image (also used on the cards + thumbnails)
   · video = OPTIONAL clip. If set, the lightbox shows the cover with a
             play button and the clip plays when you click it.
   They are split automatically: 1st, 3rd, 5th… go to the top row,
   2nd, 4th, 6th… go to the bottom row – so the two rows never repeat.
   ───────────────────────────────────────────────────────────── */
type Shot = { src: string; title: string; tag: string; video?: string };

const SHOTS: Shot[] = [
  { src: '/assets/img/project/food.png', title: 'Food Ordering', tag: 'Web App', video: '/public/video/food.mp4' },
  { src: '/assets/img/project/aurel.png', title: 'Meno', tag: 'Website', video: '/public/video/aurel.mp4' },
  { src: '/assets/img/project/parto.png', title: 'Iran Market', tag: 'E-commerce', video: '/public/video/parto.mp4'},
  { src: '/assets/img/project/arat.png', title: 'ARAT', tag: 'Web Platform',video: '/public/video/ARAT.mp4'  },
  { src: '/assets/img/project/cosmetic.png', title: 'Cosmetic Store', tag: 'E-commerce',video: '/public/video/cosmetic.mp4' },
  { src: '/assets/img/project/digi.png', title: 'ARAT – inner page', tag: 'Web Platform', video: '/public/video/iranmarket.mp4'},
  { src: '/assets/img/project/nexora.png', title: 'REST API Suite', tag: 'Back-end', video: '/public/video/exora.mp4' },
];

const ROW1 = SHOTS.filter((_, i) => i % 2 === 0);
const ROW2 = SHOTS.filter((_, i) => i % 2 === 1);
const indexOf = (s: Shot) => SHOTS.indexOf(s);

type Open = { idx: number; origin: string | null };

/**
 * Two rows of project screenshots that slide sideways while you scroll
 * (row 1 → right, row 2 ← left). Hover lifts a card, click flies it to the centre (lightbox).
 */
function Row({
  items,
  dir,
  rowId,
  onOpen,
  hidden,
}: {
  items: Shot[];
  dir: 1 | -1;
  rowId: string;
  onOpen: (idx: number, layoutId: string) => void;
  hidden: string | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ['-33.33%', '-33.33%'] : dir === 1 ? ['-45%', '-21%'] : ['-21%', '-45%']);
  const tripled = [...items, ...items, ...items];

  return (
    <div ref={ref} className="overflow-hidden py-3">
      <motion.div className="flex w-max gap-3 will-change-transform" style={{ x }}>
        {tripled.map((item, i) => {
          const id = `${rowId}-${i}`;
          return (
            <motion.button
              key={id}
              type="button"
              data-cursor
              aria-label={`Open ${item.title}`}
              onClick={() => onOpen(indexOf(item), id)}
              whileHover={reduce ? undefined : { y: -8, scale: 1.03 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="group relative shrink-0 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              style={{ opacity: hidden === id ? 0 : 1 }}
            >
              <motion.img
                layoutId={id}
                src={item.src}
                alt={item.title}
                loading="lazy"
                draggable={false}
                className="h-[170px] w-[290px] rounded-2xl border border-white/10 object-cover transition-shadow duration-700 group-hover:shadow-[0_20px_60px_-15px_rgba(255,255,255,0.25)] sm:h-[210px] sm:w-[360px] md:h-[250px] md:w-[420px]"
              />
              {/* black veil – fades away on hover (change bg-black/80 to make it lighter / darker) */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-2xl bg-black/80 transition-opacity duration-700 group-hover:opacity-0"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between rounded-b-2xl bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="text-sm font-medium text-white">{item.title}</span>
                <span className="flex items-center gap-1.5 rounded-full border border-white/30 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-white/80">
                  {item.video && <Play size={10} fill="currentColor" />}
                  {item.video ? 'Play' : 'View'}
                </span>
              </span>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}

/**
 * Full-screen viewer
 *  · the clicked card flies to the centre
 *  · the cover tilts in 3D with the mouse and a violet glare follows the cursor
 *  · IMAGE project: click = zoom 2.2× and pan by moving the mouse (click again to zoom out)
 *  · VIDEO project: the cover shows a play button – click it and the clip plays in place
 *  · thumbnails + arrows + ← → keys to move between projects, Esc to stop video / zoom / close
 */
function Lightbox({ state, onClose, onGo }: { state: Open; onClose: () => void; onGo: (i: number) => void }) {
  const reduce = useReducedMotion();
  const item = SHOTS[state.idx];
  const isVideo = !!item.video;
  const [zoom, setZoom] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 16 });
  const sy = useSpring(py, { stiffness: 120, damping: 16 });
  const rotY = useTransform(sx, (v) => v * 14);
  const rotX = useTransform(sy, (v) => v * -14);
  const glare = useTransform(
    [sx, sy],
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(232,121,249,0.35), rgba(138,61,255,0.12) 30%, transparent 55%)`,
  );

  const next = useCallback((d: 1 | -1) => onGo((state.idx + d + SHOTS.length) % SHOTS.length), [onGo, state.idx]);

  // every time we move to another project: reset zoom + stop video
  useEffect(() => {
    setZoom(false);
    setPlaying(false);
  }, [state.idx]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (playing) setPlaying(false);
        else if (zoom) setZoom(false);
        else onClose();
      }
      if (e.key === 'ArrowRight') next(1);
      if (e.key === 'ArrowLeft') next(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, next, zoom, playing]);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (playing) return;
    const r = e.currentTarget.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width;
    const fy = (e.clientY - r.top) / r.height;
    if (zoom) {
      setOrigin(`${fx * 100}% ${fy * 100}%`);
      return;
    }
    if (reduce) return;
    px.set(fx - 0.5);
    py.set(fy - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const onStageClick = () => {
    if (isVideo) {
      if (!playing) setPlaying(true);
    } else {
      setZoom((z) => !z);
    }
  };

  const flat = zoom || playing;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-4 py-14 sm:px-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(60,20,120,0.55),rgba(5,5,10,0.93)_70%)] backdrop-blur-md"
        onClick={onClose}
      />

      <button
        type="button"
        data-cursor
        onClick={onClose}
        aria-label="Close"
        className="glass absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 sm:right-8 sm:top-8"
      >
        <X size={18} />
      </button>

      <div className="relative z-10 flex w-full max-w-[1100px] items-center justify-center" style={{ perspective: 1400 }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={state.idx}
            layoutId={state.origin ?? undefined}
            initial={state.origin ? false : { opacity: 0, x: 60, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -60, scale: 0.96, transition: { duration: 0.25 } }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative w-full"
            onPointerMove={onMove}
            onPointerLeave={onLeave}
          >
            <motion.div style={{ rotateX: flat ? 0 : rotX, rotateY: flat ? 0 : rotY, transformStyle: 'preserve-3d' }} className="relative">
              <div
                data-cursor={playing ? undefined : true}
                onClick={onStageClick}
                className={`relative overflow-hidden rounded-2xl border border-white/15 shadow-[0_40px_140px_-20px_rgba(138,61,255,0.75)] ${
                  playing ? '' : isVideo ? 'cursor-pointer' : zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              >
                {playing && item.video ? (
                  /* ── VIDEO PLAYER (replaces the cover after the click) ── */
                  <video
                    key={item.video}
                    src={item.video}
                    poster={item.src}
                    controls
                    autoPlay
                    playsInline
                    onEnded={() => setPlaying(false)}
                    className="max-h-[62vh] w-full bg-black object-contain"
                  />
                ) : (
                  /* ── COVER IMAGE ── */
                  <>
                    <motion.img
                      src={item.src}
                      alt={item.title}
                      draggable={false}
                      className="max-h-[62vh] w-full object-contain"
                      style={{ transformOrigin: origin }}
                      animate={{ scale: zoom ? 2.2 : 1 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                    {!zoom && <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-screen" style={{ background: glare }} />}

                    {isVideo ? (
                      <>
                        {/* dark veil + big play button */}
                        <span aria-hidden className="pointer-events-none absolute inset-0 bg-black/25 transition-colors duration-500" />
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-[0_0_60px_rgba(168,85,247,0.8)] backdrop-blur-md sm:h-24 sm:w-24">
                            <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-violet-300/50" />
                            <Play size={34} fill="currentColor" className="ml-1" />
                          </span>
                        </span>
                        <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[10px] uppercase tracking-widest text-white/80 backdrop-blur">
                          <Play size={12} fill="currentColor" /> Click to play
                        </span>
                      </>
                    ) : (
                      <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[10px] uppercase tracking-widest text-white/80 backdrop-blur">
                        <ZoomIn size={12} /> {zoom ? 'Click to zoom out' : 'Click to zoom'}
                      </span>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* caption + arrows */}
      <motion.div
        key={`cap-${state.idx}`}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
        className="relative z-10 mt-5 flex w-full max-w-[1100px] items-center justify-between gap-4"
      >
        <div>
          <p className="font-display text-xl font-semibold text-white sm:text-2xl">{item.title}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/50">
            {item.tag} · {String(state.idx + 1).padStart(2, '0')} / {String(SHOTS.length).padStart(2, '0')}
          </p>
        </div>
        <div className="flex gap-3">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              data-cursor
              onClick={() => next(d)}
              aria-label={d === 1 ? 'Next' : 'Previous'}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15"
            >
              {d === 1 ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
            </button>
          ))}
        </div>
      </motion.div>

      {/* thumbnails */}
      <div className="relative z-10 mt-4 flex max-w-full gap-2 overflow-x-auto px-1 pb-1">
        {SHOTS.map((s, i) => (
          <button
            key={s.src}
            type="button"
            data-cursor
            onClick={() => onGo(i)}
            aria-label={s.title}
            className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-all duration-300 ${
              i === state.idx ? 'scale-105 border-violet-400 opacity-100 shadow-[0_0_20px_rgba(168,85,247,0.7)]' : 'border-white/10 opacity-45 hover:opacity-90'
            }`}
          >
            <img src={s.src} alt="" draggable={false} className="h-full w-full object-cover" />
            {s.video && (
              <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                <Play size={14} fill="currentColor" />
              </span>
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export default function GallerySection() {
  const [open, setOpen] = useState<Open | null>(null);

  const onOpen = useCallback((idx: number, layoutId: string) => setOpen({ idx, origin: layoutId }), []);
  const onClose = useCallback(() => setOpen(null), []);
  const onGo = useCallback((idx: number) => setOpen((o) => (o ? { idx, origin: null } : o)), []);

  return (
    <section aria-label="Selected screenshots" className="relative bg-ink pb-10 pt-20 sm:pt-28 md:pt-36">
      <div className="flex flex-col gap-1">
        <Row items={ROW1} dir={1} rowId="r1" onOpen={onOpen} hidden={open?.origin ?? null} />
        <Row items={ROW2} dir={-1} rowId="r2" onOpen={onOpen} hidden={open?.origin ?? null} />
      </div>
      {/* soft edges */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink to-transparent md:w-40" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink to-transparent md:w-40" />

      {createPortal(<AnimatePresence>{open && <Lightbox key="lb" state={open} onClose={onClose} onGo={onGo} />}</AnimatePresence>, document.body)}
    </section>
  );
}
