import { $$, still } from './utils.js';
// The clip on the About page: plays once when it comes into view, then holds.
export function initPortraitClip() {
  const V = $$('.lu video');
  V.forEach((v) => {
    const f = v.closest('.lu'),
      end = () => f.classList.add('done'),
      go = () => {
        f.classList.remove('done');
        v.currentTime = 0;
        const p = v.play();
        p &&
          p.catch(() => {
            v.poster = v.dataset.end;
            v.load();
            end();
          });
      };
    if (still) {
      v.poster = v.dataset.end;
      v.preload = 'none';
      end();
      return;
    }
    v.addEventListener('ended', end);
    v.addEventListener('error', end);
    const o = new IntersectionObserver(
      (e) => {
        if (e[e.length - 1].isIntersecting) {
          o.disconnect();
          go();
        }
      },
      { threshold: 0.5 },
    );
    o.observe(f);
    f.querySelector('.rp').onclick = (e) => {
      e.stopPropagation();
      go();
    };
  });
}

// The cut-out on the home page. The video holds colour on top and its matte below; a small canvas joins them.
export function initCutOut() {
  if (!document.querySelector('.cut')) return;
  const f = document.querySelector('.cut'),
    v = f.querySelector('video'),
    c = f.querySelector('canvas'),
    im = f.querySelector('.fg img'),
    bl = f.querySelector('.bl'),
    pt = f.querySelector('.drsf'),
    L = pt.getTotalLength(),
    g = still
      ? null
      : c.getContext('webgl', {
          alpha: true,
          premultipliedAlpha: true,
          antialias: false,
          preserveDrawingBuffer: true,
        });
  let raf = 0,
    t0 = 0;
  const end = () => {
      f.classList.add('done');
    },
    last = () => {
      im.src = im.dataset.end;
      f.classList.remove('live');
      end();
    },
    roll = (n) => {
      const u = Math.min(1, Math.max(0, (n - t0 - 650) / 1050)),
        e = 1 - Math.pow(1 - u, 2.4),
        p = pt.getPointAtLength(L * e);
      bl.style.left = p.x / 7 + '%';
      bl.style.top = p.y / 7.3 + '%';
      bl.style.rotate = (1 - e) * -620 + 'deg';
      bl.style.opacity = u > 0 ? 1 : 0;
      if (u < 1) requestAnimationFrame(roll);
    };
  const kick = () => {
    f.classList.remove('sw');
    void f.offsetWidth;
    f.classList.add('sw');
    t0 = performance.now();
    requestAnimationFrame(roll);
  };
  if (!g) {
    last();
    f.classList.add('sw', 'rest');
  } else {
    const sh = (k, s) => {
        const o = g.createShader(k);
        g.shaderSource(o, s);
        g.compileShader(o);
        return o;
      },
      P = g.createProgram();
    g.attachShader(
      P,
      sh(
        g.VERTEX_SHADER,
        'attribute vec2 a;varying vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}',
      ),
    );
    g.attachShader(
      P,
      sh(
        g.FRAGMENT_SHADER,
        'precision mediump float;varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(u.x,.5+u.y*.498+.001)).rgb;float a=smoothstep(.06,.94,texture2D(t,vec2(u.x,u.y*.498+.001)).r);c=pow(c,vec3(.88))*1.06;gl_FragColor=vec4(c*a,a);}',
      ),
    );
    g.linkProgram(P);
    g.useProgram(P);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0);
    g.bindAttribLocation(P, 0, 'a');
    const al = g.getAttribLocation(P, 'a');
    g.enableVertexAttribArray(al);
    g.vertexAttribPointer(al, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture());
    g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true);
    [
      [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
      [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
      [g.TEXTURE_MIN_FILTER, g.LINEAR],
      [g.TEXTURE_MAG_FILTER, g.LINEAR],
    ].forEach((q) => g.texParameteri(g.TEXTURE_2D, ...q));
    c.width = 720;
    c.height = 900;
    g.viewport(0, 0, 720, 900);
    const draw = () => {
        if (v.readyState > 1) {
          g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, v);
          g.drawArrays(g.TRIANGLES, 0, 3);
          f.classList.add('live');
        }
      },
      loop = () => {
        draw();
        raf = v.ended || v.paused ? 0 : requestAnimationFrame(loop);
      },
      go = () => {
        f.classList.remove('done');
        kick();
        v.currentTime = 0;
        const p = v.play();
        p &&
          p
            .then(() => {
              if (!raf) loop();
            })
            .catch(last);
      };
    v.addEventListener('ended', () => {
      draw();
      end();
    });
    v.addEventListener('error', last);
    c.addEventListener('webglcontextlost', last);
    const o = new IntersectionObserver(
      (e) => {
        if (e[e.length - 1].isIntersecting) {
          o.disconnect();
          go();
        }
      },
      { threshold: 0.45 },
    );
    o.observe(f);
    f.querySelector('.rp').onclick = go;
  }
}
