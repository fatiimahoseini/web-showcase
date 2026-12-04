import type { APIRoute } from "astro";

const pages = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/demos/apex-ai", priority: "0.9", changefreq: "monthly" },
  { path: "/demos/kroma-studio", priority: "0.9", changefreq: "monthly" },
  { path: "/demos/aura-objects", priority: "0.9", changefreq: "monthly" },
];

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL("https://fatiimahoseini.vercel.app");
  const lastmod = new Date().toISOString().split("T")[0];

  const urls = pages
    .map(
      ({ path, priority, changefreq }) => `  <url>
    <loc>${new URL(path, baseUrl).toString()}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap-0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
