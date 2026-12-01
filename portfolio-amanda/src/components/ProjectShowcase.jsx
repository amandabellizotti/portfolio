import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const ACCENT_STYLES = {
  jeans: 'border-jeans/30 bg-jeans/5',
  sky: 'border-sky-pastel bg-sky-pastel/20',
  pink: 'border-y2k-pink/40 bg-y2k-pink/10',
};

export function ProjectShowcase({ project, originRect, onClose }) {
  const panelRef = useRef(null);
  const carouselRef = useRef(null);
  const [isClosing, setIsClosing] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // FLIP animation on open: start from the clicked card's rect and expand smoothly
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel || !originRect) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const targetRect = panel.getBoundingClientRect();
    const dx = originRect.left - targetRect.left;
    const dy = originRect.top - targetRect.top;
    const sx = originRect.width / targetRect.width;
    const sy = originRect.height / targetRect.height;

    panel.style.transformOrigin = 'top left';
    panel.style.transition = 'none';
    panel.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
    panel.style.opacity = '0.75';

    const frame = window.requestAnimationFrame(() => {
      panel.style.transition =
        'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease';
      panel.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
      panel.style.opacity = '1';
    });

    return () => window.cancelAnimationFrame(frame);
  }, [originRect]);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);

    const panel = panelRef.current;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (panel && originRect && !prefersReducedMotion) {
      const targetRect = panel.getBoundingClientRect();
      const dx = originRect.left - targetRect.left;
      const dy = originRect.top - targetRect.top;
      const sx = originRect.width / targetRect.width;
      const sy = originRect.height / targetRect.height;

      panel.style.transformOrigin = 'top left';
      panel.style.transition =
        'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease';
      panel.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
      panel.style.opacity = '0';

      window.setTimeout(onClose, 380);
    } else {
      onClose();
    }
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  });

  const scrollToSlide = (index) => {
    const container = carouselRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(index, project.slides.length - 1));
    const slideEl = container.children[clamped];
    if (slideEl) {
      slideEl.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start',
      });
      setActiveSlide(clamped);
    }
  };

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const slideWidth = container.clientWidth * 0.82;
    if (slideWidth <= 0) return;
    const index = Math.round(container.scrollLeft / slideWidth);
    setActiveSlide(Math.max(0, Math.min(index, project.slides.length - 1)));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes do projeto ${project.title}`}
      onClick={handleClose}
      className={`fixed inset-0 z-40 flex items-center justify-center bg-slate-ink/40 p-3 backdrop-blur-xs transition-opacity duration-300 sm:p-6 ${
        isClosing ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        ref={panelRef}
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[90svh] w-full max-w-4xl flex-col overflow-y-auto rounded-3xl border border-sky-pastel bg-white p-6 shadow-xl sm:p-10"
      >
        {/* Top bar with Close button */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-sky-pastel bg-sky-pastel/25 px-3 py-1 text-xs font-semibold text-jeans"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-slate-ink sm:text-4xl">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="shrink-0 cursor-pointer rounded-full border border-sky-pastel bg-cloud px-4 py-2 text-xs font-semibold text-slate-ink transition-colors hover:border-jeans hover:text-jeans sm:text-sm"
          >
            Fechar
          </button>
        </div>

        {/* Horizontal sliding gallery (carousel) */}
        <div className="mt-7">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-jeans">
              Galeria do projeto
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                aria-label="Slide anterior"
                className="cursor-pointer rounded-full border border-sky-pastel px-3 py-1 text-xs font-semibold text-jeans transition-colors hover:border-jeans hover:bg-sky-pastel/25 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Anterior
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                disabled={activeSlide === project.slides.length - 1}
                aria-label="Próximo slide"
                className="cursor-pointer rounded-full border border-sky-pastel px-3 py-1 text-xs font-semibold text-jeans transition-colors hover:border-jeans hover:bg-sky-pastel/25 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Próximo
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scroll-smooth"
          >
            {project.slides.map((slide) => (
              <div
                key={slide.id}
                className={`w-[86%] shrink-0 snap-start rounded-2xl border p-6 sm:w-[76%] sm:p-7 ${
                  ACCENT_STYLES[slide.accent] || ACCENT_STYLES.sky
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-jeans">
                  {slide.label}
                </p>
                <h4 className="mt-2 font-display text-xl font-bold text-slate-ink sm:text-2xl">
                  {slide.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-ink/85 sm:text-base">
                  {slide.caption}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {slide.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-sky-pastel/80 bg-white px-2.5 py-1 text-xs font-semibold text-slate-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-center gap-2">
            {project.slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Ir para slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === idx
                    ? 'w-6 bg-jeans'
                    : 'w-2 bg-sky-pastel hover:bg-jeans/70'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Description, Role & Technologies */}
        <div className="mt-7 grid grid-cols-1 gap-6 border-t border-sky-pastel/60 pt-6 md:grid-cols-2">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-jeans">
              Descrição
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-ink/90 sm:text-base">
              {project.summary}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-jeans">
              Meu papel
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-ink/90 sm:text-base">
              {project.role}
            </p>

            <h4 className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-jeans">
              Tecnologias usadas
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-y2k-pink/60 bg-y2k-pink/15 px-3 py-1 text-xs font-semibold text-slate-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* External links */}
        {(project.liveUrl || project.codeUrl) && (
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-sky-pastel/60 pt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-jeans px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-ink"
              >
                Acessar projeto
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-jeans px-5 py-2.5 text-sm font-semibold text-jeans transition-colors hover:bg-sky-pastel/25"
              >
                Ver código no GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
