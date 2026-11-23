import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT, SITE } from '../data/content';
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';
import { PrimaryButton } from '../components/Buttons';

/** placeholder contact block + footer */
export default function ContactSection() {
  const socials = [
    { label: 'GitHub', href: SITE.links.github, Icon: Github },
    { label: 'LinkedIn', href: SITE.links.linkedin, Icon: Linkedin },
    { label: 'Email', href: SITE.links.email, Icon: Mail },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-ink px-6 pb-10 pt-28 md:pt-40 lg:px-10 xl:px-16">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[900px] max-w-full -translate-x-1/2 translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,42,61,0.28),rgba(138,61,255,0.22)_45%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <SectionHeading eyebrow={CONTACT.eyebrow} title={CONTACT.title} />
        <FadeIn delay={0.2} y={20}>
          <p className="mt-6 max-w-md text-white/60">{CONTACT.text}</p>
        </FadeIn>
        <FadeIn delay={0.3} y={20} className="mt-9">
          <PrimaryButton href={SITE.links.email} label={CONTACT.cta} />
        </FadeIn>

        <div className="mt-28 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <span>
            © {SITE.year} {SITE.fullName}
          </span>
          <div className="flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                data-cursor
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:text-white"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
          <a href="#home" data-cursor className="transition-colors hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}
