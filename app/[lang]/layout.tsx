import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cv, isLocale, locales } from "@/content/cv";
import { SiteHead } from "@/components/site";

// Estilos y fuentes: public/css/core.css + public/css/site.css (compartidos con cursos y /projects/).

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = cv[lang];
  return {
    metadataBase: new URL("https://adrianlopez.dev"),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}/`,
      languages: { es: "/es/", en: "/en/", "x-default": "/es/" },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `/${lang}/`,
      siteName: "adrianlopez.dev",
      locale: lang === "es" ? "es_MX" : "en_US",
      type: "profile",
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang}>
      <head>
        <SiteHead />
      </head>
      <body>{children}</body>
    </html>
  );
}
