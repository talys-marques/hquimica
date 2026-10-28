// Site-wide content and contact data. Page texts live in the pages themselves.

export const SITE = {
  nome: 'H Química',
  titulo: 'Hquímica – Uma empresa do Grupo Herval',
  descricao:
    'Espumas de poliuretano, injetados de poliuretano, laminados de látex e dublagens. Há mais de 40 anos desenvolvendo produtos e realizando projetos.',
  idioma: 'pt-BR',
  linkedin: 'https://br.linkedin.com/company/h-qu%C3%ADmica',
  telefone: { texto: '+55 51 3564-8350', link: 'tel:+555135648350' },
  email: 'comquimica@hquimica.com',
};

export const UNIDADES = [
  {
    id: 'dois-irmaos',
    nome: 'Unidade Dois Irmãos',
    tipo: 'Matriz',
    local: 'Dois Irmãos – RS',
    endereco: ['Rodovia BR 116, Km 224', 'Dois Irmãos – RS – Brasil', 'CEP 93950-000'],
    telefone: { texto: '(51) 3564-8350', link: 'tel:+555135648350' },
    email: 'comquimica@hquimica.com',
    // Google Maps search for the embedded map and the "Como chegar" link
    mapa: 'H Química, BR-116 Km 224, Dois Irmãos - RS',
  },
  {
    id: 'bezerros',
    nome: 'Unidade Bezerros',
    tipo: 'Filial',
    local: 'Bezerros – PE',
    endereco: ['Rodovia BR-232, Km 109', 'Polo Industrial de Bezerros', 'Bezerros – PE – CEP 55660-000'],
    telefone: { texto: '(81) 4042-9750', link: 'tel:+558140429750' },
    email: 'comquimicane@hquimica.com',
    mapa: 'H Química, BR-232 Km 109, Bezerros - PE',
  },
];

// Contact form. `envio: null` opens the visitor's e-mail app with the message filled in,
// addressed to the chosen unit. To receive messages through a form service (Formspree, Getform,
// a Power Automate HTTP trigger...), set `envio` to the endpoint URL that accepts a POST.
export const CONTATO = {
  envio: null,
};

export const NAVEGACAO = [
  { titulo: 'Início', href: '/' },
  { titulo: 'Sobre', href: '/sobre/' },
  { titulo: 'Produtos', href: '/produtos/', produtos: true },
  { titulo: 'Representantes', href: '/representantes/' },
  { titulo: 'Blog', href: '/blog/' },
  { titulo: 'Contato', href: '/contato/' },
];

export const SEGMENTOS = ['Peças técnicas', 'Brindes', 'Aeronáutico', 'Naval', 'Moda', 'Automotivo', 'Moveleiro', 'Calçadista'];

// `imagem` is a file name in src/assets/img/
export const PRODUTOS = [
  {
    slug: 'espumas-de-poliuretano',
    nome: 'Espumas de Poliuretano',
    imagem: 'espumas-de-poliuretano',
    resumo: 'Espumação contínua CarDio, livre de CFC, com regularidade celular e distribuição de densidade.',
    texto: [
      'A H Química possui o que existe de mais moderno no mundo para produção e desenvolvimento das Espumas de PU, mantendo o comprometimento com a tecnologia de ponta.',
      'Sempre preocupados com inovação e sustentabilidade, a utilização do sistema CarDio de espumação contínua permite usar CO² como agente de expansão. Este processo elimina o uso de CFCs da produção e ainda garante espumas com melhor regularidade celular e distribuição de densidade, ou seja, produtos de excelente qualidade.',
    ],
    aplicacoes: {
      titulo: 'A espuma ideal para atender qualquer segmento',
      itens: ['Colchões', 'Isolamento acústico', 'Palmilhas', 'Travesseiros', 'Estofados', 'Construção civil', 'Automóveis', 'Vestuário', 'Móveis', 'Calçados', 'Indústria naval'],
    },
  },
  {
    slug: 'injetados-de-poliuretano',
    nome: 'Injetados de Poliuretano',
    imagem: 'injetados-de-poliuretano',
    resumo: 'Excelentes propriedades físico-mecânicas, alta flexibilidade e diversos tipos de acabamento.',
    texto: [
      'A H Química desenvolve produtos de qualidade ímpar com injetados de poliuretano. Por ser um produto de excelentes propriedades físico-mecânicas, alta flexibilidade, modelagem e permitir diversos tipos de acabamento, os injetados de poliuretano são ótimos e muito versáteis, podendo assim suprir as mais variadas necessidades.',
    ],
    aplicacoes: {
      titulo: 'Perfeito para atender os mais variados segmentos',
      itens: ['Moveleiro', 'Automobilístico', 'Agrícola', 'Esportivo', 'Calçadista', 'Naval', 'EPIs', 'Médico ortopédico', 'Máquinas e equipamentos', 'Brindes', 'Pet', 'Construção civil'],
    },
  },
  {
    slug: 'laminados-de-latex',
    nome: 'Laminados de Látex',
    imagem: 'laminados-de-latex',
    resumo: 'Permeabilidade, flexibilidade e conforto térmico em espumas de borracha SBR vulcanizadas.',
    texto: [
      'Permeabilidade, flexibilidade e conforto térmico: três das muitas características dos laminados de látex da H Química. A partir disso, os benefícios são multiplicados nos produtos da sua empresa, de acordo com cada necessidade.',
      'As espumas são compostas de borracha SBR, mecanicamente expandidas e vulcanizadas em túneis de calor.',
    ],
    aplicacoes: {
      titulo: 'Alguns dos produtos desenvolvidos com o processo de qualidade da H Química',
      itens: ['Palmilhas', 'Palmilhas termoconformadas', 'Enchimentos e colarinhos', 'Cabedais', 'Mousepads', 'Artigos ortopédicos', 'Tapetes e forração', 'Peças técnicas'],
    },
  },
  {
    slug: 'dublagens',
    nome: 'Dublagens',
    imagem: 'dublagens',
    resumo: 'Processos a fogo, a cola ou a filme, com espumas de PU ou látex e tecidos variados.',
    texto: [
      'A utilização de diversos tipos de adesivos proporciona a escolha ideal para atender seu projeto. Processos a fogo, a cola ou a filme, de acordo com a necessidade do mercado!',
      'São utilizadas espumas de PU ou Látex, com tecidos variados: cacharel, Jersey, não tecido ou outros. Adesivos: PVA, Filme, Acrílico, Tack Permanente.',
    ],
    aplicacoes: {
      titulo: 'Produtos ideais para',
      itens: ['Cabedais', 'Forro de botas', 'Palmilhas conformadas', 'Bolsas, mochilas e estojos escolares', 'Bojos e vestuário em geral', 'Palmilhas', 'Peças técnicas', 'Estofados e cadeiras', 'Colchões', 'Indústria automobilística', 'Indústria naval', 'Indústria aeronáutica', 'Indústria calçadista'],
    },
  },
];
