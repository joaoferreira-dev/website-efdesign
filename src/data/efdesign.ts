export interface CepScenario {
  id: string;
  city: string;
  cep: string;
  ibge: string;
  fiscalRule: string;
  nfeStatus: string;
  billing: string;
}

export interface ProductChapter {
  id: 'fleeto' | 'ocupo' | 'fluxia' | 'publisher';
  name: string;
  summary: string;
  detail: string;
  url: string;
  urlLabel: string;
}

export interface CaseItem {
  id: string;
  client: string;
  outcome: string;
  detail: string;
  url: string;
}

export interface ScopeOption {
  layers: 1 | 2 | 3;
  id: string;
  label: string;
  title: string;
  description: string;
  items: string[];
}

export const BRAND = {
  name: 'EF/DESIGN',
  city: 'São Paulo/SP',
  email: 'contato@efdesign.com.br',
  phoneDisplay: '(11) 3774-0771',
  whatsappUrl: 'https://wa.me/551137740771',
} as const;

export const NAV_LINKS = [
  { id: 'sob-medida', label: 'Sob medida', href: '#sob-medida' },
  { id: 'produtos', label: 'Produtos', href: '#produtos' },
  { id: 'cases', label: 'Cases', href: '#cases' },
  { id: 'contato', label: 'Contato', href: '#contato' },
] as const;

export const CEP_SCENARIOS: CepScenario[] = [
  {
    id: 'sp',
    city: 'São Paulo',
    cep: '05539-080',
    ibge: 'São Paulo · SP (IBGE 3550308)',
    fiscalRule: 'ICMS interno 18% · CFOP 5102',
    nfeStatus: 'NF-e SEFAZ-SP · Série filial 01',
    billing: 'Pix e boleto registrados com baixa automática',
  },
  {
    id: 'santos',
    city: 'Santos',
    cep: '11015-000',
    ibge: 'Santos · SP (IBGE 3548500)',
    fiscalRule: 'Prazo calculado pela fila WMS da fábrica',
    nfeStatus: 'NF-e SEFAZ-SP · Série filial 02',
    billing: 'Aviso de entrega enviado ao cliente no WhatsApp',
  },
  {
    id: 'rj',
    city: 'Rio de Janeiro',
    cep: '22041-001',
    ibge: 'Rio de Janeiro · RJ (IBGE 3304557)',
    fiscalRule: 'DIFAL e Substituição Tributária RJ',
    nfeStatus: 'NF-e interestadual · XML validado',
    billing: 'Comissão líquida calculada para o representante',
  },
];

export const PRODUCT_CHAPTERS: ProductChapter[] = [
  {
    id: 'fleeto',
    name: 'Fleeto',
    summary: 'Logística de entregas, rotas e WMS com aplicativo para motoristas.',
    detail:
      'Calcula as paradas do dia, acompanha assinatura e checklist do veículo em campo e avisa o destinatário no WhatsApp. Em uso na Madeiramar, com apps iOS e Android aprovados na primeira análise em julho de 2026.',
    url: 'https://fleeto.com.br',
    urlLabel: 'fleeto.com.br',
  },
  {
    id: 'ocupo',
    name: 'Ocupo',
    summary: 'PMS, motor de reservas e atendimento no WhatsApp sobre a mesma disponibilidade.',
    detail:
      'A diária vendida no site sai do WhatsApp e da recepção no mesmo instante. Importa Booking e Airbnb por iCal a cada 5 minutos com aviso de conflito, FNRH e RevPAR.',
    url: 'https://ocupo.com.br',
    urlLabel: 'ocupo.com.br',
  },
  {
    id: 'fluxia',
    name: 'FluxIA',
    summary: 'Agentes de IA no WhatsApp e redes com passagem automática para humano.',
    detail:
      'Unifica WhatsApp, Instagram, Messenger, Telegram e chat do site num só painel. Cada empresa define suas regras de vendas, suporte, leitura de áudio e limite de autonomia.',
    url: 'https://fluxia.app',
    urlLabel: 'fluxia.app',
  },
  {
    id: 'publisher',
    name: 'Publisher',
    summary: 'Pauta, aprovação pelo celular e agendamento para agências de marketing.',
    detail:
      'O cliente aprova ou edita cada peça direto do telefone, recebe aviso por WhatsApp e o sistema publica na data marcada no Instagram e LinkedIn com tokens protegidos em AES-256-GCM.',
    url: 'https://app.efdesign.com.br',
    urlLabel: 'app.efdesign.com.br',
  },
];

export const PUBLISHED_APPS = [
  { name: 'iGarage', note: 'Gestão de custos do carro', url: 'https://igarage.com.br/' },
  { name: 'Food Tracker', note: 'Diário alimentar com foto', url: 'https://foodtracker.com.br/' },
  { name: 'Onews', note: 'Clube de orgânicos', url: 'https://onews.com.br/' },
  { name: 'Fleeto Motorista', note: 'Rotas e comprovante em campo', url: 'https://fleeto.com.br/' },
];

export const PRODUCTION_CASES: CaseItem[] = [
  {
    id: 'episo',
    client: 'ePiso',
    outcome: 'ERP multi-filial para 5 unidades, NF-e com contingência e estoque público no site.',
    detail:
      'Orçamento, pedido, faturamento, boleto e Pix com baixa automática, comissão por representante com estorno proporcional, XML de fornecedor e importação por contêiner.',
    url: 'https://episo.com.br',
  },
  {
    id: 'madeiramar',
    client: 'Madeiramar',
    outcome: 'Loja WooCommerce headless com 4.820 produtos integrada à intranet comercial e ao Fleeto.',
    detail:
      'Fornecedora em Santos desde 1949. SEO técnico em 234 categorias, pedido de corte de MDF via WhatsApp e intranet com vendas do dia, margem e 5 níveis de acesso.',
    url: 'https://madeiramar.com.br',
  },
  {
    id: 'welight',
    client: 'WeLight',
    outcome: 'Portfólio bilíngue de arquitetura luminotécnica com 29 projetos e URLs traduzidas.',
    detail:
      'Versão completa em português e inglês destacando prêmios de 2024 a 2026, registro de idioma no contato e hospedagem dedicada.',
    url: 'https://welight.com.br',
  },
  {
    id: 'trust',
    client: 'Trust Iluminação',
    outcome: 'Catálogo técnico headless com filtros, PDFs e orçamento com curva fotométrica no WhatsApp.',
    detail:
      'Estrutura pensada para especificadores desde 1974, unindo busca instantânea por especificação técnica e atendimento comercial direto.',
    url: 'https://trustiluminacao.com.br',
  },
  {
    id: 'catalogos',
    client: 'Llussá · Wish Design · Camaleando',
    outcome: 'Catálogos sob medida com carrinho de orçamento multi-itens e aceite online por link.',
    detail:
      'Vitrines de mobiliário e marcenaria sem preço aberto ao público, painel administrativo de propostas, validade e prazos de produção.',
    url: 'https://llussamarcenaria.com.br',
  },
];

export const SCOPE_OPTIONS: ScopeOption[] = [
  {
    layers: 1,
    id: 'sites',
    label: 'Sites e lojas',
    title: 'Presença digital conectada à operação',
    description:
      'Portfólios, catálogos com carrinho de orçamento e lojas WooCommerce headless em servidor dedicado mantido pela nossa equipe.',
    items: [
      'SEO técnico por produto, dados estruturados e sitemap dinâmico',
      'Integração direta com estoque no ERP e atendimento no WhatsApp',
      'Ajustes e suporte contínuo após a publicação',
    ],
  },
  {
    layers: 2,
    id: 'sistemas',
    label: 'Sistemas sob medida',
    title: 'ERP, intranet e portais sem software genérico',
    description:
      'Desenhados com quem opera na recepção, faturamento e expedição. A proposta chega como protótipo HTML clicável antes da aprovação.',
    items: [
      'Dedução automática de campos fiscais e operacionais',
      'Emissão de NF-e na SEFAZ, Pix e boleto com baixa automática',
      'Evolução contínua de novos módulos sem parar a empresa',
    ],
  },
  {
    layers: 3,
    id: 'ecossistema',
    label: 'Apps e agentes de IA',
    title: 'Gestão central, lojas Apple/Google e atendimento',
    description:
      'Sistema central conectado a aplicativos nativos publicados na App Store e Google Play e agentes de IA no WhatsApp com revisão humana.',
    items: [
      'Do código à aprovação oficial na App Store e no Google Play',
      'Agentes de IA multicanal com transferência automática para humano',
      'Entrega acelerada por agentes de IA com validação em dados reais',
    ],
  },
];
