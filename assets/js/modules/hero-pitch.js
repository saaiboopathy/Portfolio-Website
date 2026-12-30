import { still } from './utils.js';
// The upright pitch: the ball leaves a lit trail on the grass.
export function initHeroPitch() {
  if (!document.getElementById('pipe')) return;
  const c = document.getElementById('pipe'),
    M = 14;
  let x = c.getContext('2d'),
    W = 0,
    H = 0,
    V;
  /* u: own goal 0 to opposite goal 1, v: touchline -1 to 1 */
  const XY = (u, v) =>
    V
      ? [W / 2 + v * (W / 2 - M), M + 8 + u * (H - M - 8 - 58)]
      : [M + 8 + u * (W - 2 * M - 16), H / 2 + v * (H / 2 - M)];
  function line(...q) {
    x.beginPath();
    q.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...XY(...p)));
    x.stroke();
  }
  const box = (u0, u1, v) => line([u0, -v], [u1, -v], [u1, v], [u0, v], [u0, -v]);
  const mkc = () => document.createElement('canvas'),
    night = mkc(),
    lit = mkc(),
    mask = mkc(),
    mix = mkc(),
    main = x;
  let K = 1;
  function marks(g, col, lw, dot) {
    x = g;
    x.strokeStyle = col;
    x.lineWidth = lw;
    box(0, 1, 1);
    line([0.5, -1], [0.5, 1]);
    const sh = V ? W : H,
      cr = sh * (V ? 0.36 : 0.3),
      [a, b] = XY(0.5, 0);
    x.beginPath();
    x.arc(a, b, cr, 0, 7);
    x.stroke();
    for (const e of [0, 1]) {
      const f = (u) => (e ? 1 - u : u);
      box(f(0), f(0.15), 0.56);
      box(f(0), f(0.055), 0.27);
      const [q, z] = XY(f(0.105), 0);
      x.fillStyle = dot;
      x.beginPath();
      x.arc(q, z, 2.8, 0, 7);
      x.fill();
    }
    const g0 = XY(1, -0.14),
      g1 = XY(1, 0.14),
      dx = V ? 0 : 9,
      dy = 0;
    x.beginPath();
    x.moveTo(...g0);
    x.lineTo(g0[0] + dx, g0[1] + dy);
    x.lineTo(g1[0] + dx, g1[1] + dy);
    x.lineTo(...g1);
    x.stroke();
    x = main;
  }
  function stripes(g, A, B) {
    for (let i = 0; i < 12; i++) {
      g.fillStyle = i % 2 ? A : B;
      V ? g.fillRect(0, (i * H) / 12, W, H / 12 + 1) : g.fillRect((i * W) / 12, 0, W / 12 + 1, H);
    }
  }
  function layers() {
    for (const l of [night, lit, mix]) {
      l.width = W * K;
      l.height = H * K;
      l.getContext('2d').setTransform(K, 0, 0, K, 0, 0);
    }
    mask.width = Math.ceil(W / 3);
    mask.height = Math.ceil(H / 3);
    const n = night.getContext('2d');
    const nt = document.documentElement.classList.contains('night');
    nt ? stripes(n, '#09261d', '#0b2e22') : stripes(n, '#e0f1e7', '#d3eadd');
    if (nt) {
      const g = n.createRadialGradient(W / 2, H * 0.4, 0, W / 2, H * 0.4, Math.max(W, H) * 0.6);
      g.addColorStop(0, '#04100e88');
      g.addColorStop(1, '#04100e00');
      n.fillStyle = g;
      n.fillRect(0, 0, W, H);
    }
    marks(n, nt ? '#F7F9F94d' : '#0E4A3C70', 1.6, nt ? '#F7F9F966' : '#0E4A3C80');
    const l = lit.getContext('2d');
    stripes(l, '#175a36', '#1d693f');
    let sd = 7;
    const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
      C = ['#2f8f55', '#17583480', '#3aa364', '#125030a0', '#4db574', '#1d6b40'];
    const N = Math.min(26000, ((W * H) / 26) | 0);
    l.lineCap = 'round';
    for (let q = 0; q < 6; q++) {
      l.strokeStyle = C[q];
      l.globalAlpha = [0.42, 0.8, 0.3, 0.8, 0.16, 0.6][q];
      l.lineWidth = q % 2 ? 1.3 : 1;
      l.beginPath();
      for (let i = 0; i < N / 6; i++) {
        const X = R() * W,
          Y = R() * H,
          h = 3 + R() * 6;
        l.moveTo(X, Y);
        l.lineTo(X + (R() - 0.5) * 4, Y - h);
      }
      l.stroke();
    }
    l.globalAlpha = 1;
    for (const [a, b] of [
      [0, 0],
      [W, 0],
    ]) {
      const f = l.createRadialGradient(a, b, 0, a, b, Math.max(W, H) * 0.55);
      f.addColorStop(0, '#d9ffe02b');
      f.addColorStop(1, '#d9ffe000');
      l.fillStyle = f;
      l.fillRect(0, 0, W, H);
    }
    marks(l, '#ffffffe0', 2.4, '#fff');
    const mh = (c.closest('.hero').querySelector('.mid') || c).getBoundingClientRect(),
      hh = c.getBoundingClientRect(),
      cy = mh.top - hh.top + mh.height * 0.45;
    if (!c.closest('.hero').querySelector('.mid')) return;
    l.save();
    l.translate(W / 2, cy);
    l.scale(1, (mh.height * 0.62) / (W * 0.36));
    const z = l.createRadialGradient(0, 0, 0, 0, 0, W * 0.36);
    z.addColorStop(0, '#04150ecc');
    z.addColorStop(0.6, '#04150e8c');
    z.addColorStop(1, '#04150e00');
    l.fillStyle = z;
    l.fillRect(-W / 2, -W / 2, W, W);
    l.restore();
  }
  let tr = [],
    hx = -1,
    hy = -1,
    hold = 0,
    am = 0,
    rf = 0,
    lt = 0,
    sweep = 0;
  const LIFE = 1500,
    brush = (() => {
      const b = mkc();
      b.width = b.height = 160;
      const g = b.getContext('2d');
      let s = 3;
      const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
      const D = (X, Y, r, a) => {
        const f = g.createRadialGradient(X, Y, 0, X, Y, r);
        f.addColorStop(0, `rgba(0,0,0,${a})`);
        f.addColorStop(0.55, `rgba(0,0,0,${a * 0.8})`);
        f.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = f;
        g.fillRect(0, 0, 160, 160);
      };
      D(80, 80, 62, 1);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 6.283,
          d = 40 + R() * 14;
        D(80 + Math.cos(a) * d, 80 + Math.sin(a) * d, 14 + R() * 13, 0.75);
      }
      return b;
    })();
  function paint(now) {
    if (!W) return;
    main.clearRect(0, 0, W, H);
    main.drawImage(night, 0, 0, W, H);
    if (!tr.length && am < 0.01) return;
    const m = mask.getContext('2d'),
      B = (V ? 72 : 92) / 3;
    m.clearRect(0, 0, mask.width, mask.height);
    tr.forEach((p, i) => {
      const u = 1 - (now - p[2]) / LIFE;
      if (u <= 0) return;
      const q = B * 2.3 * (0.55 + 0.45 * Math.min(1, u * 1.6)) * p[3];
      m.globalAlpha = Math.min(1, u * 1.5);
      m.save();
      m.translate(p[0] / 3, p[1] / 3);
      m.rotate(p[4]);
      m.drawImage(brush, -q / 2, -q / 2, q, q);
      m.restore();
    });
    if (am > 0.01) {
      const q = B * 2.6 * am;
      m.globalAlpha = am;
      m.drawImage(brush, hx / 3 - q / 2, hy / 3 - q / 2, q, q);
    }
    m.globalAlpha = 1;
    const t = mix.getContext('2d');
    t.globalCompositeOperation = 'copy';
    t.drawImage(lit, 0, 0, W, H);
    t.globalCompositeOperation = 'destination-in';
    t.imageSmoothingQuality = 'high';
    t.drawImage(mask, 0, 0, W, H);
    main.drawImage(mix, 0, 0, W, H);
  }
  function drop(X, Y, z = 1) {
    const l = tr[tr.length - 1];
    if (l && Math.hypot(l[0] - X, l[1] - Y) < 9) return;
    tr.push([X, Y, performance.now(), z * (0.85 + Math.random() * 0.3), Math.random() * 6.3]);
    if (tr.length > 140) tr.shift();
  }
  function loop(n) {
    const d = Math.min(0.05, (n - lt) / 1e3);
    lt = n;
    if (sweep) {
      const u = (n - sweep) / 2300;
      if (u >= 1 || hold) sweep = 0;
      else {
        const e = u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2;
        V
          ? drop(W * (0.5 + 0.34 * Math.sin(e * 6.3)), H * (0.02 + 0.5 * e), 0.9)
          : drop(W * (0.04 + 0.92 * e), H * (0.3 + 0.2 * Math.sin(e * 7)), 0.9);
      }
    }
    am += ((hold ? 1 : 0) - am) * Math.min(1, d * 7);
    tr = tr.filter((p) => n - p[2] < LIFE);
    paint(n);
    rf = hold || sweep || tr.length || am > 0.01 ? requestAnimationFrame(loop) : 0;
    if (!rf) {
      am = 0;
      paint(n);
    }
  }
  const kick = () => {
    if (!rf) {
      lt = performance.now();
      rf = requestAnimationFrame(loop);
    }
  };
  {
    const z = c.closest('.hero'),
      mv = (e) => {
        const q = z.getBoundingClientRect();
        hx = e.clientX - q.left;
        hy = e.clientY - q.top;
        hold = 1;
        if (!still) drop(hx, hy);
        kick();
      },
      off = () => {
        hold = 0;
        kick();
      };
    z.addEventListener('pointermove', mv);
    z.addEventListener('pointerdown', mv);
    z.addEventListener('pointerleave', off);
    z.addEventListener('pointercancel', off);
    z.addEventListener('pointerup', (e) => {
      if (e.pointerType !== 'mouse') off();
    });
    window.pitchDrop = (a, b) => {
      if (W) {
        drop(a, b, 0.85);
        kick();
      }
    };
    let tn = document.documentElement.classList.contains('night');
    new MutationObserver(() => {
      const n = document.documentElement.classList.contains('night');
      if (n !== tn) {
        tn = n;
        if (W) {
          layers();
          paint(performance.now());
        }
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  }
  function size() {
    if (!c.clientWidth) return;
    K = Math.min(2, devicePixelRatio || 1);
    const nw = c.clientWidth,
      nh = c.clientHeight;
    if (nw === W && nh === H) return;
    W = nw;
    H = nh;
    V = H >= W;
    c.width = W * K;
    c.height = H * K;
    main.setTransform(K, 0, 0, K, 0, 0);
    layers();
    paint(performance.now());
  }
  size();
  'ResizeObserver' in window
    ? new ResizeObserver(size).observe(c)
    : addEventListener('resize', size);
}
