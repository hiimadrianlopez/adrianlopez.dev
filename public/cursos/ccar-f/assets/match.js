/* Emparejar pistas y respuestas en "Reglas de decisión" (hojas de repaso rápido).
   Toca una pista y luego su respuesta (o al revés). Si es la pareja, ambas quedan en verde;
   si no, la respuesta marca el error y la pista sigue elegida. Sin dependencias; funciona con file://. */
(function () {
  function setup(box) {
    var cues = Array.prototype.slice.call(box.querySelectorAll('.cues li'));
    var answers = Array.prototype.slice.call(box.querySelectorAll('.answers li'));
    if (!cues.length || !answers.length) return;
    var total = cues.length, hits = 0, misses = 0, picked = null;

    var bar = document.createElement('div');
    bar.className = 'match-status';
    bar.setAttribute('aria-live', 'polite');
    var score = document.createElement('span');
    var reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'match-reset';
    reset.textContent = 'Reiniciar';
    bar.appendChild(score);
    bar.appendChild(reset);
    var toggle = box.querySelector('.match-toggle');
    (toggle || box.firstChild).insertAdjacentElement(toggle ? 'afterend' : 'beforebegin', bar);

    function key(li) { var n = li.querySelector('.n'); return n ? n.textContent.trim() : ''; }
    function side(li) { return cues.indexOf(li) >= 0 ? 'cue' : 'answer'; }
    function render(msg) {
      score.textContent = msg || (hits === total
        ? 'Completado: ' + total + ' de ' + total + ' con ' + misses + (misses === 1 ? ' error.' : ' errores.')
        : 'Aciertos ' + hits + ' de ' + total + ' · errores ' + misses);
      box.classList.toggle('match-complete', hits === total);
    }
    function choose(li) {
      if (picked) { picked.classList.remove('match-sel'); picked.setAttribute('aria-pressed', 'false'); }
      picked = li;
      if (li) { li.classList.add('match-sel'); li.setAttribute('aria-pressed', 'true'); }
    }
    function act(li) {
      if (li.classList.contains('match-done')) return;
      if (!picked || picked === li || side(picked) === side(li)) { choose(picked === li ? null : li); return; }
      var other = picked;
      if (key(other) === key(li)) {
        [other, li].forEach(function (x) {
          x.classList.remove('match-sel');
          x.classList.add('match-done');
          x.setAttribute('aria-pressed', 'false');
          x.setAttribute('aria-disabled', 'true');
          x.tabIndex = -1;
        });
        picked = null;
        hits++;
        render();
      } else {
        misses++;
        li.classList.remove('match-wrong');
        void li.offsetWidth;
        li.classList.add('match-wrong');
        setTimeout(function () { li.classList.remove('match-wrong'); }, 700);
        render('No es su pareja. Aciertos ' + hits + ' de ' + total + ' · errores ' + misses);
      }
    }
    cues.concat(answers).forEach(function (li) {
      li.setAttribute('role', 'button');
      li.setAttribute('aria-pressed', 'false');
      li.tabIndex = 0;
      li.addEventListener('click', function () { act(li); });
      li.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); act(li); }
      });
    });
    reset.addEventListener('click', function () {
      hits = 0; misses = 0; choose(null);
      cues.concat(answers).forEach(function (li) {
        li.classList.remove('match-done', 'match-wrong');
        li.removeAttribute('aria-disabled');
        li.tabIndex = 0;
      });
      var cb = box.querySelector('input[type="checkbox"]');
      if (cb) cb.checked = false;
      render();
    });
    box.classList.add('match-js');
    render();
  }
  function init() { Array.prototype.forEach.call(document.querySelectorAll('.match'), setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
