import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span aria-hidden="true" className="opacity-0 select-none">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  if (prefersReducedMotion) {
    return (
      <p ref={paragraphRef} className={className} style={style}>
        {text}
      </p>
    );
  }

  const totalChars = text.length;
  const words = text.split(' ');
  let globalIndex = 0;

  return (
    <p ref={paragraphRef} className={className} style={style} aria-label={text}>
      {words.map((word, wordIdx) => {
        const wordStart = globalIndex;
        globalIndex += word.length + 1;

        return (
          <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap">
            {word.split('').map((char, charIdx) => {
              const charPos = wordStart + charIdx;
              const start = charPos / totalChars;
              const end = (charPos + 1) / totalChars;
              return (
                <AnimatedChar
                  key={`${charPos}-${char}`}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
            {wordIdx < words.length - 1 ? <span>&nbsp;</span> : null}
          </span>
        );
      })}
    </p>
  );
}
