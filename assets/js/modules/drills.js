import { $$, still } from './utils.js';
export function initDrills() {
  if (!document.querySelector('.pb')) return;
  const D = document.querySelector('.pb'),
    B = $$('[role=tab]', D),
    Q = $$('.pp', D),
    show = (k, f) => {
      B.forEach((b, j) => {
        b.setAttribute('aria-selected', j === k);
        b.tabIndex = j === k ? 0 : -1;
      });
      Q.forEach((q, j) => (q.hidden = j !== k));
      if (f) B[k].focus({ preventScroll: true });
      const s = D.querySelector('.pbs');
      if (s.scrollWidth > s.clientWidth)
        s.scrollTo({
          left: B[k].offsetLeft - (s.clientWidth - B[k].offsetWidth) / 2,
          behavior: still ? 'instant' : 'smooth',
        });
    };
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
}
