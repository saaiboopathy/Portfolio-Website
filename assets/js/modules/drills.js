import { $$, still } from './utils.js';
export function initDrills() {
  if (!document.querySelector('.dr')) return;
  const D = document.querySelector('.dr'),
    B = $$('[role=tab]', D),
    Q = $$('.dp', D),
    S = $$('.ps', D),
    bl = D.querySelector('.bl');
  let at = 0,
    job = 0;
  const xy = (k) => {
      const s = S[Math.min(k, 3)],
        p = s.getPointAtLength(k > 3 ? s.getTotalLength() : 0);
      return p;
    },
    put = (p) => bl.setAttribute('transform', `translate(${p.x} ${p.y - 30})`),
    paint = () => S.forEach((s, k) => s.classList.toggle('done', k < at));
  function show(k, foc) {
    B.forEach((b, j) => {
      b.setAttribute('aria-selected', j === k);
      b.tabIndex = j === k ? 0 : -1;
    });
    Q.forEach((q, j) => (q.hidden = j !== k));
    if (foc) B[k].focus({ preventScroll: true });
    const id = ++job,
      from = at,
      n = Math.abs(k - from),
      dir = Math.sign(k - from);
    at = k;
    if (still || !n) {
      put(xy(k));
      paint();
      return;
    }
    const t0 = performance.now(),
      T = 420 + n * 330;
    (function f(t) {
      if (id !== job) return;
      const u = Math.min(1, Math.max(0, (t - t0) / T)),
        v = (u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2) * n,
        i = Math.min(n - 1, Math.floor(v)),
        w = v - i,
        g = dir > 0 ? from + i : from - i - 1,
        s = S[g],
        L = s.getTotalLength(),
        p = s.getPointAtLength((dir > 0 ? w : 1 - w) * L);
      bl.setAttribute(
        'transform',
        `translate(${p.x} ${p.y - 30 - Math.sin(w * Math.PI) * 16}) rotate(${dir * v * 300})`,
      );
      if (u < 1) requestAnimationFrame(f);
      else {
        put(xy(k));
        paint();
      }
    })(t0);
  }
  put(xy(0));
  B.forEach((b, k) => {
    b.onclick = () => show(k);
    b.onkeydown = (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (d) {
        e.preventDefault();
        show((k + d + 5) % 5, 1);
      }
    };
  });
  $$('.nx', D).forEach(
    (b, k) =>
      (b.onclick = () => {
        const j = (k + 1) % 5;
        show(j);
        Q[j].querySelector('.nx').focus({ preventScroll: true });
      }),
  );
}
