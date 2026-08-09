/**
 * =====================================================
 * ROBOTS.TXT — GERAÇÃO AUTOMÁTICA (Next.js App Router)
 * =====================================================
 *
 * Permite a indexação completa do site e informa o
 * endereço do sitemap para os buscadores.
 */

import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';

/** Rota estática: gerada no build (compatível com output: export). */
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}