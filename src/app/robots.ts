import type { MetadataRoute } from "next";

/**
 * robots.ts — Next.js Metadata API.
 * Reemplaza al robots.txt estático con configuración dinámica.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: ["/", "/api/products/"],
        disallow: ["/api/", "/admin/", "/login"],
      },
      {
        userAgent: "Bingbot",
        allow: ["/", "/api/products/"],
        disallow: ["/api/", "/admin/", "/login"],
      },
      {
        userAgent: "*",
        allow: ["/", "/api/products/"],
        disallow: ["/api/", "/admin/", "/login"],
      },
    ],
    sitemap: "https://amcsolucionesperu.com/sitemap.xml",
  };
}
