import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.izpe.com';
  const currentDate = new Date();

  // Core main pages of the portal
  const corePages = [
    '',
    '/about',
    '/applications',
    '/archive',
    '/casimir-effect',
    '/energy-comparisons',
    '/faq',
    '/free-energy-myth',
    '/get-involved',
    '/glossary',
    '/interpretations-of-i',
    '/timeline',
    '/what-is-zpe',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: (route === '' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Detailed dynamic energy-comparisons sub-pages
  const categories = [
    'chemical',
    'fusion',
    'geothermal',
    'gravitational',
    'hydroelectric',
    'kinetic',
    'nuclear',
    'solar',
    'sound',
    'thermal',
    'wind',
  ].map((category) => ({
    url: `${baseUrl}/energy-comparisons/${category}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...corePages, ...categories];
}
