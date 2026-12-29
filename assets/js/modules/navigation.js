import { pill } from './pill.js';
export function initNavigation() {
  const nav = document.querySelector('.dock nav');
  const update = () => pill(nav, '[aria-current]');
  update();
  addEventListener('resize', update);
  document.fonts?.ready.then(update);
}
