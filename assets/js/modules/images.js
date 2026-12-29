import { $$ } from './utils.js';
// Swaps a logo or preview that fails to load for a quiet fallback.
export function initImages() {
  $$('.pv img').forEach((m) => {
    m.onerror = () => m.remove();
  });
  $$('img.lg').forEach((m) => {
    const f = () => m.replaceWith(m.dataset.f);
    m.onerror = f;
    if (m.complete && !m.naturalWidth) f();
  });
}
