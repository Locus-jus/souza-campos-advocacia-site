/**
 * =====================================================
 * ÁREAS DE ATUAÇÃO — CARDS PREMIUM
 * =====================================================
 *
 * COMO EDITAR:
 *  - Adicione/remova itens livremente. O layout em grid
 *    se reorganiza sozinho (3 por linha no desktop).
 *  - "icon" aceita as chaves: civil | trabalho | familia
 *    | consumidor | consultoria | contratos | previdenciario.
 *  - "points" são os destaques exibidos dentro do card.
 */

export type PracticeAreaKey =
  | 'previdenciario'
  | 'trabalho'
  | 'civil'
  | 'sucessoes'
  | 'familia'
  | 'consumidor';

export type PracticeArea = {
  key: PracticeAreaKey;
  title: string;
  /** Descrição curta exibida no card. */
  description: string;
  /** Tópicos de destaque (list bullets). */
  points: string[];
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    key: 'previdenciario',
    title: 'Direito Previdenciário',
    description:
      'Assessoria em benefícios do INSS e previdência, do planejamento à revisão de valores.',
    points: ['Aposentadorias e pensões', 'Benefícios por incapacidade', 'Planejamento previdenciário'],
  },
  {
    key: 'trabalho',
    title: 'Direito do Trabalho',
    description:
      'Defesa estratégica de trabalhadores e empresas em todos os graus da Justiça do Trabalho.',
    points: ['Reclamações trabalhistas', 'Acordos e negociações', 'Auditorias preventivas'],
  },
  {
    key: 'civil',
    title: 'Direito Civil',
    description:
      'Atuação consultiva e contenciosa em relações civis, com abordagem técnica e estratégica.',
    points: ['Responsabilidades civil e contratual', 'Indenizações e danos', 'Propriedade e posse'],
  },
  {
    key: 'sucessoes',
    title: 'Sucessões',
    description:
      'Planejamento e resolução de questões sucessórias com segurança jurídica e sensibilidade.',
    points: ['Inventários e partilhas', 'Testamentos e planejamento', 'Doações e holdings familiares'],
  },
  {
    key: 'familia',
    title: 'Direito de Família',
    description:
      'Cuidado humano e técnica para as relações familiares, sempre preservando sigilo e respeito.',
    points: ['Divórcio e dissolução', 'Guarda, convivência e pensão', 'União estável'],
  },
  {
    key: 'consumidor',
    title: 'Direito do Consumidor',
    description:
      'Defesa do consumidor perante instituições, fornecedores e prestadores de serviços.',
    points: ['Cobranças abusivas', 'Planos e contratos de serviço', 'Danos morais e materiais'],
  },
];