const NOTES = [
  'Welcome. Before you explore, one thing about Saai. He cares just as much about how the work gets done as the work itself.',
  'Marketing, sales, technology. He never seemed interested in choosing just one lane.',
  "Give him enough context... He'll usually connect dots that weren't obvious before.",
  "He's comfortable leading a project. He's just as comfortable supporting someone else's. Both matter.",
  "The work you're about to see wasn't built overnight. Neither was the thinking behind it.",
  'He asks a lot of questions. Not because he doubts people. Because he wants to understand them.',
  "He's never been interested in collecting tools. Only in knowing when each one deserves a place.",
  "Some players want the spotlight. He's usually happier making the whole team play better.",
  "He'll probably spend longer improving a process than talking about it.",
  "Every project taught him something. You'll notice he talks about the lessons almost as much as the outcomes.",
  "He doesn't mind changing his mind when a better idea comes along.",
  "He's still learning. If that ever changes... start worrying.",
  "The numbers are impressive. He'll probably tell you what went wrong first.",
  "You'll find campaigns, websites, content and GTM here. He simply sees them as different parts of the same game.",
  "That's enough from the touchline. Take your time. The rest of the story is his to tell.",
];

export function initCoach() {
  const cb = document.querySelector('.coach'),
    gf = cb.querySelector('.gaffer'),
    nt = cb.querySelector('.note'),
    tip = cb.querySelector('.tip');
  let ni = 0;
  function shut() {
    nt.hidden = true;
    cb.classList.remove('talk');
  }
  gf.onclick = () => {
    gf.classList.remove('sq');
    void gf.offsetWidth;
    gf.classList.add('sq');
    nt.querySelector('p').textContent = NOTES[ni];
    nt.hidden = false;
    cb.classList.add('talk');
    ni = (ni + 1) % NOTES.length;
  };
  gf.addEventListener('animationend', () => gf.classList.remove('sq'));
  nt.querySelector('.x').onclick = () => {
    shut();
    gf.focus({ preventScroll: true });
  };
  addEventListener('keydown', (e) => e.key === 'Escape' && shut());
  setTimeout(() => tip.classList.add('hello'), 1800);
  setTimeout(() => tip.classList.remove('hello'), 5500);
}
