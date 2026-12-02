import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { LiveProjectButton } from './Buttons';
import { FadeIn } from './FadeIn';
import { ResilientImage } from './ResilientImage';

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
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center">
      <motion.article
        style={{
          scale: prefersReducedMotion ? 1 : scale,
          top: `calc(5rem + ${index * 28}px)`,
        }}
        className="sticky top-24 md:top-32 w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 sm:mb-6 md:mb-8">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black leading-none tabular-nums text-[#D7E2EA] shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 6.5vw, 96px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-medium">
                {project.category}
              </span>
              <h3 className="text-xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[#D7E2EA]">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton onClick={() => onSelectProject(index)} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 items-stretch">
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
            <div className="overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#141414]">
              <ResilientImage
                src={project.col1Images[0]}
                alt={`${project.name} visual study 1`}
                fallbackTitle={`${project.name} — Study 01`}
                className="w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
                containerClassName="w-full h-[150px]"
              />
            </div>
            <div className="overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#141414]">
              <ResilientImage
                src={project.col1Images[1]}
                alt={`${project.name} visual study 2`}
                fallbackTitle={`${project.name} — Study 02`}
                className="w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
                containerClassName="w-full h-[200px]"
              />
            </div>
          </div>

          <div className="md:col-span-6 overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#141414]">
            <ResilientImage
              src={project.col2Image}
              alt={`${project.name} hero render`}
              fallbackTitle={`${project.name} — Hero`}
              className="w-full h-full object-cover min-h-[240px] transition-transform duration-500 hover:scale-[1.02]"
              containerClassName="w-full h-full min-h-[240px]"
            />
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
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-28"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-12 sm:mb-16 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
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
