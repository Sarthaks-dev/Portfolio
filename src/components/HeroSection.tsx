import { HERO_PORTRAIT_URL } from '../data/portfolio';
import { ContactButton } from './Buttons';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenPricing: () => void;
  onOpenContact: () => void;
}

export function HeroSection({ onOpenPricing, onOpenContact }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      className="h-screen min-h-[680px] flex flex-col justify-between relative bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      <FadeIn as="header" delay={0} y={-20} className="relative z-30">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
        >
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={onOpenPricing}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Price
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer"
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

      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <ResilientImage
              src={HERO_PORTRAIT_URL}
              alt="Sarthak — 3D Creator portrait"
              fallbackTitle="Sarthak — 3D Creator"
              className="w-full h-auto object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] select-none"
              containerClassName="w-full aspect-[4/5] rounded-3xl"
            />
          </Magnet>
        </FadeIn>
      </div>

      <div className="flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
