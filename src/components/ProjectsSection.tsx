import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { LiveProjectButton } from './Buttons';
import { FadeIn } from './FadeIn';

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (index: number) => void;
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}: StickyProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * (1 / Math.max(totalCards, 1));
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="min-h-[75vh] sm:h-[85vh] pb-8 sm:pb-0 flex items-start justify-center">
      <motion.article
        style={{
          scale: prefersReducedMotion ? 1 : scale,
          top: `calc(5rem + ${index * 28}px)`,
        }}
        className="sticky top-16 sm:top-24 md:top-32 w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-7 md:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8 pb-5 sm:pb-6 border-b border-[#D7E2EA]/15">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8 min-w-0">
            <span
              className="font-black leading-none tabular-nums text-[#D7E2EA] shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 6.5vw, 96px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col min-w-0">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-medium">
                <span>{project.category}</span>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">{project.year}</span>
              </span>
              <h3 className="text-lg sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#D7E2EA] leading-tight">
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] font-medium uppercase tracking-widest px-5 py-3 text-xs sm:text-sm hover:bg-[#D7E2EA]/10 transition-colors duration-200 whitespace-nowrap inline-flex items-center gap-1.5"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : null}
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] font-medium uppercase tracking-widest px-5 py-3 text-xs sm:text-sm hover:bg-[#D7E2EA]/10 transition-colors duration-200 whitespace-nowrap inline-flex items-center gap-1.5"
              >
                <span>Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : null}
            <LiveProjectButton label="View Details" onClick={() => onSelectProject(index)} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          <div className="md:col-span-7 flex flex-col justify-between gap-6 rounded-[28px] sm:rounded-[36px] border border-[#D7E2EA]/15 bg-[#121215] p-5 sm:p-7">
            <div>
              <span className="block text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-2.5">
                Engineering Overview
              </span>
              <p className="text-base sm:text-lg md:text-xl font-light text-[#D7E2EA]/90 leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="border-t border-[#D7E2EA]/10 pt-4">
              <span className="block text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-2.5">
                Key Implementation
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm text-[#D7E2EA]/75 font-light">
                {project.implementation.slice(0, 4).map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-[#BBCCD7] mt-1 shrink-0" aria-hidden="true">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col justify-between gap-5 rounded-[28px] sm:rounded-[36px] border border-[#D7E2EA]/15 bg-[#111114] p-5 sm:p-7">
            {project.metrics && project.metrics.length > 0 ? (
              <div>
                <span className="block text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-3">
                  Measured Performance
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-[#D7E2EA]/15 bg-[#0C0C0C] p-3.5 sm:p-4"
                    >
                      <span className="block text-[11px] uppercase tracking-widest text-[#D7E2EA]/55">
                        {metric.label}
                      </span>
                      <span className="block text-2xl sm:text-3xl font-black tabular-nums text-[#D7E2EA] mt-1">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <span className="block text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-2">
                  Project Scope
                </span>
                <p className="text-sm sm:text-base font-light text-[#D7E2EA]/75 leading-relaxed">
                  {project.category} architecture built and verified in {project.year}.
                </p>
              </div>
            )}

            <div className="border-t border-[#D7E2EA]/10 pt-4">
              <span className="block text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-2.5">
                Technologies
              </span>
              <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-[#D7E2EA]/85 leading-relaxed">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (index: number) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] border-t border-[#D7E2EA]/15 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-28"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-12 sm:mb-16 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative">
        {PROJECTS.map((project, index) => (
          <StickyProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
