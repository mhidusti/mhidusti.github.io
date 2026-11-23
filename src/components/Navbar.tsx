import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE } from '../data/content';
import { useActiveSection } from '../lib/hooks';
import { EASE } from '../lib/motion';
import { GlassButton } from './Buttons';

const SECTION_IDS = ['home', 'about', 'services', 'projects', 'skills', 'contact'];

export default function Navbar() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useMotionValueEvent(scrollY, 'change', (v) => {
    const next = v > 40;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={reduce ? false : { y: -36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
      >
        {/* glass background – fades in after a little scrolling */}
        <motion.div
          aria-hidden
          className="absolute inset-0 border-b border-white/10 bg-ink/55 backdrop-blur-xl"
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        />

        <div className="relative mx-auto flex h-[76px] max-w-[1700px] items-center justify-between px-6 lg:px-10 xl:px-16">
          <a
            href="#home"
            data-cursor
            className="font-display text-lg font-semibold tracking-tight text-white md:text-xl"
          >
            {SITE.name}
            <span className="text-grad">.</span>
          </a>

          {/* glass pill menu */}
          <nav className="glass absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full p-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  data-cursor
                  {...('external' in link && link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={`group relative rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors duration-300 ${
                    isActive ? 'border-white/30 bg-white/5 text-white' : 'border-transparent text-white/60 hover:text-white'
                  }`}
                >
                  {link.label}
                  {/* underline drawn from left to right */}
                  <span
                    aria-hidden
                    className={`absolute inset-x-4 bottom-0.5 h-px origin-left bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'scale-x-0' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <GlassButton href="#contact" label="Contact" className="hidden sm:inline-flex" />
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-ink/90 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {[...NAV_LINKS, { label: 'Contact', href: '#contact', id: 'contact' }].map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-4xl font-bold text-white/90"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08 * i, ease: EASE }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
