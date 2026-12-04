import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const BASE = 'https://steven.lefthanddev.com'
const ROUTES = [
  '',
  '/about',
  '/experience',
  '/projects',
  '/education',
  '/skills',
  '/professional-development',
  '/contact',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${BASE}${route}`,
    lastModified: new Date('2026-12-04'),
  }))
}
