import { ACHIEVEMENTS } from '../data/portfolio';
import { FadeIn } from './FadeIn';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-10"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-14 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(2.1rem, 9.5vw, 136px)' }}
          >
            Achievements
          </h2>
        </FadeIn>

        <div>
          {ACHIEVEMENTS.map((item, index) => (
            <FadeIn key={item.number} delay={index * 0.08} y={24}>
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-10 py-7 sm:py-9 border-b border-[#D7E2EA]/15"
                style={{
                  borderTop: index === 0 ? '1px solid rgba(215, 226, 234, 0.15)' : undefined,
                }}
              >
                <div className="flex items-baseline gap-6 sm:gap-10">
                  <span
                    className="font-black text-[#D7E2EA]/35 leading-none tabular-nums shrink-0"
                    style={{ fontSize: 'clamp(2.25rem, 6vw, 72px)' }}
                  >
                    {item.number}
                  </span>

                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-widest text-[#BBCCD7] font-medium">
                      {item.highlight} · {item.category}
                    </span>
                    <h3
                      className="font-semibold uppercase text-[#D7E2EA] tracking-wide leading-snug"
                      style={{ fontSize: 'clamp(1.05rem, 2.2vw, 1.85rem)' }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>

                <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-light sm:text-right shrink-0 pl-12 sm:pl-0">
                  {item.issuer}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
