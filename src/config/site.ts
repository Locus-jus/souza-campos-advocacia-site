/**
 * =====================================================
 * CONFIGURAÇÕES GERAIS DO SITE — SOUZA & CAMPOS
 * =====================================================
 *
 * Este arquivo concentra TODAS as informações
 * institucionais que podem ser editadas sem tocar
 * nos componentes.
 *
 * COMO EDITAR:
 *  1. Altere o valor da propriedade desejada abaixo.
 *  2. Não renomeie as chaves (name, url, email, ...)
 *     para não quebrar referências no projeto.
 *  3. Valores como telefone/e-mail/endereço abastecem
 *     automaticamente o Header, Contato, Footer, a
 *     metadata (SEO) e o Schema.org do site.
 *
 * EXEMPLO RÁPIDO:
 *  - Trocar o telefone -> edite "phone" e "phoneLabel".
 *  - Trocar o e-mail   -> edite "email".
 */

export const SITE = {
  /** Nome oficial do escritório (usado no rodapé e no SEO). */
  name: 'Souza & Campos',

  /** Subtítulo institucional mostrado abaixo da marca. */
  tagline: 'Advocacia e Consultoria Jurídica',

  /**
   * URL pública do site.
   * ATENÇÃO: troque pela URL real após a publicação
   * (ex.: https://www.souzaecampos.com.br). Alimenta o
   * sitemap, o robots.txt, o SEO e o Schema.org.
   */
  url: 'https://www.souzaecampos.com.br',

  /** E-mail institucional exibido nas seções de contato. */
  email: 'escritoriosouzaecampos@gmail.com',

  /** Telefones para exibição no site. */
  phones: [
    { label: '(38) 9 9837-0303', tel: '+5538998370303' },
    { label: '(38) 9 9930-7168', tel: '+5538999307168' },
  ],

  /** WhatsApp somente números (55 + número). */
  whatsapp: '5531979215992',

  /** Endereço institucional. */
  address: 'Rua Desembargador Elias Pintos, 296\nCurvelo — MG',

  /** Horário de atendimento exibido na seção Contato. */
  hours: 'Segunda a sexta, das 9h às 18h',

  /** Descrição institucional (SEO + Open Graph/Twitter). */
  description:
    'Escritório de advocacia com atuação em Direito Civil, Direito do Trabalho, Direito de Família e Consultoria Jurídica, oferecendo atendimento personalizado, estratégia jurídica e excelência técnica.',

  /** Ano de fundação usado no Schema.org (edite quando souber). */
  foundingYear: 2020,

  /** Imagem padrão de compartilhamento social (Open Graph). */
  ogImage: '/images/hero/hero-main.jpeg',
} as const;