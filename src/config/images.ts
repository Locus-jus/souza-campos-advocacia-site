/**
 * =====================================================
 * CENTRAL DE IMAGENS — TROQUE AS FOTOS AQUI (+ /public)
 * =====================================================
 *
 * Este arquivo é a ÚNICA fonte de verdade para os
 * caminhos das imagens. Os componentes importam estes
 * valores — não há caminho "hard-coded" espalhado.
 *
 * -----------------------------------------------------
 * COMO TROCAR A IMAGEM PRINCIPAL DO HERO
 * -----------------------------------------------------
 * 1. Substitua o arquivo:
 *      /public/images/hero/hero-main.svg
 *    (ou gere uma foto .jpg e crie /public/images/hero/)
 *
 * 2. Mantenha preferência por:
 *    - retratos verticais (3:4 ou mais altos);
 *    - fundo neutro (cinza claro / estúdio);
 *    - iluminação difusa profissional;
 *    - resolução mínima 1600x2000px.
 *
 * 3. Altere o caminho abaixo para o novo arquivo.
 *    ATENÇÃO: mantenha o nome do arquivo (hero-main)
 *    sempre que possível para não quebrar referências
 *    internas e cache do CDN.
 */

/** Imagem principal do HERO (retrato de estúdio). */
export const HERO_IMAGE = '/images/hero/hero-main.svg';

/** Imagem institucional "As duas advogadas" (seção Sobre). */
export const ABOUT_IMAGE = '/images/team/dupla-advogadas.svg';

/** Retrato da advogada 1 (card 1 da Equipe). */
export const TEAM_IMAGE_1 = '/images/team/advogada-1.svg';

/** Retrato da advogada 2 (card 2 da Equipe). */
export const TEAM_IMAGE_2 = '/images/team/advogada-2.svg';

/** Logotipo estático em arquivo (assets / Open Graph). */
export const LOGO_IMAGE = '/images/logo/logo-souza-campos.svg';

/**
 * Objeto consolidado (compatível com o restante do código).
 * Para trocar uma imagem, edite APENAS os valores acima.
 */
export const IMAGES = {
  hero: HERO_IMAGE,
  institutional: ABOUT_IMAGE,
  team1: TEAM_IMAGE_1,
  team2: TEAM_IMAGE_2,
  logo: LOGO_IMAGE,
} as const;