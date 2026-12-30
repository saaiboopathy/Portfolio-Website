import { still } from './utils.js';
const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAGMENT = `precision highp float;uniform vec2 R;uniform float T,K,L,O;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float met(float u,float Y,float g,float sd){float a=abs(u),m=1.-smoothstep(.42,1.05,a);float ph=u*3.1+sin(Y*1.25+T*.13+sd)*1.7+g*2.2;float w=.5+.5*sin(ph);return m*(.20+.42*w*w+.62*pow(w,9.));}
void main(){vec2 c=vec2(gl_FragCoord.x,R.y*K-gl_FragCoord.y)/K;float S=R.x<700.?430.:760.,sp=R.x/S;float X=(c.x-R.x*.5)/S,Y=(c.y+O)/S,t=T;
float g=n(vec2(X*1.1,Y*1.1)+vec2(t*.03,-t*.05))-.5;vec3 f1=vec3(0.),f2=vec3(0.);
float A=sp*.40,xc=A*sin(Y*1.18+.55)+.09*sin(Y*2.7+t*.17)+g*.12,dx=A*1.18*cos(Y*1.18+.55)+.24*cos(Y*2.7+t*.17),wd=(.27+.10*sin(Y*.83+t*.11))*(R.x<700.?.86:1.),d=(X-xc)/sqrt(1.+dx*dx)/wd;
float dp=.055+.05*abs(d);f1=vec3(met(d-dp,Y,g,0.),met(d,Y,g,0.),met(d+dp,Y,g,0.));
float x2=-A*1.12*sin(Y*.93+1.9)+.12*sin(Y*2.1-t*.14),d2=(X-x2)/.52;f2=vec3(met(d2-.05,Y*1.1,g,2.6),met(d2,Y*1.1,g,2.6),met(d2+.09,Y*1.1,g,2.6))*.42;
float col=smoothstep(720.,545.,abs(c.x-R.x*.5)),q=mix(1.,.80,col);vec3 o;
if(L<.5){vec3 F=f1+f2*.8;o=vec3(.010,.028,.040);vec3 r=vec3(.42,.88,.60)*F.r*.42+vec3(.06,.62,.40)*F.g*.50+vec3(.05,.27,.44)*F.b*.72;o+=r*q*.62;float lu=dot(o,vec3(.2126,.7152,.0722)),cp=mix(1.3,.235,col);o*=cp*(1.-exp(-lu/cp*1.15))/max(lu,.001);}
else{/* bright mode: satin, shaped by soft shadow instead of glow */vec3 F=f1+f2*.7;float k=mix(1.,.72,col),sl=clamp((F.r-F.b)*1.9,-1.,1.),up=max(sl,0.),dn=max(-sl,0.);o=vec3(.968,.977,.973);
o=mix(o,vec3(.870,.922,.896),clamp(F.g*.62,0.,1.)*k);o=mix(o,vec3(.560,.705,.640),smoothstep(0.,1.,dn)*.60*k);o=mix(o,vec3(.997,.999,.998),smoothstep(0.,.8,up)*.85);}
o+=(h(gl_FragCoord.xy*.7+fract(t))-.5)*.014;gl_FragColor=vec4(o,1.);}`;
// One continuous metal ribbon behind every page. Falls back to a flat colour without WebGL.
export function initFlowBackground() {
  const c = document.createElement('canvas');
  c.id = 'flow';
  c.setAttribute('aria-hidden', 'true');
  const g = c.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (g) {
    const sh = (k, x) => {
        const o = g.createShader(k);
        g.shaderSource(o, x);
        g.compileShader(o);
        return o;
      },
      P = g.createProgram(),
      f = sh(g.FRAGMENT_SHADER, FRAGMENT);
    g.attachShader(P, sh(g.VERTEX_SHADER, VERTEX));
    g.attachShader(P, f);
    g.linkProgram(P);
    if (!g.getProgramParameter(P, g.LINK_STATUS)) window.flowErr = g.getShaderInfoLog(f) || 'link';
    else {
      document.body.prepend(c);
      g.useProgram(P);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
      g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      const al = g.getAttribLocation(P, 'a');
      g.enableVertexAttribArray(al);
      g.vertexAttribPointer(al, 2, g.FLOAT, false, 0, 0);
      const [uR, uT, uK, uL, uO] = ['R', 'T', 'K', 'L', 'O'].map((k) => g.getUniformLocation(P, k));
      let w = 0,
        h = 0,
        k = 1,
        t = 12,
        q = 1,
        slow = 0,
        last = 0,
        raf = 0,
        lost = 0,
        sy = scrollY;
      const draw = () => {
        if (lost || !w) return;
        g.uniform2f(uR, w, c.height / k);
        g.uniform1f(uK, k);
        g.uniform1f(uT, t);
        g.uniform1f(uL, document.documentElement.classList.contains('night') ? 0 : 1);
        g.uniform1f(uO, sy * (still ? 1 : 0.62));
        document.documentElement.classList.contains('studio') || g.drawArrays(g.TRIANGLES, 0, 3);
      };
      const size = () => {
        const nw = innerWidth,
          nh = Math.max(innerHeight, c.clientHeight);
        w = nw;
        h = nh;
        k = Math.min(Math.min(devicePixelRatio || 1, 1.5), Math.sqrt(7e5 / (w * h))) * q;
        c.width = Math.max(1, (w * k) | 0);
        c.height = Math.max(1, (h * k) | 0);
        g.viewport(0, 0, c.width, c.height);
        draw();
      };
      const tick = (n) => {
          raf = 0;
          if (document.hidden || lost) return;
          raf = requestAnimationFrame(tick);
          const mv = Math.abs(scrollY - sy) > 0.4,
            d = n - last;
          if (!mv && d < 30) return;
          last = n;
          sy = scrollY;
          t += Math.min(d, 80) / 1e3;
          if (d > 55 && d < 400) {
            if (++slow > 30 && q > 0.4) {
              q *= 0.75;
              slow = 0;
              size();
            }
          } else if (slow) slow -= 0.5;
          draw();
        },
        go = () => {
          if (!still && !raf && !lost) {
            last = performance.now();
            raf = requestAnimationFrame(tick);
          }
        };
      addEventListener('resize', size);
      addEventListener(
        'scroll',
        () => {
          if (still) {
            sy = scrollY;
            draw();
          }
        },
        { passive: true },
      );
      document.addEventListener('visibilitychange', go);
      new MutationObserver(draw).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
      });
      c.addEventListener('webglcontextlost', () => {
        lost = 1;
        c.remove();
      });
      size();
      go();
    }
  }
}
