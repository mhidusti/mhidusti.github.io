import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { ArrowUpRight, Compass, PenTool, Code2, ShieldCheck, Rocket } from 'lucide-react';
import FadeIn from '../components/FadeIn';

/* ────────────────────────────────────────────────────────────────
   Process – "How I work". NOT about projects.
   A scroll-driven timeline: a glowing line fills as you scroll and
   each step lights up when the line reaches it. Steps alternate
   left / right on desktop, stack on the left on mobile.
   Self-contained (no data import). Drop-in replacement for the old
   ProjectsSection file: use <ProcessSection /> in its place.
   ──────────────────────────────────────────────────────────────── */

const STYLE = `
.pc-glow{background:
  radial-gradient(560px 380px at 80% 8%, rgba(138,61,255,.2), transparent 70%),
  radial-gradient(520px 360px at 8% 60%, rgba(255,42,61,.11), transparent 70%);}
.pc-line{background:linear-gradient(180deg,#8a3dff,#ff2a3d);box-shadow:0 0 18px rgba(138,61,255,.7);}
.pc-glass{background:rgba(255,255,255,.05);backdrop-filter:blur(18px) saturate(1.3);
  -webkit-backdrop-filter:blur(18px) saturate(1.3);border:1px solid rgba(255,255,255,.12);
  box-shadow:0 24px 60px -28px rgba(0,0,0,.8), inset 0 1px 0 rgba(255,255,255,.1);}
.pc-grad{background:linear-gradient(100deg,#8a3dff,#ff2a3d);-webkit-background-clip:text;background-clip:text;color:transparent;}
`;

const STEPS = [
  {
    icon: Compass,
    title: 'Discover',
    text: 'We talk about the idea, the users and the goals. I turn it into a clear scope, so nobody builds the wrong thing.',
    out: ['Scope', 'Tech choice', 'Timeline'],
  },
  {
    icon: PenTool,
    title: 'Plan & design',
    text: 'Page structure, data model and API are planned first. Then the interface is shaped to feel clean, fast and on brand.',
    out: ['Architecture', 'UI direction', 'API design'],
  },
  {
    icon: Code2,
    title: 'Build',
    text: 'React on the front, Django or FastAPI on the back. Small steps, regular demos, clean and readable code.',
    out: ['React UI', 'Django / FastAPI', 'Database'],
  },
  {
    icon: ShieldCheck,
    title: 'Test & polish',
    text: 'Edge cases, speed, responsiveness and security get checked before anyone else sees it. Details matter here.',
    out: ['Testing', 'Performance', 'Security'],
  },
  {
    icon: Rocket,
    title: 'Launch & support',
    text: 'Deployment, domain, monitoring and handover. I stay around afterwards for fixes and the next improvements.',
    out: ['Deployment', 'Docs', 'Ongoing help'],
  },
];

function Step({
  step,
  index,
  progress,
}: {
  step: (typeof STEPS)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / STEPS.length;
  const lit = useTransform(progress, [Math.max(0, start - 0.1), start + 0.04], [0.28, 1]);
  const shift = useTransform(progress, [Math.max(0, start - 0.1), start + 0.04], [18, 0]);
  const right = index % 2 === 1;
  const Icon = step.icon;

  return (
    <li className="relative grid grid-cols-[2.75rem_1fr] gap-5 pb-12 last:pb-0 md:grid-cols-[1fr_4rem_1fr] md:gap-0 md:pb-20">
      {/* node */}
      <div className="relative z-10 flex justify-center md:order-2">
        <motion.span
          style={{ opacity: lit }}
          className="pc-glass flex h-11 w-11 items-center justify-center rounded-full text-white md:h-14 md:w-14"
        >
          <Icon size={20} />
        </motion.span>
      </div>

      {/* card */}
      <motion.div
        style={{ opacity: lit, y: shift }}
        className={`${right ? 'md:order-3 md:pl-6' : 'md:order-1 md:pr-6'} min-w-0`}
      >
        <div className="pc-glass rounded-[28px] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="pc-grad font-display text-5xl font-black leading-none sm:text-6xl">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-white/45">Step</span>
          </div>
          <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">{step.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">{step.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {step.out.map((o) => (
              <li key={o} className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/75">
                {o}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* empty opposite column keeps the zig-zag on desktop */}
      <div aria-hidden className={`hidden md:block ${right ? 'md:order-1' : 'md:order-3'}`} />
    </li>
  );
}

export default function ProcessSection() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const progress = reduce ? scrollYProgress : smooth;
  const fill = useTransform(progress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="process"
      className="relative z-10 -mt-10 overflow-hidden rounded-t-[40px] bg-ink px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pb-32 md:pt-28"
    >
      <style>{STYLE}</style>
      <div aria-hidden className="pc-glow pointer-events-none absolute inset-0" />

      <FadeIn y={40}>
        <div className="relative mb-16 text-center sm:mb-20 md:mb-28">
          <p className="mb-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-white/60">
            <span className="h-px w-10 bg-white/40" />
            03 — How I work
            <span className="h-px w-10 bg-white/40" />
          </p>
          <h2
            className="bg-[linear-gradient(180deg,#8a919a_0%,#e8edf2_100%)] bg-clip-text font-display font-black uppercase leading-none tracking-tight text-transparent"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)', WebkitTextFillColor: 'transparent' }}
          >
            Process
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-white/60 sm:text-lg">
            Five clear steps from a rough idea to a product that is live, fast and looked after.
          </p>
        </div>
      </FadeIn>

      <div className="relative mx-auto max-w-5xl">
        {/* spine */}
        <div
          aria-hidden
          className="absolute bottom-0 left-[1.375rem] top-0 w-px bg-white/12 md:left-1/2 md:-translate-x-1/2"
        >
          <motion.div className="pc-line w-px origin-top" style={{ height: fill }} />
        </div>

        <ol ref={ref} className="relative">
          {STEPS.map((s, i) => (
            <Step key={s.title} step={s} index={i} progress={progress} />
          ))}
        </ol>
      </div>

      <FadeIn y={30} className="relative mx-auto mt-20 flex max-w-5xl flex-col items-center gap-6 text-center">
        <p className="font-display text-2xl font-semibold text-white sm:text-4xl">
          Got an idea? <span className="pc-grad">Let&apos;s run it through the steps.</span>
        </p>
        <a
          href="#contact"
          data-cursor
          className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-medium text-ink transition-transform duration-500 hover:-translate-y-0.5"
        >
          Start a project
          <ArrowUpRight
            size={16}
            className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </FadeIn>
    </section>
  );
}
