import { SKILLS_SECTION, SKILL_GROUPS, SKILL_ICONS } from '../data/content';
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';

/** glass cards, one per category – each card fades + slides up when it enters the viewport */
export default function SkillsSection() {
  return (
    <section id="skills" className="relative bg-ink px-6 py-28 md:py-40 lg:px-10 xl:px-16">
      {/* soft red / violet light behind the cards */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-[420px] max-w-[900px] bg-[radial-gradient(ellipse_at_center,rgba(138,61,255,0.18),rgba(255,42,61,0.08)_45%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <SectionHeading eyebrow={SKILLS_SECTION.eyebrow} title={SKILLS_SECTION.title} />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, i) => (
            <FadeIn key={group.title} delay={(i % 2) * 0.1} y={48}>
              <article className="group glass relative h-full overflow-hidden rounded-[28px] p-7 md:p-9">
                {/* hover glow */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -inset-px rounded-[28px] bg-[radial-gradient(500px_circle_at_15%_0%,rgba(255,42,61,0.2),rgba(138,61,255,0.16)_45%,transparent_70%)] opacity-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                />
                <div className="relative">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold text-white">{group.title}</h3>
                    <span className="font-display text-sm text-white/30">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="mt-2 text-sm text-white/55">{group.hint}</p>

                  <ul className="mt-7 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] py-1.5 pl-1.5 pr-4 text-sm text-white/80 transition-colors duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
                      >
                        {SKILL_ICONS[item] ? (
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90">
                            <img src={`/assets/img/icons/${SKILL_ICONS[item]}`} alt="" className="h-4 w-4 object-contain" loading="lazy" />
                          </span>
                        ) : (
                          <span aria-hidden className="ml-2.5" />
                        )}
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
