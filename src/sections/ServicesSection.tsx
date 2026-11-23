import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import FadeIn from '../components/FadeIn';

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <ul className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn as="li" key={service.name} delay={i * 0.1} className="list-none">
            <article
              className="group relative flex items-start gap-5 py-8 transition-colors duration-500 sm:gap-8 sm:py-10 md:gap-12 md:py-12"
              style={{
                borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                borderBottom: i === SERVICES.length - 1 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
              }}
            >
              {/* hover wash */}
              <span
                aria-hidden
                className="absolute inset-y-0 -inset-x-3 z-0 origin-left scale-x-0 rounded-2xl bg-[#0C0C0C]/[0.04] transition-transform duration-500 ease-out group-hover:scale-x-100"
              />

              <span
                className="relative shrink-0 font-black leading-none text-[#0C0C0C] transition-transform duration-500 ease-out group-hover:translate-x-2"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="relative flex min-w-0 flex-1 flex-col gap-3 pt-1 sm:gap-4 md:pt-3">
                <div className="flex items-center justify-between gap-4">
                  <h3
                    className="font-medium uppercase text-[#0C0C0C]"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.name}
                  </h3>
                  <ArrowUpRight
                    aria-hidden
                    className="shrink-0 -translate-x-2 translate-y-2 text-[#0C0C0C] opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                    size={28}
                  />
                </div>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </ul>
    </section>
  );
}
