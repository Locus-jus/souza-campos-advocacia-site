/**
 * =====================================================
 * NAVEGAÇÃO DO MENU — SOUZA & CAMPOS
 * =====================================================
 *
 * COMO EDITAR:
 *  - Cada item aponta para a âncora de uma seção no
 *    momento do site (página única). O href usa "#id".
 *  - IMPORTANTE: use APENAS "#id" (sem "/" na frente).
 *    Isso garante que as âncoras funcionem também em
 *    subdiretórios de hospedagem (GitHub Pages).
 *  - O "id" aqui DEVE combinar com o atributo "id"
 *    da <section> correspondente em src/app/page.tsx.
 *  - Para adicionar/remover um link, edite este array.
 */

export type NavItem = {
  label: string;
  href: string;
};

export const NAVIGATION: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Áreas de Atuação', href: '#areas-de-atuacao' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Contato', href: '#contato' },
];