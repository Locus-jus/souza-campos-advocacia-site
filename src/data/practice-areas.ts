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
  | 'civil'
  | 'trabalho'
  | 'familia'
  | 'consumidor'
  | 'consultoria'
  | 'contratos'
  | 'previdenciario';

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
    key: 'civil',
    title: 'Direito Civil',
    description:
      'Atuação consultiva e contenciosa em relações civis, com abordagem técnica e estratégica.',
    points: ['Responsabilidades civil e contratual', 'Indenizações e danos', 'Propriedade e posse'],
  },
  {
    key: 'trabalho',
    title: 'Direito do Trabalho',
    description:
      'Defesa estratégica de trabalhadores e empresas em todos os graus da Justiça do Trabalho.',
    points: ['Reclamações trabalhistas', 'Acordos e negociações', 'Auditorias preventivas'],
  },
  {
    key: 'familia',
    title: 'Direito de Família',
    description:
      'Cuidado humano e técnica para as relações familiares, sempre preservando sigilo e respeito.',
    points: ['Divórcio e dissolução', 'Guarda, convivência e pensão', 'Inventários e partilhas'],
  },
  {
    key: 'consumidor',
    title: 'Direito do Consumidor',
    description:
      'Defesa do consumidor perante instituições, fornecedores e prestadores de serviços.',
    points: ['Cobranças abusivas', 'Planos e contratos de serviço', 'Danos morais e materiais'],
  },
  {
    key: 'consultoria',
    title: 'Consultoria Jurídica',
    description:
      'Assessoria preventiva e pareceres técnicos para decisões seguras e planejadas.',
    points: ['Pareceres e opiniões legais', 'Due diligence', 'Planejamento de riscos'],
  },
  {
    key: 'contratos',
    title: 'Contratos e Obrigações',
    description:
      'Elaboração, revisão e negociação de contratos com visão técnica e comercial.',
    points: ['Contratos civis e empresariais', 'Revisão e renegociação', 'Cláusulas de proteção'],
  },
  {
    key: 'previdenciario',
    title: 'Direito Previdenciário',
    description:
      'Assessoria em benefícios do INSS e previdência, do planejamento à revisão de valores.',
    points: ['Aposentadorias e pensões', 'Benefícios por incapacidade', 'Planejamento previdenciário'],
  },
];