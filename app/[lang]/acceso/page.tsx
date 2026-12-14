import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contact, cv, isLocale } from "@/content/cv";
import { Lock, SiteFooter, SiteHeader } from "@/components/site";
import { LoginForm } from "@/components/login-form";

// /es/acceso/ y /en/acceso/: aquí llega nginx cuando /projects/ no tiene sesión válida.
export async function generateMetadata({ params }: PageProps<"/[lang]/acceso">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: lang === "es" ? "Acceso · Adrian Lopez" : "Access · Adrian Lopez",
    robots: { index: false, follow: false },
    alternates: { canonical: `/${lang}/acceso/`, languages: { es: "/es/acceso/", en: "/en/acceso/" } },
  };
}

export default async function Access({ params }: PageProps<"/[lang]/acceso">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = cv[lang].access;
  const other = lang === "es" ? "en" : "es";
  return (
    <>
      <SiteHeader lang={lang} current="projects" altHref={`/${other}/acceso/`} />
      <main className="wrap gate-page">
        <section className="gate">
          <p className="eyebrow label">
            <Lock size={12} />
            {t.eyebrow}
          </p>
          <h1>{t.title}</h1>
          <p className="lede">{t.lead}</p>
          <LoginForm t={t} />
          <p className="links">
            <a href={`/${lang}/`}>{t.back}</a>
            <a href={`mailto:${contact.email}?subject=${encodeURIComponent(lang === "es" ? "Acceso a proyectos" : "Projects access")}`}>
              {contact.email}
            </a>
          </p>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
