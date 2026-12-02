import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SELECTED_WORK } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface SelectedWorkSectionProps {
  onSelectWork: (index: number) => void;
}

export function SelectedWorkSection({ onSelectWork }: SelectedWorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const swipeOffsetRef = useRef(0);
  const didSwipeRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    let rafId = 0;

    const getScrollTranslateX = (): number => {
      if (prefersReducedMotion) return 0;
      const section = sectionRef.current;
      if (!section) return 0;

      const maxTravel = Math.max(0, track.scrollWidth - viewport.clientWidth);
      if (maxTravel <= 0) return 0;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startTop = Math.min(120, vh * 0.14);
      const endTop = -Math.max(260, rect.height * 0.58);
      const span = Math.max(1, startTop - endTop);
      const rawProgress = (startTop - rect.top) / span;
      const progress = Math.min(1, Math.max(0, rawProgress));
      return -(progress * maxTravel);
    };

    const updateOffset = () => {
      const maxTravel = Math.max(0, track.scrollWidth - viewport.clientWidth);
      if (maxTravel <= 0) {
        swipeOffsetRef.current = 0;
        track.style.transform = 'translate3d(0px, 0, 0)';
        return;
      }

      const baseTranslateX = getScrollTranslateX();
      const total = Math.min(0, Math.max(-maxTravel, baseTranslateX + swipeOffsetRef.current));
      swipeOffsetRef.current = total - baseTranslateX;
      track.style.transform = `translate3d(${total}px, 0, 0)`;
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    let startX = 0;
    let startY = 0;
    let startSwipe = 0;
    let axis: 'undecided' | 'x' | 'y' = 'undecided';

    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      startX = touch.clientX;
      startY = touch.clientY;
      startSwipe = swipeOffsetRef.current;
      axis = 'undecided';
      didSwipeRef.current = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (axis === 'undecided') {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        axis = Math.abs(dx) > Math.abs(dy) * 1.25 ? 'x' : 'y';
        if (axis === 'x') {
          didSwipeRef.current = true;
        }
      }

      if (axis !== 'x') return;
      swipeOffsetRef.current = startSwipe + dx;
      scheduleUpdate();
    };

    const onTouchEnd = () => {
      if (didSwipeRef.current) {
        window.setTimeout(() => {
          didSwipeRef.current = false;
        }, 80);
      }
    };

    updateOffset();

    if (!prefersReducedMotion) {
      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('resize', scheduleUpdate, { passive: true });
    }

    viewport.addEventListener('touchstart', onTouchStart, { passive: true });
    viewport.addEventListener('touchmove', onTouchMove, { passive: true });
    viewport.addEventListener('touchend', onTouchEnd, { passive: true });
    viewport.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (!prefersReducedMotion) {
        window.removeEventListener('scroll', scheduleUpdate);
        window.removeEventListener('resize', scheduleUpdate);
      }
      viewport.removeEventListener('touchstart', onTouchStart);
      viewport.removeEventListener('touchmove', onTouchMove);
      viewport.removeEventListener('touchend', onTouchEnd);
      viewport.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="Work"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20 md:pb-24 overflow-hidden"
    >
      <div className="px-5 sm:px-8 md:px-10 mb-6 sm:mb-8">
        <div className="flex items-center justify-between border-b border-[#D7E2EA]/15 pb-3 text-xs uppercase tracking-widest text-[#D7E2EA]/55 font-medium">
          <span>Work</span>
          <span className="tabular-nums">01 — 04</span>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="overflow-hidden"
        style={{ touchAction: 'pan-y' }}
      >
        <div
          ref={trackRef}
          className="flex items-stretch gap-4 sm:gap-5 w-max px-5 sm:px-8 md:px-10"
          style={{ willChange: 'transform' }}
        >
          {SELECTED_WORK.map((item, index) => {
            const primaryShot = item.screenshots[0];

            return (
              <button
                key={item.number}
                type="button"
                onClick={() => {
                  if (didSwipeRef.current) return;
                  onSelectWork(index);
                }}
                aria-label={`View details for ${item.name}`}
                className="group w-[290px] sm:w-[410px] md:w-[470px] shrink-0 text-left rounded-2xl bg-[#111113] border border-[#D7E2EA]/15 hover:border-[#D7E2EA]/40 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA] select-none"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <span className="block text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/55 font-medium truncate">
                      {item.category} · <span className="tabular-nums">{item.year}</span>
                    </span>
                    <h3 className="mt-1 text-lg sm:text-2xl font-black uppercase tracking-tight text-[#D7E2EA] leading-tight truncate">
                      {item.name}
                    </h3>
                  </div>

                  <span className="text-2xl sm:text-3xl font-black tabular-nums text-[#D7E2EA]/25 group-hover:text-[#D7E2EA]/45 leading-none shrink-0 transition-colors duration-200">
                    {item.number}
                  </span>
                </div>

                <div className="w-full aspect-[21/9] rounded-xl overflow-hidden border border-[#D7E2EA]/12 bg-[#0C0C0C]">
                  <ResilientImage
                    src={primaryShot.src}
                    alt={primaryShot.alt}
                    fallbackTitle={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    containerClassName="w-full h-full"
                  />
                </div>

                <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/70 leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                <div className="pt-3 border-t border-[#D7E2EA]/10 flex items-center justify-between gap-3 text-[11px] sm:text-xs uppercase tracking-widest">
                  <span className="text-[#D7E2EA]/55 truncate">
                    {item.technologies.slice(0, 4).join(' · ')}
                  </span>

                  <span className="inline-flex items-center gap-1 text-[#D7E2EA]/90 group-hover:text-white shrink-0 transition-colors duration-200">
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
