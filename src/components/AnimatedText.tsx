import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

interface CharProps {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function Char({ char, index, total, progress }: CharProps) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      {/* invisible placeholder keeps the layout stable */}
      <span className="opacity-0" aria-hidden>
        {char}
      </span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }} aria-hidden>
        {char}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const total = text.length;
  let cursor = 0;

  return (
    <p ref={ref} className={className} aria-label={text} style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}>
      {words.map((word, wi) => {
        const wordStart = cursor;
        cursor += word.length + 1; // +1 for the space
        return (
          <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
            {word.split('').map((char, ci) => (
              <Char
                key={ci}
                char={char}
                index={wordStart + ci}
                total={total}
                progress={scrollYProgress}
              />
            ))}
            {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        );
      })}
    </p>
  );
}
