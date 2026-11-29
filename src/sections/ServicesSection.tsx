import { ArrowUpRight, Code2, Database, Layers, Rocket } from 'lucide-react';
import FadeIn from '../components/FadeIn';

/* ────────────────────────────────────────────────────────────────
   Services – self-contained (no SERVICES import needed).
   Three discipline rows (hover turns the row dark + gradient),
   a dark "Full-stack" feature card, a tech marquee and a CTA.
   ──────────────────────────────────────────────────────────────── */

const STYLE = `
@keyframes sv-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes sv-pulse{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(1.3)}}
.sv-row::before{content:'';position:absolute;inset:0 -14px;border-radius:28px;z-index:0;
  background:linear-gradient(100deg,#0C0C0C 0%,#1a1030 60%,#2a0f1c 100%);
  transform:scaleY(.6);opacity:0;transition:transform .6s cubic-bezier(.2,.8,.2,1),opacity .5s;}
.sv-row:hover::before{transform:scaleY(1);opacity:1;}
.sv-grad{background:linear-gradient(100deg,#8a3dff,#ff2a3d);-webkit-background-clip:text;background-clip:text;color:transparent;}
`;

const SERVICES = [
  {
    icon: Code2,
    name: 'Front-end Development',
    tag: 'Interfaces',
    description:
      'Fast, responsive and pixel-sharp interfaces built with React and TypeScript. Smooth animations, clean component architecture and a UI that feels great on every screen.',
    tech: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Vite'],
  },
  {
    icon: Database,
    name: 'Back-end & APIs',
    tag: 'Logic & data',
    description:
      'Solid, secure and well-documented back-ends with Django and FastAPI. REST APIs, authentication, databases, background jobs and integrations that scale with your product.',
    tech: ['Django', 'Django REST', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker'],
  },
  {
    icon: Rocket,
    name: 'Deploy & Maintain',
    tag: 'Go live',
    description:
      'From the server to the domain: deployment, CI/CD, performance tuning and ongoing improvements, so your product stays online, fast and up to date.',
    tech: ['Linux', 'Nginx', 'CI/CD', 'Git', 'Monitoring', 'SEO & Speed'],
  },
];

const MARQUEE = [
  'React', 'TypeScript', 'Django', 'FastAPI', 'PostgreSQL', 'Tailwind', 'Redis', 'Docker', 'REST API', 'Next.js', 'Celery', 'Git',
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <style>{STYLE}</style>

      <FadeIn y={40}>
        <div className="mb-14 text-center sm:mb-20 md:mb-24">
          <p className="mb-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#0C0C0C]/60">
            <span className="h-px w-10 bg-[#0C0C0C]/40" />
            02 — What I do
            <span
              aria-hidden
              className="h-1.5 w-1.5 rounded-full bg-[#ff2a3d] shadow-[0_0_12px_#ff2a3d]"
              style={{ animation: 'sv-pulse 2s ease-in-out infinite' }}
            />
          </p>
          <h2
            className="font-black uppercase leading-none tracking-tight text-[#0C0C0C]"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Services
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-[#0C0C0C]/60 sm:text-lg">
            Pick one piece or hand me the whole product. Either way you get clean code and a result you can ship.
          </p>
        </div>
      </FadeIn>

      {/* discipline rows */}
      <ul className="mx-auto max-w-5xl">
        {SERVICES.map((s, i) => (
          <FadeIn as="li" key={s.name} delay={i * 0.1} className="list-none">
            <article
              className="sv-row group relative flex items-start gap-5 px-1 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12"
              style={{
                borderTop: '1px solid rgba(12,12,12,.15)',
                borderBottom: i === SERVICES.length - 1 ? '1px solid rgba(12,12,12,.15)' : undefined,
              }}
            >
              <span
                className="relative z-10 shrink-0 font-black leading-none text-[#0C0C0C] transition-all duration-500 ease-out group-hover:translate-x-2 group-hover:text-white"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="relative z-10 flex min-w-0 flex-1 flex-col gap-3 pt-1 sm:gap-4 md:pt-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="mb-1 block text-[10px] font-medium uppercase tracking-[0.3em] text-[#0C0C0C]/45 transition-colors duration-500 group-hover:text-white/60">
                      {s.tag}
                    </span>
                    <h3
                      className="font-semibold uppercase text-[#0C0C0C] transition-colors duration-500 group-hover:text-white"
                      style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.2rem)' }}
                    >
                      {s.name}
                    </h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#0C0C0C]/20 text-[#0C0C0C] transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-white group-hover:text-[#0C0C0C] md:h-14 md:w-14">
                    <ArrowUpRight aria-hidden size={22} />
                  </span>
                </div>

                <p
                  className="max-w-2xl font-light leading-relaxed text-[#0C0C0C]/65 transition-colors duration-500 group-hover:text-white/75"
                  style={{ fontSize: 'clamp(.9rem, 1.5vw, 1.2rem)' }}
                >
                  {s.description}
                </p>

                <ul className="mt-1 flex flex-wrap gap-2">
                  {s.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-[#0C0C0C]/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#0C0C0C]/70 transition-colors duration-500 group-hover:border-white/25 group-hover:text-white/85"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </FadeIn>
        ))}
      </ul>

      {/* full-stack feature card */}
      <FadeIn y={40} className="mx-auto mt-16 max-w-5xl sm:mt-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0C0C0C] p-7 text-white sm:rounded-[2.5rem] sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-70 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(138,61,255,.55), transparent 70%)' }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full opacity-60 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(255,42,61,.45), transparent 70%)' }}
          />

          <div className="relative grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-white/80">
                <Layers size={13} /> Most popular
              </span>
              <h3
                className="mt-6 font-black uppercase leading-[.95] tracking-tight"
                style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }}
              >
                Full-stack <span className="sv-grad">product</span>
              </h3>
              <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-white/70 sm:text-lg">
                A complete project, from the first idea to a live product: design handoff, React front-end, Django or
                FastAPI back-end, database, deployment. One person, one vision, no gaps between teams.
                <br />
                <span className="text-white">Anything your project needs, I take it on.</span>
              </p>
              <a
                href="#contact"
                data-cursor
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#0C0C0C] transition-transform duration-500 hover:-translate-y-0.5"
              >
                Start your project
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            <ol className="relative space-y-3">
              {['Plan & architecture', 'UI & front-end (React)', 'API & database (Django / FastAPI)', 'Testing & deployment', 'Launch & support'].map(
                (step, i) => (
                  <li
                    key={step}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-3.5 backdrop-blur-md"
                  >
                    <span className="sv-grad text-lg font-black">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-sm text-white/85">{step}</span>
                  </li>
                ),
              )}
            </ol>
          </div>
        </div>
      </FadeIn>

      {/* tech marquee */}
      <div
        aria-hidden
        className="mx-auto mt-16 max-w-[1500px] overflow-hidden sm:mt-20"
        style={{
          maskImage: 'linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)',
          WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)',
        }}
      >
        <div className="flex w-max gap-10 whitespace-nowrap" style={{ animation: 'sv-marquee 32s linear infinite' }}>
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-10 text-3xl font-black uppercase tracking-tight text-[#0C0C0C]/15 sm:text-5xl"
            >
              {t}
              <span className="h-2 w-2 rounded-full bg-[#ff2a3d]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
