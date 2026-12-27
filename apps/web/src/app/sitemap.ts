import type { MetadataRoute } from 'next';
import { INDIAN_CITIES, INDIAN_STATES } from '@bharat-bullion/core';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/india`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/calculator`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/compare`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/alerts`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ];

  const stateRoutes: MetadataRoute.Sitemap = INDIAN_STATES.map((state) => ({
    url: `${SITE_URL}/india/${state.slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  const cityRoutes: MetadataRoute.Sitemap = INDIAN_CITIES.map((city) => ({
    url: `${SITE_URL}/india/${city.stateSlug}/${city.slug}`,
    lastModified: now,
    changeFrequency: 'hourly',
    priority: 0.9,
  }));

  return [...coreRoutes, ...stateRoutes, ...cityRoutes];
}
