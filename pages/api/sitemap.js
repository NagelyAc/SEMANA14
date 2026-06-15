import { sitePages } from "../../src/site-pages";

const BASE_URL = "https://mi-sitio.com";

export default async function handler(req, res) {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${sitePages
      .map(
        (page) =>
          `<url><loc>${BASE_URL}${page.path}</loc><changefreq>${page.changefreq}</changefreq></url>`,
      )
      .join("")}
  </urlset>`;

  res.setHeader("Content-Type", "text/xml");
  res.write(sitemap);
  res.end();
}
