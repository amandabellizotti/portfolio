import { ABOUT_DATA } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { ScrollSection } from './ScrollSection';
import { Y2KDiscBadge, Y2KSparkle } from './Y2KElements';

export function About({ entered = true }) {
  return (
    <ScrollSection
      id="sobre"
      className="flex min-h-[75svh] snap-start items-center border-t border-sky-pastel/60 bg-white/70 py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <Reveal enabled={entered} delay={0}>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-jeans">
                <Y2KSparkle className="h-3.5 w-3.5 text-y2k-pink" />
                Apresentação
              </p>
            </Reveal>

            <Reveal enabled={entered} delay={120}>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-ink sm:text-4xl">
                {ABOUT_DATA.heading}
              </h2>
            </Reveal>

            <Reveal enabled={entered} delay={240}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-ink/90 sm:text-lg">
                {ABOUT_DATA.text}
              </p>
            </Reveal>
          </div>

          <Reveal enabled={entered} delay={320}>
            <div className="flex items-center justify-center px-4 py-2">
              <Y2KDiscBadge className="w-32 sm:w-36" />
            </div>
          </Reveal>
        </div>
      </div>
    </ScrollSection>
  );
}
