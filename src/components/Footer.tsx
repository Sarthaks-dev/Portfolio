import { PROFILE_LINKS } from '../data/portfolio';

interface FooterProps {
  onOpenContact: () => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-6 md:px-10 py-10 text-[#D7E2EA]">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        <span className="text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/85 whitespace-nowrap">
          Sarthak Suman Mishra
        </span>

        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="hover:text-[#D7E2EA] transition-colors cursor-pointer whitespace-nowrap"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => scrollTo('experience')}
            className="hover:text-[#D7E2EA] transition-colors cursor-pointer whitespace-nowrap"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => scrollTo('work')}
            className="hover:text-[#D7E2EA] transition-colors cursor-pointer whitespace-nowrap"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => scrollTo('tech-stack')}
            className="hover:text-[#D7E2EA] transition-colors cursor-pointer whitespace-nowrap"
          >
            Tech Stack
          </button>
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="hover:text-[#D7E2EA] transition-colors cursor-pointer whitespace-nowrap"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => scrollTo('achievements')}
            className="hover:text-[#D7E2EA] transition-colors cursor-pointer whitespace-nowrap"
          >
            Achievements
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="hover:text-[#D7E2EA] transition-colors cursor-pointer whitespace-nowrap"
          >
            Contact
          </button>
          <a
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D7E2EA] transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D7E2EA] transition-colors whitespace-nowrap"
          >
            GitHub
          </a>
        </div>

        <span className="text-xs text-[#D7E2EA]/45 tabular-nums whitespace-nowrap">
          © 2026 Sarthak Suman Mishra
        </span>
      </div>
    </footer>
  );
}
