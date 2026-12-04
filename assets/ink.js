/* Jenny M. site script.
   1. Marbled placeholders (SVG, drawn here so they never ship as images)
   2. The live ink basin in the hero (WebGL fluid: stir with the pointer, click to drop ink)
   3. Menu state, print contact line, Save as PDF buttons */
(() => {
const d = document;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Marbling: noise, swirled by a second noise, cut into thin contour lines */
const lines = (() => { const v = []; for (let i = 0; i < 46; i++) v.push([0, .35, 1, .35, 0, 0][i % 6] * (i % 12 < 6 ? 1 : .6)); return v.join(' '); })();
d.querySelectorAll('[data-marble]').forEach((el, k) => {
  const seed = +el.dataset.marble || k, f = +el.dataset.freq || .006, dark = el.hasAttribute('data-dark');
  const ink = dark ? '0.965 0.969 0.976' : '0.118 0.176 0.290', id = 'mf' + k;
  el.insertAdjacentHTML('afterbegin',
    `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <filter id="${id}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="${f} ${(f * 2.4).toFixed(4)}" numOctaves="1" seed="${seed}" result="n"/>
        <feTurbulence type="turbulence" baseFrequency="${(f * .55).toFixed(4)}" numOctaves="1" seed="${seed + 7}" result="w"/>
        <feDisplacementMap in="n" in2="w" scale="60" xChannelSelector="R" yChannelSelector="G" result="s0"/><feGaussianBlur in="s0" stdDeviation="2.5" result="s"/>
        <feComponentTransfer in="s" result="c"><feFuncR type="linear" slope="2.6" intercept="-0.8"/></feComponentTransfer>
        <feComponentTransfer in="c" result="b"><feFuncR type="table" tableValues="${lines}"/></feComponentTransfer>
        <feColorMatrix in="b" type="matrix" values="0 0 0 0 ${ink.split(' ')[0]} 0 0 0 0 ${ink.split(' ')[1]} 0 0 0 0 ${ink.split(' ')[2]} .6 0 0 0 0"/>
      </filter>
      <rect x="-80" y="-80" width="960" height="760" filter="url(#${id})"/>
    </svg>`);
});

/* 2. The ink basin */
const canvas = d.querySelector('.basin');
if (canvas) { if (reduce) canvas.remove(); else try { basin(canvas); } catch (e) { canvas.remove(); } }

function basin(canvas) {
  const opts = { alpha: false, depth: false, stencil: false, antialias: false, preserveDrawingBuffer: false };
  let gl = canvas.getContext('webgl2', opts); const gl2 = !!gl;
  if (!gl) gl = canvas.getContext('webgl', opts);
  if (!gl) throw 0;
  let type, linear = gl2;
  if (gl2) { gl.getExtension('EXT_color_buffer_float'); type = gl.HALF_FLOAT; }
  else { const hf = gl.getExtension('OES_texture_half_float'); if (!hf) throw 0; type = hf.HALF_FLOAT_OES; linear = !!gl.getExtension('OES_texture_half_float_linear'); }
  const internal = gl2 ? gl.RGBA16F : gl.RGBA;

  const VS = `precision highp float;attribute vec2 aPosition;varying vec2 vUv,vL,vR,vT,vB;uniform vec2 texelSize;
void main(){vUv=aPosition*.5+.5;vL=vUv-vec2(texelSize.x,0.);vR=vUv+vec2(texelSize.x,0.);vT=vUv+vec2(0.,texelSize.y);vB=vUv-vec2(0.,texelSize.y);gl_Position=vec4(aPosition,0.,1.);}`;
  const H = 'precision highp float;varying vec2 vUv,vL,vR,vT,vB;';
  const FS = {
    splat: H + `uniform sampler2D uTarget;uniform float aspect,radius,mode;uniform vec3 color;uniform vec2 point;
void main(){vec2 p=vUv-point;p.x*=aspect;vec3 base=texture2D(uTarget,vUv).xyz;float g=exp(-dot(p,p)/radius);
if(mode<.5){gl_FragColor=vec4(base+g*color,1.);}
else if(mode<1.5){float r=length(p),R=sqrt(radius);float inside=1.-smoothstep(R*.9,R,r);
float ring=.5+.5*cos(r/R*color.y*6.2831853);ring=smoothstep(.47,.53,ring)*color.x;
gl_FragColor=vec4(mix(base,vec3(ring),inside),1.);}
else{vec2 dir=p/(length(p)+1e-4);gl_FragColor=vec4(base+vec3(dir*g*color.x,0.),1.);}}`,
    advect: H + `uniform sampler2D uVelocity,uSource;uniform vec2 texelSize,dyeTexelSize;uniform float dt,dissipation;
vec4 bl(sampler2D s,vec2 uv,vec2 ts){vec2 st=uv/ts-.5;vec2 i=floor(st),f=fract(st);
vec4 a=texture2D(s,(i+vec2(.5,.5))*ts),b=texture2D(s,(i+vec2(1.5,.5))*ts),c=texture2D(s,(i+vec2(.5,1.5))*ts),e=texture2D(s,(i+vec2(1.5,1.5))*ts);
return mix(mix(a,b,f.x),mix(c,e,f.x),f.y);}
void main(){
${linear ? 'vec2 co=vUv-dt*texture2D(uVelocity,vUv).xy*texelSize;vec4 r=texture2D(uSource,co);'
         : 'vec2 co=vUv-dt*bl(uVelocity,vUv,texelSize).xy*texelSize;vec4 r=bl(uSource,co,dyeTexelSize);'}
gl_FragColor=r/(1.+dissipation*dt);}`,
    divergence: H + `uniform sampler2D uVelocity;void main(){float L=texture2D(uVelocity,vL).x,R=texture2D(uVelocity,vR).x,T=texture2D(uVelocity,vT).y,B=texture2D(uVelocity,vB).y;
vec2 C=texture2D(uVelocity,vUv).xy;if(vL.x<0.)L=-C.x;if(vR.x>1.)R=-C.x;if(vT.y>1.)T=-C.y;if(vB.y<0.)B=-C.y;gl_FragColor=vec4(.5*(R-L+T-B),0.,0.,1.);}`,
    curl: H + `uniform sampler2D uVelocity;void main(){float L=texture2D(uVelocity,vL).y,R=texture2D(uVelocity,vR).y,T=texture2D(uVelocity,vT).x,B=texture2D(uVelocity,vB).x;gl_FragColor=vec4(.5*(R-L-T+B),0.,0.,1.);}`,
    vorticity: H + `uniform sampler2D uVelocity,uCurl;uniform float curl,dt;void main(){float L=texture2D(uCurl,vL).x,R=texture2D(uCurl,vR).x,T=texture2D(uCurl,vT).x,B=texture2D(uCurl,vB).x,C=texture2D(uCurl,vUv).x;
vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+1e-4;f*=curl*C;f.y*=-1.;vec2 v=texture2D(uVelocity,vUv).xy+f*dt;gl_FragColor=vec4(clamp(v,-1000.,1000.),0.,1.);}`,
    pressure: H + `uniform sampler2D uPressure,uDivergence;void main(){float L=texture2D(uPressure,vL).x,R=texture2D(uPressure,vR).x,T=texture2D(uPressure,vT).x,B=texture2D(uPressure,vB).x;
gl_FragColor=vec4((L+R+B+T-texture2D(uDivergence,vUv).x)*.25,0.,0.,1.);}`,
    gradient: H + `uniform sampler2D uPressure,uVelocity;void main(){float L=texture2D(uPressure,vL).x,R=texture2D(uPressure,vR).x,T=texture2D(uPressure,vT).x,B=texture2D(uPressure,vB).x;
vec2 v=texture2D(uVelocity,vUv).xy-vec2(R-L,T-B);gl_FragColor=vec4(v,0.,1.);}`,
    clear: H + `uniform sampler2D uTexture;uniform float value;void main(){gl_FragColor=value*texture2D(uTexture,vUv);}`,
    display: H + `uniform sampler2D uTexture;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
uniform float fadeX;void main(){float n=clamp(texture2D(uTexture,vUv).r,0.,1.)*smoothstep(fadeX-.08,fadeX+.06,vUv.x);vec3 paper=vec3(.965,.969,.976),ink=vec3(.118,.176,.290),deep=vec3(.039,.102,.2);
float a=smoothstep(.34,.46,n);vec3 c=mix(paper,ink,a*.95);c=mix(c,deep,smoothstep(.78,1.,n));c-=(h(gl_FragCoord.xy)-.5)*.014;gl_FragColor=vec4(c,1.);}`
  };

  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const vs = sh(gl.VERTEX_SHADER, VS);
  const P = {};
  for (const k in FS) {
    const p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS[k]));
    gl.bindAttribLocation(p, 0, 'aPosition'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw 0;
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); }
    P[k] = { p, u };
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(0);
  const blit = t => { if (t) { gl.viewport(0, 0, t.w, t.h); gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo); } else { gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight); gl.bindFramebuffer(gl.FRAMEBUFFER, null); } gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0); };

  const fbo = (w, h, filter) => {
    gl.activeTexture(gl.TEXTURE0); const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, gl.RGBA, type, null);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw 0;
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo: f, w, h, tx: 1 / w, ty: 1 / h, use(i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex); return i; } };
  };
  const dbl = (w, h, f) => { const o = { read: fbo(w, h, f), write: fbo(w, h, f), swap() { const t = o.read; o.read = o.write; o.write = t; } }; return o; };
  const res = r => { let a = gl.drawingBufferWidth / gl.drawingBufferHeight; const land = a >= 1; if (!land) a = 1 / a; const lo = Math.round(r), hi = Math.round(r * a); return land ? [hi, lo] : [lo, hi]; };

  const small = matchMedia('(max-width: 767px)').matches;
  const filt = linear ? gl.LINEAR : gl.NEAREST;
  let vel, dye, div, cur, pre;
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75);
    canvas.width = Math.round(canvas.clientWidth * dpr); canvas.height = Math.round(canvas.clientHeight * dpr);
  };
  const init = () => {
    size();
    const [sw, shh] = res(small ? 96 : 128), [dw, dh] = res(small ? 512 : 1024);
    vel = dbl(sw, shh, filt); dye = dbl(dw, dh, filt); div = fbo(sw, shh, gl.NEAREST); cur = fbo(sw, shh, gl.NEAREST); pre = dbl(sw, shh, gl.NEAREST);
  };

  const aspect = () => canvas.width / canvas.height;
  const splat = (t, x, y, c, radius, mode) => {
    const s = P.splat; gl.useProgram(s.p);
    gl.uniform1i(s.u.uTarget, t.read.use(0)); gl.uniform1f(s.u.aspect, aspect()); gl.uniform2f(s.u.point, x, y);
    gl.uniform3f(s.u.color, c[0], c[1], c[2]); gl.uniform1f(s.u.radius, radius); gl.uniform1f(s.u.mode, mode);
    blit(t.write); t.swap();
  };
  const stir = (x, y, dx, dy) => splat(vel, x, y, [dx, dy, 0], .0016, 0);
  const drop = (x, y, big) => {
    const r = (big ? .009 : .004) + Math.random() * .004;
    splat(dye, x, y, [.85 + Math.random() * .15, 6 + Math.floor(Math.random() * 6), 0], r, 1);
    splat(vel, x, y, [140 + Math.random() * 120, 0, 0], r * 1.6, 2);
  };
  const fan = () => { // a slow breath across the basin, like a fan over the water
    const y = .15 + Math.random() * .7, dir = Math.random() < .5 ? 1 : -1;
    for (let i = 0; i < 5; i++) stir(.5 + dir * (i - 2) * .12, y + Math.sin(i) * .05, dir * 220, (Math.random() - .5) * 120);
  };

  const step = dt => {
    gl.disable(gl.BLEND);
    let p = P.curl; gl.useProgram(p.p); gl.uniform2f(p.u.texelSize, vel.read.tx, vel.read.ty); gl.uniform1i(p.u.uVelocity, vel.read.use(0)); blit(cur);
    p = P.vorticity; gl.useProgram(p.p); gl.uniform2f(p.u.texelSize, vel.read.tx, vel.read.ty); gl.uniform1i(p.u.uVelocity, vel.read.use(0)); gl.uniform1i(p.u.uCurl, cur.use(1)); gl.uniform1f(p.u.curl, 3); gl.uniform1f(p.u.dt, dt); blit(vel.write); vel.swap();
    p = P.divergence; gl.useProgram(p.p); gl.uniform2f(p.u.texelSize, vel.read.tx, vel.read.ty); gl.uniform1i(p.u.uVelocity, vel.read.use(0)); blit(div);
    p = P.clear; gl.useProgram(p.p); gl.uniform1i(p.u.uTexture, pre.read.use(0)); gl.uniform1f(p.u.value, .8); blit(pre.write); pre.swap();
    p = P.pressure; gl.useProgram(p.p); gl.uniform2f(p.u.texelSize, vel.read.tx, vel.read.ty); gl.uniform1i(p.u.uDivergence, div.use(0));
    for (let i = 0; i < 20; i++) { gl.uniform1i(p.u.uPressure, pre.read.use(1)); blit(pre.write); pre.swap(); }
    p = P.gradient; gl.useProgram(p.p); gl.uniform2f(p.u.texelSize, vel.read.tx, vel.read.ty); gl.uniform1i(p.u.uPressure, pre.read.use(0)); gl.uniform1i(p.u.uVelocity, vel.read.use(1)); blit(vel.write); vel.swap();
    p = P.advect; gl.useProgram(p.p); gl.uniform2f(p.u.texelSize, vel.read.tx, vel.read.ty); gl.uniform2f(p.u.dyeTexelSize, vel.read.tx, vel.read.ty);
    gl.uniform1i(p.u.uVelocity, vel.read.use(0)); gl.uniform1i(p.u.uSource, vel.read.use(0)); gl.uniform1f(p.u.dt, dt); gl.uniform1f(p.u.dissipation, .35); blit(vel.write); vel.swap();
    gl.uniform2f(p.u.dyeTexelSize, dye.read.tx, dye.read.ty); gl.uniform1i(p.u.uVelocity, vel.read.use(0)); gl.uniform1i(p.u.uSource, dye.read.use(1)); gl.uniform1f(p.u.dissipation, .045); blit(dye.write); dye.swap();
  };
  const render = () => { const p = P.display; gl.useProgram(p.p); gl.uniform2f(p.u.texelSize, 1 / canvas.width, 1 / canvas.height); gl.uniform1f(p.u.fadeX, small ? -1 : .45); gl.uniform1i(p.u.uTexture, dye.read.use(0)); blit(null); };

  const seed = () => { // the basin is already marbled on arrival
    const sx = small ? [.5, .25, .78, .6] : [.7, .86, .62, .93, .78];
    sx.forEach((x, i) => drop(x, .22 + ((i * .37) % .62), true));
    for (let i = 0; i < 4; i++) fan();
    for (let i = 0; i < 110; i++) { step(1 / 60); if (i % 22 === 0) drop(small ? .2 + Math.random() * .6 : .62 + Math.random() * .33, .15 + Math.random() * .7); }
  };
  init(); seed(); render();
  canvas.closest('section').querySelector('.basin-still')?.classList.add('invisible');

  // Pointer: moving stirs, a click or tap drops ink
  const hero = canvas.closest('section'); let last = null;
  const uv = e => { const b = canvas.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, 1 - (e.clientY - b.top) / b.height]; };
  hero.addEventListener('pointermove', e => { const [x, y] = uv(e); if (last) { const dx = x - last[0], dy = y - last[1]; if (Math.abs(dx) + Math.abs(dy) > 0) stir(x, y, dx * 4200 * aspect(), dy * 4200); } last = [x, y]; }, { passive: true });
  hero.addEventListener('pointerleave', () => { last = null; });
  hero.addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; const [x, y] = uv(e); drop(x, y, true); });

  // Run only while the hero is on screen and the tab is visible
  let on = true, raf = 0, t0 = performance.now(), next = t0 + 3500;
  const loop = now => {
    const dt = Math.min((now - t0) / 1000, 1 / 45); t0 = now;
    if (now > next) { drop(small ? .15 + Math.random() * .7 : .6 + Math.random() * .35, .12 + Math.random() * .76); if (Math.random() < .5) fan(); next = now + 3800 + Math.random() * 3200; }
    step(dt); render(); raf = on ? requestAnimationFrame(loop) : 0;
  };
  const wake = () => { if (on && !raf && !d.hidden) { t0 = performance.now(); raf = requestAnimationFrame(loop); } };
  new IntersectionObserver(es => { on = es[0].isIntersecting; if (on) wake(); }).observe(hero);
  d.addEventListener('visibilitychange', () => { if (d.hidden) { cancelAnimationFrame(raf); raf = 0; } else wake(); });
  let w = canvas.clientWidth;
  addEventListener('resize', () => { if (canvas.clientWidth !== w) { w = canvas.clientWidth; init(); seed(); } else size(); render(); });
  wake();
}

/* 3. Menu state: underline the section in view */
const links = [...d.querySelectorAll('.navlink')];
const so = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; links.forEach(a => a.removeAttribute('aria-current')); const a = links.find(l => l.hash === '#' + e.target.id); if (a) a.setAttribute('aria-current', 'true'); }), { rootMargin: '-45% 0px -50% 0px' });
d.querySelectorAll('main section[id]').forEach(s => so.observe(s));
d.querySelectorAll('.dropdown-content a, .dropdown-content button').forEach(a => a.addEventListener('click', () => d.activeElement && d.activeElement.blur()));

/* Print contact line: built from the contact rows that hold real details (rows still showing "#" or XXX are skipped),
   plus this site's address when served over http(s) */
const pc = d.querySelector('.pc');
if (pc) {
  const bare = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const real = a => { const h = a.getAttribute('href') || ''; return h !== '#' && !/X{3,}/.test(h + a.textContent); };
  const items = [...d.querySelectorAll('#contact a.crow')].filter(real).map(a => { const h = a.getAttribute('href'), x = d.createElement('a'); x.href = h; x.textContent = /^(mailto|tel):/.test(h) ? a.querySelector('b').textContent : bare(h); return x; });
  if (/^https?:$/.test(location.protocol)) { const x = d.createElement('a'); x.href = location.origin + location.pathname.replace(/index\.html$/, ''); x.textContent = bare(x.href); items.push(x); }
  if (items.length) pc.replaceChildren(...items.flatMap((x, k) => k ? [' · ', x] : [x]));
}
d.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', () => print()));
})();
