// Sends the form to Formspree without leaving the page. Works as a normal form without JavaScript.
export function initContactForm() {
  const f = document.querySelector('.cf');
  if (!f) return;
  const m = f.querySelector('.fs'),
    b = f.querySelector('button');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    b.disabled = true;
    m.className = 'fs';
    m.textContent = 'Sending...';
    try {
      const q = await fetch(f.action, {
        method: 'POST',
        body: new FormData(f),
        headers: { Accept: 'application/json' },
      });
      if (!q.ok) throw 0;
      f.reset();
      m.className = 'fs ok';
      m.textContent = 'Thank you. Your message is with me.';
    } catch {
      m.className = 'fs no';
      m.innerHTML =
        'That did not send. Please email <a href="mailto:writetosaai@gmail.com">writetosaai@gmail.com</a>.';
    }
    b.disabled = false;
  });
  const open = () => {
    if (location.hash !== '#contact') return;
    const box = document.getElementById('contact');
    box.classList.add('in');
    box.scrollIntoView({ block: 'center', behavior: 'instant' });
    f.querySelector('input').focus({ preventScroll: true });
  };
  open();
  addEventListener('hashchange', open);
  document.querySelector('.hi').addEventListener('click', () => {
    if (location.hash === '#contact') open();
  });
}
