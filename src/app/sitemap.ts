import { execFileSync } from 'node:child_process';
import path from 'node:path';

import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/content/company';
import { publishedInsights } from '@/content/insights';
import { routes } from '@/content/nav';

function pageLastModified(routePath: string): string | undefined {
  const segments = routePath.split('/').filter(Boolean);
  const sourcePath = path.join('src', 'app', ...segments, 'page.tsx');
  try {
    return (
      execFileSync('git', ['log', '-1', '--format=%cI', '--', sourcePath], {
        cwd: process.cwd(),
        encoding: 'utf8',
      }).trim() || undefined
    );
  } catch {
    return undefined;
  }
}

const canonicalUrl = (routePath: string) =>
  `${SITE_URL}${routePath === '/' ? '/' : routePath}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = routes.map(route => ({
    url: canonicalUrl(route.path),
    lastModified: pageLastModified(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const insightRoutes = publishedInsights.map(article => ({
    url: canonicalUrl(`/blog/${article.slug}`),
    lastModified: article.updatedOn ?? article.publishedOn,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...insightRoutes];
}
