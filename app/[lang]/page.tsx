import { notFound } from "next/navigation";
import { contact, cv, isLocale } from "@/content/cv";
import { SiteFooter, SiteHeader, Stack } from "@/components/site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = cv[lang];

  return (
    <>
      <SiteHeader lang={lang} current="cv" />

      <main className="wrap">
        <section className="hero">
          <h1>{t.hero.name}</h1>
          <p className="role">{t.hero.role}</p>
          <p className="intro">{t.hero.intro}</p>
          <p className="links">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.linkedin} rel="me noopener" target="_blank">LinkedIn</a>
            <a href={t.hero.cvHref} download>{t.hero.cv}</a>
          </p>
        </section>

        <section id="experiencia">
          <h2>{t.sections.experience}</h2>
          {t.jobs.map((job) => (
            <article className="entry" key={job.company}>
              <div className="entry-head">
                <h3>{job.company}</h3>
                <span className="period">{job.period}</span>
              </div>
              <p className="entry-role">
                {job.role}
                {job.location ? <span className="muted"> · {job.location}</span> : null}
              </p>
              {job.summary ? <p className="muted">{job.summary}</p> : null}
              <ul>
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <Stack items={job.stack} />
            </article>
          ))}
        </section>

        <section id="consultoria">
          <h2>{t.sections.consulting}</h2>
          <p className="entry-role">{t.consultingRole}</p>
          <p className="muted">{t.sections.consultingIntro}</p>
          {t.projects.map((p) => (
            <article className="entry sub" key={p.title}>
              <h3>{p.title}</h3>
              <ul>
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <Stack items={p.stack} />
            </article>
          ))}
        </section>

        <section id="habilidades">
          <h2>{t.sections.skills}</h2>
          <dl className="skills">
            {t.skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="certificaciones">
          <h2>{t.sections.certifications}</h2>
          {t.certifications.map((c) => (
            <article className="cert" key={c.verifyUrl}>
              <img src={c.image} alt="" width={72} height={72} loading="lazy" />
              <div>
                <div className="entry-head">
                  <h3>{c.name}</h3>
                  <span className="period">{c.date}</span>
                </div>
                <p className="muted">{c.issuer}</p>
                <Stack items={c.skills} />
                <a href={c.verifyUrl} target="_blank" rel="noopener" className="verify">
                  {t.sections.verify} &rarr;
                </a>
              </div>
            </article>
          ))}
        </section>

        <section>
          <h2>{t.sections.education}</h2>
          <div className="entry-head">
            <h3>{t.education.title}</h3>
            <span className="period">{t.education.period}</span>
          </div>
          <p className="muted">{t.education.school}</p>
        </section>

        <section id="contacto">
          <h2>{t.sections.contact}</h2>
          <p className="muted">{t.sections.contactIntro}</p>
          <p className="links big">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.linkedin} rel="me noopener" target="_blank">
              linkedin.com/in/{contact.linkedinHandle}
            </a>
          </p>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
