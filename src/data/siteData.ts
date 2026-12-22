export const BRAND = {
  name: 'YANNIS HIGIENIZAÇÃO',
  phoneDisplay: '(38) 99907-1833',
  phoneHref: 'tel:+5538999071833',
  whatsappNumber: '5538999071833',
  instagramHandle: '@yannishigienizacao',
  instagramUrl: 'https://www.instagram.com/yannishigienizacao/',
  experience: 'Mais de 6 anos de experiência',
  location: 'Arinos – Minas Gerais',
  locationShort: 'Arinos – MG',
  defaultWhatsappMessage:
    'Olá! Conheci a YANNIS HIGIENIZAÇÃO pelo site e gostaria de solicitar um orçamento.',
} as const;

export function buildWhatsAppUrl(customDetail?: string): string {
  const message = customDetail
    ? `${BRAND.defaultWhatsappMessage} ${customDetail}`
    : BRAND.defaultWhatsappMessage;
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_sofa_hygiene_1797968011393.jpg',
  sofa: '/src/assets/images/service_sofa_cleaning_1797968010928.jpg',
  mattress: '/src/assets/images/service_mattress_cleaning_1797968012015.jpg',
  chairs: '/src/assets/images/service_armchair_chairs_1797968012453.jpg',
  rug: '/src/assets/images/service_rug_carpet_1797968013049.jpg',
  car: '/src/assets/images/service_car_seats_1797968013440.jpg',
  beforeSofa: '/src/assets/images/before_sofa_used_1797968638979.jpg',
  beforeChairs: '/src/assets/images/before_armchair_used_1797968639277.jpg',
  beforeMattress: '/src/assets/images/before_mattress_used_1797968639696.jpg',
  beforeCar: '/src/assets/images/before_car_seats_used_1797968645014.jpg',
} as const;

export interface BeforeAfterItem {
  id: string;
  label: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  whatsappContext: string;
}

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'ba-sofa',
    label: 'Sofá de tecido',
    title: 'Renovação visual em sofá de tecido',
    description:
      'Exemplo ilustrativo de como o uso diário escurece e opaca o estofado, enquanto a higienização profissional ajuda a recuperar a leveza e a aparência original do tecido.',
    beforeImage: IMAGES.beforeSofa,
    afterImage: IMAGES.hero,
    beforeAlt: 'Demonstração visual de sofá de tecido com sinais de uso antes da higienização',
    afterAlt: 'Demonstração visual do mesmo sofá de tecido limpo após a higienização',
    whatsappContext: 'Vi a comparação de sofá no site e quero solicitar um orçamento.',
  },
  {
    id: 'ba-poltrona',
    label: 'Poltronas e cadeiras',
    title: 'Poltrona e cadeiras com aspecto revitalizado',
    description:
      'Demonstração comparativa de áreas de contato frequente, mostrando a diferença visual entre tecidos com acúmulo de sujeira e superfícies higienizadas.',
    beforeImage: IMAGES.beforeChairs,
    afterImage: IMAGES.chairs,
    beforeAlt: 'Demonstração visual de poltrona e cadeiras com aspecto usado antes da higienização',
    afterAlt: 'Demonstração visual da mesma poltrona e cadeiras limpas após a higienização',
    whatsappContext: 'Vi a comparação de poltrona e cadeiras e quero solicitar um orçamento.',
  },
  {
    id: 'ba-colchao',
    label: 'Colchão',
    title: 'Mais frescor e leveza para o colchão',
    description:
      'Demonstração ilustrativa da superfície de um colchão com marcas leves de suor e uso contínuo em comparação ao visual limpo e cuidado.',
    beforeImage: IMAGES.beforeMattress,
    afterImage: IMAGES.mattress,
    beforeAlt: 'Demonstração visual de colchão com marcas de uso antes da higienização',
    afterAlt: 'Demonstração visual do mesmo colchão branco higienizado',
    whatsappContext: 'Vi a comparação de colchão no site e quero solicitar um orçamento.',
  },
  {
    id: 'ba-carro',
    label: 'Estofado automotivo',
    title: 'Bancos automotivos com aparência renovada',
    description:
      'Demonstração ilustrativa do interior do veículo com sujeira impregnada no tecido comparada à cabine limpa e confortável para o dia a dia.',
    beforeImage: IMAGES.beforeCar,
    afterImage: IMAGES.car,
    beforeAlt: 'Demonstração visual de bancos de carro sujos antes da higienização',
    afterAlt: 'Demonstração visual dos mesmos bancos de carro limpos após a higienização',
    whatsappContext: 'Vi a comparação de bancos automotivos e quero solicitar um orçamento.',
  },
];

export interface WhyCleanItem {
  id: string;
  title: string;
  description: string;
}

export const WHY_CLEAN_ITEMS: WhyCleanItem[] = [
  {
    id: 'acaros-poeira',
    title: 'Ácaros e poeira',
    description:
      'Com o uso diário, sofás, colchões e poltronas podem acumular poeira, partículas e ácaros. A higienização ajuda a reduzir esse acúmulo.',
  },
  {
    id: 'manchas-sujeiras',
    title: 'Manchas e sujeiras',
    description:
      'Resíduos de alimentos, bebidas, suor e sujeiras do cotidiano podem ficar impregnados nos tecidos. A limpeza adequada ajuda a recuperar a aparência do estofado.',
  },
  {
    id: 'maus-odores',
    title: 'Maus odores',
    description:
      'O uso frequente pode contribuir para o aparecimento de odores desagradáveis. A higienização ajuda a remover resíduos responsáveis por parte desses odores.',
  },
  {
    id: 'conservacao-moveis',
    title: 'Conservação dos móveis',
    description:
      'A limpeza adequada ajuda a preservar os tecidos e manter os estofados em melhores condições de uso.',
  },
  {
    id: 'bem-estar-familia',
    title: 'Bem-estar da família',
    description:
      'Manter os estofados limpos contribui para um ambiente mais agradável e confortável para toda a família.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Contato',
    description:
      'O cliente entra em contato pelo WhatsApp e informa o que deseja higienizar.',
  },
  {
    number: '02',
    title: 'Orçamento',
    description:
      'A equipe avalia as informações e apresenta o orçamento.',
  },
  {
    number: '03',
    title: 'Higienização',
    description:
      'O serviço é realizado com atenção ao tipo de tecido e às necessidades do estofado.',
  },
  {
    number: '04',
    title: 'Resultado',
    description:
      'O cliente recebe seu estofado higienizado e pronto para voltar a fazer parte da sua rotina.',
  },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
  image: string;
  imageAlt: string;
  whatsappContext: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'sofas',
    index: '01',
    title: 'Higienização de Sofás',
    category: 'Residencial e comercial',
    summary:
      'Limpeza profunda para sofás retráteis, de canto, fixos e modulados, removendo poeira acumulada, odores e sujeiras do uso diário com cuidado para preservar o tecido.',
    details: [
      'Sofás de 2, 3, 4 ou mais lugares',
      'Remoção de sujeira impregnada e poeira',
      'Acabamento cuidadoso nas costuras e encostos',
    ],
    image: IMAGES.sofa,
    imageAlt:
      'Profissional realizando higienização de sofá com equipamento de extração',
    whatsappContext: 'Tenho interesse em higienização de sofá.',
    featured: true,
  },
  {
    id: 'colchoes',
    index: '02',
    title: 'Higienização de Colchões',
    category: 'Conforto e descanso',
    summary:
      'Higienização completa para colchões de solteiro, casal, queen e king, contribuindo para um ambiente de descanso mais limpo, leve e agradável.',
    details: [
      'Solteiro, casal, queen e king',
      'Limpeza das faces e laterais do colchão',
      'Mais frescor e bem-estar para o quarto',
    ],
    image: IMAGES.mattress,
    imageAlt: 'Colchão branco limpo e higienizado em quarto bem iluminado',
    whatsappContext: 'Tenho interesse em higienização de colchão.',
  },
  {
    id: 'poltronas-cadeiras',
    index: '03',
    title: 'Poltronas e Cadeiras Estofadas',
    category: 'Salas, jantar e escritórios',
    summary:
      'Cuidado dedicado para poltronas decorativas, cadeiras de jantar e assentos de escritório, devolvendo boa aparência e sensação de limpeza aos ambientes.',
    details: [
      'Poltronas, pufes e recamiers',
      'Cadeiras estofadas de jantar e recepção',
      'Atenção especial às áreas de maior contato',
    ],
    image: IMAGES.chairs,
    imageAlt: 'Poltrona azul e cadeiras de jantar estofadas higienizadas',
    whatsappContext: 'Tenho interesse em higienização de poltronas ou cadeiras.',
  },
  {
    id: 'tapetes-carpetes',
    index: '04',
    title: 'Tapetes e Carpetes',
    category: 'Residências e empresas',
    summary:
      'Limpeza minuciosa para tapetes e carpetes que retêm poeira e marcas de circulação ao longo do tempo, respeitando a textura de cada fibra.',
    details: [
      'Tapetes de sala, quarto e corredores',
      'Carpetes residenciais e comerciais',
      'Realce da limpeza e da aparência do ambiente',
    ],
    image: IMAGES.rug,
    imageAlt: 'Tapete neutro limpo e macio em sala iluminada',
    whatsappContext: 'Tenho interesse em higienização de tapete ou carpete.',
  },
  {
    id: 'bancos-automotivos',
    index: '05',
    title: 'Bancos Automotivos',
    category: 'Higienização interna',
    summary:
      'Limpeza interna de bancos de tecido automotivo, ajudando a eliminar sujeiras acumuladas no dia a dia, marcas leves e odores desagradáveis no veículo.',
    details: [
      'Bancos dianteiros e traseiros em tecido',
      'Remoção de poeira e sujeiras de uso contínuo',
      'Cabine mais limpa e confortável para dirigir',
    ],
    image: IMAGES.car,
    imageAlt: 'Bancos automotivos de tecido limpos e bem cuidados',
    whatsappContext: 'Tenho interesse em higienização de bancos automotivos.',
  },
];

export type GalleryCategory = 'todos' | 'estofados' | 'colchoes-tapetes' | 'automotivo';

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'todos'>;
  categoryLabel: string;
  image: string;
  alt: string;
  whatsappContext: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-sala',
    title: 'Sala de estar completa',
    subtitle: 'Ambiente claro e aconchegante após o cuidado com o sofá',
    category: 'estofados',
    categoryLabel: 'Sofás e Estofados',
    image: IMAGES.hero,
    alt: 'Sala ampla com sofá bege limpo e almofadas organizadas',
    whatsappContext: 'Gostaria de orçamento para higienização de sofá.',
  },
  {
    id: 'g-extracao',
    title: 'Processo de extração em sofá',
    subtitle: 'Limpeza cuidadosa diretamente nas fibras do tecido',
    category: 'estofados',
    categoryLabel: 'Sofás e Estofados',
    image: IMAGES.sofa,
    alt: 'Detalhe da higienização por extração em estofado cinza',
    whatsappContext: 'Gostaria de orçamento para higienização de sofá.',
  },
  {
    id: 'g-colchao',
    title: 'Colchão higienizado',
    subtitle: 'Mais frescor e leveza para as noites de descanso',
    category: 'colchoes-tapetes',
    categoryLabel: 'Colchões e Tapetes',
    image: IMAGES.mattress,
    alt: 'Colchão branco limpo em quarto iluminado',
    whatsappContext: 'Gostaria de orçamento para higienização de colchão.',
  },
  {
    id: 'g-poltronas',
    title: 'Poltronas e cadeiras',
    subtitle: 'Atenção aos detalhes em cada encosto e assento',
    category: 'estofados',
    categoryLabel: 'Sofás e Estofados',
    image: IMAGES.chairs,
    alt: 'Poltrona azul e cadeiras de jantar estofadas em sala clara',
    whatsappContext: 'Gostaria de orçamento para poltronas ou cadeiras.',
  },
  {
    id: 'g-tapete',
    title: 'Tapete revitalizado',
    subtitle: 'Fibras limpas e aparência renovada para a sala',
    category: 'colchoes-tapetes',
    categoryLabel: 'Colchões e Tapetes',
    image: IMAGES.rug,
    alt: 'Tapete de sala claro e limpo sobre piso de madeira',
    whatsappContext: 'Gostaria de orçamento para higienização de tapete.',
  },
  {
    id: 'g-carro',
    title: 'Interior automotivo limpo',
    subtitle: 'Bancos em tecido cuidados para o uso diário',
    category: 'automotivo',
    categoryLabel: 'Automotivo',
    image: IMAGES.car,
    alt: 'Interior de carro com bancos de tecido higienizados',
    whatsappContext: 'Gostaria de orçamento para bancos automotivos.',
  },
];

export interface DifferentialItem {
  index: string;
  title: string;
  description: string;
}

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    index: '01',
    title: 'Mais de 6 anos de experiência',
    description:
      'Trajetória dedicada ao cuidado e à higienização de estofados, trazendo segurança e método em cada atendimento.',
  },
  {
    index: '02',
    title: 'Atendimento em Arinos – MG',
    description:
      'Presença local em Arinos – Minas Gerais, com pontualidade combinada e facilidade para agendar no melhor horário.',
  },
  {
    index: '03',
    title: 'Atenção aos detalhes',
    description:
      'Execução criteriosa em assentos, encostos, braços e costuras, sem pressa e com foco no resultado final.',
  },
  {
    index: '04',
    title: 'Cuidado com diferentes tecidos',
    description:
      'Avaliamos o material de cada estofado antes de iniciar para respeitar a textura e preservar a peça.',
  },
  {
    index: '05',
    title: 'Atendimento personalizado',
    description:
      'Cada ambiente tem sua necessidade. Ouvimos você para indicar o cuidado adequado para cada item.',
  },
  {
    index: '06',
    title: 'Facilidade para orçamentos',
    description:
      'Solicite seu orçamento sem compromisso diretamente pelo WhatsApp, de forma rápida e transparente.',
  },
  {
    index: '07',
    title: 'Compromisso com a satisfação',
    description:
      'Dedicação do primeiro contato até a entrega do estofado pronto para voltar a fazer parte da sua rotina.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-orcamento',
    question: 'Como faço para solicitar um orçamento?',
    answer:
      'Basta clicar em qualquer botão de WhatsApp do site ou chamar no número (38) 99907-1833. Informe o tipo de peça que deseja higienizar e, se possível, envie uma foto para facilitarmos a avaliação.',
  },
  {
    id: 'faq-servicos',
    question: 'Quais serviços a YANNIS HIGIENIZAÇÃO realiza?',
    answer:
      'Realizamos higienização de sofás, colchões, poltronas, cadeiras estofadas, tapetes, carpetes e bancos automotivos em tecido.',
  },
  {
    id: 'faq-local',
    question: 'O serviço é feito na minha casa ou empresa?',
    answer:
      'Sim. Atendemos residências e ambientes comerciais em Arinos – MG, levando os equipamentos necessários até o local no horário combinado pelo WhatsApp.',
  },
  {
    id: 'faq-preparo',
    question: 'Preciso preparar o ambiente antes da chegada?',
    answer:
      'Recomendamos apenas retirar objetos soltos próximos ao estofado e deixar um espaço livre ao redor da peça para facilitar a movimentação durante a higienização.',
  },
  {
    id: 'faq-secagem',
    question: 'Quais cuidados ajudam na secagem após a higienização?',
    answer:
      'Após o término, manter o ambiente ventilado com janelas abertas ou circulação de ar ajuda a secar de forma natural e uniforme. Ao final do atendimento, passamos as orientações para o seu caso.',
  },
  {
    id: 'faq-regiao',
    question: 'Qual é a região de atendimento?',
    answer:
      'Atendemos Arinos – Minas Gerais. Caso queira consultar disponibilidade para o seu bairro ou região próxima, é só enviar uma mensagem pelo WhatsApp.',
  },
];
