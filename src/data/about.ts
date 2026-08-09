/**
 * =====================================================
 * CONTEÚDO DA SEÇÃO "SOBRE O ESCRITÓRIO"
 * =====================================================
 *
 * COMO EDITAR:
 *  - paragraphs: ajuste os parágrafos institucionais.
 *  - stats: os indicadores numerados. Todas as
 *        alterações bonas ficam __aqui__, e não nos
 *        componentes.
 *  - A foto da dupla é controlada em src/config/images.ts
 */

export type AboutStat = {
  value: string;
  suffix: string;
  label: string;
};

export const ABOUT = {
  eyebrow: 'Institucional',
  title: 'Souza & Campos',
  subtitle: 'Advocacia e Consultoria Jurídica',

  /** Parágrafos da apresentação — edite livremente. */
  paragraphs: [
    'O Souza & Campos nasceu de uma advocacia de excelência: técnica apurada, ética inegociável e um relacionamento próximo com cada cliente. Atuamos de forma consultiva e contenciosa, equilibrando estratégia jurídica com segurança, discrição e responsabilidade em cada decisão.',
    'Mais do que solucionar demandas, acompanhamos trajetórias. Cada cliente recebe uma solução desenhada sob medida, com comunicação clara e acessível e dedicação integral — do primeiro contato ao desfecho final.',
  ],

  /** Valores que aparecem em checklist ao lado do texto. */
  values: [
    'Ética profissional',
    'Atuação técnica especializada',
    'Sigilo absoluto',
    'Transparência na condução',
    'Relacionamento próximo',
    'Acompanhamento estratégico',
  ],

  /** Indicadores editáveis exibidos no rodapé da seção. */
  stats: [
    { value: '02', suffix: '', label: 'Advogadas co-fundadoras' },
    { value: '07', suffix: '', label: 'Áreas de especialidade' },
    { value: '100', suffix: '%', label: 'Comprometimento' },
  ],
} as const;