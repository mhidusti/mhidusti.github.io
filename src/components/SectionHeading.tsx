import FadeIn from './FadeIn';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  className?: string;
}

export default function SectionHeading({ eyebrow, title, className = '' }: SectionHeadingProps) {
  return (
    <div className={className}>
      <FadeIn y={20}>
        <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-white/60">
          <span aria-hidden className="h-px w-8 bg-[linear-gradient(90deg,#ff2a3d,#8a3dff)]" />
          {eyebrow}
        </p>
      </FadeIn>
      <FadeIn delay={0.1}>
        <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-white sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </FadeIn>
    </div>
  );
}
