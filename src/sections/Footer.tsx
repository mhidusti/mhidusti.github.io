import { SITE } from '../data/content';
import FadeIn from '../components/FadeIn';
import { ContactButton } from '../components/Buttons';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0C0C0C] px-5 pb-10 pt-24 sm:px-8 md:px-10 md:pt-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[60vmin] w-[90vmin] -translate-x-1/2 translate-y-1/2 rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.45), rgba(118,33,176,0.2) 50%, transparent 70%)' }}
      />

      <div className="relative flex flex-col items-center gap-10 text-center">
        <FadeIn y={40}>
          <h2
            className="hero-heading font-black uppercase leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 9vw, 130px)' }}
          >
            Let’s build
            <br />
            something bold
          </h2>
        </FadeIn>

        <FadeIn y={30} delay={0.1}>
          <ContactButton href={`mailto:${SITE.email}`} />
        </FadeIn>

        <FadeIn y={20} delay={0.2}>
          <a
            href={`mailto:${SITE.email}`}
            className="text-sm font-light uppercase tracking-widest text-[#D7E2EA]/70 transition-opacity hover:opacity-70"
          >
            {SITE.email}
          </a>
        </FadeIn>
      </div>

      <div className="relative mt-20 flex items-center justify-between border-t border-white/10 pt-6 text-xs font-light uppercase tracking-widest text-[#D7E2EA]/50">
        <span>© {SITE.year} {SITE.name}</span>
        <a href="#top" className="transition-opacity hover:opacity-70">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
