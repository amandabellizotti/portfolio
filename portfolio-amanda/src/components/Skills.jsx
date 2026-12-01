import { SKILLS_DATA } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { ScrollSection } from './ScrollSection';
import { Y2KDiscBadge, Y2KSparkle } from './Y2KElements';

export function Skills({ entered = true }) {
  return (
    <ScrollSection
      id="habilidades"
      className="flex min-h-[65svh] snap-start items-center border-t border-sky-pastel/60 bg-white/70 py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-6">
          <div>
            <Reveal enabled={entered} delay={0}>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-jeans">
                <Y2KSparkle className="h-3.5 w-3.5 text-jeans" />
                Ferramentas e tecnologias
              </p>
            </Reveal>

            <Reveal enabled={entered} delay={120}>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-ink sm:text-4xl">
                O que eu sei usar
              </h2>
            </Reveal>
          </div>

          <Reveal enabled={entered} delay={180}>
            <Y2KDiscBadge spinning className="w-20 sm:w-24" />
          </Reveal>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {SKILLS_DATA.map((skill, index) => (
            <li key={skill}>
              <Reveal enabled={entered} delay={220 + index * 100}>
                <div className="rounded-xl border border-sky-pastel/80 bg-white px-4 py-3.5 text-sm font-semibold text-slate-ink shadow-2xs transition-colors hover:border-jeans sm:text-base">
                  {skill}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </ScrollSection>
  );
}
