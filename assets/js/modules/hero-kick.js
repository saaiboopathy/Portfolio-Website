import { still } from './utils.js';
// Juggle, bicycle kick, headline, then the ball runs the pitch. The drawing code (three.js) is only loaded on the home page.
export async function initHeroKick() {
  const k9 = document.getElementById('kick');
  if (!k9) return;
  await import('../vendor/hero-kick.min.js');
  kick10(k9, still);
  const R = () => k9.querySelector('.run').offsetHeight,
    K = 'saai-kick-seen';
  let seen = false;
  try {
    seen = !!localStorage.getItem(K);
  } catch {}
  const skipKick = () => {
    if (seen && R())
      scrollTo({ top: k9.getBoundingClientRect().top + scrollY + R() * 0.97, behavior: 'instant' });
  };
  addEventListener(
    'scroll',
    () => {
      if (
        !seen &&
        R() &&
        !k9.closest('.view').hidden &&
        -k9.getBoundingClientRect().top > R() * 0.8
      ) {
        seen = true;
        try {
          localStorage.setItem(K, '1');
        } catch {}
      }
    },
    { passive: true },
  );
  const how = performance.getEntriesByType('navigation')[0]?.type;
  if (!location.hash && (how === 'navigate' || scrollY < 10)) skipKick();
}
