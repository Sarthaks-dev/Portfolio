import type { ComponentType, ReactNode } from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';

type SupportedTag = 'div' | 'section' | 'header' | 'h1' | 'h2' | 'p' | 'article' | 'span';

const MOTION_ELEMENTS: Record<SupportedTag, ComponentType<HTMLMotionProps<'div'>>> = {
  div: motion.create('div') as ComponentType<HTMLMotionProps<'div'>>,
  section: motion.create('section') as ComponentType<HTMLMotionProps<'div'>>,
  header: motion.create('header') as ComponentType<HTMLMotionProps<'div'>>,
  h1: motion.create('h1') as ComponentType<HTMLMotionProps<'div'>>,
  h2: motion.create('h2') as ComponentType<HTMLMotionProps<'div'>>,
  p: motion.create('p') as ComponentType<HTMLMotionProps<'div'>>,
  article: motion.create('article') as ComponentType<HTMLMotionProps<'div'>>,
  span: motion.create('span') as ComponentType<HTMLMotionProps<'div'>>,
};

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: SupportedTag;
  className?: string;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = MOTION_ELEMENTS[as];

  if (prefersReducedMotion) {
    return <Component className={className}>{children}</Component>;
  }

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
