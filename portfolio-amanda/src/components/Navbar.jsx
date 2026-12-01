const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre mim' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#habilidades', label: 'O que eu sei usar' },
  { href: '#contato', label: 'Contato' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-sky-pastel/60 bg-cloud/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href="#topo"
          className="font-display text-xl font-extrabold tracking-tight text-slate-ink transition-colors hover:text-jeans"
        >
          amanda.
        </a>

        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-ink">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block py-1 transition-colors hover:text-jeans"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
