import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INDEX_LINKS } from '../data/content';
import { EASE } from '../lib/motion';

const IDS = INDEX_LINKS.map((l) => l.href.slice(1));

/**
 * Fixed 01–04 index on the right edge.
 * Exactly ONE item is active at any time: the last section whose top has passed the middle of the screen
 * (and the last item when you reach the bottom of the page). Hover only reveals the label – it never looks "active".
 */
export default function SideIndex() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(IDS[0]);
  const lockUntil = useRef(0); // after a click, ignore scroll updates while the page glides there
  const raf = useRef(0);

  const compute = useCallback(() => {
    const mid = window.innerHeight * 0.5;
    let current = IDS[0];
    for (const id of IDS) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= mid) current = id;
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = IDS[IDS.length - 1];
    setActive(current);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (performance.now() < lockUntil.current) return;
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [compute]);

  const go = (id: string) => {
    setActive(id);
    lockUntil.current = performance.now() + 1100;
    window.setTimeout(compute, 1200); // re-sync once the scroll has finished
  };

  return (
    <motion.nav
      aria-label="Page sections"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1.8, ease: EASE }}
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 lg:block xl:right-6"
    >
      <ul className="flex flex-col items-end gap-5">
        {INDEX_LINKS.map((link) => {
          const id = link.href.slice(1);
          const isActive = active === id;
          return (
            <li key={link.n}>
              <a
                href={link.href}
                data-cursor
                aria-current={isActive ? 'true' : undefined}
                onClick={() => go(id)}
                className="group relative flex items-center gap-2 text-[13px] font-medium tabular-nums"
              >
                {/* label: only on hover, floats to the left so it never shifts the numbers */}
                <span className="pointer-events-none absolute right-full mr-3 translate-x-2 whitespace-nowrap text-[10px] uppercase tracking-[0.2em] text-white/70 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100">
                  {link.label}
                </span>
                <span className={`transition-all duration-500 ${isActive ? 'scale-110 text-white' : 'text-white/35'}`}>{link.n}</span>
                <span
                  aria-hidden
                  className={`block h-px transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'w-8 bg-[linear-gradient(90deg,#8a3dff,#ff2a3d)] shadow-[0_0_10px_rgba(138,61,255,0.9)]' : 'w-3 bg-white/25'
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
