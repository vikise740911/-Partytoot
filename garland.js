/* שרשרת הדגלים. כל דגל הוא בד אמיתי שתלוי על החבל בשתי הפינות העליונות שלו:
   סימולציה תלת־ממדית של חבל ובד (כוח כבידה, רוח, עכבר וגלילה), מצוירת ב־WebGL.
   garland(אלמנט, רשימת דגלים, {span: מרחק בין תליות, w: רוחב דגל, sag: עומק הקשת, rope: צבע החבל}) */
const garland = (el, keys, o = {}) => {
  const R = 6, H = 1.375, DT = 1 / 120, G = 950, CAM = 760, NS = 'http://www.w3.org/2000/svg';
  // רשת משולשת: שורה r מכילה R-r+1 נקודות, והשורה האחרונה היא הקצה התחתון
  const id = (r, j) => r * (R + 1) - r * (r - 1) / 2 + j, NV = id(R, 0) + 1, UV = [], TRI = [], LINK = [];
  for (let r = 0; r <= R; r++) for (let j = 0; j <= R - r; j++) {
    UV.push((j + r / 2) / R, r / R);
    if (r < R && j < R - r) {
      TRI.push(id(r, j), id(r, j + 1), id(r + 1, j));
      if (j < R - r - 1) TRI.push(id(r, j + 1), id(r + 1, j + 1), id(r + 1, j));
      LINK.push([id(r, j), id(r, j + 1), 1], [id(r, j), id(r + 1, j), 1], [id(r, j + 1), id(r + 1, j), 1]);
    }
    // קשרי כיפוף, כדי שהבד יתקמר ולא יתקפל
    if (j + 2 <= R - r) LINK.push([id(r, j), id(r, j + 2), .16]);
    if (r + 2 <= R && j <= R - r - 2) LINK.push([id(r, j), id(r + 2, j), .16]);
    if (r + 2 <= R && j >= 2) LINK.push([id(r, j), id(r + 2, j - 2), .16]);
  }
  let W = 0, HT = 0, fw = 0, n = 0, N = 0, X, O, A, M, C = [], ropeC = [], ropeN = [], corner = [];
  let cv, svg, path, knots, gl, pr, c2, tex = {}, imgs = {}, vb, buf, idx, dead = false, on = true, raf = 0, last = 0, acc = 0, t = Math.random() * 500;
  const hold = { i: -1, x: 0, y: 0, hx: 0, hy: 0 }, ptr = { x: -1e4, y: 0, vx: 0, vy: 0, lx: null, ly: 0, lt: 0 };

  const build = () => {
    W = el.clientWidth; if (!W) return;
    fw = o.w ? o.w(W) : Math.max(52, Math.min(92, W * .062));
    const spans = Math.max(1, Math.round((W + 24) / ((typeof o.span === 'function' ? o.span(W) : o.span) || 640))), D = (W + 24) / spans, sag = o.sag ? o.sag(W) : fw * .62;
    const S = D * (1 + 8 / 3 * (sag / D) ** 2), per = Math.max(2, Math.floor((S - fw * .2) / (fw * 1.2))), gap = (S - per * fw) / (per + 1);
    hold.i = -1; n = per * spans; N = n * NV + spans + 1;
    X = new Float32Array(N * 3); O = new Float32Array(N * 3); A = new Float32Array(N * 3); M = new Float32Array(N).fill(1);
    C = []; ropeC = []; ropeN = []; corner = [];
    const at = s => { const u = s / S; return [u * D, 4 * sag * u * (1 - u)] }, put = (i, x, y, z) => { X[i * 3] = O[i * 3] = x; X[i * 3 + 1] = O[i * 3 + 1] = y; X[i * 3 + 2] = O[i * 3 + 2] = z };
    for (let s = 0; s <= spans; s++) { M[n * NV + s] = 0; put(n * NV + s, -12 + s * D, 2, 0) }
    for (let s = 0; s < spans; s++) {
      let prev = n * NV + s; ropeN.push(prev);
      for (let f = 0; f < per; f++) {
        const b = (s * per + f) * NV, s0 = gap + f * (fw + gap), p = at(s0), q = at(s0 + fw), L = b, Q = b + R, a = Math.atan2(q[1] - p[1], q[0] - p[0]);
        for (let i = 0; i < NV; i++) { const u = UV[i * 2] * fw, v = UV[i * 2 + 1] * fw * H; put(b + i, -12 + s * D + p[0] + u * Math.cos(a) - v * Math.sin(a), 2 + p[1] + u * Math.sin(a) + v * Math.cos(a), 0) }
        M[L] = M[Q] = .3; corner.push(L, Q);
        for (const [i, j, k] of LINK) C.push([b + i, b + j, Math.hypot((UV[i * 2] - UV[j * 2]) * fw, (UV[i * 2 + 1] - UV[j * 2 + 1]) * fw * H), k]);
        ropeC.push([prev, L, gap, 1], [L, Q, fw, 1]); ropeN.push(L, Q); prev = Q;
      }
      ropeC.push([prev, n * NV + s + 1, gap, 1]);
    }
    ropeN.push(n * NV + spans);
    const gh = Math.round(sag + fw * H + 14); HT = gh + Math.round(fw * 2.2); el.style.setProperty('--gh', gh + 'px');
    const d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * d); cv.height = Math.round(HT * d); cv.style.width = W + 'px'; cv.style.height = HT + 'px';
    path.setAttribute('stroke-width', Math.max(2, fw * .032)); knots.setAttribute('stroke-width', Math.max(5, fw * .085));
    if (gl) {
      vb = new Float32Array(n * NV * 8); for (let f = 0; f < n; f++) for (let i = 0; i < NV; i++) { const k = (f * NV + i) * 8; vb[k + 6] = .018 + UV[i * 2] * .964; vb[k + 7] = .012 + UV[i * 2 + 1] * .966 }
      const ix = new Uint16Array(n * TRI.length); for (let f = 0; f < n; f++) TRI.forEach((v, i) => ix[f * TRI.length + i] = f * NV + v);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW); gl.viewport(0, 0, cv.width, cv.height)
    }
    for (let i = 0; i < 160; i++) step(still ? 0 : 1); draw(1)
  };

  // רוח: משבים רחבים שעוברים לאורך השרשרת, ועליהם אדוות קטנות
  const gust = x => .5 * Math.sin(t * .83 - x * .0042) + .32 * Math.sin(t * 1.37 - x * .0071 + 1.7) + .18 * Math.sin(t * 2.3 - x * .012 + 4);
  const solve = (L, it) => { for (const [i, j, d, k] of L) { const a = i * 3, b = j * 3, x = X[b] - X[a], y = X[b + 1] - X[a + 1], z = X[b + 2] - X[a + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, w = M[i] + M[j]; if (!w) continue; const f = (l - d) / l / w * k, p = f * M[i], q = f * M[j]; X[a] += x * p; X[a + 1] += y * p; X[a + 2] += z * p; X[b] -= x * q; X[b + 1] -= y * q; X[b + 2] -= z * q } };
  const cap = v => v > 15 ? 15 : v < -15 ? -15 : v;
  const step = air => {
    t += DT; A.fill(0);
    const pv = Math.hypot(ptr.vx, ptr.vy), rad = fw * 1.5;
    for (let f = 0; f < n; f++) {
      const b = f * NV, gx = gust(X[b * 3]), gz = gust(X[b * 3] * 1.3 + 900 + t * 37);
      for (let q = 0; q < TRI.length; q += 3) {
        const i = (b + TRI[q]) * 3, j = (b + TRI[q + 1]) * 3, k = (b + TRI[q + 2]) * 3;
        const ax = X[j] - X[i], ay = X[j + 1] - X[i + 1], az = X[j + 2] - X[i + 2], bx = X[k] - X[i], by = X[k + 1] - X[i + 1], bz = X[k + 2] - X[i + 2];
        let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
        const cx = (X[i] + X[j] + X[k]) / 3, cy = (X[i + 1] + X[j + 1] + X[k + 1]) / 3, rip = Math.sin(t * 5.2 - cx * .055 - cy * .035);
        let wx = air * (45 + 290 * gx), wy = air * 60 * gz, wz = air * (25 + 150 * gz + 85 * rip);
        if (pv > 1) { const dx = cx - ptr.x, dy = cy - ptr.y, e = Math.exp(-(dx * dx + dy * dy) / (rad * rad)); wx += ptr.vx * e * 2.6; wy += ptr.vy * e * 1.8; wz -= pv * e * 1.25 }
        const s = 1 / DT / 3; // מהירות הבד, כדי שהאוויר גם יבלום
        const rx = wx - (X[i] - O[i] + X[j] - O[j] + X[k] - O[k]) * s, ry = wy - (X[i + 1] - O[i + 1] + X[j + 1] - O[j + 1] + X[k + 1] - O[k + 1]) * s, rz = wz - (X[i + 2] - O[i + 2] + X[j + 2] - O[j + 2] + X[k + 2] - O[k + 2]) * s;
        const p = (nx * rx + ny * ry + nz * rz) * .95, h = .45;
        const fx = nx * p + rx * h, fy = ny * p + ry * h, fz = nz * p + rz * h;
        A[i] += fx; A[i + 1] += fy; A[i + 2] += fz; A[j] += fx; A[j + 1] += fy; A[j + 2] += fz; A[k] += fx; A[k + 1] += fy; A[k + 2] += fz;
      }
    }
    const dd = DT * DT;
    for (let i = 0; i < N; i++) { const a = i * 3; if (i === hold.i) { O[a] = X[a]; O[a + 1] = X[a + 1]; O[a + 2] = X[a + 2]; X[a] += (hold.x - X[a]) * .3; X[a + 1] += (hold.y - X[a + 1]) * .3; X[a + 2] += (45 - X[a + 2]) * .1; continue }
      if (!M[i]) { O[a] = X[a]; O[a + 1] = X[a + 1]; O[a + 2] = X[a + 2]; continue }
      const x = X[a], y = X[a + 1], z = X[a + 2]; X[a] += cap((x - O[a]) * .9965 + A[a] * dd); X[a + 1] += cap((y - O[a + 1]) * .9965 + (G + A[a + 1]) * dd); X[a + 2] += cap((z - O[a + 2]) * .9965 + A[a + 2] * dd); O[a] = x; O[a + 1] = y; O[a + 2] = z }
    for (let k = 0; k < 5; k++) { solve(ropeC); solve(C); solve(ropeC); ropeC.reverse() }
    ptr.vx *= .968; ptr.vy *= .968
  };

  // נקודה על המסך, עם פרספקטיבה עדינה
  const P = (i, k) => { const a = i * 3, z = O[a + 2] + (X[a + 2] - O[a + 2]) * k, s = CAM / (CAM - z), y = O[a + 1] + (X[a + 1] - O[a + 1]) * k, x = O[a] + (X[a] - O[a]) * k; return [W / 2 + (x - W / 2) * (1 + (s - 1) * .25), 0 + y * s, z] };
  const NM = new Float32Array(NV * 3);
  const draw = k => {
    if (!n) return;
    const pts = ropeN.map(i => P(i, k)); let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}` }
    path.setAttribute('d', d); knots.setAttribute('d', corner.map(i => { const p = P(i, k); return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h.01` }).join(''));
    if (!gl) return flat(k);
    for (let f = 0; f < n; f++) {
      NM.fill(0); const b = f * NV, m = [];
      for (let i = 0; i < NV; i++) { const p = P(b + i, k); m.push(p); const q = (b + i) * 8; vb[q] = p[0] / W * 2 - 1; vb[q + 1] = 1 - p[1] / HT * 2; vb[q + 2] = 0 }
      for (let q = 0; q < TRI.length; q += 3) { const i = TRI[q], j = TRI[q + 1], l = TRI[q + 2], u = m[i], v = m[j], w = m[l], ax = v[0] - u[0], ay = v[1] - u[1], az = v[2] - u[2], bx = w[0] - u[0], by = w[1] - u[1], bz = w[2] - u[2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; for (const e of [i, j, l]) { NM[e * 3] += x; NM[e * 3 + 1] += y; NM[e * 3 + 2] += z } }
      for (let i = 0; i < NV; i++) { const q = (b + i) * 8, l = Math.hypot(NM[i * 3], NM[i * 3 + 1], NM[i * 3 + 2]) || 1; vb[q + 3] = NM[i * 3] / l; vb[q + 4] = NM[i * 3 + 1] / l; vb[q + 5] = NM[i * 3 + 2] / l }
    }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, vb, gl.DYNAMIC_DRAW);
    const T = n * TRI.length; gl.uniform1f(pr.sh, 1);
    for (const e of [.05, .075, .1]) { gl.uniform2f(pr.of, fw * e * .5 / W * 2, -fw * e / HT * 2); gl.drawElements(gl.TRIANGLES, T, gl.UNSIGNED_SHORT, 0) }
    gl.uniform1f(pr.sh, 0); gl.uniform2f(pr.of, 0, 0);
    for (let f = 0; f < n; f++) { const x = tex[keys[f % keys.length]]; if (!x) continue; gl.bindTexture(gl.TEXTURE_2D, x); gl.drawElements(gl.TRIANGLES, TRI.length, gl.UNSIGNED_SHORT, f * TRI.length * 2) }
  };
  // דפדפן בלי WebGL: אותה תנועה, כל דגל מצויר כמשולש אחד בין שתי הפינות לקצה
  const flat = k => { const d = cv.width / W; c2.setTransform(1, 0, 0, 1, 0, 0); c2.clearRect(0, 0, cv.width, cv.height);
    for (let f = 0; f < n; f++) { const m = imgs[keys[f % keys.length]]; if (!m || !m.naturalWidth) continue; const b = f * NV, a = P(b, k), q = P(b + R, k), e = P(b + NV - 1, k), w = m.naturalWidth, h = m.naturalHeight, ux = (q[0] - a[0]) / w, uy = (q[1] - a[1]) / w; c2.setTransform(ux * d, uy * d, (e[0] - a[0] - ux * w / 2) / h * d, (e[1] - a[1] - uy * w / 2) / h * d, a[0] * d, a[1] * d); c2.save(); c2.beginPath(); c2.moveTo(w * .018, h * .012); c2.lineTo(w * .982, h * .012); c2.lineTo(w / 2, h * .978); c2.closePath(); c2.clip(); c2.drawImage(m, 0, 0); c2.restore() } };

  const setup = () => {
    el.innerHTML = ''; cv = document.createElement('canvas'); svg = document.createElementNS(NS, 'svg'); const mk = c => { const p = document.createElementNS(NS, 'path'); p.setAttribute('fill', 'none'); p.setAttribute('stroke', c); p.setAttribute('stroke-linecap', 'round'); svg.append(p); return p };
    path = mk(o.rope || '#fff'); knots = mk(o.rope || '#fff'); el.append(cv, svg);
    gl = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });
    if (gl) {
      const sh = (y, s) => { const x = gl.createShader(y); gl.shaderSource(x, s); gl.compileShader(x); return x }, p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, `#version 300 es
layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec2 c;uniform vec2 of;out vec3 N;out vec2 U;void main(){N=b;U=c;gl_Position=vec4(a.xy+of,0.,1.);}`));
      gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision mediump float;in vec3 N;in vec2 U;uniform sampler2D s;uniform float sh;out vec4 C;void main(){if(sh>.5){C=vec4(vec3(.05,.01,.1)*.08,.08);return;}
vec3 n=normalize(N);if(n.z<0.)n=-n;float l=dot(n,normalize(vec3(-.42,-.5,.76)));C=vec4(texture(s,U).rgb*clamp(.66+.45*l,.62,1.1),1.);}`));
      gl.linkProgram(p); gl.useProgram(p); pr = { of: gl.getUniformLocation(p, 'of'), sh: gl.getUniformLocation(p, 'sh') }; buf = gl.createBuffer(); idx = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      [[0, 3, 0], [1, 3, 12], [2, 2, 24]].forEach(([l, c, f]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, 32, f) });
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    } else c2 = cv.getContext('2d');
    for (const k of new Set(keys)) { const m = imgs[k] = new Image; m.onload = () => { if (dead) return; if (gl) { const x = tex[k] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE) } draw(1) }; m.src = FLG[k] }
  };

  const loop = now => { raf = 0; if (dead || !el.isConnected) return off();
    if (!still) { acc = Math.min(.05, acc + (last ? (now - last) / 1000 : 0)); while (acc >= DT) { step(1); acc -= DT } draw(acc / DT) } last = now; if (on) raf = requestAnimationFrame(loop) };
  const mv = e => { const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, now = e.timeStamp, d = now - ptr.lt; if (ptr.lx !== null && d > 0 && d < 120) { const c = v => Math.max(-1300, Math.min(1300, v)); ptr.vx = ptr.vx * .5 + c((x - ptr.lx) / d * 1000) * .5; ptr.vy = ptr.vy * .5 + c((y - ptr.ly) / d * 1000) * .5 } ptr.x = x; ptr.y = y; ptr.lx = x; ptr.ly = y; ptr.lt = now };
  // תפיסת דגל: מחזיקים, מושכים ומשחררים. לחיצה קצרה מעיפה אותו
  const hit = e => { if (!n || still) return -1; const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (y < -20 || y > HT + 20) return -1; let best = -1, bd = 1e9;
    for (let f = 0; f < n; f++) for (let q = 0; q < TRI.length; q += 3) { const [a, b, c] = [0, 1, 2].map(k => P(f * NV + TRI[q + k], 1)), s = (p, u) => (u[0] - p[0]) * (y - p[1]) - (u[1] - p[1]) * (x - p[0]), i = s(a, b), j = s(b, c), k = s(c, a); if ((i >= 0 && j >= 0 && k >= 0) || (i <= 0 && j <= 0 && k <= 0)) for (let k = 0; k < 3; k++) { const v = f * NV + TRI[q + k], p = P(v, 1), d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < bd) { bd = d; best = v } } }
    return best };
  const pull = e => { const r = el.getBoundingClientRect(), dx = e.clientX - r.left - hold.hx, dy = e.clientY - r.top - hold.hy, d = Math.hypot(dx, dy) || 1, m = fw * 2.1, k = m * (1 - Math.exp(-d / m)) / d; hold.x = hold.hx + dx * k; hold.y = hold.hy + dy * k; hold.far = Math.max(hold.far, d) };
  const poke = (i, x) => { const f = Math.floor(i / NV); for (let k = -1; k < 2; k++) { if (f + k < 0 || f + k >= n) continue; for (let v = R + 1; v < NV; v++) { const a = ((f + k) * NV + v) * 3, w = UV[v * 2 + 1] * (k ? .45 : 1); O[a + 2] += 13 * w; O[a] -= (k || (x % 2 ? 1 : -1)) * 6 * w } } };
  const dn = e => { if (e.button) return; const i = hit(e); if (i < 0 || (e.target !== cv && e.target.closest('a,button,select,input,dialog'))) return; if (e.pointerType === 'touch') { poke(i, e.clientX | 0); return } e.preventDefault(); hold.m = M[i]; hold.i = i; hold.hx = hold.x = X[i * 3]; hold.hy = hold.y = X[i * 3 + 1]; hold.far = 0; M[i] = 0; cv.style.cursor = 'grabbing' };
  const up = e => { if (hold.i < 0) return; const i = hold.i; M[i] = hold.m; hold.i = -1; cv.style.cursor = 'grab'; if (hold.far < 6) poke(i, e.clientX | 0); if (typeof fx !== 'undefined') fx.poof(e.clientX, e.clientY, hold.far < 6 ? 10 : 20) };
  const over = e => { if (hold.i >= 0) return pull(e); if (e.pointerType === 'touch') return; const h = on && hit(e) >= 0; if (h !== cv._h) { cv._h = h; cv.style.pointerEvents = h ? 'auto' : 'none'; cv.style.cursor = h ? 'grab' : '' } };
  const evs = [['pointerdown', dn], ['pointerup', up], ['pointercancel', up], ['pointermove', over]]; evs.forEach(([k, f]) => addEventListener(k, f));
  let sy = scrollY; const sc = () => { const d = Math.max(-50, Math.min(50, scrollY - sy)); sy = scrollY; if (on && !still && X) for (let i = 0; i < n * NV; i++) if (M[i] === 1) O[i * 3 + 2] += d * .035 };
  const io = new IntersectionObserver(E => { on = E.at(-1).isIntersecting; if (on && !raf && !dead) { last = 0; raf = requestAnimationFrame(loop) } }, { rootMargin: '80px' }), ro = new ResizeObserver(() => { if (Math.abs(el.clientWidth - W) > 2) build() });
  const off = () => { if (dead) return; dead = true; evs.forEach(([k, f]) => removeEventListener(k, f)); cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', mv); removeEventListener('scroll', sc); gl?.getExtension('WEBGL_lose_context')?.loseContext() };
  setup(); build(); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!dead) { off(); el.innerHTML = '' } });
  ro.observe(el); io.observe(el); addEventListener('pointermove', mv, { passive: true }); addEventListener('scroll', sc, { passive: true });
  // משב רוח שעובר על כל השרשרת
  off.gust = () => { if (!X || still) return; for (let f = 0; f < n; f++) setTimeout(() => { if (!dead) poke(f * NV, f) }, f * 45) };
  return off
};
