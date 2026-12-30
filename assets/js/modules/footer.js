import { still } from './utils.js';
export function initFooter() {
  const t = document.querySelector('.clk'),
    f = () =>
      (t.textContent =
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Kolkata',
        }).format(new Date()) + ' IST');
  f();
  setInterval(f, 2e4);
  document.querySelector('.up').onclick = () =>
    scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
}
