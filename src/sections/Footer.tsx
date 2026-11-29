import type { ReactNode } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { SITE } from '../data/content';
import FadeIn from '../components/FadeIn';
import CodingBunny from '../components/CodingBunny';

/* ────────────────────────────────────────────────────────────────
   Footer – socials, quick links, cute coding bunny, giant wordmark.
   id="footer" (the Contact form section owns id="contact").
   ──────────────────────────────────────────────────────────────── */

const GITHUB = 'https://github.com/mhidusti?tab=repositories';
const LINKEDIN = 'https://www.linkedin.com/in/mohadesedoosty/';
const TELEGRAM = 'https://t.me/Moadse';

/* inline brand icons (lucide dropped brand logos in newer versions) */
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);
const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
    <path d="M9.78 15.17l-.4 5.6c.57 0 .82-.25 1.12-.54l2.69-2.57 5.57 4.08c1.02.57 1.74.27 2.02-.94L23.9 3.9c.33-1.52-.55-2.12-1.54-1.75L1.4 10.2c-1.43.56-1.41 1.37-.24 1.73l5.37 1.67 12.47-7.86c.59-.39 1.12-.17.68.22L9.78 15.17z" />
  </svg>
);

const SOCIALS: { name: string; href: string; icon: ReactNode }[] = [
  { name: 'GitHub', href: GITHUB, icon: <GithubIcon /> },
  { name: 'LinkedIn', href: LINKEDIN, icon: <LinkedinIcon /> },
  { name: 'Telegram', href: TELEGRAM, icon: <TelegramIcon /> },
  { name: 'Email', href: `mailto:${SITE.email}`, icon: <Mail size={20} /> },
];

const LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#0C0C0C] px-5 pb-8 pt-20 text-white sm:px-8 md:px-10 md:pt-28"
    >
      {/* glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[60vmin] w-[90vmin] -translate-x-1/2 translate-y-1/2 rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.45), rgba(118,33,176,0.2) 50%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid items-center gap-14 md:grid-cols-[1.1fr_0.7fr_1.2fr] lg:gap-16">
          {/* brand */}
          <FadeIn y={30}>
            <p className="font-display text-2xl font-bold sm:text-3xl">{SITE.name}</p>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-white/60">
              Full-stack developer. I build fast, reliable and good looking web products with React, Django and FastAPI.
            </p>
            <ul className="mt-7 flex flex-wrap gap-3">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    data-cursor
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-transparent hover:bg-white hover:text-[#0C0C0C] hover:shadow-[0_14px_40px_-10px_rgba(182,0,168,.8)]"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* links */}
          <FadeIn y={30} delay={0.08}>
            <p className="mb-5 text-[11px] uppercase tracking-[0.3em] text-white/40">Navigate</p>
            <ul className="space-y-3">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-2 text-base font-light text-white/75 transition-colors hover:text-white"
                  >
                    {l.label}
                    <ArrowUpRight
                      size={14}
                      className="-translate-x-1 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* cute coding bunny */}
          <FadeIn y={40} delay={0.16}>
            <CodingBunny className="md:ml-auto md:max-w-[460px]" />
          </FadeIn>
        </div>

        {/* giant faded wordmark */}
        <div
          aria-hidden
          className="pointer-events-none mt-16 select-none text-center font-display font-black uppercase leading-[.8] tracking-tighter"
          style={{
            fontSize: 'clamp(3.5rem, 17vw, 17rem)',
            backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,.28), rgba(255,255,255,0) 85%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Moa
        </div>

        {/* bottom bar */}
        <div className="relative mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs font-light uppercase tracking-widest text-[#D7E2EA]/50 sm:flex-row">
          <span>
            © {SITE.year} {SITE.name}
          </span>
          <a href="#top" className="transition-opacity hover:opacity-70">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
