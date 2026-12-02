import { ABOUT_DECORATIONS, EDUCATION } from '../data/portfolio';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './Buttons';
import { FadeIn } from './FadeIn';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const ABOUT_COPY =
  "I'm Sarthak Suman Mishra, a Computer Science undergraduate at KIIT University pursuing a B.Tech in CSE. I build practical software, web applications, machine learning models, and IoT systems using Python, C++, JavaScript, React, Firebase, and SQL.";

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="min-h-screen px-5 sm:px-8 md:px-10 py-20 relative flex flex-col items-center justify-center overflow-hidden bg-[#0C0C0C]"
    >
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] pointer-events-none select-none z-0">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIONS.topLeft}
            alt="Decorative 3D geometric accent"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
            containerClassName="w-[120px] sm:w-[160px] md:w-[210px] aspect-square rounded-3xl opacity-40"
          />
        </FadeIn>
      </div>

      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none select-none z-0">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIONS.bottomLeft}
            alt="Decorative 3D prism accent"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain"
            containerClassName="w-[100px] sm:w-[140px] md:w-[180px] aspect-square rounded-3xl opacity-40"
          />
        </FadeIn>
      </div>

      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-none select-none z-0">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIONS.topRight}
            alt="Decorative 3D modular accent"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
            containerClassName="w-[120px] sm:w-[160px] md:w-[210px] aspect-square rounded-3xl opacity-40"
          />
        </FadeIn>
      </div>

      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-none select-none z-0">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIONS.bottomRight}
            alt="Decorative 3D composition accent"
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain"
            containerClassName="w-[130px] sm:w-[170px] md:w-[220px] aspect-square rounded-3xl opacity-40"
          />
        </FadeIn>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_COPY}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[580px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />

          <FadeIn delay={0.15} y={16}>
            <div className="text-center text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/65 font-medium max-w-2xl leading-relaxed flex flex-col items-center gap-1">
              <span>{EDUCATION.degree}</span>
              <span>
                {EDUCATION.institution}
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">{EDUCATION.period}</span>
              </span>
            </div>
          </FadeIn>
        </div>

        <div className="mt-12 sm:mt-16 md:mt-20">
          <ContactButton onClick={onOpenContact} />
        </div>
      </div>
    </section>
  );
}
