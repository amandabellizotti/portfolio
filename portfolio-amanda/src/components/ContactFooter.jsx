import { useState } from 'react';
import { CONTACT_DATA } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { ScrollSection } from './ScrollSection';
import { MiniNewJeansBunny, Y2KSparkle } from './Y2KElements';

export function ContactFooter({ entered = true }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      window.location.href = `mailto:${CONTACT_DATA.email}`;
    }
  };

  return (
    <ScrollSection
      as="footer"
      id="contato"
      className="snap-start border-t border-sky-pastel/60 bg-white py-16 text-slate-ink sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal enabled={entered} delay={0}>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-jeans">
            <Y2KSparkle className="h-3.5 w-3.5 text-y2k-pink" />
            Vamos conversar
          </p>
        </Reveal>

        <Reveal enabled={entered} delay={120}>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-ink sm:text-4xl">
            Contato
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Reveal enabled={entered} delay={220} className="h-full">
            <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-sky-pastel/80 bg-sky-pastel/25 p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-jeans hover:bg-sky-pastel/40">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-jeans">
                  E-mail
                </span>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar endereço de e-mail"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sky-pastel bg-white/90 px-3 py-1 text-xs font-semibold text-jeans transition-colors hover:border-jeans hover:bg-white"
                >
                  {copied ? (
                    <span>Copiado!</span>
                  ) : (
                    <>
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <rect x="7" y="7" width="9" height="10" rx="2" />
                        <path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                      </svg>
                      <span>Copiar e-mail</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="mt-3 break-all text-base font-semibold text-slate-ink transition-colors group-hover:text-jeans sm:text-lg"
              >
                {CONTACT_DATA.email}
              </a>
            </div>
          </Reveal>

          <Reveal enabled={entered} delay={340} className="h-full">
            <a
              href={CONTACT_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Perfil do GitHub de ${CONTACT_DATA.githubUsername} em nova aba`}
              className="group flex h-full flex-col justify-between rounded-2xl border border-sky-pastel/80 bg-sky-pastel/25 p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-jeans hover:bg-sky-pastel/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-jeans">
                  GitHub
                </span>
                <span
                  aria-hidden="true"
                  className="text-base font-semibold text-jeans transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  &#8599;
                </span>
              </div>

              <span className="mt-3 text-base font-semibold text-slate-ink transition-colors group-hover:text-jeans sm:text-lg">
                {CONTACT_DATA.githubUsername}
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal enabled={entered} delay={440}>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-sky-pastel/50 pt-6 text-xs text-slate-ink/75">
            <p>Amanda Bellizotti — Osvaldo Cruz, SP</p>

            <div className="flex items-center gap-2.5">
              <MiniNewJeansBunny className="h-5 w-5 text-jeans" />
              <a
                href="#topo"
                className="font-semibold text-jeans transition-colors hover:text-slate-ink"
              >
                Voltar ao topo &#8593;
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </ScrollSection>
  );
}
