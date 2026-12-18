(function () {
  'use strict';
  var D = window.DE101_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* almacenamiento no disponible */ } }
  };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  var TOPIC = {}; D.topics.forEach(function (t) { TOPIC[t[0]] = t[1]; });
  function famPill(f) { return f === 's21' ? ' <span class="pill tone-vj">Guía visual</span>' : f === 's20' ? ' <span class="pill tone-dc">Temario oficial</span>' : (f === 's19' ? ' <span class="pill tone-accent">Sección 19</span>' : ''); }

  /* ---------------- resaltado SQL ---------------- */
  var KW = new Set(('SELECT FROM WHERE GROUP BY HAVING ORDER LIMIT OFFSET JOIN LEFT RIGHT FULL OUTER INNER CROSS LATERAL ON AND OR NOT IN IS NULL AS WITH DISTINCT UNION ALL EXISTS CASE WHEN THEN ELSE END INSERT INTO VALUES UPDATE SET DELETE CONFLICT DO NOTHING RETURNING EXCLUDED CREATE TABLE INDEX USING EXTENSION IF PRIMARY KEY REFERENCES CHECK EXCLUDE DEFAULT BEGIN COMMIT ROLLBACK ISOLATION LEVEL SERIALIZABLE REPEATABLE READ COMMITTED UNCOMMITTED ONLY DEFERRABLE FOR TRANSACTION SNAPSHOT VACUUM FULL ANALYZE VERBOSE BUFFERS EXPLAIN ALTER PARTITION OVER ROWS RANGE BETWEEN UNBOUNDED PRECEDING FOLLOWING CURRENT ROW WINDOW GROUPING SETS ROLLUP CUBE DESC ASC TRUE FALSE INTERVAL MERGE DROP DETACH CONCURRENTLY REINDEX LIKE ILIKE SIMILAR TO INTERSECT EXCEPT FILTER WITHIN UNIQUE DATE TIMESTAMP BOTH').split(' '));
  var FN = new Set(('SUM AVG COUNT MIN MAX ROW_NUMBER RANK DENSE_RANK LAG LEAD FIRST_VALUE LAST_VALUE NTILE PERCENT_RANK CUME_DIST COALESCE NULLIF DATE_TRUNC ARRAY TRIM LTRIM RTRIM LOWER UPPER INITCAP REPLACE REGEXP_REPLACE LENGTH LEFT RIGHT SUBSTRING POSITION SPLIT_PART CONCAT CAST TO_DATE TO_CHAR TO_TIMESTAMP EXTRACT DATE_PART AGE NOW ROUND MODE PERCENTILE_CONT STRING_AGG').split(' '));
  var TY = new Set(('bigint integer int text jsonb json numeric boolean date timestamptz tstzrange char bigserial serial varchar').split(' '));
  function hl(src) {
    var re = /(--[^\n]*)|('(?:[^']|'')*')|(:[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
    var out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      var tok = m[0], cls = '';
      if (m[1]) cls = 'c'; else if (m[2]) cls = 's'; else if (m[3]) cls = 'p'; else if (m[4]) cls = 'n';
      else {
        var nextParen = /^\s*\(/.test(src.slice(re.lastIndex));
        if (tok === tok.toUpperCase() && FN.has(tok) && (!KW.has(tok) || nextParen)) cls = 'f';
        else if (tok === tok.toUpperCase() && KW.has(tok)) cls = 'k';
        else if (TY.has(tok)) cls = 't';
        else if (nextParen && /^[a-z_]+$/.test(tok)) cls = 'f';
      }
      out += cls ? '<span class="tk-' + cls + '">' + esc(tok) + '</span>' : esc(tok);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  function hlAll(root) { $$('pre.code[data-lang="sql"] code', root).forEach(function (c) { if (!c.dataset.hl) { c.innerHTML = hl(c.textContent); c.dataset.hl = '1'; } }); }
  hlAll(document);

  /* ---------------- tema ---------------- */
  var themeBtn = $('#theme-btn');
  var THEMES = ['auto', 'light', 'dark'], THEME_LABEL = { auto: 'Tema: automático', light: 'Tema: claro', dark: 'Tema: oscuro' };
  function applyTheme(t) {
    if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.textContent = THEME_LABEL[t];
  }
  var theme = store.get('de101-theme', 'auto'); applyTheme(theme);
  if (themeBtn) themeBtn.addEventListener('click', function () { theme = THEMES[(THEMES.indexOf(theme) + 1) % 3]; store.set('de101-theme', theme); applyTheme(theme); });

  /* ---------------- índice lateral: móvil, búsqueda, scrollspy ---------------- */
  var side = $('#side'), menuBtn = $('#menu-btn');
  if (menuBtn) menuBtn.addEventListener('click', function () { var o = side.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  $$('#side a[href^="#"]').forEach(function (a) { a.addEventListener('click', function () { side.classList.remove('open'); if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false'); }); });

  var searchable = $$('[data-search]').map(function (el) { return { el: el, txt: norm(el.textContent) }; });
  var search = $('#search'), searchInfo = $('#search-info');
  function runSearch() {
    var q = norm(search.value.trim());
    var words = q.split(/\s+/).filter(Boolean), shown = 0;
    searchable.forEach(function (s) {
      var ok = words.every(function (w) { return s.txt.indexOf(w) !== -1; });
      s.el.hidden = !ok; if (ok) shown++;
    });
    $$('#side a[data-target]').forEach(function (a) { var t = document.getElementById(a.dataset.target); a.hidden = !!(t && t.hidden); });
    searchInfo.textContent = words.length ? (shown + ' de ' + searchable.length + ' temas contienen "' + search.value.trim() + '"') : '';
    $('#no-results').hidden = !(words.length && shown === 0);
  }
  if (search) {
    search.addEventListener('input', runSearch);
    search.addEventListener('keydown', function (e) { if (e.key === 'Escape') { search.value = ''; runSearch(); } });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); search.focus(); }
    });
  }

  var links = $$('#side a[href^="#"]');
  var byId = {}; links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { links.forEach(function (a) { a.classList.remove('here'); }); var a = byId[en.target.id]; if (a) a.classList.add('here'); }
      });
    }, { rootMargin: '-15% 0px -75% 0px' });
    Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------------- panel de avance ---------------- */
  function setBar(id, pct, text) { var b = $('#' + id + '-bar'), t = $('#' + id + '-txt'); if (b) b.style.width = Math.round(pct) + '%'; if (t) t.innerHTML = text; }
  function updateDash() {
    var ck = store.get('de101-checklist', {}), total = D.checklist.reduce(function (n, g) { return n + g.items.length; }, 0);
    var done = Object.keys(ck).filter(function (k) { return ck[k]; }).length;
    setBar('dash-ck', total ? 100 * done / total : 0, '<b>' + done + ' de ' + total + '</b> temas del checklist dominados');
    var marks = store.get('de101-cards', {}), known = D.cards.filter(function (c) { return marks[c.id] === 'k'; }).length;
    setBar('dash-fc', 100 * known / D.cards.length, '<b>' + known + ' de ' + D.cards.length + '</b> flashcards marcadas como sabidas');
    var best = store.get('de101-quiz-best', {}), b = best.all;
    var b20 = best.s20, t20 = b20 ? ' · sección 20: <b>' + b20.pct + ' %</b>' : ''; var b21 = best.s21; t20 += b21 ? ' · sección 21: <b>' + b21.pct + ' %</b>' : '';
    setBar('dash-qz', b ? b.pct : 0, (b ? '<b>' + b.pct + ' %</b> mejor puntaje en el quiz completo (' + b.score + ' de ' + b.n + ')' : '<b>Sin intentos</b> del quiz completo todavía') + t20);
  }

  /* ---------------- flashcards ---------------- */
  (function () {
    var root = $('#fc'); if (!root) return;
    var marks = store.get('de101-cards', {});
    var fTopic = 'all', fView = 'all', order = D.cards.map(function (c, i) { return i; }), deck = [], pos = 0;
    var card = $('#fc-card'), front = $('#fc-front'), back = $('#fc-back');
    function chips() {
      var n21 = D.cards.filter(function (c) { return c.fam === 's21'; }).length, n20 = D.cards.filter(function (c) { return c.fam === 's20'; }).length, n19 = D.cards.filter(function (c) { return c.fam === 's19'; }).length;
      var html = '<button class="chip" data-t="all" aria-pressed="true">Todas (' + D.cards.length + ')</button>' + D.modules.map(function (m) { return '<button class="chip chip-acc" data-t="m:' + m[0] + '" aria-pressed="false">Módulo ' + m[0] + ' (' + D.cards.filter(function (c) { return c.m === m[0]; }).length + ')</button>'; }).join('') + '<button class="chip chip-vj" data-t="s21" aria-pressed="false">Guía visual · sección 21 (' + n21 + ')</button><button class="chip chip-dc" data-t="s20" aria-pressed="false">Temario oficial · sección 20 (' + n20 + ')</button><button class="chip chip-acc" data-t="s19" aria-pressed="false">Sección 19 (' + n19 + ')</button>';
      D.topics.forEach(function (t) { var n = D.cards.filter(function (c) { return c.t === t[0]; }).length; if (n) html += '<button class="chip" data-t="' + t[0] + '" aria-pressed="false">' + esc(t[1]) + ' (' + n + ')</button>'; });
      $('#fc-chips').innerHTML = html;
      $$('#fc-chips .chip').forEach(function (b) { b.addEventListener('click', function () { fTopic = b.dataset.t; $$('#fc-chips .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); build(); }); });
    }
    function build() {
      deck = order.filter(function (i) {
        var c = D.cards[i];
        if ((fTopic === 's19' || fTopic === 's20' || fTopic === 's21') && c.fam !== fTopic) return false;
        if (fTopic.indexOf('m:') === 0) { if (String(c.m) !== fTopic.slice(2)) return false; } else if (fTopic !== 'all' && fTopic !== 's19' && fTopic !== 's20' && fTopic !== 's21' && c.t !== fTopic) return false;
        var m = marks[c.id];
        if (fView === 'review') return m === 'r';
        if (fView === 'unmarked') return !m;
        if (fView === 'known') return m === 'k';
        return true;
      });
      pos = 0; render();
    }
    function render() {
      card.classList.remove('flipped');
      var empty = deck.length === 0;
      $('#fc-empty').hidden = !empty; $('#fc-stage').hidden = empty;
      $$('#fc-actions button').forEach(function (b) { b.disabled = empty; });
      if (!empty) {
        var c = D.cards[deck[pos]];
        var pills = '<span class="pill tone-' + D.tone[c.t] + '">' + esc(TOPIC[c.t]) + '</span>' + famPill(c.fam);
        var m = marks[c.id];
        var st = m === 'k' ? '<span class="pill ok">La sabía</span>' : (m === 'r' ? '<span class="pill warn">Por repasar</span>' : '');
        front.innerHTML = '<div class="fc-meta">' + pills + ' ' + st + '</div><p class="fc-q">' + c.q + '</p><p class="fc-hint">Clic, Enter o espacio para ver la respuesta</p>';
        back.innerHTML = '<div class="fc-meta"><span class="eyebrow">Respuesta</span></div><p class="fc-a">' + c.a + '</p><p class="fc-hint">Clic para volver a la pregunta</p>';
      }
      var known = 0, rev = 0; D.cards.forEach(function (c) { if (marks[c.id] === 'k') known++; else if (marks[c.id] === 'r') rev++; });
      $('#fc-count').innerHTML = (empty ? 'Sin tarjetas en este filtro' : '<b>Tarjeta ' + (pos + 1) + ' de ' + deck.length + '</b>') +
        ' · La sabía: <b>' + known + '</b> · Por repasar: <b>' + rev + '</b> · Sin marcar: <b>' + (D.cards.length - known - rev) + '</b> (de ' + D.cards.length + ')';
      $('#fc-bar').style.width = (100 * known / D.cards.length) + '%';
      updateDash();
    }
    function go(d) { if (!deck.length) return; pos = (pos + d + deck.length) % deck.length; render(); }
    function mark(v) { if (!deck.length) return; marks[D.cards[deck[pos]].id] = v; store.set('de101-cards', marks); if (pos < deck.length - 1) go(1); else render(); }
    card.addEventListener('click', function () { card.classList.toggle('flipped'); card.setAttribute('aria-pressed', card.classList.contains('flipped') ? 'true' : 'false'); });
    $('#fc-prev').addEventListener('click', function () { go(-1); });
    $('#fc-next').addEventListener('click', function () { go(1); });
    $('#fc-known').addEventListener('click', function () { mark('k'); });
    $('#fc-review').addEventListener('click', function () { mark('r'); });
    $('#fc-shuffle').addEventListener('click', function () { order = shuffle(order.slice()); build(); });
    $('#fc-reset').addEventListener('click', function () { if (confirm('¿Borrar todas las marcas de las flashcards?')) { marks = {}; store.set('de101-cards', marks); build(); } });
    $('#fc-view').addEventListener('change', function (e) { fView = e.target.value; build(); });
    root.addEventListener('keydown', function (e) {
      if (/SELECT|INPUT/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') { go(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
    });
    chips(); build();
  })();

  /* ---------------- quiz ---------------- */
  (function () {
    var root = $('#qz'); if (!root) return;
    var sel = $('#qz-set'), qs = [], i = 0, score = 0, answered = false, wrong = [], setKey = 'all', perTopic = {};
    var LET = ['A', 'B', 'C', 'D'];
    var opts = '<option value="all">Todas las preguntas (' + D.quiz.length + ')</option>';
    var nf = function (f) { return D.quiz.filter(function (q) { return q.fam === f; }).length; };
    D.modules.forEach(function (m) { opts += '<option value="m:' + m[0] + '">Módulo ' + m[0] + ' · ' + esc(m[1]) + ' (' + D.quiz.filter(function (q) { return q.m === m[0]; }).length + ')</option>'; });
    opts += '<option value="s21">Solo guía visual de combinaciones · sección 21 (' + nf('s21') + ')</option><option value="s20">Solo temario oficial DataCamp · sección 20 (' + nf('s20') + ')</option><option value="s19">Solo sección 19 · profundización (' + nf('s19') + ')</option><option value="base">Solo fundamentos · secciones 1 a 18 (' + nf('base') + ')</option>';
    D.topics.forEach(function (t) { var n = D.quiz.filter(function (q) { return q.t === t[0]; }).length; if (n) opts += '<option value="t:' + t[0] + '">Tema: ' + esc(t[1]) + ' (' + n + ')</option>'; });
    sel.innerHTML = opts;
    function pick(key) {
      return D.quiz.filter(function (q) {
        if (key === 'all') return true; if (key === 's21' || key === 's20' || key === 's19' || key === 'base') return q.fam === key;
        if (key.indexOf('t:') === 0) return q.t === key.slice(2); if (key.indexOf('m:') === 0) return String(q.m) === key.slice(2); return true;
      });
    }
    function start(list, key) {
      setKey = key;
      qs = shuffle(list.slice()).map(function (q) { return { q: q, order: shuffle([0, 1, 2, 3]) }; });
      i = 0; score = 0; wrong = []; perTopic = {};
      $('#qz-end').hidden = true; $('#qz-card').hidden = false; render();
    }
    function render() {
      answered = false;
      var it = qs[i], q = it.q;
      $('#qz-prog').innerHTML = '<b>Pregunta ' + (i + 1) + ' de ' + qs.length + '</b> · Aciertos: <b>' + score + '</b>';
      $('#qz-bar').style.width = (100 * i / qs.length) + '%';
      var html = '<div class="qz-meta"><span class="pill tone-' + D.tone[q.t] + '">' + esc(TOPIC[q.t]) + '</span>' + famPill(q.fam) + ' <span class="muted mono">Lección ' + esc(q.l) + ' · ' + esc(q.src) + '</span></div>';
      html += '<p class="qz-q">' + q.q + '</p>';
      if (q.code) html += '<pre class="code" data-lang="sql"><code>' + esc(q.code) + '</code></pre>';
      html += '<div class="qz-opts" role="group" aria-label="Opciones">';
      it.order.forEach(function (oi, k) {
        html += '<div class="qz-row"><button class="qz-opt" data-oi="' + oi + '"><span class="qz-let">' + LET[k] + '</span><span>' + q.o[oi].t + '</span></button><p class="qz-why" hidden></p></div>';
      });
      html += '</div><div class="qz-fb" id="qz-fb" hidden></div>';
      $('#qz-body').innerHTML = html;
      hlAll($('#qz-body'));
      $$('#qz-body .qz-opt').forEach(function (b) { b.addEventListener('click', function () { answer(+b.dataset.oi); }); });
      $('#qz-next').disabled = true;
      $('#qz-next').textContent = i === qs.length - 1 ? 'Ver resultado' : 'Siguiente';
    }
    function answer(oi) {
      if (answered) return; answered = true;
      var it = qs[i], q = it.q, ok = q.o[oi].ok, correctK = 0;
      perTopic[q.t] = perTopic[q.t] || [0, 0]; perTopic[q.t][1]++;
      if (ok) { score++; perTopic[q.t][0]++; } else wrong.push(q);
      $$('#qz-body .qz-row').forEach(function (row, k) {
        var b = $('.qz-opt', row), j = +b.dataset.oi, o = q.o[j], why = $('.qz-why', row);
        b.disabled = true;
        if (o.ok) { b.classList.add('correct'); correctK = k; } else if (j === oi) b.classList.add('wrong'); else b.classList.add('dim');
        why.innerHTML = '<b>' + (o.ok ? 'Correcta. ' : (j === oi ? 'Tu respuesta: incorrecta. ' : 'Por qué no: ')) + '</b>' + o.w.replace(/^Correcta\.\s*/, '');
        why.className = 'qz-why ' + (o.ok ? 'is-ok' : (j === oi ? 'is-bad' : ''));
        why.hidden = false;
      });
      var fb = $('#qz-fb');
      fb.className = 'qz-fb ' + (ok ? 'is-ok' : 'is-bad');
      fb.innerHTML = ok ? '<b>Correcto.</b> Revisa también por qué cada distractor no sirve.' : '<b>Incorrecto.</b> La respuesta correcta es la ' + LET[correctK] + '.';
      fb.hidden = false;
      $('#qz-prog').innerHTML = '<b>Pregunta ' + (i + 1) + ' de ' + qs.length + '</b> · Aciertos: <b>' + score + '</b>';
      $('#qz-next').disabled = false; $('#qz-next').focus({ preventScroll: true });
    }
    function finish() {
      $('#qz-card').hidden = true; $('#qz-end').hidden = false;
      $('#qz-bar').style.width = '100%';
      var pct = Math.round(100 * score / qs.length);
      var best = store.get('de101-quiz-best', {});
      if (setKey !== 'retry' && (!best[setKey] || pct > best[setKey].pct)) { best[setKey] = { pct: pct, score: score, n: qs.length }; store.set('de101-quiz-best', best); }
      var rows = Object.keys(perTopic).map(function (t) { var p = perTopic[t]; var cls = p[0] === p[1] ? 'ok' : (p[0] / p[1] >= 0.6 ? 'warn' : 'crit');
        return '<tr><td>' + esc(TOPIC[t]) + '</td><td><span class="pill ' + cls + '">' + p[0] + ' de ' + p[1] + '</span></td></tr>'; }).join('');
      var wl = wrong.map(function (q) { return '<li><span class="pill tone-' + D.tone[q.t] + '">' + esc(TOPIC[q.t]) + '</span> ' + q.q + ' <span class="muted mono">' + esc(q.src) + '</span></li>'; }).join('');
      $('#qz-result').innerHTML = '<p class="qz-score">' + score + ' de ' + qs.length + ' <span>(' + pct + ' %)</span></p>' +
        '<p class="muted">Referencia propia, no del examen oficial: apunta a 80 % o más y a poder justificar cada respuesta y descartar cada distractor.</p>' +
        '<div class="table-scroll"><table><thead><tr><th>Tema</th><th>Aciertos</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        (wl ? '<h3>Preguntas falladas</h3><ul class="qz-wrong">' + wl + '</ul>' : '<p><b>Sin fallos en este intento.</b></p>');
      $('#qz-retry').hidden = !wrong.length;
      updateDash();
    }
    $('#qz-next').addEventListener('click', function () { if (i < qs.length - 1) { i++; render(); $('#qz').scrollIntoView({ block: 'start' }); } else finish(); });
    $('#qz-start').addEventListener('click', function () { start(pick(sel.value), sel.value); });
    $('#qz-restart').addEventListener('click', function () { start(pick(sel.value), sel.value); $('#qz').scrollIntoView({ block: 'start' }); });
    $('#qz-retry').addEventListener('click', function () { start(wrong.slice(), 'retry'); $('#qz').scrollIntoView({ block: 'start' }); });
    sel.addEventListener('change', function () { start(pick(sel.value), sel.value); });
    start(pick('all'), 'all');
  })();

  /* ---------------- checklist ---------------- */
  (function () {
    var root = $('#ck-groups'); if (!root) return;
    var st = store.get('de101-checklist', {});
    var html = '';
    D.checklist.forEach(function (g) {
      html += '<article class="layer tone-' + g.tone + (g.id === 's19' ? ' ck-s19' : (g.id === 'dc' || g.id === 'vj' ? ' ck-s20' : '')) + '"><p class="eyebrow">' + esc(g.title) + '</p><p class="ck-gcount" id="ck-c-' + g.id + '"></p><ul class="ck">';
      g.items.forEach(function (it, k) {
        var id = 'ck-' + g.id + '-' + (k + 1);
        html += '<li><label><input type="checkbox" data-id="' + id + '"' + (st[id] ? ' checked' : '') + '><span>' + it + '</span></label></li>';
      });
      html += '</ul></article>';
    });
    root.innerHTML = html;
    function upd() {
      var total = 0, done = 0;
      D.checklist.forEach(function (g) {
        var d = 0; g.items.forEach(function (_, k) { if (st['ck-' + g.id + '-' + (k + 1)]) d++; });
        total += g.items.length; done += d;
        $('#ck-c-' + g.id).textContent = d + ' de ' + g.items.length;
      });
      $('#ck-bar').style.width = (100 * done / total) + '%';
      $('#ck-txt').innerHTML = '<b>' + done + ' de ' + total + '</b> marcados · ' + Math.round(100 * done / total) + ' %';
      updateDash();
    }
    $$('input[type=checkbox]', root).forEach(function (c) { c.addEventListener('change', function () { st[c.dataset.id] = c.checked; if (!c.checked) delete st[c.dataset.id]; store.set('de101-checklist', st); upd(); }); });
    $('#ck-reset').addEventListener('click', function () { if (confirm('¿Desmarcar todo el checklist?')) { st = {}; store.set('de101-checklist', st); $$('input[type=checkbox]', root).forEach(function (c) { c.checked = false; }); upd(); } });
    upd();
  })();

  updateDash();
})();
