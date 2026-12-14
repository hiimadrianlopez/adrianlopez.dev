import type { Metadata } from "next";
import { cv } from "@/content/cv";
import { SiteFooter, SiteHead, SiteHeader } from "@/components/site";

// 404 de todo el sitio (out/404.html). El layout raíz vive en app/[lang], así que
// Next necesita este archivo (experimental.globalNotFound) para una 404 con el mismo diseño.
export const metadata: Metadata = {
  title: "404 · Adrian Lopez",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  const es = cv.es.notFound;
  const en = cv.en.notFound;
  return (
    <html lang="es">
      <head>
        <SiteHead />
      </head>
      <body>
        <SiteHeader lang="es" />
        <main className="wrap gate-page">
          <section className="gate">
            <p className="eyebrow label">{es.eyebrow}</p>
            <h1>{es.title}</h1>
            <p className="lede">{es.text}</p>
            <p className="lede" lang="en">{en.text}</p>
            <p className="links">
              <a href="/es/">{es.back}</a>
              <a href="/en/" hrefLang="en" lang="en">{en.back}</a>
            </p>
          </section>
        </main>
        <SiteFooter lang="es" />
      </body>
    </html>
  );
}
