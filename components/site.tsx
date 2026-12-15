import { cv, learningSlug, passwordSlug, type Locale } from "@/content/cv";
import { LogoutButton } from "@/components/logout-button";

// Hojas y fuentes compartidas con las páginas que no genera Next (cursos y /projects/).
// Viven en public/ con rutas fijas para que todas carguen exactamente lo mismo.
export function SiteHead() {
  return (
    <>
      <link rel="preload" href="/fonts/source-sans-3-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      <link rel="preload" href="/fonts/source-serif-4-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      <link rel="stylesheet" href="/css/core.css" />
      <link rel="stylesheet" href="/css/site.css" />
      <link rel="icon" href="/favicon.svg" />
    </>
  );
}

type Current = "cv" | "learning" | "password" | "projects";

export function SiteHeader({ lang, current, altHref }: { lang: Locale; current?: Current; altHref?: string }) {
  const t = cv[lang];
  const other: Locale = lang === "es" ? "en" : "es";
  const otherHref =
    altHref ??
    (current === "learning"
      ? `/${other}/${learningSlug[other]}/`
      : current === "password"
        ? `/${other}/${passwordSlug}/`
        : `/${other}/`);
  return (
    <header className="topbar">
      <a href={`/${lang}/`} className="brand">adrianlopez.dev</a>
      <nav aria-label={lang === "es" ? "Principal" : "Main"}>
        <a href={`/${lang}/`} aria-current={current === "cv" ? "page" : undefined} className="page-link">
          {t.nav.cv}
        </a>
        <a href={`/${lang}/${learningSlug[lang]}/`} aria-current={current === "learning" ? "page" : undefined} className="page-link">
          {t.nav.learning}
        </a>
        <a href={`/${lang}/${passwordSlug}/`} aria-current={current === "password" ? "page" : undefined} className="page-link">
          {t.nav.password}
        </a>
        <a
          href={lang === "en" ? "/projects/en/" : "/projects/"}
          aria-current={current === "projects" ? "page" : undefined}
          className="page-link restricted"
          title={t.nav.restricted}
          rel="nofollow"
        >
          <Lock />
          {t.nav.projects}
          <span className="sr-only"> ({t.nav.restricted})</span>
        </a>
        <LogoutButton lang={lang} />
        <a href={otherHref} hrefLang={other} lang={other} className="lang">
          {other.toUpperCase()}
        </a>
      </nav>
    </header>
  );
}

export function Lock({ size = 11 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="7" width="10" height="7.5" rx="1.2" />
      <path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" />
    </svg>
  );
}

export function SiteFooter({ lang }: { lang: Locale }) {
  return (
    <footer className="footer">
      <span>&copy; {new Date().getFullYear()} Adrian Lopez</span>
      <span>{cv[lang].footer}</span>
    </footer>
  );
}

export function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack" aria-label="Stack">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}
