import { $$ } from './utils.js';
// Projects are private: every request opens the contact form with the message started.
export function initProjectAccess() {
  const box = document.querySelector('.cf textarea');
  const fill = (name) => {
    if (!box.value || box.value === box.dataset.auto)
      box.value = box.dataset.auto = `Hi Saai, I would like access to: ${name}.`;
  };
  if (box) {
    try {
      const name = sessionStorage.getItem('ask');
      if (name && location.hash === '#contact') fill(name);
      sessionStorage.removeItem('ask');
    } catch {}
  }
  $$('[data-ask]').forEach((link) =>
    link.addEventListener('click', () => {
      if (box) {
        fill(link.dataset.ask);
        if (location.hash === '#contact') dispatchEvent(new HashChangeEvent('hashchange'));
      } else {
        try {
          sessionStorage.setItem('ask', link.dataset.ask);
        } catch {}
      }
    }),
  );
}
