export function initTheme() {
  const root = document.documentElement;
  document.getElementById('t').addEventListener('click', () => {
    const night = root.classList.toggle('night');
    try {
      localStorage.setItem('theme', night ? 'night' : 'light');
    } catch {}
  });
}
