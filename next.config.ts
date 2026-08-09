import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /**
   * ------------------------------------------------------------------
   * GITHUB PAGES — PUBLICACAO ESTATICA
   * ------------------------------------------------------------------
   * - output: 'export'      -> gera o site estatico em /out
   * - basePath              -> caminho do subdiretorio do repositorio
   *                            (ex.: https://locus-jus.github.io/<repo>/)
   * - images.unoptimized    -> export nao suporta otimizacao de imagem
   * - trailingSlash         -> URLs com barra no final (recomendado)
   *
   * IMPORTANTE: se o projeto mudar de nome no GitHub, atualize o
   * basePath para "/precisamente-o-nome-do-repositorio".
   */
  output: 'export',
  basePath: '/souza-campos-advocacia-site',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,

  /**
   * Define a raiz do projeto para o Turbopack.
   * Evita que o Next.js confunda com o workspace da
   * pasta-pai (ex.: OneDrive com outros projetos).
   */
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;