import { useEffect, useRef, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

export function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
}: MagnetProps) {
  const magnetRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const inner = innerRef.current;
    const outer = magnetRef.current;
    if (!inner || !outer) return;

    const resetPosition = () => {
      inner.style.transition = inactiveTransition;
      inner.style.transform = 'translate3d(0px, 0px, 0)';
    };

    if (prefersReducedMotion) {
      resetPosition();
      return;
    }

    const supportsFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let rafId = 0;

    if (supportsFinePointer) {
      const handleMouseMove = (e: MouseEvent) => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = outer.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;

          const distX = Math.abs(e.clientX - centerX);
          const distY = Math.abs(e.clientY - centerY);

          if (distX < rect.width / 2 + padding && distY < rect.height / 2 + padding) {
            const offsetX = (e.clientX - centerX) / strength;
            const offsetY = (e.clientY - centerY) / strength;
            inner.style.transition = activeTransition;
            inner.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
          } else {
            resetPosition();
          }
        });
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }

    // Touch / coarse pointer devices: subtle restrained response without blocking vertical scroll
    const maxTouchOffset = 18;
    const touchStrength = Math.max(strength * 1.6, 4.5);

    const applyTouchPoint = (clientX: number, clientY: number) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = outer.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const rawX = (clientX - centerX) / touchStrength;
        const rawY = (clientY - centerY) / touchStrength;
        const offsetX = Math.max(-maxTouchOffset, Math.min(maxTouchOffset, rawX));
        const offsetY = Math.max(-maxTouchOffset, Math.min(maxTouchOffset, rawY));

        inner.style.transition = activeTransition;
        inner.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
      });
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      applyTouchPoint(e.clientX, e.clientY);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      applyTouchPoint(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      applyTouchPoint(touch.clientX, touch.clientY);
    };

    const handleEnd = () => {
      cancelAnimationFrame(rafId);
      resetPosition();
    };

    outer.addEventListener('pointerdown', handlePointerDown, { passive: true });
    outer.addEventListener('pointermove', handlePointerMove, { passive: true });
    outer.addEventListener('pointerup', handleEnd, { passive: true });
    outer.addEventListener('pointercancel', handleEnd, { passive: true });
    outer.addEventListener('pointerleave', handleEnd, { passive: true });
    outer.addEventListener('touchmove', handleTouchMove, { passive: true });
    outer.addEventListener('touchend', handleEnd, { passive: true });
    outer.addEventListener('touchcancel', handleEnd, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      outer.removeEventListener('pointerdown', handlePointerDown);
      outer.removeEventListener('pointermove', handlePointerMove);
      outer.removeEventListener('pointerup', handleEnd);
      outer.removeEventListener('pointercancel', handleEnd);
      outer.removeEventListener('pointerleave', handleEnd);
      outer.removeEventListener('touchmove', handleTouchMove);
      outer.removeEventListener('touchend', handleEnd);
      outer.removeEventListener('touchcancel', handleEnd);
    };
  }, [padding, strength, activeTransition, inactiveTransition, prefersReducedMotion]);

  return (
    <div ref={magnetRef} className={className} style={{ touchAction: 'pan-y' }}>
      <div
        ref={innerRef}
        style={{
          transform: 'translate3d(0px, 0px, 0)',
          transition: inactiveTransition,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
