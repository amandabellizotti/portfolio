export function ProjectCard({ project, isSelected, onSelect }) {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(project, event.currentTarget);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Abrir detalhes do projeto ${project.title}`}
      onClick={(event) => onSelect(project, event.currentTarget)}
      onKeyDown={handleKeyDown}
      className={`group/card flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-sky-pastel/75 bg-white p-6 text-left shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover/grid:opacity-55 md:group-focus-within/grid:opacity-55 hover:!opacity-100 focus-within:!opacity-100 hover:scale-[1.03] focus-within:scale-[1.03] hover:border-jeans hover:shadow-md sm:p-8 ${
        isSelected ? 'opacity-0' : 'opacity-100'
      }`}
    >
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

        <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-ink transition-colors group-hover/card:text-jeans">
          {project.title}
        </h3>

        <p className="mt-4 text-sm leading-relaxed text-slate-ink/85 sm:text-base">
          {project.summary}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-sky-pastel/50 pt-5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-jeans sm:text-sm">
          Ver showcase e galeria
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover/card:translate-x-1"
          >
            &rarr;
          </span>
        </span>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            aria-label={`Abrir site do projeto ${project.title} em nova aba`}
            className="inline-flex items-center justify-center rounded-full border border-sky-pastel bg-sky-pastel/20 px-3.5 py-1.5 text-xs font-semibold text-jeans transition-colors hover:border-jeans hover:bg-sky-pastel/40"
          >
            Visitar site
          </a>
        )}
      </div>
    </article>
  );
}
