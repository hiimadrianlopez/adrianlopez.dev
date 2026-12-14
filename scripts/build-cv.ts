// Genera los PDF del CV (es/en) desde content/cv.ts, la misma fuente que la web.
// Uso: node scripts/build-cv.ts   (requiere pdflatex)
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, copyFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { contact, cv, locales } from "../content/cv.ts";

const esc = (s: string) =>
  s
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/([&%$#_{}])/g, "\\$1")
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}")
    .replace(/·/g, "\\textperiodcentered{}")
    .replace(/ - /g, " -- ");

const items = (xs: string[]) =>
  `\\begin{itemize}\n${xs.map((x) => `  \\item ${esc(x)}`).join("\n")}\n\\end{itemize}`;

function tex(lang: (typeof locales)[number]) {
  const t = cv[lang];
  const stackLabel = "Stack";
  const jobs = t.jobs
    .map(
      (j) => `\\job{${esc(j.role)}}{${esc(j.company)}${j.location ? ` (${esc(j.location)})` : ""}}{${esc(j.period ?? "")}}
${j.summary ? `{\\small\\color{muted}${esc(j.summary)}}\\\\[2pt]` : ""}
${items(j.bullets)}
{\\small\\color{muted}${stackLabel}: ${esc(j.stack.join(", "))}}\\par\\vspace{8pt}`,
    )
    .join("\n\n");
  const projects = t.projects
    .map((p) => `\\textbf{${esc(p.title)}}\n${items(p.bullets)}\n{\\small\\color{muted}${stackLabel}: ${esc(p.stack.join(", "))}}`)
    .join("\n\n\\vspace{4pt}\n");
  const skills = t.skills.map((s) => `  \\item \\textbf{${esc(s.group)}:} ${esc(s.items.join(", "))}`).join("\n");
  const certs = t.certifications
    .map((c) => `  \\item \\textbf{${esc(c.name)}} \\textperiodcentered{} ${esc(c.issuer)} \\hfill {\\small\\color{muted}${esc(c.date)}}\\\\ {\\small\\href{${c.verifyUrl}}{${esc(c.verifyUrl.replace("https://www.", ""))}}}`)
    .join("\n");
  const learning = t.learning.map((l) => `  \\item \\textbf{${esc(l.title)}:} ${esc(l.detail)}`).join("\n");

  return String.raw`\documentclass[a4paper,10.5pt]{article}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{lmodern}
\usepackage[margin=0.8in]{geometry}
\usepackage{titlesec}
\usepackage{enumitem}
\usepackage{xcolor}
\usepackage[hidelinks]{hyperref}
\definecolor{muted}{HTML}{555555}
\titleformat{\section}{\large\bfseries\uppercase}{}{0em}{}[\vspace{-6pt}\rule{\linewidth}{0.4pt}]
\titlespacing{\section}{0pt}{12pt}{6pt}
\setlist[itemize]{leftmargin=1.2em,itemsep=1pt,topsep=2pt}
\setlength{\parindent}{0pt}
\newcommand{\job}[3]{\textbf{#1} \hfill {\small\color{muted}#3}\\ #2\\[2pt]}
\pagestyle{empty}
\begin{document}
\begin{center}
{\Huge\bfseries ${esc(t.hero.name)}}\\[4pt]
{\large ${esc(t.hero.role)}}\\[4pt]
\href{mailto:${contact.email}}{${contact.email}} \textperiodcentered{} \href{${contact.linkedin}}{linkedin.com/in/${contact.linkedinHandle}} \textperiodcentered{} \href{https://adrianlopez.dev}{adrianlopez.dev}
\end{center}

${esc(t.hero.intro)}

\section{${esc(t.sections.experience)}}
${jobs}

\section{${esc(t.sections.consulting)}}
\textbf{${esc(t.consultingRole)}}\\
{\small\color{muted}${esc(t.sections.consultingIntro)}}\\[4pt]
${projects}

\section{${esc(t.sections.skills)}}
\begin{itemize}
${skills}
\end{itemize}

\section{${esc(t.sections.certifications)}}
\begin{itemize}
${certs}
\end{itemize}

\section{${esc(t.sections.education)}}
\textbf{${esc(t.education.title)}} \hfill {\small\color{muted}${esc(t.education.period)}}\\
${esc(t.education.school)}
\end{document}
`;
}

const outDir = join(import.meta.dirname, "..", "public", "cv");
mkdirSync(outDir, { recursive: true });
for (const lang of locales) {
  const work = mkdtempSync(join(tmpdir(), "cv-"));
  writeFileSync(join(work, "cv.tex"), tex(lang));
  for (let i = 0; i < 2; i++) {
    execFileSync("pdflatex", ["-interaction=nonstopmode", "-halt-on-error", "cv.tex"], { cwd: work, stdio: "pipe" });
  }
  copyFileSync(join(work, "cv.pdf"), join(outDir, `adrian-lopez-cv-${lang}.pdf`));
  writeFileSync(join(import.meta.dirname, "..", "cv", `cv-${lang}.tex`), tex(lang));
  rmSync(work, { recursive: true, force: true });
  console.log(`public/cv/adrian-lopez-cv-${lang}.pdf`);
}
