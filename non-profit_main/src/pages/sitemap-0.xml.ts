import type { APIRoute } from "astro";
import { siteMeta } from "../data/site.js";

const routes = ["/", "/about/", "/programs/", "/contact/"];

export const GET: APIRoute = () => {
  const urls = routes
    .map((route) => {
      const loc = new URL(route, siteMeta.siteUrl).toString();
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
