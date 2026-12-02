import { ABOUT_DECORATIONS } from '../data/portfolio';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './Buttons';
import { FadeIn } from './FadeIn';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const ABOUT_COPY =
  "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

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
            alt="3D moon sculpture"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
            containerClassName="w-[120px] sm:w-[160px] md:w-[210px] aspect-square rounded-3xl opacity-40"
          />
        </FadeIn>
      </div>

      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none select-none z-0">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIONS.bottomLeft}
            alt="3D abstract prism"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain"
            containerClassName="w-[100px] sm:w-[140px] md:w-[180px] aspect-square rounded-3xl opacity-40"
          />
        </FadeIn>
      </div>

      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-none select-none z-0">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIONS.topRight}
            alt="3D modular block"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
            containerClassName="w-[120px] sm:w-[160px] md:w-[210px] aspect-square rounded-3xl opacity-40"
          />
        </FadeIn>
      </div>

      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-none select-none z-0">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECORATIONS.bottomRight}
            alt="3D geometric composition"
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
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <div className="mt-16 sm:mt-20 md:mt-24">
          <ContactButton onClick={onOpenContact} />
        </div>
      </div>
    </section>
  );
}
