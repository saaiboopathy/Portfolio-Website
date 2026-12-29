import { $$ } from './utils.js';
export function initLineup() {
  const PB = $$('.pitch button,.bench button'),
    rl = document.querySelector('.role');
  PB.forEach(
    (b) =>
      (b.onclick = () => {
        PB.forEach((z) => z.setAttribute('aria-pressed', z === b));
        rl.innerHTML = '';
        const n = document.createElement('b');
        n.textContent = b.lastChild.textContent;
        rl.append(n, ' ' + b.dataset.r);
      }),
  );
}
