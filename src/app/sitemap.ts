/**
 * =====================================================
 * SITEMAP.XML — GERAÇÃO AUTOMÁTICA (Next.js App Router)
 * =====================================================
 *
 * A URL base vem de src/config/site.ts (SITE.url).
 */

import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';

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