import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://adrianlopez.dev";
  return [
    { url: `${base}/es/`, alternates: { languages: { en: `${base}/en/` } } },
    { url: `${base}/en/`, alternates: { languages: { es: `${base}/es/` } } },
    { url: `${base}/es/smooth-seas/`, alternates: { languages: { en: `${base}/en/smooth-seas/` } } },
    { url: `${base}/en/smooth-seas/`, alternates: { languages: { es: `${base}/es/smooth-seas/` } } },
    { url: `${base}/cursos/ccar-f/index.html` },
    { url: `${base}/cursos/ai-dlc/index.html` },
  ];
}
