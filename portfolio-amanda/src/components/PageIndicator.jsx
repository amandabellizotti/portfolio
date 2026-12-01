import { useEffect, useState } from 'react';

const PAGES = [
  { id: 'topo', number: '01', label: 'Início' },
  { id: 'sobre', number: '02', label: 'Sobre mim' },
  { id: 'projetos', number: '03', label: 'Projetos' },
  { id: 'habilidades', number: '04', label: 'Habilidades' },
  { id: 'contato', number: '05', label: 'Contato' },
];

export function PageIndicator() {
  const [activeId, setActiveId] = useState('topo');

  useEffect(() => {
    const sections = PAGES.map((page) => document.getElementById(page.id)).filter(
      Boolean
    );
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Indicador de páginas"
      className="fixed right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      {PAGES.map((page) => {
        const isActive = activeId === page.id;
        return (
          <a
            key={page.id}
            href={`#${page.id}`}
            aria-label={`Ir para ${page.label}`}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={`text-[11px] font-semibold tracking-wider transition-all duration-300 ${
                isActive
                  ? 'translate-x-0 text-jeans opacity-100'
                  : 'translate-x-1 text-slate-ink/50 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {page.number}
            </span>
            <span
              className={`block h-0.5 rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-6 bg-jeans'
                  : 'w-3 bg-sky-pastel group-hover:w-5 group-hover:bg-jeans/70'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
