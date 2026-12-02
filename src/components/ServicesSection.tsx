import { EXPERIENCES } from '../data/portfolio';
import { FadeIn } from './FadeIn';

export function ServicesSection() {
  return (
    <section
      id="experience"
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-28 sm:pb-32 md:pb-40"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(2.35rem, 11vw, 160px)' }}
        >
          Experience
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {EXPERIENCES.map((exp, index) => (
          <FadeIn key={exp.number} delay={index * 0.1} y={24}>
            <div
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: index === 0 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
                borderBottom: '1px solid rgba(12, 12, 12, 0.15)',
              }}
            >
              <span
                className="font-black text-[#0C0C0C] leading-none tabular-nums shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {exp.number}
              </span>

              <div className="flex flex-col gap-2">
                <div className="text-xs sm:text-sm uppercase tracking-widest text-[#0C0C0C]/60 font-medium">
                  <span>{exp.organization}</span>
                  {exp.location ? (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span>{exp.location}</span>
                    </>
                  ) : null}
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">{exp.period}</span>
                </div>
                <h3
                  className="font-medium uppercase text-[#0C0C0C] tracking-wide"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {exp.role}
                </h3>
                <p
                  className="font-light text-[#0C0C0C] leading-relaxed max-w-2xl opacity-65"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {exp.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
