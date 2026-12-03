export const projects = [
  {
    id: 1,
    title: 'SESI Manutenção Osasco',
    description:
      'Sistema web de gerenciamento de estoque desenvolvido para otimizar o controle de materiais da manutenção do SESI Osasco. A plataforma permite cadastrar materiais, registrar entradas e saídas, monitorar estoque disponível, gerenciar categorias e acompanhar movimentações de forma prática e eficiente.',
    technologies: ['React', 'JavaScript', 'Material UI', 'Tailwind CSS', 'Node.js', 'Supabase'],
    github: 'https://github.com/camposdevs/sesi-manutencao-osasco.git',
    demo: 'em desenvolvimento',
    image: null,
    featured: true,
    stars: 0,
    forks: 0,
    categories: ['fullstack', 'react', 'nodejs'],
    status: 'Em desenvolvimento',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },

  {
    id: 2,
    title: 'API E-commerce de Camisas Tailandesas',
    description:
      'API RESTful desenvolvida em Node.js com Express e Supabase/MongoDB para gerenciamento completo de e-commerce. Contém rotas para controle de estoque, autenticação, catálogo de produtos, carrinho de compras e gestão de pedidos.',
    technologies: ['Node.js', 'Express', 'JavaScript', 'Supabase'],
    github: 'https://github.com/camposdevs/api_ecommerce.git',
    demo: 'Em desenvolvimento',
    image: null,
    featured: true,
    stars: 0,
    forks: 0,
    categories: ['backend', 'nodejs', 'fullstack'],
    status: 'Em desenvolvimento',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },

  {
    id: 3,
    title: 'Calculadora de Média Escolar',
    description:
      'Aplicação mobile desenvolvida em Flutter para cálculo de média escolar e verificação da situação acadêmica do aluno. Recursos incluem validação de notas (0 a 10), identificação de maior e menor nota, cálculo de pontos faltantes para aprovação e feedback em tempo real via SnackBar.',
    technologies: ['Flutter', 'Dart'],
    github: 'https://github.com/camposdevs/calculadora_media.git',
    demo: 'Em desenvolvimento',
    image: null,
    featured: false,
    stars: 0,
    forks: 0,
    categories: ['flutter', 'frontend'],
    status: 'Concluído',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },

  {
  id: 5,
  title: 'S3Bank — Site ',
  description:
    'Landing page institucional de um banco digital fictício, desenvolvido em React com Vite para o meu TCC em equipe. Inclui cartões por níveis (Bronze, Prata, Ouro e Diamante), mockup do aplicativo, seção de segurança, páginas de ajuda, termos de uso e privacidade, além de tela de cadastro e navegação com React Router.',
  technologies: ['React', 'Vite', 'React Router', 'CSS'],
  github: 'https://github.com/camposdevs/S3_Bank_React.git',
  demo: 'https://s3-bank.netlify.app/',
  image: null,
  featured: true,
  stars: 0,
  forks: 0,
  categories: ['react', 'frontend'],
  status: 'Concluído',
  gradient: 'linear-gradient(135deg, #6F42C1 0%, #3355D3 50%, #1E2B88 100%)',
},

{
  id: 6,
  title: 'S3 Bank — App de Conta Digital',
  description:
    'Aplicativo de conta digital desenvolvido como TCC, com gamificação de constância: quanto mais regularmente o usuário guarda dinheiro, maior o nível e o rendimento das caixinhas. Inclui Pix com QR Code, cobrança, boletos, cartões de débito e crédito, extrato com filtros e autorização de operações por PIN, com regras de negócio no banco e isolamento de dados por Row Level Security.',
  technologies: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Provider'],
  github: 'https://github.com/camposdevs/S3_Bank_flutter.git',
  demo: '',
  image: null,
  featured: true,
  stars: 0,
  forks: 0,
  categories: ['flutter', 'fullstack', 'backend'],
  status: 'Concluído', 
  gradient: 'linear-gradient(135deg, #3355D3 0%, #0E7490 100%)',
},

{
  id: 7,
  title: 'QZ EPI — Catálogo e Orçamento Online',
  description:
    'Site de catálogo para uma loja de equipamentos de proteção individual (EPI) em Osasco, SP. O cliente navega por categorias, monta um orçamento com vários itens e finaliza pelo WhatsApp, com a mensagem montada automaticamente com produtos, tamanhos e quantidades. Inclui informações das duas lojas e layout responsivo pensado para o celular.',
  technologies: ['React', 'Vite', 'Material UI', 'Vercel'],
  github: 'https://github.com/camposdevs/QZ_EPIs.git',
  demo: 'https://qzepi.vercel.app/',
  image: null,
  featured: true,
  stars: 0,
  forks: 0,
  categories: ['react', 'frontend'],
  status: 'Concluído',
  gradient: 'linear-gradient(135deg, #e8892b 0%, #f0a04b 100%)',
},

{
  id: 8,
  title: 'Site Pessoal — Estudante de Fisioterapia',
  description:
    'Site de apresentação desenvolvido para uma estudante de Fisioterapia, com foco em acolhimento e leveza. Reúne quem ela é, a jornada semestre a semestre, formação, experiências, conteúdo do Instagram e contato direto pelo WhatsApp. Projeto em desenvolvimento, com ajustes de acessibilidade e contraste.',
  technologies: ['React', 'Vite', 'CSS', 'Netlify'],
  github: 'https://github.com/camposdevs/fisiodudinha.git',
  demo: 'https://fisiodudinha.netlify.app/',
  image: null,
  featured: false,
  stars: 0,
  forks: 0,
  categories: ['react', 'frontend'],
  status: 'Em desenvolvimento',
  gradient: 'linear-gradient(135deg, #2f628a 0%, #7aa8c9 100%)',
},

];

export const projectFilters = [
  { label: 'All', value: 'all' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'React', value: 'react' },
  { label: 'Node.js', value: 'nodejs' },
  { label: 'Backend', value: 'backend' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Flutter', value: 'flutter' },
  { label: 'Python', value: 'python' },
  { label: 'DevOps', value: 'devops' },
];