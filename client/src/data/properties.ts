export type PropertyPhoto = {
  /** Nome do arquivo na pasta "fotos", sem extensão. Subpastas: "casa-jardim/01". */
  name: string;
  alt: string;
};

export type Property = {
  /** Endereço da página: letras minúsculas, números e hífens. Não repita. */
  slug: string;
  title: string;
  category: string;
  /** Selo curto exibido sobre a foto. */
  highlight: string;
  purpose: "venda" | "aluguel";
  status: "disponivel" | "reservado" | "vendido" | "alugado";
  /** Em reais. null mostra "Valor sob consulta". */
  price: number | null;
  /** Campos vazios ou null não aparecem no site. */
  neighborhood: string;
  city: string;
  area: number | null;
  bedrooms: number | null;
  suites: number | null;
  parking: number | null;
  description: string[];
  features: string[];
  /** A primeira foto é a capa. */
  photos: PropertyPhoto[];
  /** true = imóvel fictício. Impede a publicação do site. */
  demo: boolean;
};

export const properties: Property[] = [
  {
    slug: "casa-de-linhas-puras",
    title: "Casa de linhas puras",
    category: "Arquitetura contemporânea",
    highlight: "Luz natural",
    purpose: "venda",
    status: "disponivel",
    price: null,
    neighborhood: "",
    city: "",
    area: 248,
    bedrooms: 3,
    suites: 3,
    parking: null,
    description: ["Uma residência de linguagem contemporânea, marcada por volumes leves e integração visual com o jardim."],
    features: ["Linhas contemporâneas", "Jardim privativo", "Ambientes integrados", "Boa entrada de luz natural"],
    photos: [
      { name: "residencia-contemporanea", alt: "Casa contemporânea de linhas geométricas e jardim frontal" },
      { name: "casa-arquitetura", alt: "Casa com arquitetura moderna" },
      { name: "interior-luxuoso", alt: "Sala ampla com janelas altas e luz natural" },
    ],
    demo: true,
  },
  {
    slug: "refugio-dentro-da-cidade",
    title: "Um refúgio dentro da cidade",
    category: "Casa com pátio",
    highlight: "Área aberta",
    purpose: "venda",
    status: "disponivel",
    price: null,
    neighborhood: "",
    city: "",
    area: 310,
    bedrooms: 4,
    suites: null,
    parking: null,
    description: ["Uma casa que aproxima os espaços internos da área externa, com pátio e luz como protagonistas."],
    features: ["Pátio integrado", "Área externa", "Espaços para convívio", "Paisagismo como destaque"],
    photos: [
      { name: "casa-patio", alt: "Casa integrada a um pátio com piscina" },
      { name: "residencia-contemporanea", alt: "Residência com volumes contemporâneos" },
      { name: "interior-luxuoso", alt: "Sala ampla com acabamentos claros" },
    ],
    demo: true,
  },
  {
    slug: "espaco-para-viver-com-calma",
    title: "Espaço para viver com calma",
    category: "Interiores autorais",
    highlight: "Design autoral",
    purpose: "venda",
    status: "disponivel",
    price: null,
    neighborhood: "",
    city: "",
    area: 186,
    bedrooms: 2,
    suites: 2,
    parking: null,
    description: ["Um interior sereno, com grandes aberturas e materiais que deixam a luz conduzir a atmosfera."],
    features: ["Planta aberta", "Janelas amplas", "Acabamentos naturais", "Sala com integração visual"],
    photos: [
      { name: "interior-luxuoso", alt: "Sala ampla com acabamentos contemporâneos e luz natural" },
      { name: "casa-patio", alt: "Interior integrado à área externa" },
      { name: "residencia-contemporanea", alt: "Arquitetura residencial contemporânea" },
    ],
    demo: true,
  },
];
