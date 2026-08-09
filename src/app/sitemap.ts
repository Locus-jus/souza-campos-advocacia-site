/**
 * =====================================================
 * SITEMAP.XML — GERAÇÃO AUTOMÁTICA (Next.js App Router)
 * =====================================================
 *
 * A URL base vem de src/config/site.ts (SITE.url).
 */

import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';

/** Rota estática obrigatória para funcionar com output: export. */
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}