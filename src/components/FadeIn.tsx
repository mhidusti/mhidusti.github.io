import { motion, useReducedMotion } from 'framer-motion';
import type { CSSProperties, ComponentType, ElementType, ReactNode } from 'react';
import { EASE } from '../lib/motion';

interface FadeInProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  /** element type to render (div by default) */
  as?: ElementType;
}

// motion.create() must not run on every render (it would remount the children),
// so the generated components are cached per element type.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const cache = new Map<ElementType, ComponentType<any>>();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getMotion(tag: ElementType): ComponentType<any> {
  let comp = cache.get(tag);
  if (!comp) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    comp = motion.create(tag as any) as ComponentType<any>;
    cache.set(tag, comp);
  }
  return comp;
}

/** fade + slide when the element enters the viewport (IntersectionObserver under the hood) */
export default function FadeIn({
  children,
  className,
  style,
  delay = 0,
  duration = 0.9,
  x = 0,
  y = 40,
  as = 'div',
}: FadeInProps) {
  const reduce = useReducedMotion();
  const Comp = getMotion(as);

  return (
    <Comp
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px', amount: 0 }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}
