import { CONTACT_DATA, HERO_DATA } from '../data/portfolioData';
import { BunnyMascot } from './BunnyMascot';
import { ScrollSection } from './ScrollSection';
import { Y2KSparkle } from './Y2KElements';

export function Hero({ entered = true }) {
  return (
    <ScrollSection
      id="topo"
      className="mx-auto flex min-h-[84svh] max-w-5xl snap-start items-center px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="flex w-full flex-col-reverse items-start justify-between gap-10 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <div
            style={{ transitionDelay: entered ? '0ms' : '0ms' }}
            className={`flex flex-wrap items-center gap-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none ${
              entered ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <h1 className="font-display text-5xl font-extrabold tracking-tight text-slate-ink sm:text-6xl md:text-7xl">
              {HERO_DATA.name}
            </h1>
            <Y2KSparkle className="h-6 w-6 text-y2k-pink sm:h-7 sm:w-7" />
            <span className="inline-flex items-center rounded-full border border-sky-pastel bg-sky-pastel/25 px-3 py-1 text-xs font-semibold text-jeans">
              {HERO_DATA.role}
            </span>
          </div>

          <p
            style={{ transitionDelay: entered ? '130ms' : '0ms' }}
            className={`mt-6 text-lg leading-relaxed text-slate-ink/85 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none sm:text-xl ${
              entered ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            {HERO_DATA.shortBio}
          </p>

          <div
            style={{ transitionDelay: entered ? '260ms' : '0ms' }}
            className={`mt-8 flex flex-wrap items-center gap-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none ${
              entered ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <a
              href="#projetos"
              className="inline-flex items-center justify-center rounded-full bg-jeans px-6 py-3 text-sm font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] hover:bg-slate-ink"
            >
              Ver projetos
            </a>

            <div className="flex flex-wrap items-center gap-5 pl-1 text-sm font-semibold text-jeans">
              <a
                href={CONTACT_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-slate-ink"
              >
                GitHub
              </a>
              <a
                href={CONTACT_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-slate-ink"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="transition-colors hover:text-slate-ink"
              >
                E-mail
              </a>
            </div>
          </div>
        </div>

        <div
          style={{ transitionDelay: entered ? '180ms' : '0ms' }}
          className={`relative self-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none md:self-auto ${
            entered ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <Y2KSparkle className="absolute -top-2 -left-2 h-5 w-5 text-sky-pastel animate-bunny-float" />
          <Y2KSparkle className="absolute right-0 bottom-4 h-4 w-4 text-jeans animate-bunny-float [animation-delay:700ms]" />
          <BunnyMascot variant="float" className="w-40 sm:w-48" />
        </div>
      </div>
    </ScrollSection>
  );
}
