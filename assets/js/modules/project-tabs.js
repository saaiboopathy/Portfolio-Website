import { $$, still } from './utils.js';
import { pill } from './pill.js';
export function initProjectTabs() {
  const row = document.querySelector('.tabs');
  if (!row) return;
  const tabs = $$('[role=tab]', row),
    panels = $$('.panel');
  const update = () => pill(row, '[aria-selected=true]');
  tabs.forEach((tab, i) =>
    tab.addEventListener('click', () => {
      tabs.forEach((x, j) => x.setAttribute('aria-selected', i === j));
      panels.forEach((p, j) => {
        p.hidden = i !== j;
      });
      update();
      row.scrollTo({ left: tab.offsetLeft - 40, behavior: still ? 'auto' : 'smooth' });
    }),
  );
  update();
  addEventListener('resize', update);
  document.fonts?.ready.then(update);
}
