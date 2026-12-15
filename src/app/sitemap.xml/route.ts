import { LAST_UPDATED, siteUrl } from "@/lib/site";

/**
 * /sitemap.xml for search engines. Written by hand instead of with Next's sitemap.ts because that cannot
 * attach a stylesheet: public/sitemap.css makes the file readable in a browser, and crawlers ignore it.
 *
 * Home page sections (#about, #skills, ...) are left out: search engines ignore everything after the #.
 * People get those on the /sitemap page. `changefreq` and `priority` are left out too, Google ignores both.
 */
const PAGES: { path: string; images?: string[] }[] = [
  { path: "/", images: ["/pranto-hero.webp", "/pranto-desk.webp"] },
  { path: "/MI-Pranto-Resume.pdf" },
  { path: "/sitemap" },
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/sitemap.css"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${PAGES.map(
  ({ path, images = [] }) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <lastmod>${LAST_UPDATED}</lastmod>
${images.map((src) => `    <image:image><image:loc>${siteUrl}${src}</image:loc></image:image>\n`).join("")}  </url>`,
).join("\n")}
</urlset>
`;

export function GET() {
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
