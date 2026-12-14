/* =========================================================
   Práctica tipo examen CCAR-F · motor sin dependencias
   - Funciona abierto con file:// (los bancos son <script>, no fetch).
   - Las funciones puras (sorteo, mezcla, calificación) se exportan
     para probarlas con node:  const Q = require("./quiz.js")
   ========================================================= */
(function (root, factory) {
  var Core = factory();
  if (typeof module === "object" && module.exports) module.exports = Core;
  else root.CCARF = Core;
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", Core.boot);
    else Core.boot();
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  // ---------------------------------------------------------------- datos fijos
  var DOMAINS = {
    1: { name: "Agentic Architecture & Orchestration", weight: 27, quota: 16, tone: "tone-accent" },
    2: { name: "Tool Design & MCP Integration", weight: 18, quota: 11, tone: "tone-ok" },
    3: { name: "Claude Code Configuration & Workflows", weight: 20, quota: 12, tone: "tone-violet" },
    4: { name: "Prompt Engineering & Structured Output", weight: 20, quota: 12, tone: "tone-info" },
    5: { name: "Context Management & Reliability", weight: 15, quota: 9, tone: "tone-warn" }
  };
  var SCENARIOS = {
    support: "Customer Support Resolution Agent",
    codegen: "Code Generation with Claude Code",
    research: "Multi-Agent Research System",
    devprod: "Developer Productivity with Claude",
    ci: "Claude Code for Continuous Integration",
    extraction: "Structured Data Extraction"
  };
  var LESSON_TITLES = {
    "1.1": "Agentic Loops", "1.2": "Multi-Agent Orchestration", "1.3": "Subagent Invocation and Context Passing",
    "1.4": "Workflow Enforcement and Handoff", "1.5": "Agent SDK Hooks", "1.6": "Task Decomposition Strategies",
    "1.7": "Session State and Resumption",
    "2.1": "Tool Interface Design", "2.2": "Structured Error Responses", "2.3": "Tool Distribution & Tool Choice",
    "2.4": "MCP Server Integration", "2.5": "Built-in Tools",
    "3.1": "CLAUDE.md Hierarchy, Scoping, and Modular Organisation", "3.2": "Custom Slash Commands and Skills",
    "3.3": "Path-Specific Rules", "3.4": "Plan Mode vs Direct Execution", "3.5": "Iterative Refinement Techniques",
    "3.6": "CI/CD Integration",
    "4.1": "System Prompts with Explicit Criteria", "4.2": "Few-Shot Prompting", "4.3": "Structured Output with Tool Use",
    "4.4": "Validation, Retry, and Feedback Loops", "4.5": "Batch Processing Strategies", "4.6": "Multi-Instance and Multi-Pass Review",
    "5.1": "Context Window Management", "5.2": "Escalation & Ambiguity Resolution", "5.3": "Error Propagation in Multi-Agent Systems",
    "5.4": "Codebase Exploration & Context Degradation", "5.5": "Human Review & Confidence Calibration",
    "5.6": "Information Provenance & Multi-Source Synthesis"
  };
  var SOURCE_LABEL = { original: "Pregunta original", course: "Practice Scenario del curso", "exam-guide": "Muestra oficial · Exam Guide v1.0" };
  var SESSION_SIZE = 15;
  var SECONDS_PER_Q = 120;
  var EXAM_MINUTES = 120;
  var PASS_REF = 72;
  var LETTERS = "ABCDE";

  // ---------------------------------------------------------------- funciones puras
  function makeRand(seed) {
    if (seed == null) return Math.random;
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rand) {
    rand = rand || Math.random;
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  // Peso para el sorteo: no vistas y falladas salen más; las dominadas, menos.
  function weightOf(st) {
    if (!st || !st.seen) return 3;
    if (st.lastOk === false) return 3;
    if ((st.box || 0) <= 1) return 1.5;
    if (st.box === 2) return 0.75;
    return 0.4;
  }
  function pickWeighted(items, wfn, rand) {
    var ws = items.map(wfn), total = 0, i;
    for (i = 0; i < ws.length; i++) total += ws[i];
    var r = rand() * total;
    for (i = 0; i < items.length; i++) { r -= ws[i]; if (r < 0) return items[i]; }
    return items[items.length - 1];
  }
  // Reparto en ronda entre lecciones, sin repetir concept (si se agotan, se relaja esa regla).
  function drawStratified(pool, n, stats, rand) {
    stats = stats || {}; rand = rand || Math.random;
    var byLesson = {}, order = [];
    pool.forEach(function (q) {
      if (!byLesson[q.lesson]) { byLesson[q.lesson] = []; order.push(q.lesson); }
      byLesson[q.lesson].push(q);
    });
    var lessons = shuffle(order, rand);
    var picked = [], usedIds = {}, usedConcepts = {}, strict = true;
    var goal = Math.min(n, pool.length);
    while (picked.length < goal) {
      var added = 0;
      for (var k = 0; k < lessons.length && picked.length < goal; k++) {
        var cands = byLesson[lessons[k]].filter(function (q) {
          return !usedIds[q.id] && (!strict || !usedConcepts[q.concept]);
        });
        if (!cands.length) continue;
        var q = pickWeighted(cands, function (c) { return weightOf(stats[c.id]); }, rand);
        picked.push(q); usedIds[q.id] = true; usedConcepts[q.concept] = true; added++;
      }
      if (!added) { if (strict) strict = false; else break; }
    }
    return picked;
  }
  function drawDomain(bank, domain, n, stats, rand) {
    var pool = bank.filter(function (q) { return q.domain === domain; });
    return shuffle(drawStratified(pool, n || SESSION_SIZE, stats, rand), rand);
  }
  // Simulacro: cuotas por peso oficial y preguntas agrupadas por escenario, como en el examen.
  function drawExam(bank, stats, rand) {
    rand = rand || Math.random;
    var all = [];
    Object.keys(DOMAINS).forEach(function (d) {
      var pool = bank.filter(function (q) { return q.domain === Number(d); });
      all = all.concat(drawStratified(pool, DOMAINS[d].quota, stats, rand));
    });
    var out = [];
    shuffle(Object.keys(SCENARIOS), rand).forEach(function (s) {
      out = out.concat(shuffle(all.filter(function (q) { return q.scenario === s; }), rand));
    });
    var rest = all.filter(function (q) { return !SCENARIOS[q.scenario]; });
    return out.concat(rest);
  }
  function drawReview(bank, stats, n, rand) {
    stats = stats || {};
    var failed = bank.filter(function (q) { return stats[q.id] && stats[q.id].lastOk === false; });
    failed.sort(function (a, b) { return (stats[b.id].last || 0) - (stats[a.id].last || 0); });
    return shuffle(failed.slice(0, n || SESSION_SIZE), rand);
  }
  // Orden de opciones para un intento: posición mostrada -> índice original.
  function prepare(q, rand) {
    return shuffle(q.options.map(function (_, i) { return i; }), rand);
  }
  function correctSet(q) {
    var out = [];
    q.options.forEach(function (o, i) { if (o.correct) out.push(i); });
    return out;
  }
  // Todo o nada: la selección (índices originales) debe ser exactamente el conjunto correcto.
  function grade(q, selected) {
    var c = correctSet(q);
    if (!selected || selected.length !== c.length) return false;
    return c.every(function (i) { return selected.indexOf(i) >= 0; });
  }
  function updateStats(stats, id, ok, now) {
    var s = stats[id] || { seen: 0, right: 0, wrong: 0, box: 0 };
    s.seen += 1;
    if (ok) s.right += 1; else s.wrong += 1;
    s.box = ok ? Math.min((s.box || 0) + 1, 3) : 0;
    s.lastOk = !!ok;
    s.last = now || Date.now();
    stats[id] = s;
    return s;
  }
  function tally(rows, keyFn) {
    var out = {};
    rows.forEach(function (r) {
      var k = keyFn(r);
      if (!out[k]) out[k] = { right: 0, total: 0 };
      out[k].total += 1;
      if (r.ok) out[k].right += 1;
    });
    return out;
  }

  var Core = {
    DOMAINS: DOMAINS, SCENARIOS: SCENARIOS, LESSON_TITLES: LESSON_TITLES, SESSION_SIZE: SESSION_SIZE,
    makeRand: makeRand, shuffle: shuffle, weightOf: weightOf, drawStratified: drawStratified,
    drawDomain: drawDomain, drawExam: drawExam, drawReview: drawReview, prepare: prepare,
    correctSet: correctSet, grade: grade, updateStats: updateStats, tally: tally,
    boot: function () { UI.boot(); }
  };

  // ---------------------------------------------------------------- interfaz
  var UI = (function () {
    var STORE_KEY = "ccarf-quiz-v1";
    var store, bank = [], byId = {}, S = null, view = "home", app, timerId = null, lastTick = 0, resetArmed = false, focusIdx = null;

    function load() {
      var base = { v: 1, stats: {}, history: [], settings: { lang: "click", mode: "practice" }, current: null };
      try {
        var raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
        if (raw && raw.v === 1) {
          base.stats = raw.stats || {}; base.history = raw.history || [];
          base.settings = Object.assign(base.settings, raw.settings || {}); base.current = raw.current || null;
        }
      } catch (e) { /* almacenamiento no disponible: se usa memoria */ }
      return base;
    }
    function save() {
      store.current = S && !S.finished ? S : null;
      try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* sin persistencia */ }
    }

    // --- utilidades de texto
    function esc(s) {
      return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    function fmt(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>"); }
    function mmss(ms) {
      var t = Math.max(0, Math.round(ms / 1000)), m = Math.floor(t / 60), s = t % 60;
      return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
    }
    function pct(r, t) { return t ? Math.round((100 * r) / t) : 0; }
    function fecha(iso) {
      var d = new Date(iso);
      var meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
      return d.getDate() + " " + meses[d.getMonth()] + " " + d.getFullYear() + ", " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    }
    function kindLabel(h) {
      if (h.kind === "domain") return "Dominio " + h.domain;
      if (h.kind === "exam") return "Simulacro de 60";
      if (h.kind === "review") return "Repaso de falladas";
      return "Repetir falladas";
    }

    // --- arranque
    function boot() {
      app = document.getElementById("app");
      store = load();
      var raw = (typeof window !== "undefined" && window.CCARF_BANK) || [];
      bank = raw.filter(function (q) {
        return q && q.id && q.stem && Array.isArray(q.options) && q.options.length >= 4 && DOMAINS[q.domain];
      });
      bank.forEach(function (q) { byId[q.id] = q; });
      if (store.current && !store.current.finished && store.current.items.every(function (it) { return byId[it.id]; })) S = store.current;
      else { S = null; store.current = null; }
      document.addEventListener("keydown", onKey);
      app.addEventListener("click", onClick);
      app.addEventListener("change", onChange);
      renderHome();
    }

    // --- sesiones
    function startSession(kind, domain, ids) {
      var mode = kind === "exam" ? "exam" : store.settings.mode;
      var qs;
      if (kind === "domain") qs = drawDomain(bank, domain, SESSION_SIZE, store.stats);
      else if (kind === "exam") qs = drawExam(bank, store.stats);
      else if (kind === "review") qs = drawReview(bank, store.stats, SESSION_SIZE);
      else qs = shuffle(ids.map(function (id) { return byId[id]; }).filter(Boolean));
      if (!qs.length) { S = null; renderHome(); return; }
      var title = kind === "domain" ? "Dominio " + domain + " · " + DOMAINS[domain].name
        : kind === "exam" ? "Simulacro · 60 preguntas · 5 dominios"
        : kind === "review" ? "Repaso de preguntas falladas" : "Repetir las falladas de la sesión";
      S = {
        kind: kind, domain: domain || null, mode: mode, title: title, idx: 0, elapsed: 0, finished: false,
        limitMs: mode === "exam" ? (kind === "exam" ? EXAM_MINUTES * 60000 : qs.length * SECONDS_PER_Q * 1000) : null,
        started: new Date().toISOString(), confirm: false,
        items: qs.map(function (q) { return { id: q.id, order: prepare(q), sel: [], done: false, ok: null, flag: false, es: false, seen: false }; })
      };
      save();
      renderQuestion(true);
    }
    function cur() { return S.items[S.idx]; }
    function curQ() { return byId[cur().id]; }
    function answered(it) { return it.sel.length === byId[it.id].select; }

    function submit() {
      var it = cur(), q = curQ();
      if (S.mode !== "practice" || it.done || !answered(it)) return;
      it.ok = grade(q, it.sel); it.done = true;
      updateStats(store.stats, q.id, it.ok);
      save(); renderQuestion(false);
    }
    function next() {
      if (S.idx < S.items.length - 1) { S.idx += 1; S.confirm = false; save(); renderQuestion(true); }
      else if (S.mode === "practice") finish();
      else { S.confirm = true; renderQuestion(false); }
    }
    function finish() {
      stopTimer();
      var now = Date.now();
      if (S.mode === "exam") {
        S.items.forEach(function (it) {
          var q = byId[it.id];
          it.ok = grade(q, it.sel); it.done = true;
          if (it.seen) updateStats(store.stats, q.id, it.ok, now);
        });
      }
      S.items.forEach(function (it) { if (!it.done) { it.ok = false; it.done = true; } });
      S.finished = true;
      var rows = S.items.map(function (it) { return { ok: it.ok, q: byId[it.id] }; });
      var right = rows.filter(function (r) { return r.ok; }).length;
      var perDomain = tally(rows, function (r) { return r.q.domain; });
      store.history.unshift({
        date: new Date().toISOString(), kind: S.kind, domain: S.domain, mode: S.mode,
        n: rows.length, right: right, pct: pct(right, rows.length), ms: S.elapsed, perDomain: perDomain
      });
      store.history = store.history.slice(0, 60);
      var done = S;
      S = null; save(); S = done;
      renderResults();
    }

    // --- reloj (pausado cuando no hay pregunta en pantalla)
    function startTimer() {
      stopTimer();
      if (!S || !S.limitMs) return;
      lastTick = Date.now();
      timerId = setInterval(function () {
        var now = Date.now();
        S.elapsed += now - lastTick; lastTick = now;
        var left = S.limitMs - S.elapsed;
        var el = document.getElementById("qz-timer");
        if (el) { el.textContent = mmss(left); el.classList.toggle("low", left < 5 * 60000); }
        if (Math.round(S.elapsed / 1000) % 5 === 0) save();
        if (left <= 0) finish();
      }, 1000);
    }
    function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

    // --- visibilidad del español
    function esVisible(it) {
      var lang = store.settings.lang;
      if (lang === "always") return true;
      if (lang === "click") return !!it.es;
      return S.mode === "practice" && it.done; // "after": solo después de responder
    }

    // ---------------------------------------------------------------- vistas
    function domainStats(d) {
      var qs = bank.filter(function (q) { return q.domain === d; });
      var seen = 0, mastered = 0, review = 0;
      qs.forEach(function (q) {
        var s = store.stats[q.id];
        if (!s || !s.seen) return;
        seen++;
        if (s.lastOk === false) review++;
        else if (s.box >= 2) mastered++;
      });
      var hist = store.history.filter(function (h) { return h.kind === "domain" && h.domain === d; });
      var best = hist.reduce(function (m, h) { return Math.max(m, h.pct); }, -1);
      return { total: qs.length, seen: seen, mastered: mastered, review: review, last: hist[0] ? hist[0].pct : null, best: best >= 0 ? best : null };
    }

    function renderHome() {
      view = "home"; stopTimer();
      var total = bank.length, seen = 0, mastered = 0, toReview = 0;
      bank.forEach(function (q) {
        var s = store.stats[q.id];
        if (!s || !s.seen) return;
        seen++;
        if (s.lastOk === false) toReview++; else if (s.box >= 2) mastered++;
      });
      var official = bank.filter(function (q) { return q.source === "exam-guide"; }).length;
      var course = bank.filter(function (q) { return q.source === "course"; }).length;
      var h = "";
      h += '<header><p class="eyebrow">Práctica tipo examen · CCAR-F · banco de ' + total + " preguntas</p>";
      h += "<h1>Quince preguntas al azar por dominio, en inglés como el examen</h1>";
      h += '<p class="lede">Cada sesión saca 15 preguntas distintas del banco del dominio, repartidas entre sus lecciones, y mezcla el orden de las opciones en cada intento. Las que fallas vuelven más seguido. El español está a un clic: botón o tecla <kbd>T</kbd>.</p>';
      h += '<div class="verdicts">';
      h += '<div class="verdict accent"><b>Formato del examen real</b><span>60 preguntas en 120 minutos, 4 escenarios de un banco de 6, opción única y respuesta múltiple. Aprobado: 720 en una escala de 100 a 1000.</span></div>';
      h += '<div class="verdict"><b>Tu avance</b><span>' + seen + " de " + total + " preguntas vistas · " + mastered + " dominadas · " + toReview + " por repasar.</span></div>";
      h += '<div class="verdict info"><b>De dónde salen</b><span>' + official + " muestras oficiales de la Exam Guide, " + course + " Practice Scenario del curso y el resto originales, escritas a partir de tus lecciones.</span></div>";
      h += "</div></header>";

      if (!total) {
        h += '<section><div class="box anti"><p class="eyebrow">Sin preguntas</p><p>No se cargó ningún banco. Revisa que existan <code>practica/banco/d1.js</code> a <code>d5.js</code>.</p></div></section>';
        app.innerHTML = h; return;
      }
      if (S && !S.finished) {
        var answeredN = S.items.filter(answered).length;
        h += '<section><div class="box note"><p class="eyebrow">Sesión sin terminar</p><p><b>' + esc(S.title) + "</b> · " + answeredN + " de " + S.items.length + " respondidas" + (S.limitMs ? " · quedan " + mmss(S.limitMs - S.elapsed) : "") + '.</p><div class="grp qz-actions" style="justify-content:flex-start"><button class="btn primary" data-act="resume">Continuar</button><button class="btn" data-act="discard">Descartar</button></div></div></section>';
      }

      var st = store.settings;
      h += '<section id="ajustes"><div class="qz-settings">';
      h += '<div class="qz-field"><span>Traducción al español</span><div class="qz-seg" role="radiogroup" aria-label="Traducción al español">';
      [["click", "Con un clic (T)"], ["always", "Siempre visible"], ["after", "Solo al responder"]].forEach(function (o) {
        h += '<label><input type="radio" name="lang" value="' + o[0] + '"' + (st.lang === o[0] ? " checked" : "") + ">" + o[1] + "</label>";
      });
      h += "</div></div>";
      h += '<div class="qz-field"><span>Modo de las sesiones de 15</span><div class="qz-seg" role="radiogroup" aria-label="Modo">';
      [["practice", "Práctica"], ["exam", "Examen"]].forEach(function (o) {
        h += '<label><input type="radio" name="mode" value="' + o[0] + '"' + (st.mode === o[0] ? " checked" : "") + ">" + o[1] + "</label>";
      });
      h += "</div></div>";
      h += '<p class="qz-hint"><b>Práctica:</b> ves la respuesta y la explicación (inglés y español) después de cada pregunta. <b>Examen:</b> reloj de 2 minutos por pregunta, puedes marcar y volver, y el resultado sale al final. El simulacro siempre va en modo Examen.</p>';
      h += "</div></section>";

      h += '<section id="dominios"><div class="section-head"><h2>Elige qué practicar</h2><p>Una sesión de 15 por dominio, el simulacro completo o un repaso de lo que fallaste.</p></div><div class="layers three">';
      Object.keys(DOMAINS).forEach(function (k) {
        var d = Number(k), D = DOMAINS[d], s = domainStats(d);
        h += '<button class="layer qz-card ' + D.tone + '" data-start="domain" data-domain="' + d + '"' + (s.total ? "" : " disabled") + ">";
        h += '<p class="eyebrow">Dominio ' + d + " · " + D.weight + " % del examen</p><h3>" + esc(D.name) + "</h3>";
        h += '<div class="qz-stats"><span class="pill open">' + s.total + " preguntas</span>";
        if (s.mastered) h += '<span class="pill ok">' + s.mastered + " dominadas</span>";
        if (s.review) h += '<span class="pill crit">' + s.review + " por repasar</span>";
        h += "</div>";
        h += '<div class="qz-mini" title="Preguntas vistas"><span style="width:' + pct(s.seen, s.total) + '%"></span></div>';
        h += '<p class="foot">Vistas ' + s.seen + " de " + s.total + (s.last != null ? " · último " + s.last + " %" : "") + (s.best != null ? " · mejor " + s.best + " %" : "") + "</p>";
        h += '<span class="qz-go">Empezar 15 preguntas</span></button>';
      });
      h += '<button class="layer qz-card tone-crit" data-start="exam"><p class="eyebrow">Simulacro completo</p><h3>60 preguntas · 120 minutos</h3>';
      h += '<p class="foot">Reparto por peso oficial: 16 · 11 · 12 · 12 · 9. Agrupadas por escenario y con resultado por dominio, como el reporte del examen.</p><span class="qz-go">Empezar simulacro</span></button>';
      h += '<button class="layer qz-card muted" data-start="review"' + (toReview ? "" : " disabled") + '><p class="eyebrow">Repaso</p><h3>Preguntas que fallaste</h3>';
      h += '<p class="foot">' + (toReview ? toReview + " preguntas cuya última respuesta fue incorrecta. Salen hasta 15, las más recientes primero." : "Todavía no hay falladas. Aparecen aquí cuando respondes mal una pregunta.") + '</p><span class="qz-go">' + (toReview ? "Repasar" : "Sin pendientes") + "</span></button>";
      h += "</div></section>";

      h += '<section id="historial"><div class="section-head"><h2>Historial</h2><p>Las últimas sesiones terminadas en este navegador.</p></div>';
      if (store.history.length) {
        h += '<div class="table-scroll"><table class="qz-hist"><thead><tr><th>Fecha</th><th>Sesión</th><th>Modo</th><th>Resultado</th><th>Tiempo</th></tr></thead><tbody>';
        store.history.slice(0, 15).forEach(function (r) {
          h += "<tr><td>" + fecha(r.date) + "</td><td>" + kindLabel(r) + "</td><td>" + (r.mode === "exam" ? "Examen" : "Práctica") + '</td><td><span class="' + (r.pct >= PASS_REF ? "qz-pct-ok" : "qz-pct-bad") + '">' + r.pct + " %</span> · " + r.right + " de " + r.n + "</td><td>" + mmss(r.ms || 0) + "</td></tr>";
        });
        h += "</tbody></table></div>";
      } else h += '<p class="muted">Todavía no terminas ninguna sesión.</p>';
      h += '<div><button class="btn danger" data-act="reset">' + (resetArmed ? "Confirmar: borrar todo el progreso" : "Borrar progreso e historial") + "</button></div></section>";

      h += "<footer><p>Fuentes: <i>Claude Certified Architect – Foundations Exam Guide</i> v1.0 (Anthropic, julio de 2026; copia en <code>fuentes/</code>), de donde salen las 12 muestras oficiales, los escenarios, los pesos y los objetivos; los Practice Scenario de cada lección del curso de <a href=\"https://aicertguides.com/learn\">aicertguides.com</a>; y preguntas originales escritas a partir de los apuntes el 9 de diciembre de 2026. Ninguna pregunta es del examen real, que está protegido por un acuerdo de confidencialidad.</p>";
      h += "<p>Para más práctica externa: las 35 preguntas gratuitas de CertSafari (sitio no oficial). El progreso se guarda solo en este navegador (<code>localStorage</code>).</p></footer>";
      app.innerHTML = h;
    }

    function optionHtml(q, it, pos, practiceShown, showEs) {
      var oi = it.order[pos], o = q.options[oi], selected = it.sel.indexOf(oi) >= 0;
      var cls = "qz-opt";
      if (practiceShown) {
        cls += " locked";
        if (o.correct && selected) cls += " ok";
        else if (o.correct) cls += " missed";
        else if (selected) cls += " bad";
      } else if (selected) cls += " sel";
      var type = q.type === "multi" ? "checkbox" : "radio";
      var h = '<label class="' + cls + '"><input type="' + type + '" name="opt" value="' + oi + '"' + (selected ? " checked" : "") + (practiceShown ? " disabled" : "") + ' data-pos="' + pos + '">';
      h += '<span class="qz-letter">' + LETTERS[pos] + "</span><span>";
      h += "<span>" + fmt(o.en) + "</span>";
      h += '<span class="qz-es" style="display:block"' + (showEs ? "" : " hidden") + ">" + fmt(o.es) + "</span>";
      if (practiceShown) {
        h += '<span class="qz-why"><span><b class="' + (o.correct ? "" : "no") + '">' + (o.correct ? "Correcta" : "Incorrecta") + ".</b> " + fmt(o.why.en) + "</span>";
        h += '<span class="qz-es" style="display:block">' + fmt(o.why.es) + "</span></span>";
      }
      return h + "</span></label>";
    }

    function feedbackHtml(q, it) {
      var h = "", letters = [];
      it.order.forEach(function (oi, pos) { if (q.options[oi].correct) letters.push(LETTERS[pos]); });
      h += '<div class="qz-verdict ' + (it.ok ? "ok" : "bad") + '">' + (it.ok ? "Correcto" : "Incorrecto") + '<span class="pill ' + (it.ok ? "ok" : "crit") + '">Respuesta: ' + letters.join(" y ") + "</span></div>";
      h += '<div class="box tip"><p class="eyebrow">Para recordar</p><p>' + fmt(q.takeaway.en) + '</p><p class="qz-es" style="margin-top:0">' + fmt(q.takeaway.es) + "</p></div>";
      h += '<p class="qz-scn"><span class="pill open">Lección ' + esc(q.lesson) + " · " + esc(LESSON_TITLES[q.lesson] || "") + '</span><span class="pill tone-violet">' + esc(SOURCE_LABEL[q.source] || q.source) + '</span><a href="../' + esc(q.ref) + '" target="_blank" rel="noopener">Repasar en la lección</a></p>';
      return h;
    }

    function renderQuestion(scrollTop) {
      view = "question";
      var it = cur(), q = curQ(), n = S.items.length;
      it.seen = true;
      var practiceShown = S.mode === "practice" && it.done;
      var showEs = esVisible(it);
      var multi = q.type === "multi";
      var h = "";
      h += '<div class="qz-bar"><div><p class="eyebrow">' + esc(S.title) + '</p><p class="qz-title">Question ' + (S.idx + 1) + " of " + n + "</p></div>";
      h += '<div class="qz-meta">' + (S.limitMs ? '<span>Tiempo restante <span id="qz-timer" class="qz-timer">' + mmss(S.limitMs - S.elapsed) + "</span></span>" : "") + "<span>" + (S.mode === "exam" ? "Modo Examen" : "Modo Práctica") + '</span><button class="btn ghost" data-act="quit">Guardar y salir</button></div></div>';
      h += '<div class="qz-progress" aria-hidden="true"><span style="width:' + pct(S.mode === "exam" ? S.items.filter(answered).length : S.items.filter(function (x) { return x.done; }).length, n) + '%"></span></div>';
      if (S.mode === "exam") {
        h += '<nav class="qz-nav" aria-label="Ir a la pregunta">';
        S.items.forEach(function (x, i) {
          h += '<button data-go="' + i + '" class="' + (answered(x) ? "done " : "") + (x.flag ? "flag " : "") + (i === S.idx ? "cur" : "") + '" aria-label="Pregunta ' + (i + 1) + (x.flag ? ", marcada" : "") + '">' + (i + 1) + "</button>";
        });
        h += "</nav>";
      }
      h += '<article class="qz-card-q' + (multi ? " qz-multi" : "") + '">';
      h += '<div class="qz-scn"><span class="pill tone-info">Scenario: ' + esc(SCENARIOS[q.scenario] || q.scenario) + "</span>" + (it.flag ? '<span class="pill warn">Marcada para revisar</span>' : "") + "</div>";
      h += '<div class="qz-stem"><p>' + fmt(q.stem.en) + (multi ? ' <span class="qz-select">(Choose TWO.)</span>' : "") + "</p>";
      h += '<p class="qz-es"' + (showEs ? "" : " hidden") + ">" + fmt(q.stem.es) + (multi ? " (Elige DOS.)" : "") + "</p></div>";
      h += '<div class="qz-opts" role="' + (multi ? "group" : "radiogroup") + '" aria-label="Opciones">';
      for (var pos = 0; pos < it.order.length; pos++) h += optionHtml(q, it, pos, practiceShown, showEs);
      h += "</div>";
      if (practiceShown) h += feedbackHtml(q, it);
      h += "</article>";

      if (S.confirm) {
        var pending = S.items.filter(function (x) { return !answered(x); }).length;
        var flagged = S.items.filter(function (x) { return x.flag; }).length;
        h += '<div class="box ' + (pending ? "anti" : "note") + '"><p class="eyebrow">Terminar el examen</p><p>' + (pending ? "Te faltan " + pending + " preguntas sin responder; contarán como incorrectas. " : "Respondiste todas las preguntas. ") + (flagged ? "Tienes " + flagged + " marcadas para revisar." : "") + '</p><div class="qz-actions" style="justify-content:flex-start"><button class="btn primary" data-act="finish">Terminar y ver resultados</button><button class="btn" data-act="keep">Seguir respondiendo</button></div></div>';
      }

      var esBtnDisabled = store.settings.lang === "always" || (store.settings.lang === "after");
      h += '<div class="qz-actions"><div class="grp">';
      h += '<button class="btn' + (showEs ? " on" : "") + '" data-act="es"' + (esBtnDisabled ? " disabled" : "") + ' title="' + (store.settings.lang === "after" ? "Modo solo al responder: el español aparece después de responder" : "Mostrar u ocultar el español") + '">' + (showEs ? "Ocultar español" : "Ver en español") + " <kbd>T</kbd></button>";
      if (S.mode === "exam") h += '<button class="btn" data-act="flag">' + (it.flag ? "Quitar marca" : "Marcar para revisar") + " <kbd>F</kbd></button>";
      h += '</div><div class="grp">';
      if (S.mode === "exam") {
        h += '<button class="btn" data-act="prev"' + (S.idx === 0 ? " disabled" : "") + ">Anterior</button>";
        h += S.idx < n - 1 ? '<button class="btn primary" data-act="next">Siguiente <kbd>Enter</kbd></button>' : '<button class="btn primary" data-act="next">Terminar examen <kbd>Enter</kbd></button>';
      } else if (!it.done) {
        h += '<span class="muted" style="font-size:.88rem">' + (multi ? "Elige dos opciones" : "Elige una opción") + " · <kbd>A</kbd>–<kbd>" + LETTERS[it.order.length - 1] + "</kbd></span>";
        h += '<button class="btn primary" data-act="submit"' + (answered(it) ? "" : " disabled") + ">Responder <kbd>Enter</kbd></button>";
      } else {
        h += '<button class="btn primary" data-act="next">' + (S.idx < n - 1 ? "Siguiente" : "Ver resultados") + " <kbd>Enter</kbd></button>";
      }
      h += "</div></div>";
      app.innerHTML = h;
      if (scrollTop) window.scrollTo(0, 0);
      if (focusIdx != null) {
        var inp = app.querySelector('input[data-pos="' + focusIdx + '"]');
        if (inp && !inp.disabled) inp.focus({ preventScroll: true });
        focusIdx = null;
      }
      if (!timerId) startTimer();
    }

    function reviewItemHtml(it, i) {
      var q = byId[it.id];
      var h = '<details class="qz-rev"><summary><span class="pill ' + (it.ok ? "ok" : "crit") + '">' + (i + 1) + " · " + (it.ok ? "bien" : "mal") + '</span><span class="t">' + fmt(q.stem.en) + '</span><span class="muted" style="font-size:.85rem">' + esc(q.lesson) + "</span></summary><div class=\"body\">";
      h += '<div class="qz-scn"><span class="pill tone-info">Scenario: ' + esc(SCENARIOS[q.scenario] || q.scenario) + "</span></div>";
      h += '<div class="qz-stem"><p>' + fmt(q.stem.en) + (q.type === "multi" ? ' <span class="qz-select">(Choose TWO.)</span>' : "") + '</p><p class="qz-es">' + fmt(q.stem.es) + "</p></div>";
      h += '<div class="qz-opts' + (q.type === "multi" ? " qz-multi" : "") + '">';
      for (var pos = 0; pos < it.order.length; pos++) h += optionHtml(q, it, pos, true, true);
      h += "</div>";
      if (!it.sel.length) h += '<p class="muted">Sin responder.</p>';
      h += feedbackHtml(q, it);
      return h + "</div></details>";
    }

    function renderResults() {
      view = "results"; stopTimer();
      var rows = S.items.map(function (it) { return { ok: it.ok, q: byId[it.id], it: it }; });
      var right = rows.filter(function (r) { return r.ok; }).length, n = rows.length, p = pct(right, n);
      var good = p >= PASS_REF;
      var msg = p >= 85 ? "Muy bien: por encima de la referencia con margen." : good ? "Por encima de la referencia, pero con poco margen: repasa las falladas." : "Por debajo de la referencia: repasa las lecciones con más fallos antes de la próxima sesión.";
      var h = "<header><p class=\"eyebrow\">Resultado · " + esc(S.title) + " · " + (S.mode === "exam" ? "modo Examen" : "modo Práctica") + "</p>";
      h += "<h1>" + right + " de " + n + " correctas</h1></header>";
      h += '<section><div class="qz-score"><div class="big ' + (good ? "ok" : "bad") + '">' + p + ' %</div><div><p class="lede">' + msg + '</p><p class="muted">Tiempo: ' + mmss(S.elapsed) + (S.limitMs ? " de " + mmss(S.limitMs) : "") + "</p></div></div>";
      h += '<div class="qz-meter"><span class="' + (good ? "" : "bad") + '" style="width:' + p + '%"></span><i class="mark" style="left:' + PASS_REF + '%"><b>72 % de referencia</b></i></div>';
      h += '<p class="qz-hint">La línea marca un 72 %, solo como referencia: el examen real usa una escala de 100 a 1000 con aprobado en 720, que no equivale exactamente a un porcentaje de aciertos.</p></section>';

      var byDomain = S.kind === "exam" || S.kind === "review" || S.kind === "retry";
      var groups = byDomain ? tally(rows, function (r) { return r.q.domain; }) : tally(rows, function (r) { return r.q.lesson; });
      h += '<section><div class="section-head"><h2>' + (byDomain ? "Por dominio" : "Por lección") + "</h2><p>" + (byDomain ? "Como el reporte del examen: porcentaje de aciertos en cada dominio." : "Dónde acertaste y dónde conviene repasar.") + "</p></div>";
      h += '<div class="table-scroll"><table><thead><tr><th>' + (byDomain ? "Dominio" : "Lección") + "</th><th>Correctas</th><th>%</th><th>Repasar</th></tr></thead><tbody>";
      Object.keys(groups).sort().forEach(function (k) {
        var g = groups[k], gp = pct(g.right, g.total);
        var label = byDomain ? "Dominio " + k + " · " + esc(DOMAINS[k].name) : esc(k) + " · " + esc(LESSON_TITLES[k] || "");
        var link = "";
        if (!byDomain) {
          var anyQ = rows.filter(function (r) { return r.q.lesson === k; })[0].q;
          link = '<a href="../' + esc(anyQ.ref.split("#")[0]) + '#trampas" target="_blank" rel="noopener">Exam Traps</a>';
        }
        h += "<tr><td>" + label + "</td><td>" + g.right + " de " + g.total + '</td><td><span class="' + (gp >= PASS_REF ? "qz-pct-ok" : "qz-pct-bad") + '">' + gp + " %</span></td><td>" + link + "</td></tr>";
      });
      h += "</tbody></table></div></section>";

      var failed = rows.filter(function (r) { return !r.ok; }).map(function (r) { return r.q.id; });
      h += '<section><div class="section-head"><h2>Pregunta por pregunta</h2><p>Abre cada una para ver tu respuesta, la correcta y la explicación de cada opción en inglés y español.</p></div><div class="qz-list">';
      S.items.forEach(function (it, i) { h += reviewItemHtml(it, i); });
      h += "</div></section>";
      h += '<div class="qz-actions"><div class="grp"><button class="btn" data-act="home">Volver al inicio</button></div><div class="grp">';
      if (failed.length) h += '<button class="btn" data-act="retry" data-ids="' + esc(failed.join(",")) + '">Repetir las ' + failed.length + " falladas</button>";
      h += '<button class="btn primary" data-act="again">' + (S.kind === "exam" ? "Otro simulacro" : S.kind === "domain" ? "Otra sesión del Dominio " + S.domain : "Otro repaso") + "</button></div></div>";
      app.innerHTML = h;
      window.scrollTo(0, 0);
    }

    // ---------------------------------------------------------------- eventos
    function toggleEs() {
      if (view !== "question" || store.settings.lang !== "click") return;
      var it = cur(); it.es = !it.es; save(); renderQuestion(false);
    }
    function toggleFlag() {
      if (view !== "question" || S.mode !== "exam") return;
      var it = cur(); it.flag = !it.flag; save(); renderQuestion(false);
    }
    function choose(oi) {
      var it = cur(), q = curQ();
      if (S.mode === "practice" && it.done) return;
      if (q.type === "multi") {
        var k = it.sel.indexOf(oi);
        if (k >= 0) it.sel.splice(k, 1);
        else if (it.sel.length < q.select) it.sel.push(oi);
      } else it.sel = [oi];
      S.confirm = false;
      save();
      focusIdx = it.order.indexOf(oi);
      renderQuestion(false);
    }
    function primary() {
      if (view !== "question") return;
      var it = cur();
      if (S.confirm) { finish(); return; }
      if (S.mode === "practice") { if (!it.done) submit(); else next(); }
      else next();
    }

    function onClick(e) {
      var t = e.target.closest("[data-act],[data-start],[data-go]");
      if (!t) return;
      if (t.hasAttribute("data-start")) {
        resetArmed = false;
        startSession(t.getAttribute("data-start"), Number(t.getAttribute("data-domain")) || null);
        return;
      }
      if (t.hasAttribute("data-go")) { S.idx = Number(t.getAttribute("data-go")); S.confirm = false; save(); renderQuestion(true); return; }
      var act = t.getAttribute("data-act");
      if (act === "submit") submit();
      else if (act === "next") primary();
      else if (act === "prev") { if (S.idx > 0) { S.idx -= 1; S.confirm = false; save(); renderQuestion(true); } }
      else if (act === "finish") finish();
      else if (act === "keep") { S.confirm = false; renderQuestion(false); }
      else if (act === "es") toggleEs();
      else if (act === "flag") toggleFlag();
      else if (act === "quit") { save(); renderHome(); window.scrollTo(0, 0); }
      else if (act === "resume") renderQuestion(true);
      else if (act === "discard") { S = null; save(); renderHome(); }
      else if (act === "home") { S = null; renderHome(); window.scrollTo(0, 0); }
      else if (act === "again") { var k = S.kind, d = S.domain; S = null; startSession(k === "retry" ? "review" : k, d); }
      else if (act === "retry") { var ids = t.getAttribute("data-ids").split(","); S = null; startSession("retry", null, ids); }
      else if (act === "reset") {
        if (!resetArmed) { resetArmed = true; renderHome(); setTimeout(function () { if (resetArmed && view === "home") { resetArmed = false; renderHome(); } }, 5000); }
        else { resetArmed = false; store.stats = {}; store.history = []; S = null; save(); renderHome(); }
      }
    }
    function onChange(e) {
      var t = e.target;
      if (t.name === "lang" || t.name === "mode") { store.settings[t.name] = t.value; save(); return; }
      if (t.name === "opt" && view === "question") {
        var oi = Number(t.value), it = cur();
        // el input ya cambió; choose() recalcula el estado desde it.sel
        if (curQ().type !== "multi" && it.sel.length === 1 && it.sel[0] === oi) return;
        choose(oi);
      }
    }
    function onKey(e) {
      if (view !== "question" || e.metaKey || e.ctrlKey || e.altKey) return;
      var tag = (e.target.tagName || "").toLowerCase();
      if (tag === "textarea" || tag === "select" || (tag === "input" && e.target.type === "text")) return;
      var k = e.key;
      if (k === "Enter") {
        if (tag === "button" || tag === "a" || tag === "summary") return; // el botón ya se activa solo
        e.preventDefault(); primary(); return;
      }
      var lower = k.length === 1 ? k.toLowerCase() : "";
      if (lower === "t") { e.preventDefault(); toggleEs(); return; }
      if (lower === "f") { e.preventDefault(); toggleFlag(); return; }
      var pos = "abcde".indexOf(lower);
      if (pos < 0 && /^[1-5]$/.test(k)) pos = Number(k) - 1;
      if (pos >= 0 && pos < cur().order.length) { e.preventDefault(); choose(cur().order[pos]); }
    }

    return { boot: boot };
  })();

  return Core;
});
