import { MARQUEE_ITEMS } from '../data/content';

/**
 * Infinite skill ticker (right → left). The list is rendered twice and the track
 * moves by -50 %, so the loop is seamless. Pauses on hover. CSS-only (transform).
 */
export default function MarqueeSection() {
  return (
    <section
      aria-label="Technologies"
      className="relative overflow-hidden border-y border-white/10 bg-ink py-6 md:py-9"
    >
      <div className="[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex w-max animate-marquee will-change-transform">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {MARQUEE_ITEMS.map((item) => (
                <li key={item} className="flex items-center">
                  <span className="whitespace-nowrap px-6 font-display text-xl font-semibold text-white/80 transition-colors duration-300 hover:text-white md:px-10 md:text-3xl">
                    {item}
                  </span>
                  <span aria-hidden className="text-grad text-lg md:text-2xl">
                    ✦
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
