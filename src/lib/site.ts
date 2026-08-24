export const siteConfig = {
  name: "Lua Cheia Artigos Religiosos",
  shortName: "Lua Cheia",
  tagline: "Tradição, fé e respeito em cada detalhe.",
  city: "Rio de Janeiro — RJ",
  description:
    "Lua Cheia Artigos Religiosos — artigos religiosos de matrizes africanas no Rio de Janeiro. Tradição, fé e respeito em cada detalhe.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  instagram: {
    handle: "@luacheia.artigosreligiosos",
    url: "https://www.instagram.com/luacheia.artigosreligiosos",
  },
  address: {
    full: "R. Letícia, SN - LT 1 QD 80 - Guaratiba, Rio de Janeiro - RJ, 23031-191",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Lua%20Cheia%20Artigos%20Religiosos",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Lua%20Cheia%20Artigos%20Religiosos&output=embed",
  },
  hours: [
    { day: "Segunda-feira", time: "09:00–17:45", closed: false, highlight: false },
    { day: "Terça-feira", time: "09:00–17:45", closed: false, highlight: false },
    { day: "Quarta-feira", time: "09:00–17:45", closed: false, highlight: false },
    { day: "Quinta-feira", time: "09:00–17:45", closed: false, highlight: false },
    { day: "Sexta-feira", time: "09:00–17:45", closed: false, highlight: false },
    { day: "Sábado", time: "09:00–14:00", closed: false, highlight: true },
    { day: "Domingo", time: "Fechado", closed: true, highlight: false },
  ],
  navItems: [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Categorias", href: "#categorias" },
    { label: "Nossa Loja", href: "#loja" },
    { label: "Contato", href: "#contato" },
  ],
} as const;

export type Category = {
  id: string;
  title: string;
  description: string;
};

export const categories: Category[] = [
  {
    id: "orixas",
    title: "Artigos para Orixás",
    description:
      "Peças pensadas para o culto, a devoção e os rituais de cada casa.",
  },
  {
    id: "guias",
    title: "Guias e fios",
    description:
      "Guias e fios confeccionados com cuidado e respeito à tradição.",
  },
  {
    id: "velas",
    title: "Velas e elementos ritualísticos",
    description:
      "Luz, presença e intenção para os momentos de fé e de recolhimento.",
  },
  {
    id: "imagens",
    title: "Imagens e representações",
    description:
      "Imagens e objetos de devoção para o altar e para o espaço sagrado.",
  },
  {
    id: "ervas",
    title: "Ervas e elementos naturais",
    description:
      "Elementos da natureza que acompanham práticas, banhos e tradições.",
  },
  {
    id: "vestimentas",
    title: "Vestimentas e acessórios",
    description:
      "Peças para o uso cerimonial e para a vivência cotidiana da fé.",
  },
  {
    id: "outros",
    title: "Outros artigos religiosos",
    description:
      "Um universo de artigos selecionados com curadoria e respeito.",
  },
];

export const values = [
  "Respeito",
  "Tradição",
  "Ancestralidade",
  "Fé",
  "Cuidado",
  "Qualidade",
] as const;

export const experiencePillars = [
  {
    number: "01",
    title: "Atendimento com respeito",
    description:
      "Um espaço acolhedor, onde cada pessoa é recebida com escuta, cuidado e respeito à sua fé.",
  },
  {
    number: "02",
    title: "Curadoria com propósito",
    description:
      "Produtos escolhidos com atenção ao significado que carregam para quem os utiliza.",
  },
  {
    number: "03",
    title: "Conexão com a tradição",
    description:
      "Um convite à vivência da ancestralidade e da espiritualidade no dia a dia.",
  },
] as const;
