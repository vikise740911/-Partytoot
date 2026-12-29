/* עיגולי הקישוט באזור הערכות: כדורים שנופלים, קופצים, מתנגשים, ואפשר לתפוס ולזרוק אותם.
   במעבר עכבר העיגול עולה מעט ונוטה בעדינות אל הסמן */
const discs = root => {
  const B = [...root.children].map((a, i) => ({ a, i, ball: a.querySelector('.ball'), x: 0, y: 0, vx: 0, vy: 0, r: 0, w: 0, s: 1, vs: 0, tx: 0, ty: 0, mx: 0, my: 0, drop: null, hx: 0, hy: 0, R: 100, over: 0 }));
  let on = false, started = false, raf = 0, last = 0, grab = null, idle = 2.5, base = null, pt = null;
  const size = () => { base = root.getBoundingClientRect(); B.forEach(b => { const r = b.a.getBoundingClientRect(); b.R = b.ball.offsetWidth / 2; b.hx = r.left - base.left + r.width / 2; b.hy = r.top - base.top + b.ball.offsetTop + b.R }) };
  const draw = () => B.forEach(b => { b.ball.style.transform = `translate(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px) perspective(700px) rotateX(${b.tx.toFixed(2)}deg) rotateY(${b.ty.toFixed(2)}deg) rotate(${b.r.toFixed(3)}rad) scale(${b.s.toFixed(3)})`; b.a.style.zIndex = b.over || (grab && grab.b === b) ? 3 : 1 });
  const land = (b, v) => { b.vs -= Math.min(2.5, v * .0016) };
  const step = dt => {
    for (const b of B) {
      if (b.drop !== null) { if (b.drop > 0) { b.drop -= dt; continue } b.vy += 3000 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx += -b.x * 14 * dt; b.vx *= Math.exp(-1.5 * dt); b.r = b.x / b.R; if (b.y > 0 && b.vy > 0) { b.y = 0; land(b, b.vy); b.vy *= -.36; if (Math.abs(b.vy) < 130) { b.drop = null; b.vy = 0; b.a.classList.add('in') } } }
      else if (grab && grab.b === b) { const tx = grab.x, ty = grab.y; b.vx += ((tx - b.x) * 420 - b.vx * 26) * dt; b.vy += ((ty - b.y) * 420 - b.vy * 26) * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.w += (b.vx / b.R * .9 - b.w) * .1; b.r += b.w * dt }
      else { b.vx += (-b.x * 46 - b.vx * 2.6) * dt; b.vy += ((-b.y - (b.over ? 12 : 0)) * 46 - b.vy * 2.6) * dt; b.x += b.vx * dt; b.y += b.vy * dt; const up = Math.round(b.r / 6.2832) * 6.2832, far = Math.min(1, Math.hypot(b.x, b.y) / b.R); b.w += (b.vx / b.R - b.w) * far * .08; b.w += ((up - b.r) * 40 * (1 - far) - b.w * 3.2) * dt; b.r += b.w * dt;
        // קירות האזור
        const L = -b.hx + b.R * .6 - base.left, Rr = innerWidth - base.left - b.hx - b.R * .6, U = -b.hy - 60, D = root.offsetHeight - b.hy + 40; if (b.x < L && b.vx < 0) { b.x = L; b.vx *= -.75; b.vs -= 3 } if (b.x > Rr && b.vx > 0) { b.x = Rr; b.vx *= -.75; b.vs -= 3 } if (b.y < U && b.vy < 0) { b.y = U; b.vy *= -.75; b.vs -= 3 } if (b.y > D && b.vy > 0) { b.y = D; b.vy *= -.75; b.vs -= 3 } }
      const goal = b.over ? 1.05 : 1, e = 1 - Math.exp(-7 * dt), hv = b.over && !grab; b.vs += ((goal - b.s) * 170 - b.vs * 20) * dt; b.s += b.vs * dt; b.s = Math.max(.8, Math.min(1.2, b.s)); b.tx += ((hv ? -b.my * 13 : 0) - b.tx) * e; b.ty += ((hv ? b.mx * 13 : 0) - b.ty) * e
    }
    // התנגשויות
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i], b = B[j]; if (a.drop !== null || b.drop !== null) continue; const dx = b.hx + b.x - a.hx - a.x, dy = b.hy + b.y - a.hy - a.y, d = Math.hypot(dx, dy) || 1, m = a.R + b.R; if (d >= m) continue; const nx = dx / d, ny = dy / d, ma = a.over || (grab && grab.b === a) ? .15 : 1, mb = b.over || (grab && grab.b === b) ? .15 : 1, p = (m - d) / (ma + mb) * .35; a.x -= nx * p * ma; a.y -= ny * p * ma; b.x += nx * p * mb; b.y += ny * p * mb;
      const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v < 0) { const k = -v * 1.75 / (ma + mb); a.vx -= nx * k * ma; a.vy -= ny * k * ma; b.vx += nx * k * mb; b.vy += ny * k * mb; if (v < -300) { a.vs -= 3; b.vs -= 3 } } }
  };
  const loop = n => { raf = 0; const dt = Math.min(.033, (n - last) / 1000 || 0); last = n; if (still) { rest(); draw() } else { for (let k = 0; k < 3; k++) step(dt / 3); idle -= dt; if (idle < 0) { idle = 3.6; const b = any(B); if (!B.some(q => q.over || q.drop !== null) && !grab) { b.vy = -170; b.w = (Math.random() < .5 ? -1 : 1) * 1.6 } } draw() } if (on) raf = requestAnimationFrame(loop) };
  const start = () => { started = true; size(); if (!still) B.forEach((b, i) => { b.y = -(Math.min(innerHeight, 1000) * .5 + 420); b.x = (i % 2 ? 1 : -1) * 60; b.vx = 0; b.drop = .12 + [2, 0, 3, 1, 4][i % 5] * .15 }); draw(); root.classList.add('go'); if (still) rest() };
  // בלי תנועה: כל כדור במקומו, עם הכיתוב
  const rest = () => B.forEach(b => { if (b.drop !== null || !b.a.classList.contains('in')) { b.x = b.y = b.vx = b.vy = b.r = b.w = 0; b.drop = null; b.a.classList.add('in') } });
  new IntersectionObserver(E => { on = E.at(-1).isIntersecting; if (on) { if (!started) start(); last = performance.now(); if (!raf) raf = requestAnimationFrame(loop) } }, { rootMargin: '0px 0px -18% 0px' }).observe(root);
  new ResizeObserver(() => started && size()).observe(root);
  B.forEach(b => {
    b.a.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') b.over = 1 }); b.a.addEventListener('pointerleave', () => { b.over = 0; b.mx = b.my = 0 }); b.a.addEventListener('pointermove', e => { const r = b.a.getBoundingClientRect(), q = v => Math.max(-1, Math.min(1, v)); b.mx = q((e.clientX - r.left - r.width / 2) / b.R); b.my = q((e.clientY - r.top - b.R) / b.R) }); b.a.addEventListener('focus', () => { if (b.a.matches(':focus-visible')) b.over = 1 }); b.a.addEventListener('blur', () => b.over = 0);
    b.a.addEventListener('dragstart', e => e.preventDefault());
    b.a.addEventListener('pointerdown', e => { if (still || e.button || e.pointerType === 'touch' || !e.target.closest('.ball')) return; base = root.getBoundingClientRect(); grab = { b, sx: e.clientX - b.x, sy: e.clientY - b.y, x: b.x, y: b.y, far: 0, x0: e.clientX, y0: e.clientY }; b.drop = null; b.a.classList.add('in') });
    b.a.addEventListener('click', e => { if (b.thrown) { e.preventDefault(); b.thrown = 0 } })
  });
  addEventListener('pointermove', e => {
    if (grab) { grab.x = e.clientX - grab.sx; grab.y = e.clientY - grab.sy; grab.far = Math.max(grab.far, Math.hypot(e.clientX - grab.x0, e.clientY - grab.y0)); if (grab.far > 8) root.classList.add('held'); return }
    // דחיפה של כדורים כשהעכבר חולף מהר
    if (pt && on && !still && e.pointerType !== 'touch') { base = root.getBoundingClientRect(); const vx = e.clientX - pt[0], vy = e.clientY - pt[1], v = Math.hypot(vx, vy); if (v > 14) for (const b of B) { if (b.drop !== null) continue; const dx = b.hx + b.x + base.left - e.clientX, dy = b.hy + b.y + base.top - e.clientY; if (Math.hypot(dx, dy) < b.R * 1.05) { b.vx += Math.max(-110, Math.min(110, vx * 2.5)); b.vy += Math.max(-110, Math.min(110, vy * 2.5)) } } } pt = [e.clientX, e.clientY] });
  ['pointerup', 'pointercancel'].forEach(k => addEventListener(k, e => { if (!grab) return; const { b, far } = grab; grab = null; root.classList.remove('held'); if (far > 8) { b.thrown = 1; setTimeout(() => b.thrown = 0, 80); const c = v => Math.max(-3200, Math.min(3200, v * 1.5)); b.vx = c(b.vx); b.vy = c(b.vy); fx.poof(e.clientX, e.clientY, 12) } }));
  return B
};
