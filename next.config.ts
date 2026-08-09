import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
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