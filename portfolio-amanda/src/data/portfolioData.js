export const HERO_DATA = {
  name: 'Amanda',
  role: 'Front-end & UI Design',
  shortBio:
    'Oi, eu sou a Amanda, de Osvaldo Cruz (SP), e estou concluindo o 3º ano do Ensino Médio. Trabalho com desenvolvimento front-end e design de interfaces, unindo estética e código para criar páginas organizadas, responsivas e fáceis de navegar.',
};

export const ABOUT_DATA = {
  heading: 'Sobre mim',
  text: 'Sou a Amanda, moro em Osvaldo Cruz (SP) e estou na reta final do Ensino Médio. Minha área é o desenvolvimento front-end e o design de interfaces, onde uno estética e código para tirar projetos do papel. Já criei uma landing page de um evento de jogos, cuidando desde a escolha das cores até o funcionamento no navegador. Gosto de construir sites leves e intuitivos que resolvem problemas reais sem complicação.',
};

export const PROJECTS_DATA = [
  {
    id: 'gamejam-oc-48h',
    title: 'GameJam OC 48h',
    tags: ['Front-end', 'UI Design', 'Landing Page'],
    summary:
      'Criei e publiquei a landing page oficial da GameJam OC 48h, uma maratona de criação de jogos em Osvaldo Cruz. Desenhei toda a interface e programei a estrutura com navegação fixa, botões de ação para inscrição, blocos com números do evento e grid responsivo de mentores.',
    role: 'Desenhei toda a interface e programei a estrutura completa com navegação fixa, hierarquia visual, contraste e organização de conteúdo.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'PWA'],
    liveUrl: 'https://landing-page-amanda-91.vercel.app/',
    codeUrl: 'https://github.com/amandabellizotti/landing-page',
    slides: [
      {
        id: 'gj-1',
        label: '01 / Hero & Navegação Fixa',
        title: 'Seção de Destaque e Inscrição',
        caption:
          'Cabeçalho fixo com âncoras diretas e chamada principal focada na captação de inscritos.',
        accent: 'jeans',
        highlights: ['Navbar fixa', 'Botões de CTA', 'Hierarquia visual'],
      },
      {
        id: 'gj-2',
        label: '02 / Resumo em Números',
        title: 'Indicadores do Evento',
        caption:
          'Blocos visuais com dados da maratona de 48h para leitura rápida no celular e no desktop.',
        accent: 'sky',
        highlights: ['48 horas', 'Leitura rápida', 'Contraste AA'],
      },
      {
        id: 'gj-3',
        label: '03 / Mentores',
        title: 'Grid Responsivo de Mentores',
        caption:
          'Cards organizados em grade responsiva com foco em legibilidade e equilíbrio visual.',
        accent: 'pink',
        highlights: ['Grid responsivo', 'Cards limpos', 'PWA'],
      },
    ],
  },
  {
    id: 'sistema-notificacoes',
    title: 'Sistema de Notificações (Projeto em Grupo)',
    tags: ['React', 'Tailwind CSS v4', 'React Router'],
    summary:
      'Aplicação web de Central de Notificações com tela de login, autenticação de usuários e exibição de alertas responsivos para mobile, tablet e desktop. Atuei no design visual, definição da paleta de cores no tema, proteção de rotas privadas e componentes de interface.',
    role: 'Estruturei o front-end e o design visual, definindo a paleta de cores no tema, o fluxo de navegação com proteção de rotas privadas e os componentes responsivos de alertas.',
    technologies: [
      'React',
      'Vite',
      'React Router DOM',
      'Tailwind CSS v4',
      'Context API',
    ],
    slides: [
      {
        id: 'sn-1',
        label: '01 / Autenticação',
        title: 'Tela de Login & Tema',
        caption:
          'Interface limpa com paleta definida no tema Tailwind CSS v4 e feedback claro ao usuário.',
        accent: 'jeans',
        highlights: ['Context API', 'Design visual', 'Paleta no tema'],
      },
      {
        id: 'sn-2',
        label: '02 / Navegação Segura',
        title: 'Proteção de Rotas Privadas',
        caption:
          'Redirecionamento automático de usuários não autenticados para a tela de login via React Router.',
        accent: 'sky',
        highlights: ['React Router DOM', 'Rotas privadas', 'Fluxo seguro'],
      },
      {
        id: 'sn-3',
        label: '03 / Central de Alertas',
        title: 'Interface Multi-dispositivo',
        caption:
          'Componentes visuais adaptados para celulares, tablets e computadores.',
        accent: 'pink',
        highlights: ['Mobile-first', 'Tablet & Desktop', 'Alertas claros'],
      },
    ],
  },
];

export const SKILLS_DATA = [
  'HTML5 e CSS3',
  'Tailwind CSS v4',
  'Vite',
  'Git e GitHub',
  'Vercel',
  'JavaScript (ES6+)',
];

export const CONTACT_DATA = {
  email: 'amanda.bellizotti@aluno.senai.br',
  githubUsername: 'amandabellizotti',
  githubUrl: 'https://github.com/amandabellizotti',
  linkedinUrl: 'https://www.linkedin.com/',
};
