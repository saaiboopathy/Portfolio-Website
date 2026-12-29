// Sliding highlight behind the selected item in a row of buttons or links.
export function pill(box, sel) {
  let p = box.querySelector('.pill'),
    a = box.querySelector(sel);
  if (!a || !a.offsetWidth) return;
  if (!p) {
    p = document.createElement('i');
    p.className = 'pill';
    box.prepend(p);
  }
  p.style.width = a.offsetWidth + 'px';
  p.style.height = a.offsetHeight + 'px';
  p.style.transform = `translate(${a.offsetLeft}px,${a.offsetTop}px)`;
}
