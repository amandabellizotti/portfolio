import { useState } from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { ProjectShowcase } from './ProjectShowcase';
import { Reveal } from './Reveal';
import { ScrollSection } from './ScrollSection';

export function Projects({ entered = true }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (project, cardElement) => {
    const originRect = cardElement.getBoundingClientRect();
    setSelected({ project, originRect });
  };

  return (
    <>
      <ScrollSection
        id="projetos"
        className="flex min-h-[85svh] snap-start items-center border-t border-sky-pastel/60 py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <Reveal enabled={entered} delay={0}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-jeans">
              Trabalhos selecionados
            </p>
          </Reveal>

          <Reveal enabled={entered} delay={120}>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-ink sm:text-4xl">
                Projetos
              </h2>
              <p className="text-sm text-slate-ink/70">
                Clique em um card para abrir a galeria e detalhes
              </p>
            </div>
          </Reveal>

          <div className="group/grid mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROJECTS_DATA.map((project, index) => (
              <Reveal
                key={project.id}
                enabled={entered}
                delay={240 + index * 140}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  isSelected={selected?.project.id === project.id}
                  onSelect={handleSelect}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </ScrollSection>

      {selected && (
        <ProjectShowcase
          project={selected.project}
          originRect={selected.originRect}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
