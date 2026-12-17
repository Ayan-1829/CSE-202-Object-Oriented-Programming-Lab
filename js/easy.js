/* ===================== easy.js : the everyday examples in the first part of every chapter =====================
   <div data-demo="g-easy" data-steps='[{"l": [[from, to], ...], "o": shown, "t": "html"}, ...]' data-win="name">
     <pre class="run-file">  the code on the slide      <pre class="ez-full">  the whole program, for "Copy program"
     <pre class="ez-out">    the real output            <p class="ez-note">    a remark under the output (optional)
     <div class="ez-ask">    a question and its hidden answer: the last step, "Your turn"
   The code is on the left; on the right are the buttons, the output so far and the explanation of this step.
   "o" is how many output lines have appeared by this step. Programs that open a window show a working copy of it
   instead (EZ_WIN below); there "o" is how far the window has got (0 = not open yet).
   All output lines take up their place from the start, so nothing on the slide jumps while stepping. */
(function () {
  const W = (title, body, w, hh) => h('div', { class: 'swing-frame ez-win', style: { width: w + 'px' } },
    h('div', { class: 'swing-title' }, h('i'), h('i'), h('i'), h('span', { 'data-no-i18n': '' }, title)),
    h('div', { class: 'ez-body', style: { height: hh + 'px' }, 'data-no-i18n': '' }, body));
  const jb = (t, fn) => h('button', { type: 'button', class: 'swing-btn', onclick: fn || (() => {}) }, t);
  function canvas(w, hh) {
    const c = h('canvas', { class: 'ez-cvs', width: w * 2, height: hh * 2, style: { width: w + 'px', height: hh + 'px' }, 'aria-hidden': 'true' });
    const g = c.getContext('2d'); g.scale(2, 2);
    return { c, g, clear() { g.fillStyle = '#EEEEEE'; g.fillRect(0, 0, w, hh); }, oval(x, y, a, b, col) { g.fillStyle = col; g.beginPath(); g.ellipse(x + a / 2, y + b / 2, a / 2, b / 2, 0, 0, Math.PI * 2); g.fill(); } };
  }

  /* each entry builds the window once and returns { el, at(stage) } */
  window.EZ_WIN = {
    hello: () => ({ el: W('Hello', h('div', { class: 'ez-mid' }, 'Hello, GUB!'), 320, 120), at() {} }),
    empty: () => ({ el: W('My first window', null, 400, 200), at() {} }),
    order: () => {
      const south = h('div', { class: 'ez-flow' }, jb('Yes'), jb('No'));
      return { el: W('Order', [h('div', { class: 'ez-north' }, 'One cup of tea?'), h('div', { style: { flex: '1' } }), south], 320, 150), at(s) { south.style.visibility = s > 1 ? '' : 'hidden'; } };
    },
    pad: () => ({ el: W('Pad', h('div', { class: 'ez-grid' }, [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => jb(String(i)))), 250, 220), at() {} }),
    click: () => {
      const b = jb('Click me', () => { b.textContent = 'Thank you!'; }); b.classList.add('ez-fill');
      return { el: W('Click', b, 280, 110), at(s) { if (!s) b.textContent = 'Click me'; } };
    },
    keys: () => {
      const t = h('div', { class: 'ez-mid' }, 'Press a key');
      const el = W('Keys', t, 300, 110);
      el.tabIndex = 0; el.setAttribute('role', 'application'); el.setAttribute('aria-label', 'Keys');
      /* a letter typed here stays in this window and does not move the slides; Tab and Escape still work */
      el.addEventListener('keydown', (e) => { if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); e.stopPropagation(); t.textContent = 'You pressed ' + e.key; });
      return { el, at(s) { if (!s) t.textContent = 'Press a key'; } };
    },
    face: () => {
      const k = canvas(220, 160);
      return { el: W('Smile', k.c, 240, 160), shown: true, at(s) {
        k.clear();
        if (s > 0) k.oval(50, 20, 120, 120, '#FFFF00');
        if (s > 1) { k.oval(85, 60, 12, 12, '#000'); k.oval(123, 60, 12, 12, '#000'); }
        if (s > 2) { k.g.strokeStyle = '#000'; k.g.lineWidth = 1.5; k.g.beginPath(); k.g.ellipse(110, 90, 30, 25, 0, 20 * Math.PI / 180, 160 * Math.PI / 180); k.g.stroke(); }
      } };
    },
    dot: () => {
      const k = canvas(300, 90); let x = 20;
      const paint = () => { k.clear(); k.oval(x, 30, 30, 30, '#0000FF'); };
      paint();
      const go = jb('Move', () => { x += 20; if (x > 280) x = 20; paint(); }); go.classList.add('ez-wide');
      return { el: W('Move', [k.c, go], 300, 126), at() {} };
    },
    ball: () => {
      const k = canvas(320, 120); let x = 0, on = false;
      const paint = () => { k.clear(); k.oval(x, 40, 30, 30, '#FF0000'); };
      paint();
      const tick = () => { if (!on || !k.c.isConnected || k.c.offsetParent === null) { on = false; return; } x = (x + 2) % 300; paint(); requestAnimationFrame(tick); };
      return { el: W('Ball', k.c, 320, 120), at(s) { if (s > 1) { if (!on) { on = true; requestAnimationFrame(tick); } } else { on = false; x = 0; paint(); } } };
    },
  };

  DEMOS['g-easy'] = (root) => {
    const take = (sel) => { const e = root.querySelector(sel); if (e) e.remove(); return e; };
    const pre = take('pre.run-file'); if (!pre) return;
    const full = take('pre.ez-full'), outEl = take('pre.ez-out'), note = take('.ez-note'), ask = take('.ez-ask');
    const steps = JSON.parse(root.getAttribute('data-steps') || '[]');
    const src = pre.textContent, name = full && (/public class (\w+)/.exec(full.textContent) || [])[1];
    if (ask) steps.push({ l: [], o: null, ask });
    const v = codeView(src); v.el.classList.add('trace-code', 'ez-code'); /* smaller letters for a long program or a long line, so that nothing wraps or scrolls at 1920x1080 */
    if (src.split('\n').length > 19 || src.split('\n').some((l) => l.length > 52)) v.el.classList.add('ez-long');

    /* the file bar above the code */
    let bar = null;
    if (full) {
      const copy = h('button', { type: 'button', class: 'btn sm', onclick: () => {
        const say = (t) => { copy.textContent = t; clearTimeout(copy._t); copy._t = setTimeout(() => { copy.textContent = 'Copy program'; }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(full.textContent + '\n').then(() => say('Copied'), () => say('Copy not available'));
        else say('Copy not available');
      } }, 'Copy program');
      bar = h('div', { class: 'ez-bar' }, h('span', { class: 'g-run-file', 'data-no-i18n': '' }, name + '.java'), copy);
    }

    /* the output, or the window */
    const winName = root.getAttribute('data-win');
    let box, reveal;
    if (winName && window.EZ_WIN[winName]) {
      const w = window.EZ_WIN[winName](), ph = h('p', { class: 'ez-ph' }, 'The window opens at the end');
      box = h('div', { class: 'ez-outbox ez-winbox' }, h('div', { class: 'ez-h' }, 'The window'), h('div', { class: 'ez-stage' }, w.el, ph));
      reveal = (o) => { w.el.style.visibility = o > 0 || w.shown ? '' : 'hidden'; ph.hidden = o > 0 || !!w.shown; w.at(o); };
    } else {
      const txt = outEl ? outEl.textContent : '', ls = txt ? txt.split('\n') : [];
      const rows = ls.map((t) => h('span', { class: 'g-run-line' }, t || ' '));
      let was = 0;
      box = h('div', { class: 'ez-outbox' }, h('div', { class: 'console g-run-console' }, h('div', { class: 'console-h' }, 'Output'), h('pre', { class: 'console-body ez-console' }, rows.length ? rows : h('span', { class: 'g-run-line' }, ' '))));
      reveal = (o) => { rows.forEach((r, i) => { r.style.visibility = i < o ? '' : 'hidden'; r.classList.toggle('new', i < o && i >= was && o > was); }); was = o; };
    }
    const maxO = steps.reduce((m, s) => Math.max(m, s.o || 0), 0);
    if (ask) steps[steps.length - 1].o = maxO;

    const label = (st) => (st.l.length === 1 && st.l[0][0] === st.l[0][1] ? 'line ' : 'lines ') + st.l.map(([a, b]) => (a === b ? a : a + '–' + b)).join(', ');
    const lines = (st) => { const s = []; st.l.forEach(([a, b]) => { for (let n = a; n <= b; n++) s.push(n); }); return s; };
    let cur = 0, all = false;
    const where = h('p', { class: 'g-ex-where' }), text = h('div', { class: 'g-ex-text', role: 'status', 'aria-live': 'polite' });
    const counter = h('span', { class: 'trace-count' });
    const back = h('button', { type: 'button', class: 'btn sm', onclick: () => show(cur - 1) }, '◀ Back');
    const next = h('button', { type: 'button', class: 'btn sm pri', onclick: () => { show(cur + 1); if (window.LV && LV.seen) LV.seen('easycode'); } }, 'Next ▶');   // seen: no more red dot
    const allBtn = h('button', { type: 'button', class: 'btn sm', onclick: () => (all ? show(cur) : showAll()) }, 'Show all');
    const panel = h('div', { class: 'g-ex-panel' }, h('div', { class: 'trace-ctl g-ex-ctl' }, back, next, allBtn, counter), box, note, where, text);
    root.append(h('div', { class: 'g-easy' }, h('div', { class: 'ez-left' }, bar, v.el), panel));

    function say(st) { if (st.ask) return st.ask; const d = h('div'); d.innerHTML = st.t; return d; }
    function show(i) {
      all = false; allBtn.textContent = 'Show all';
      cur = Math.max(0, Math.min(steps.length - 1, i));
      const st = steps[cur];
      v.mark(lines(st), 'cur');
      reveal(st.o);
      where.textContent = st.ask ? 'Your turn' : label(st);
      where.hidden = false;
      text.replaceChildren(say(st));
      counter.textContent = 'Step ' + (cur + 1) + ' of ' + steps.length;
      back.disabled = cur === 0; next.disabled = cur >= steps.length - 1;
    }
    function showAll() {
      all = true; allBtn.textContent = 'One step at a time';
      v.mark([], 'cur'); reveal(maxO); where.hidden = true;
      const ol = h('ol', { class: 'g-ex-all' });
      steps.forEach((st, k) => ol.append(h('li', null, h('button', { type: 'button', class: 'g-ex-jump', onclick: () => show(k) }, st.ask ? 'Your turn' : label(st)), say(st))));
      text.replaceChildren(ol);
      counter.textContent = steps.length + ' steps';
      back.disabled = next.disabled = true;
    }
    show(0);
  };
})();
