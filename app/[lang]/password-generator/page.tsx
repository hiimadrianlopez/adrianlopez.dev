import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cv, isLocale, passwordSlug } from "@/content/cv";
import { SiteFooter, SiteHeader } from "@/components/site";
import { PasswordGenerator } from "@/components/password-generator";

// "Take Off Your Password": /es/password-generator/ y /en/password-generator/
export async function generateMetadata({ params }: PageProps<"/[lang]/password-generator">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = cv[lang].passwordGen;
  return {
    title: `${t.title} · Adrian Lopez`,
    description: t.lead,
    alternates: {
      canonical: `/${lang}/${passwordSlug}/`,
      languages: { es: `/es/${passwordSlug}/`, en: `/en/${passwordSlug}/` },
    },
  };
}

export default async function PasswordPage({ params }: PageProps<"/[lang]/password-generator">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = cv[lang].passwordGen;
  return (
    <>
      <SiteHeader lang={lang} current="password" />
      <main className="wrap pw-page">
        <section className="hero">
          <h1>{t.title}</h1>
          <p className="intro muted">{t.lead}</p>
        </section>
        <section>
          <PasswordGenerator t={t} />
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
