import os, re, shutil, sys
SRC='/Users/adrian/Documents/Dev/learn'
DST='/Users/adrian/Documents/Dev/projects/adrianlopez.dev/public/cursos'
EMOJI=re.compile('[\U0001F300-\U0001FAFF☀-➿⬀-⯿️]')

# Colores, fuentes, escala tipográfica y ancho vienen de /css/core.css (el mismo archivo de todo el sitio):
# paleta del runbook DMS (claro + oscuro automático) y tipografía del doc-designer.
# Aquí solo quedan los tonos propios de los apuntes que el sitio no usa (crit, info, violeta).
ROOT=''':root {
  --link-line: var(--line-strong);
  --crit: var(--err);   --crit-bg: var(--err-bg);
  --info: #0f6e76;      --info-bg: #e3f1f2;
  --violet: #6a4c93;    --violet-bg: #eee8f5;

  /* tonos para agrupar contenido (familias, categorías, fases) */
  --tone-accent: var(--accent);   --tone-accent-bg: var(--accent-bg);
  --tone-ok: var(--ok);   --tone-ok-bg: var(--ok-bg);
  --tone-violet: var(--violet);    --tone-violet-bg: var(--violet-bg);
  --tone-info: var(--info);      --tone-info-bg: var(--info-bg);
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --info: #6cc3c9; --info-bg: #17302f; --violet: #b49bdb; --violet-bg: #2c2438;
  }
}
:root[data-theme="dark"] {
  --info: #6cc3c9; --info-bg: #17302f; --violet: #b49bdb; --violet-bg: #2c2438;
}
'''
OVERRIDE='''
/* =========================================================
   adrianlopez.dev · capa de integración con el sitio
   Minimalista, sin sombras. La barra del sitio (.topbar, de core.css) queda fija
   arriba y la navegación del curso (nav.top) se apila justo debajo, así siempre
   se puede volver a Hello there..., Smooth seas don't make good sailors o Everything's Magic.
   ========================================================= */
html, body { background: var(--bg); }
html { scroll-padding-top: calc(var(--bar-h) + 64px); }
* { box-shadow: none !important; text-shadow: none !important; }
nav.top { top: var(--bar-h); z-index: 19; }
@media (max-width: 640px) {
  html { scroll-padding-top: calc(var(--bar-h) + 52px); }
  nav.top .in { flex-wrap: nowrap; overflow-x: auto; white-space: nowrap; scrollbar-width: none; }
  nav.top .in::-webkit-scrollbar { display: none; }
}
'''
def radii(css):
    def fix(m):
        return re.sub(r'\b(?:[7-9]|1\d|2\d)px\b','6px',m.group(0))
    return re.sub(r'border-radius\s*:[^;}"]*',fix,css)

def transform_css(t, base):
    if base:
        start=t.index(':root {'); end=t.index('* { box-sizing')
        t=t[:start]+ROOT+'\n'+t[end:]
        t=t+OVERRIDE
    if base: assert t.count('prefers-color-scheme')==1, 'quedó un modo oscuro de la hoja original'
    return radii(t)


def clean_aidlc(r,t):
    t=re.sub(r'\s*<p class="foot">obsidian/[^<]*\.md</p>','',t)
    t=re.sub(r'Nota para Obsidian: <code>[^<]*</code>\.\s*','',t)
    t=re.sub(r'\s*<p>\s*</p>','',t)
    t=re.sub(r'\s*<p>Obsidian: abre la carpeta.*?</p>','',t,flags=re.S)
    t=t.replace(' Cada lección tiene su nota en Markdown en la carpeta <code>obsidian/</code>.','')
    if r=='index.html':
        t=t.replace(' Cada página tiene una nota gemela en Obsidian con el mismo contenido.','')
        t=t.replace(', cada una con su nota en Obsidian','')
        t=t.replace('Ocho módulos y cuatro lecciones, cada uno con su nota de Obsidian','Ocho módulos y cuatro lecciones')
        t=t.replace(' La frase dice qué pregunta responde cada página y el pie indica su nota gemela en la bóveda.',' La frase dice qué pregunta responde cada página.')
        t=t.replace('Las 13 páginas en una tabla: qué responde cada una y dónde está su nota','Las 13 páginas en una tabla: qué responde cada una')
        t=t.replace(' La etiqueta de color indica el grupo; las rutas son relativas a la carpeta <code>ai-dlc/</code> y las notas están en <code>obsidian/</code>.',' La etiqueta de color indica el grupo.')
        t=t.replace('<th>HTML</th><th>Nota de Obsidian</th>','<th>Página HTML</th>')
        t=re.sub(r'<td class="path">[^<]*\.md</td>','',t)
        t=t.replace('Cómo usar estas notas: dos formatos con el mismo contenido','Cómo usar estas notas: empieza por la ruta y sigue con Siguiente')
        t=t.replace('El navegador muestra la versión visual, con diagramas a todo el ancho y el modo de autoevaluación; Obsidian, la misma información enlazada entre notas para repasar y anotar.','La versión web incluye diagramas a todo el ancho y un modo de autoevaluación.')
        t=re.sub(r'\s*<article class="layer neutral">\s*<p class="eyebrow">En Obsidian</p>.*?</article>','',t,flags=re.S)
        t=t.replace('<li>Las páginas siguen el modo claro u oscuro del sistema.</li>','')
        t=re.sub(r'<div class="layers two">(\s*<article class="layer neutral">\s*<p class="eyebrow">En el navegador</p>)',r'<div class="layers" style="grid-template-columns:minmax(0,1fr)">\1',t)
        t=re.sub(r'\s*<div class="box note">\s*<p class="eyebrow">Al editar o agregar un módulo</p>.*?</div>','',t,flags=re.S)
    return t

import datetime
LOCK='<svg aria-hidden="true" width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="7" width="10" height="7.5" rx="1.2"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2"/></svg>'
# misma barra que components/site.tsx (SiteHeader) con "Smooth seas don't make good sailors" como página actual.
# Los cursos solo existen en español: sin enlace EN.
TOPBAR=('<header class="topbar">'
        '<a href="/es/" class="brand">adrianlopez.dev</a>'
        '<nav aria-label="Principal">'
        '<a href="/es/" class="page-link">Hello there...</a>'
        '<a href="/es/smooth-seas/" class="page-link" aria-current="page">Smooth seas don&#39;t make good sailors</a>'
        '<a href="/es/password-generator/" class="page-link">Take Off Your Password</a>'
        f'<a href="/projects/" class="page-link restricted" title="Acceso restringido" rel="nofollow">{LOCK}Everything&#39;s Magic<span class="sr-only"> (Acceso restringido)</span></a>'
        '</nav></header>')
FOOTER=(f'<footer class="footer"><span>&copy; {datetime.date.today().year} Adrian Lopez</span>'
        '<span>Hecho con Next.js. Desplegado con GitHub Actions.</span></footer>')
FONTS=re.compile(r'\s*<link rel="preconnect" href="https://fonts\.(?:googleapis|gstatic)\.com"[^>]*>|\s*<link rel="stylesheet" href="https://fonts\.googleapis\.com/[^"]*">')

stats={}
for course, cssname in (('ccar-f','assets/doc-design.css'),('ai-dlc','assets/ai-dlc.css'),('de101','assets/doc-design.css')):
    s=os.path.join(SRC,course); d=os.path.join(DST,course)
    if os.path.exists(d): shutil.rmtree(d)
    files=[]
    for dp,dn,fn in os.walk(s):
        rel=os.path.relpath(dp,s)
        parts=rel.split(os.sep)
        if parts[0] in ('fuentes','obsidian','malas') or 'tools' in parts: continue
        for f in fn:
            if f.endswith(('.html','.css','.js','.png','.jpg','.jpeg','.svg','.webp')):
                files.append(os.path.normpath(os.path.join(rel,f)))
    for r in files:
        sp=os.path.join(s,r); dp_=os.path.join(d,r)
        os.makedirs(os.path.dirname(dp_),exist_ok=True)
        if r.endswith(('.html','.css','.js')):
            t=open(sp,encoding='utf-8').read()
            t=EMOJI.sub('',t)
            if r.endswith('.css'):
                t=transform_css(t, r==cssname)
            elif r.endswith('.html'):
                t=re.sub(r'(<style[^>]*>)(.*?)(</style>)',lambda m:m.group(1)+radii(m.group(2))+m.group(3),t,flags=re.S)
                t=radii(t) if 'style="' in t and False else t
                # md links -> text
                t=re.sub(r'<a href="[^"]*\.md(?:#[^"]*)?"[^>]*>(.*?)</a>',r'\1',t,flags=re.S)
                if course=='ccar-f' and r=='index.html':
                    t=t.replace('; también hay versión Markdown para Obsidian junto a cada HTML.','.')
                    t=t.replace('        <li>Cada página tiene su versión Markdown para Obsidian al lado.</li>\n','')
                    t=t.replace('; copia en <code>fuentes/ccar-f-exam-guide-v1.0.pdf</code>)',')')
                    t=re.sub(r'\s*<article class="layer tone-info">\s*<p class="eyebrow">Banco completo para Obsidian</p>.*?</article>','',t,flags=re.S)
                    t=t.replace('<div class="layers three">\n    <a class="layer tone-accent" href="practica/index.html">','<div class="layers two">\n    <a class="layer tone-accent" href="practica/index.html">')
                    t=t.replace('<p class="foot">Índice de la práctica: <code>practica/practica-ccar-f.md</code></p>',
                                '<p class="foot">Estas notas solo existen en la versión Markdown para Obsidian; aquí usa la práctica interactiva.</p>')
                t=re.sub(r'(?:Versión Markdown|Índice para Obsidian|Versión para Obsidian|Markdown para Obsidian)\s*:\s*(?:<code>[^<]*\.md</code>(?:\s*(?:,|y)\s*)?)+\.?\s*','',t)
                if course=='ai-dlc': t=clean_aidlc(r,t)
                assert '<meta name="viewport"' in t and '<title' in t, r
                # fuentes y base del sitio en lugar de Google Fonts
                t,nf=FONTS.subn('',t)
                assert nf==3, (r,nf)
                t=re.sub(r'(\n<link rel="stylesheet" href="[^"]*assets/[^"]+\.css">)',
                         r'\n<link rel="icon" href="/favicon.svg">'
                         r'\n<link rel="preload" href="/fonts/source-sans-3-latin.woff2" as="font" type="font/woff2" crossorigin>'
                         r'\n<link rel="preload" href="/fonts/source-serif-4-latin.woff2" as="font" type="font/woff2" crossorigin>'
                         r'\n<link rel="stylesheet" href="/css/core.css">'
                         r'\n<script src="/js/session.js" defer></script>\1',t,count=1)
                assert '/css/core.css' in t, r
                t=t.replace('<body>','<body>\n'+TOPBAR,1)
                t=t.replace('</body>',FOOTER+'\n</body>',1)
            open(dp_,'w',encoding='utf-8').write(t)
        else:
            shutil.copy2(sp,dp_)
    stats[course]=len(files)
print(stats)
