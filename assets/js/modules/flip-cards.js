import { $$ } from './utils.js';
export function initFlipCards() {
  $$('.flip:not(.fixed)').forEach((f) => {
    const [a, b] = $$('.side', f);
    let mouse = false,
      tm;
    const turn = (on) => {
      f.classList.toggle('on', on);
      a.inert = on;
      b.inert = !on;
    };
    f.addEventListener('pointerenter', (e) => {
      mouse = e.pointerType === 'mouse';
      if (mouse) {
        clearTimeout(tm);
        tm = setTimeout(turn, 110, true);
      }
    });
    f.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') {
        clearTimeout(tm);
        tm = setTimeout(turn, 160, false);
      }
    });
    f.addEventListener('pointerdown', (e) => {
      mouse = e.pointerType === 'mouse';
    });
    f.addEventListener('click', (e) => {
      const k = e.target.closest('.fb');
      if (e.target.closest('a') || (mouse && !k && e.detail)) return;
      const on = !f.classList.contains('on');
      turn(on);
      if (k) (on ? b : a).querySelector('.fb').focus({ preventScroll: true });
    });
  });
}
