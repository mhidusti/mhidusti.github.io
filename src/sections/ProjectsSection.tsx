import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, PROJECTS_SECTION } from '../data/content';
import FadeIn from '../components/FadeIn';

type Project = (typeof PROJECTS)[number];

/** hover = the preview video plays (it is only downloaded on the first hover) */
function Media({ project }: { project: Project }) {
  const vRef = useRef<HTMLVideoElement>(null);
  return (
    <div
      data-cursor
      className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] border border-white/10 bg-black sm:rounded-[36px] lg:rounded-[44px]"
      onPointerEnter={() => {
        const v = vRef.current;
        if (!v) return;
        v.preload = 'auto';
        v.play().catch(() => undefined);
      }}
      onPointerLeave={() => vRef.current?.pause()}
    >
      <img src={project.image} alt={project.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <video
        ref={vRef}
        muted
        loop
        playsInline
        preload="none"
        poster={project.image}
        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 [.group:hover_&]:opacity-100"
      >
        <source src={project.video} type="video/mp4" />
      </video>
    </div>
  );
}

function Card({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const range: [number, number] = [index / total, 1];
  const scale = useTransform(progress, range, reduce ? [1, 1] : [1, targetScale]);

  return (
    <div className="sticky top-24 flex h-[92vh] min-h-[560px] items-start md:top-28">
      <motion.article
        style={{ scale, top: index * 28, transformOrigin: 'top center' }}
        className="group relative w-full rounded-[34px] border-2 border-[#D7E2EA]/70 bg-[#0C0C0C] p-4 sm:rounded-[44px] sm:p-6 lg:rounded-[56px] lg:p-8"
      >
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <div className="flex flex-col justify-between gap-6 lg:py-2 lg:pl-2">
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-display font-black leading-none text-white/15" style={{ fontSize: 'clamp(3rem, 8vw, 120px)' }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="mt-2 rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white/60">
                  {project.category}
                </span>
              </div>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-white md:text-4xl">{project.name}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60 md:text-base">{project.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <li key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={project.href}
              data-cursor
              className="group/btn inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-7 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-300 hover:bg-[#D7E2EA]/10 sm:px-9 sm:text-sm"
            >
              Live Project
              <ArrowUpRight size={16} className="transition-transform duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>
          </div>

          <Media project={project} />
        </div>
      </motion.article>
    </div>
  );
}

/** sticky stacking cards: each card scales down a little while the next one slides over it */
export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-ink px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-28"
    >
      <FadeIn y={40}>
        <h2
          className="mb-14 bg-[linear-gradient(180deg,#8a919a_0%,#e8edf2_100%)] bg-clip-text text-center font-display font-black uppercase leading-none tracking-tight text-transparent sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)', WebkitTextFillColor: 'transparent' }}
        >
          {PROJECTS_SECTION.title}
        </h2>
      </FadeIn>

      <div ref={container} className="mx-auto max-w-[1400px]">
        {PROJECTS.map((p, i) => (
          <Card key={p.name} project={p} index={i} total={PROJECTS.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
