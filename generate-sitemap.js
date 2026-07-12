const fs = require('fs');
const path = require('path');

const baseUrl = 'https://www.izpe.com';
const currentDate = new Date().toISOString().split('T')[0];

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
];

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
];

function generateSitemap() {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  // Core pages
  corePages.forEach((route) => {
    const url = `${baseUrl}${route}`;
    const priority = route === '' ? '1.0' : '0.8';
    const changeFreq = route === '' ? 'weekly' : 'monthly';
    xml += '  <url>\n';
    xml += `    <loc>${url}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>${changeFreq}</changefreq>\n`;
    xml += `    <priority>${priority}</priority>\n`;
    xml += '  </url>\n';
  });

  // Energy comparisons categories
  categories.forEach((category) => {
    const url = `${baseUrl}/energy-comparisons/${category}`;
    xml += '  <url>\n';
    xml += `    <loc>${url}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>monthly</changefreq>\n`;
    xml += `    <priority>0.6</priority>\n`;
    xml += '  </url>\n';
  });

  xml += '</urlset>\n';

  const publicDir = path.join(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const sitemapPath = path.join(publicDir, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, xml, 'utf8');
  console.log(`[Sitemap Generator] Successfully generated sitemap.xml with ${corePages.length + categories.length} URLs at: ${sitemapPath}`);
}

generateSitemap();
