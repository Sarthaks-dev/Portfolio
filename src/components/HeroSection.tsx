import { HERO_PORTRAIT_URL } from '../data/portfolio';
import { ContactButton } from './Buttons';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      className="h-screen min-h-[640px] sm:min-h-[680px] flex flex-col justify-between relative bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      <FadeIn as="header" delay={0} y={-20} className="relative z-30">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between px-4 sm:px-6 md:px-10 pt-6 md:pt-8 gap-2"
        >
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('experience')}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('work')}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>
        </nav>
      </FadeIn>

      <div className="overflow-hidden px-4 md:px-8 relative z-0">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[11.2vw] sm:text-[11.4vw] md:text-[11.4vw] lg:text-[11.5vw] mt-6 sm:mt-4 md:-mt-5 select-none">
            Hi, i&rsquo;m sarthak
          </h1>
        </FadeIn>
      </div>

      <div className="flex-1" />

      {/* Subtle ambient studio-light falloff behind character for natural scene integration */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 z-[5] w-[360px] sm:w-[460px] md:w-[560px] lg:w-[640px] h-[360px] sm:h-[460px] md:h-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0"
        style={{
          background:
            'radial-gradient(ellipse 58% 62% at 50% 56%, rgba(140, 174, 206, 0.075) 0%, rgba(100, 105, 115, 0.03) 42%, rgba(12, 12, 12, 0) 74%), radial-gradient(ellipse 36% 42% at 38% 58%, rgba(214, 166, 120, 0.03) 0%, rgba(12, 12, 12, 0) 70%)',
        }}
      />

      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[245px] min-[390px]:w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <ResilientImage
              src={HERO_PORTRAIT_URL}
              alt="Stylized 3D portrait of Sarthak Suman Mishra"
              fallbackTitle="Sarthak Suman Mishra"
              className="w-full h-auto object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] select-none"
              containerClassName="w-full aspect-[4/5] rounded-3xl"
            />
          </Magnet>
        </FadeIn>
      </div>

      <div className="flex justify-between items-end gap-3 px-4 sm:px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[165px] sm:max-w-[260px] md:max-w-[330px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a software engineer building intelligent, scalable and impactful digital solutions
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
