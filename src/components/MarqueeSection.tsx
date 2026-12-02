import { useEffect, useRef, useState } from 'react';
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
      className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#111113] border p-6 flex flex-col justify-between transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className="w-11 h-11 rounded-xl border border-[#D7E2EA]/12 bg-[#0C0C0C] flex items-center justify-center relative"
          style={{
            boxShadow: `0 0 22px ${tech.glowColor}`,
          }}
        >
          <TechIcon iconKey={tech.iconKey} color={tech.accentColor} className="w-6 h-6" />
        </div>

        <span className="text-2xl font-black tabular-nums text-[#D7E2EA]/25 leading-none">
          {tech.number}
        </span>
      </div>

      <div>
        <h3 className="text-3xl font-black uppercase tracking-tight text-[#D7E2EA] leading-tight">
          {tech.name}
        </h3>
      </div>

      <div className="pt-3 border-t border-[#D7E2EA]/10 flex items-center justify-between text-xs uppercase tracking-widest text-[#D7E2EA]/55">
        <span>{tech.category}</span>
        <span
          className="w-1.5 h-1.5 rounded-full opacity-75"
          style={{ backgroundColor: tech.accentColor }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateOffset = () => {
      const section = sectionRef.current;
      if (!section) return;
      const sectionTop = section.offsetTop;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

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
            style={{ fontSize: 'clamp(3rem, 11vw, 144px)' }}
          >
            Tech Stack
          </h2>
        </FadeIn>
      </div>

      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translate3d(${offset - 200}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row1Items.map((tech, index) => (
            <TechMarqueeCard key={`row1-${tech.number}-${index}`} tech={tech} />
          ))}
        </div>

        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translate3d(${-(offset - 200)}px, 0, 0)`,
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
