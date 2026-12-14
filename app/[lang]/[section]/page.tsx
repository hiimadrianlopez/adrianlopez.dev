import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cv, isLocale, learningSlug, locales } from "@/content/cv";
import { SiteFooter, SiteHeader } from "@/components/site";

// Página "Smooth seas don't make good sailors": /es/smooth-seas/ y /en/smooth-seas/
export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const langs = params?.lang ? [params.lang] : [...locales];
  return langs.filter(isLocale).map((lang) => ({ lang, section: learningSlug[lang] }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[section]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = cv[lang];
  return {
    title: `${t.sections.learning} · Adrian Lopez`,
    description: t.sections.learningIntro,
    alternates: {
      canonical: `/${lang}/${learningSlug[lang]}/`,
      languages: { es: `/es/${learningSlug.es}/`, en: `/en/${learningSlug.en}/` },
    },
  };
}

export default async function Learning({ params }: PageProps<"/[lang]/[section]">) {
  const { lang, section } = await params;
  if (!isLocale(lang) || section !== learningSlug[lang]) notFound();
  const t = cv[lang];

  return (
    <>
      <SiteHeader lang={lang} current="learning" />
      <main className="wrap">
        <section className="hero">
          <h1>{t.sections.learning}</h1>
          <p className="intro muted">{t.sections.learningIntro}</p>
        </section>

        <section>
          <h2>{t.sections.now}</h2>
          <ul className="plain">
            {t.learning.map((l) => (
              <li key={l.title}>
                <strong>{l.title}.</strong> <span className="muted">{l.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.sections.courses}</h2>
          <div className="courses">
            {t.courses.map((c) => (
              <a className="course" href={c.href} key={c.href}>
                <span className="course-title">{c.title}</span>
                <span className="muted">{c.description}</span>
                <span className="topics">{c.topics.join(" · ")}</span>
                <span className="open">{t.sections.openCourse} &rarr;</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
