import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  CAPABILITIES,
  TECH_MARQUEE_ROW_1,
  TECH_MARQUEE_ROW_2,
  type MarqueeTechItem,
} from '../data/portfolio';
import { FadeIn } from './FadeIn';
import { TechIcon } from './TechIcons';

function TechMarqueeCard({ tech }: { tech: MarqueeTechItem }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderColor: isHovered ? tech.borderHoverColor : 'rgba(215, 226, 234, 0.14)',
        boxShadow: isHovered ? `0 10px 32px -12px ${tech.glowColor}` : 'none',
      }}
      className="w-[280px] sm:w-[360px] md:w-[420px] h-[220px] sm:h-[250px] md:h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#111113] border p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 select-none"
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-[#D7E2EA]/12 bg-[#0C0C0C] flex items-center justify-center relative"
          style={{
            boxShadow: `0 0 22px ${tech.glowColor}`,
          }}
        >
          <TechIcon iconKey={tech.iconKey} color={tech.accentColor} className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        <span className="text-xl sm:text-2xl font-black tabular-nums text-[#D7E2EA]/25 leading-none">
          {tech.number}
        </span>
      </div>

      <div>
        <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#D7E2EA] leading-tight">
          {tech.name}
        </h3>
      </div>

      <div className="pt-3 border-t border-[#D7E2EA]/10 flex items-center justify-between text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/55 gap-2">
        <span className="truncate">{tech.category}</span>
        <span
          className="w-1.5 h-1.5 rounded-full opacity-75 shrink-0"
          style={{ backgroundColor: tech.accentColor }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const swipe1Ref = useRef(0);
  const swipe2Ref = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const row1 = row1Ref.current;
    const row2 = row2Ref.current;
    if (!row1 || !row2) return;

    let rafId = 0;

    const applyRowTransform = (
      rowEl: HTMLDivElement,
      baseX: number,
      swipeRef: { current: number }
    ) => {
      let x = baseX + swipeRef.current;
      // Only apply seamless wrap when user actively swipes horizontally
      if (swipeRef.current !== 0) {
        const cycleWidth = rowEl.scrollWidth / 3;
        if (cycleWidth > 0) {
          while (x > 0) {
            swipeRef.current -= cycleWidth;
            x -= cycleWidth;
          }
          while (x < -cycleWidth * 2) {
            swipeRef.current += cycleWidth;
            x += cycleWidth;
          }
        }
      }
      rowEl.style.transform = `translate3d(${x}px, 0, 0)`;
    };

    const updateTransforms = () => {
      const section = sectionRef.current;
      if (!section) return;

      const base = prefersReducedMotion
        ? 0
        : (window.scrollY - section.offsetTop + window.innerHeight) * 0.3 - 200;

      applyRowTransform(row1, base, swipe1Ref);
      applyRowTransform(row2, -base, swipe2Ref);
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTransforms);
    };

    const attachRowSwipe = (rowEl: HTMLDivElement, swipeRef: { current: number }) => {
      let startX = 0;
      let startY = 0;
      let startSwipe = 0;
      let axis: 'undecided' | 'x' | 'y' = 'undecided';

      const onTouchStart = (e: TouchEvent) => {
        const touch = e.touches[0];
        if (!touch) return;
        startX = touch.clientX;
        startY = touch.clientY;
        startSwipe = swipeRef.current;
        axis = 'undecided';
      };

      const onTouchMove = (e: TouchEvent) => {
        const touch = e.touches[0];
        if (!touch) return;
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;

        if (axis === 'undecided') {
          if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
          axis = Math.abs(dx) > Math.abs(dy) * 1.25 ? 'x' : 'y';
        }

        if (axis !== 'x') return;
        swipeRef.current = startSwipe + dx;
        scheduleUpdate();
      };

      rowEl.addEventListener('touchstart', onTouchStart, { passive: true });
      rowEl.addEventListener('touchmove', onTouchMove, { passive: true });

      return () => {
        rowEl.removeEventListener('touchstart', onTouchStart);
        rowEl.removeEventListener('touchmove', onTouchMove);
      };
    };

    updateTransforms();

    if (!prefersReducedMotion) {
      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('resize', scheduleUpdate, { passive: true });
    }

    const detachRow1 = attachRowSwipe(row1, swipe1Ref);
    const detachRow2 = attachRowSwipe(row2, swipe2Ref);

    return () => {
      cancelAnimationFrame(rafId);
      if (!prefersReducedMotion) {
        window.removeEventListener('scroll', scheduleUpdate);
        window.removeEventListener('resize', scheduleUpdate);
      }
      detachRow1();
      detachRow2();
    };
  }, [prefersReducedMotion]);

  const row1Items = [...TECH_MARQUEE_ROW_1, ...TECH_MARQUEE_ROW_1, ...TECH_MARQUEE_ROW_1];
  const row2Items = [...TECH_MARQUEE_ROW_2, ...TECH_MARQUEE_ROW_2, ...TECH_MARQUEE_ROW_2];

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      aria-label="Tech Stack and Engineering Capabilities"
      className="bg-[#0C0C0C] border-t border-[#D7E2EA]/15 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-24 overflow-hidden"
    >
      <div className="px-5 sm:px-8 md:px-10 mb-12 sm:mb-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 11vw, 144px)' }}
          >
            Tech Stack
          </h2>
        </FadeIn>
      </div>

      <div className="flex flex-col gap-3" style={{ touchAction: 'pan-y' }}>
        <div
          ref={row1Ref}
          className="flex gap-3 w-max"
          style={{
            transform: 'translate3d(-200px, 0, 0)',
            willChange: 'transform',
          }}
        >
          {row1Items.map((tech, index) => (
            <TechMarqueeCard key={`row1-${tech.number}-${index}`} tech={tech} />
          ))}
        </div>

        <div
          ref={row2Ref}
          className="flex gap-3 w-max"
          style={{
            transform: 'translate3d(200px, 0, 0)',
            willChange: 'transform',
          }}
        >
          {row2Items.map((tech, index) => (
            <TechMarqueeCard key={`row2-${tech.number}-${index}`} tech={tech} />
          ))}
        </div>
      </div>

      <div id="capabilities" className="px-5 sm:px-8 md:px-10 pt-20 sm:pt-24">
        <div className="max-w-5xl mx-auto">
          {CAPABILITIES.map((group, index) => (
            <FadeIn key={group.number} delay={index * 0.05} y={20}>
              <div
                className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-10 md:gap-14 py-6 sm:py-7 border-b border-[#D7E2EA]/15"
                style={{
                  borderTop: index === 0 ? '1px solid rgba(215, 226, 234, 0.15)' : undefined,
                }}
              >
                <span
                  className="font-black text-[#D7E2EA]/35 leading-none tabular-nums shrink-0"
                  style={{ fontSize: 'clamp(2rem, 5.5vw, 72px)' }}
                >
                  {group.number}
                </span>

                <div className="flex flex-col gap-1">
                  <h3
                    className="font-medium uppercase text-[#D7E2EA] tracking-wide"
                    style={{ fontSize: 'clamp(1rem, 1.9vw, 1.55rem)' }}
                  >
                    {group.category}
                  </h3>
                  <p
                    className="font-light text-[#D7E2EA]/70 leading-relaxed"
                    style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}
                  >
                    {group.skills.join(' · ')}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
