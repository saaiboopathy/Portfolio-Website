import { $$, still } from './utils.js';
// Fades sections in, counts the headline numbers up and fills the career line.
export function initReveal() {
  function count(b) {
    const n = +b.dataset.n,
      t0 = performance.now();
    (function f(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 1300));
      b.textContent = Math.round(n * (1 - (1 - k) ** 3)) + b.dataset.s;
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }
  if ('IntersectionObserver' in window) {
    const o = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          o.unobserve(e.target);
          if (e.target.dataset.n) {
            if (!still) count(e.target);
          } else e.target.classList.add('in');
        }),
      { threshold: 0.05 },
    );
    $$('.rv,[data-n]').forEach((e) => o.observe(e));
  } else $$('.rv').forEach((e) => e.classList.add('in'));
  const rw = document.querySelector('.rw');
  if (!rw) return;
  function rail() {
    const q = rw.getBoundingClientRect();
    if (q.height && !still)
      rw.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * 0.7 - q.top) / q.height)));
  }
  addEventListener('scroll', rail, { passive: true });
  rail();
}
