import { ArrowUpRight, Download } from 'lucide-react';
import Magnet from './Magnet';

const EASE_CLASS = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

interface PrimaryButtonProps {
  href: string;
  label: string;
  className?: string;
}

/**
 * Main CTA: magnetic, the arrow swaps on hover and a gradient wipes in from the left.
 */
export function PrimaryButton({ href, label, className = '' }: PrimaryButtonProps) {
  return (
    <Magnet padding={90} strength={3} className={`inline-block ${className}`}>
      <a
        href={href}
        data-cursor
        className="group glass relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-[13px] font-medium text-white sm:px-7"
      >
        <span
          aria-hidden
          className={`absolute inset-0 origin-left scale-x-0 bg-[linear-gradient(110deg,#ff2a3d,#8a3dff)] transition-transform duration-500 ${EASE_CLASS} group-hover:scale-x-100`}
        />
        <span className="relative">{label}</span>
        <span className="relative block h-4 w-4 overflow-hidden">
          <ArrowUpRight
            size={16}
            className={`absolute inset-0 transition-transform duration-500 ${EASE_CLASS} group-hover:-translate-y-full group-hover:translate-x-full`}
          />
          <ArrowUpRight
            size={16}
            className={`absolute inset-0 -translate-x-full translate-y-full transition-transform duration-500 ${EASE_CLASS} group-hover:translate-x-0 group-hover:translate-y-0`}
          />
        </span>
      </a>
    </Magnet>
  );
}

/** Round glass button with a tooltip and an outer ring that grows + fades on hover */
export function DownloadButton({ href, tooltip }: { href: string; tooltip: string }) {
  return (
    <a
      href={href}
      download
      aria-label={tooltip}
      data-cursor
      className="group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full glass text-white"
    >
      <span
        aria-hidden
        className={`absolute inset-0 rounded-full border border-white/60 transition-all duration-700 ${EASE_CLASS} group-hover:scale-[1.7] group-hover:opacity-0`}
      />
      <Download
        size={17}
        className={`transition-transform duration-500 ${EASE_CLASS} group-hover:translate-y-0.5`}
      />
      <span
        role="tooltip"
        className={`pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full glass px-3.5 py-1.5 text-xs font-medium text-white opacity-0 transition-all duration-300 ${EASE_CLASS} group-hover:translate-y-0 group-hover:opacity-100`}
      >
        {tooltip}
      </span>
    </a>
  );
}

/** Small glass pill button (navbar "Contact ↗") */
export function GlassButton({ href, label, className = '' }: PrimaryButtonProps) {
  return (
    <a
      href={href}
      data-cursor
      className={`group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-white/25 px-4 py-2 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-white/10 ${className}`}
    >
      {label}
      <ArrowUpRight
        size={14}
        className={`transition-transform duration-500 ${EASE_CLASS} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
      />
    </a>
  );
}
