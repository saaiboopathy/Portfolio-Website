import { $$, still } from './utils.js';
export function initResources() {
  if (!document.querySelector('.rq')) return;
  const rq = document.querySelector('.rq'),
    RF = $$('.rf button'),
    RG = $$('.rg');
  let rc = 'All';
  const ex = new Set();
  function lib() {
    const q = rq.value.trim().toLowerCase().split(/ +/).filter(Boolean);
    let t = 0;
    RG.forEach((g) => {
      const on = rc === 'All' || g.dataset.c === rc,
        full = q.length || rc !== 'All' || ex.has(g);
      let k = 0;
      $$('.rc', g).forEach((l) => {
        const m = on && q.every((w) => l.dataset.s.includes(w));
        l.hidden = !m || (!full && k > 2);
        if (m) k++;
      });
      g.hidden = !k;
      t += k;
      const b = g.querySelector('.all');
      if (b) b.hidden = !!full;
    });
    document.querySelector('.none').hidden = t > 0;
  }
  function cat(c) {
    rc = c;
    RF.forEach((b) => {
      const on = b.textContent === c;
      b.setAttribute('aria-pressed', on);
      if (on)
        b.parentNode.scrollTo({ left: b.offsetLeft - 60, behavior: still ? 'auto' : 'smooth' });
    });
    lib();
  }
  RF.forEach((b) => (b.onclick = () => cat(b.textContent)));
  rq.oninput = lib;
  $$('.all').forEach(
    (b) =>
      (b.onclick = () => {
        const g = b.closest('.rg');
        ex.add(g);
        lib();
        $$('.rc .ra a', g)[3]?.focus({ preventScroll: true });
      }),
  );
  async function copy(b, u) {
    try {
      await navigator.clipboard.writeText(u);
    } catch {
      const t = document.createElement('textarea');
      t.value = u;
      document.body.append(t);
      t.select();
      document.execCommand('copy');
      t.remove();
      b.focus({ preventScroll: true });
    }
    b.classList.add('ok');
    setTimeout(() => b.classList.remove('ok'), 1400);
  }
  $$('[data-copy]').forEach((b) => (b.onclick = () => copy(b, b.dataset.copy)));
  $$('[data-share]').forEach(
    (b) =>
      (b.onclick = async () => {
        if (navigator.share) {
          try {
            await navigator.share({ title: b.dataset.nm, url: b.dataset.share });
            return;
          } catch (e) {
            if (e.name === 'AbortError') return;
          }
        }
        copy(b, b.dataset.share);
      }),
  );
  const wanted = new URLSearchParams(location.search).get('category');
  if (RF.some((b) => b.textContent === wanted)) cat(wanted);
}
