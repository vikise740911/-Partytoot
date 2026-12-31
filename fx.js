/* הכיף של האתר: חלקיקים וזיקוקים על קנבס, ודמויות שמגיבות לעכבר וללחיצה.
   הכול כבוי כשעוצרים את התנועה (still) */
const PAL = ['#FFC93C', '#FFFFFF', '#4FA3F7', '#FF6FA5', '#B98AF0', '#4DE0BC'], rnd = (a, b) => a + Math.random() * (b - a), any = a => a[Math.floor(Math.random() * a.length)];
const fx = (() => {
  let c, x, P = [], raf = 0, last = 0, D = 1, W, H; const sheets = {}, later = [];
  const size = () => { D = Math.min(1.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; c.width = W * D; c.height = H * D };
  const wake = () => { if (!c) { c = document.createElement('canvas'); c.className = 'fx'; c.setAttribute('aria-hidden', 'true'); document.body.append(c); x = c.getContext('2d'); size(); addEventListener('resize', size) } if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop) } };
  const add = p => { P.push({ t: 0, vx: 0, vy: 0, g: 0, drag: 0, rot: 0, spin: 0, wait: 0, ...p }) };
  const star = (r, k = .5) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * k : r; x.lineTo(Math.cos(a) * q, Math.sin(a) * q) } x.closePath(); x.fill() };
  const loop = now => {
    const dt = Math.min(.034, (now - last) / 1000); last = now; x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); const more = [];
    P = P.filter(p => {
      if (p.wait > 0) { p.wait -= dt; return true }
      p.t += dt; if (p.end && now >= p.end) return false; if (p.t >= p.life) { if (p.kind === 'rocket') { const o = []; burst(p.x, p.y, p.col, o); o.forEach(q => more.push({ ...q, end: p.end })) } return false }
      const f = Math.exp(-p.drag * dt); p.vx *= f; p.vy = p.vy * f + p.g * dt; const ox = p.x, oy = p.y; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.spin * dt;
      const u = p.t / p.life, out = Math.min(1, (1 - u) / (p.fade || .4)), last5 = p.end ? Math.min(1, (p.end - now) / 550) : 1, al = out * out * (3 - 2 * out) * last5; x.globalAlpha = al;
      if (p.kind === 'spark') { const l = p.trail; x.strokeStyle = p.tw && Math.random() < .35 ? '#fff' : p.col; x.lineWidth = p.r * (1 - u * .5); x.lineCap = 'round'; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * l, p.y - p.vy * l); x.stroke() }
      else if (p.kind === 'rocket') { x.globalAlpha = 1; x.strokeStyle = p.col; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(ox - p.vx * .05, oy - p.vy * .05); x.stroke(); more.push({ kind: 'spark', x: p.x, y: p.y, vx: rnd(-40, 40), vy: rnd(40, 160), g: 200, drag: 2, life: rnd(.25, .5), r: 2.4, trail: .02, col: '#FFC93C' }) }
      else {
        x.save(); x.translate(p.x + (p.kind === 'paper' ? Math.sin(p.t * p.fl) * 14 : 0), p.y); x.rotate(p.rot);
        if (p.kind === 'pic') { const s = p.r * Math.min(1, .25 + p.t * 3.2) * (1 + Math.sin(p.t * 7) * .05), m = p.img; if (m.complete && m.naturalWidth) { const w = m.naturalWidth / 5, h = m.naturalHeight / 6; x.drawImage(m, p.i % 5 * w, Math.floor(p.i / 5) * h, w, h, -s / 2, -s / 2, s, s) } }
        else { x.fillStyle = p.col; if (p.kind === 'paper') { x.scale(1, Math.cos(p.t * p.fl * 1.7)); x.fillRect(-p.r / 2, -p.r * .32, p.r, p.r * .64) } else if (p.kind === 'star') star(p.r); else { x.beginPath(); x.arc(0, 0, p.r / 2, 0, 7); x.fill() } }
        x.restore()
      }
      return p.y < H + 200
    });
    more.forEach(add); raf = 0; if (P.length) raf = requestAnimationFrame(loop); else x.clearRect(0, 0, W, H)
  };
  // פיצוץ של זיקוק: כדור, טבעת או ערבה בוכייה
  const burst = (X, Y, col, o) => { const type = any(['ball', 'ball', 'ring', 'willow']), n = type === 'ring' ? 46 : 84, col2 = any(PAL), R = rnd(300, 520);
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rnd(-.04, .04), v = type === 'ring' ? R : R * Math.sqrt(rnd(.04, 1)); o.push({ kind: 'spark', x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * (type === 'ring' ? .55 : 1), g: type === 'willow' ? 190 : 120, drag: type === 'willow' ? 1.5 : 2.1, life: type === 'willow' ? rnd(1.6, 2.3) : rnd(.9, 1.6), r: rnd(2.2, 4), trail: type === 'willow' ? .11 : .06, tw: i % 3 === 0, col: type === 'willow' ? '#FFC93C' : i % 2 ? col : col2, fade: .6 }) }
    if (type === 'ball') for (let i = 0; i < 12; i++) { const a = rnd(0, 6.283), v = rnd(60, R * .6); o.push({ kind: 'star', x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 160, drag: 1.4, life: rnd(1.2, 2), r: rnd(6, 11), spin: rnd(-6, 6), col: '#fff', fade: .6 }) } };
  const sheet = k => sheets[k] || (sheets[k] = Object.assign(new Image, { src: `img/s-${k}.webp` }));
  const pics = (k, X, Y, n, a0, a1, v0, v1, wait = 0) => { const img = sheet(k); for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + Math.random()) / n, v = rnd(v0, v1); add({ kind: 'pic', img, i: Math.floor(rnd(0, 30)), x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 620, drag: .9, life: rnd(2.3, 3.4), r: rnd(64, 128), rot: rnd(-.5, .5), spin: rnd(-4, 4), wait: wait + rnd(0, .15), fade: .55 }) } };
  const paper = (X, Y, n, a0, a1, v0, v1, wait = 0) => { for (let i = 0; i < n; i++) { const a = rnd(a0, a1), v = rnd(v0, v1); add({ kind: any(['paper', 'paper', 'star', 'dot']), x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 420, drag: 1.7, life: rnd(2, 3.6), r: rnd(9, 17), rot: rnd(0, 6), spin: rnd(-7, 7), fl: rnd(3, 7), col: any(PAL), wait: wait + rnd(0, .12), fade: .5 }) } };
  return {
    sheet,
    /* ניצחון: שנייה וחצי בסך הכול. דמויות, קונפטי ושלושה זיקוקים, והכול מתפוגג יחד. הכרטיס לא זז */
    boom(X, Y, k, p = 1) { if (still) return; wake(); P = P.filter(q => !q.end); document.querySelectorAll('.brandpop').forEach(b => b.remove()); const n0 = P.length;
      pics(k, X, Y, Math.round(14 * p), -Math.PI, Math.PI, 520, 1150); paper(X, Y, Math.round(70 * p), -Math.PI, Math.PI, 300, 1300);
      if (p === 1) { const b = document.createElement('img'); b.src = 'img/logo.svg'; b.alt = ''; b.className = 'brandpop'; const w = Math.min(W * .5, 440); b.style.width = w + 'px'; b.style.left = (W - w) / 2 + 'px'; b.style.top = H * .3 + 'px'; document.body.append(b); b.onanimationend = () => b.remove() }
      const n = p === 1 ? 3 : 2; for (let i = 0; i < n; i++) { const life = .34, ty = H * rnd(.14, .34); add({ kind: 'rocket', x: W * (n === 3 ? [.5, .8, .22] : [.72, .3])[i], y: H * .8, vx: rnd(-50, 50), vy: -(H * .8 - ty) / life, life, col: PAL[i ? i + 1 : 0], wait: i * .14 }) }
      const end = performance.now() + 1500; for (let i = n0; i < P.length; i++) P[i].end = end },
    /* התפוצצות קטנה מתחת לאצבע */
    poof(X, Y, n = 16, col) { if (still) return; wake(); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rnd(-.2, .2), v = rnd(120, 420); add({ kind: any(['star', 'star', 'dot', 'paper']), x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, g: 620, drag: 1.8, life: rnd(.6, 1.15), r: rnd(8, 15), rot: rnd(0, 6), spin: rnd(-8, 8), fl: 6, col: col ? any(col) : any(PAL), fade: .5 }) } },
    /* זיקוקים קטנים: כמה פסים עולים ונפתחים מעל הנקודה */
    crackle(X, Y, n = 3, w = 60) { if (still) return; wake(); for (let i = 0; i < n; i++) { const d = i * .24, px = X + (n > 1 ? (i / (n - 1) - .5) * w * 2 : 0) + rnd(-8, 8), h = rnd(70, 120), up = .34, col = PAL[(i * 2) % PAL.length], c2 = any(PAL), R = rnd(130, 185);
      add({ kind: 'spark', x: X, y: Y, vx: (px - X) / up, vy: -h / up, life: up, r: 3, trail: .05, col: '#FFC93C', wait: d, fade: .1 });
      for (let j = 0; j < 30; j++) { const a = j / 30 * 6.283 + rnd(-.06, .06), v = R * (j % 2 ? 1 : rnd(.35, .8)); add({ kind: 'spark', x: px, y: Y - h, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 90, drag: 2, life: rnd(.7, 1.15), r: rnd(1.8, 3), trail: .06, tw: 1, col: j % 3 ? col : c2, wait: d + up }) }
      for (let j = 0; j < 4; j++) { const a = rnd(0, 6.283), v = rnd(40, 110); add({ kind: 'star', x: px, y: Y - h, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 130, drag: 1.4, life: rnd(.8, 1.2), r: rnd(4, 7), spin: rnd(-6, 6), col: '#fff', wait: d + up, fade: .6 }) } } },
    /* מזרקה כלפי מעלה, למשל של הלווייתן */
    spout(X, Y, n = 26, col = ['#4FA3F7', '#BFE0FF']) { if (still) return; wake(); for (let i = 0; i < n; i++) add({ kind: 'dot', x: X, y: Y, vx: rnd(-130, 130), vy: rnd(-620, -320), g: 1100, drag: .4, life: rnd(.6, 1), r: rnd(7, 15), col: any(col), wait: i * .014 }) }
  }
})();

/* איך כל דמות מגיבה: [תנועה, מה היא אומרת בלחיצה] */
const MOVE = {
  peek: [['none', 0], ['translateY(10%) scale(1.06,.9)', .14], ['translateY(-15%) scale(.97,1.05) rotate(-4deg)', .36], ['translateY(-13%) rotate(5deg)', .56], ['translateY(-15%) rotate(-3deg)', .72], ['none', 1], 1100],
  hop: [['none', 0], ['translateY(8%) scale(1.2,.76)', .16], ['translateY(-58%) scale(.88,1.16)', .44], ['translateY(9%) scale(1.22,.74)', .7], ['translateY(-7%) scale(.95,1.07)', .85], ['none', 1], 750],
  jelly: [['none', 0], ['scale(1.28,.74)', .2], ['scale(.78,1.24)', .4], ['scale(1.14,.88)', .6], ['scale(.94,1.06)', .8], ['none', 1], 700],
  shake: [['none', 0], ['rotate(-17deg)', .12], ['rotate(16deg)', .28], ['rotate(-14deg)', .44], ['rotate(11deg)', .6], ['rotate(-6deg)', .8], ['none', 1], 650],
  roar: [['none', 0], ['scale(.86)', .15], ['scale(1.42) rotate(-5deg)', .35], ['scale(1.46) rotate(5deg)', .45], ['scale(1.42) rotate(-5deg)', .55], ['scale(1.44) rotate(4deg)', .66], ['scale(.95)', .88], ['none', 1], 900],
  spin: [['none', 0], ['rotate(-24deg)', .16], ['rotate(740deg)', .85], ['rotate(720deg)', 1], 950],
  roll: [['none', 0], ['translateX(-75%) rotate(-240deg)', .45], ['translateX(-75%) rotate(-240deg)', .5], ['none', 1], 1000],
  fly: [['none', 0], ['translate(-45%,-50%) rotate(-16deg)', .2], ['translate(10%,-85%) rotate(12deg)', .42], ['translate(50%,-40%) rotate(18deg)', .62], ['translate(12%,-14%) rotate(-8deg)', .82], ['none', 1], 1150],
  rocket: [['none', 0], ['translate(-7%,9%) rotate(-3deg)', .1], ['translate(-9%,11%) rotate(3deg)', .16], ['translate(-9%,12%) rotate(-3deg)', .22], ['translate(560%,-640%)', .56, 1], ['translate(560%,-640%)', .57, 0], ['translate(-190%,220%)', .58, 0], ['translate(-150%,170%)', .62, 1], ['translate(7%,-8%)', .9, 1], ['none', 1], 1700],
  ride: [['none', 0], ['translateX(14%) rotate(6deg)', .14], ['translateX(-520%) rotate(-8deg)', .5, 1], ['translateX(-520%)', .51, 0], ['translateX(360%)', .52, 0], ['translateX(300%) rotate(-8deg)', .56, 1], ['translateX(-9%) rotate(5deg)', .9], ['none', 1], 1500],
  tall: [['none', 0], ['translateY(8%) scale(1.15,.8)', .15], ['translateY(-32%) scale(.82,1.62)', .4], ['translateY(-32%) scale(.82,1.62)', .68], ['scale(1.08,.9)', .86], ['none', 1], 1200],
  rock: [['none', 0], ['rotate(-16deg) translateY(-6%)', .2], ['rotate(15deg) translateY(4%)', .45], ['rotate(-10deg)', .68], ['rotate(6deg)', .86], ['none', 1], 1200],
  poof: [['none', 0], ['scale(1.15) rotate(-10deg)', .15], ['scale(0) rotate(200deg)', .4], ['scale(0) rotate(200deg)', .55], ['scale(1.25) rotate(370deg)', .82], ['rotate(360deg)', 1], 1100],
  walk: [['none', 0], ['translateX(-16%) rotate(-13deg)', .15], ['translateX(-32%) rotate(12deg)', .3], ['translateX(-48%) rotate(-13deg)', .45], ['translateX(-30%) rotate(12deg)', .62], ['translateX(-12%) rotate(-10deg)', .8], ['none', 1], 1200]
};
const TOY = { pir0: ['shake', 'אררר!'], pir1: ['fly', 'קראא!'], pir2: ['rock', 'עוגן, הרם!'], pir3: ['jelly', 'קלינג קלינג!'], pir4: ['hop', 'פששש!'], fai0: ['shake', "אפצ'י!"], fai1: ['hop', 'קווה!'], fai2: ['poof', 'הוקוס פוקוס!'], fai3: ['fly', 'תפסו אותי!'], fai4: ['jelly', 'נאם!'], ani0: ['roar', 'רררררר!'], ani1: ['roll', 'הופה!'], ani2: ['tall', 'רואים אותי?'], ani3: ['fly', 'בזזזזז!'], ani4: ['hop', 'קווה!'],
  mon0: ['roar', 'בו!'], mon1: ['jelly', 'הי הי, מדגדג!'], mon2: ['walk', 'שמונה ידיים!'], mon3: ['roar', 'בלאאא!'], mon4: ['hop', 'רוואר!'], spa0: ['tall', 'ביפ בופ!'], spa1: ['rocket', '3, 2, 1...'], spa2: ['spin', 'סחרחורת!'], spa3: ['fly', 'יוסטון?'], spa4: ['ride', 'זזזום!'], coo0: ['roll', 'נאם!'], coo1: ['hop', 'קצפת!'], coo2: ['shake', 'עוד משולש?'], coo3: ['jelly', 'נמסתי!'], coo4: ['rock', 'קראנץ!'],
  swe0: ['jelly', 'נאם!'], swe1: ['spin', 'וויייי!'], swe2: ['roll', 'נאם!'], swe3: ['hop', 'או לה לה!'], swe4: ['jelly', 'בוינג!'], haw0: ['rock', 'לחיים!'], haw1: ['hop', 'אלוהה!'], haw2: ['tall', 'על רגל אחת!'], haw3: ['fly', 'קראא!'], haw4: ['shake', 'פלינג פלונג!'], spo0: ['hop', 'גוווול!'], spo1: ['ride', 'יוהו!'], spo2: ['roar', 'בום!'], spo3: ['ride', 'זהירות!'], spo4: ['rock', 'אלופים!'], pjb0: ['jelly', 'חיבוק?'], ted: ['jelly', 'חיבוק?'], pjb1: ['hop', 'פופ! פופ!'], pjb2: ['rock', 'פיהוווק!'], pjb3: ['shake', 'אוף, איזה קצב!'], pjb4: ['walk', 'טיפ טופ!'],
  fish: ['hop', 'בלופ!'], gift: ['shake', 'מה יש בפנים?'], myst: ['shake', 'מה זה מרגיש?'], dice: ['roll', 'יצא 6!'], phat: ['hop', 'יום הולדת!'], choc: ['jelly', 'נאם!'], ball: ['hop', 'גוווול!'] };
const move = (el, name, delay = 0) => { if (still || !el || el._mv) return; const m = MOVE[name]; el._mv = 1; const a = el.animate(m.slice(0, -1).map(([transform, offset, opacity]) => opacity === undefined ? { transform, offset } : { transform, offset, opacity }), { duration: m.at(-1), easing: 'ease-in-out', composite: 'add', delay }); a.onfinish = a.oncancel = () => el._mv = 0 };
const say2 = (el, txt) => { document.querySelectorAll('.bub').forEach(b => b.remove()); const r = el.getBoundingClientRect(), b = document.createElement('span'); b.className = 'bub hand'; b.textContent = txt; b.setAttribute('aria-hidden', 'true'); (el.closest('dialog') || document.body).append(b); const w = b.offsetWidth; b.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; b.style.top = Math.max(8, r.top - 46) + 'px'; b.onanimationend = () => b.remove() };
/* act: הדמות זזה. loud: גם מדברת ומתפוצצת */
const keyOf = el => el.dataset.toy || (el.getAttribute('src') || '').match(/c-([a-z]+\d?)\./)?.[1];
const act = (el, loud) => { const k = el && keyOf(el), t = TOY[k] || ['jelly', '']; if (!el) return; move(el, t[0]); if (!loud) return; if (t[1]) say2(el, t[1]); const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; k === 'pir4' ? fx.spout(r.left + r.width * .72, r.top + 6) : k === 'pjb1' ? fx.spout(x, r.top + 10, 26, ['#FFF3C4', '#FFFFFF', '#FFDD80']) : fx.poof(x, y, 14) };

/* עכבר ולחיצה */
let drag = null;
document.addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const h = e.target.closest?.('[data-toy],.stage,.kit,.pick button,.sw a,.lt'); if (!h || h.contains(e.relatedTarget)) return;
  if (h.matches('.lt')) return move(h, 'jelly'); if (h.matches('[data-toy]')) return act(h); if (h.matches('.kit')) return h.querySelectorAll('img').forEach((m, i) => setTimeout(() => act(m), i * 90)); act(h.querySelector('.lead-st,.solo,.pick img') || (h.matches('.pick button,.sw a') && h.querySelector('img'))); const pl = h.querySelector('.pal'); if (pl) setTimeout(() => move(pl, 'peek'), 90) });
document.addEventListener('pointerdown', e => { const s = e.target.closest('.drag'); if (!s || still) return; e.preventDefault(); drag = { s, x: e.clientX, y: e.clientY, far: 0 }; s.setPointerCapture(e.pointerId); s.classList.add('up') });
document.addEventListener('pointermove', e => { if (!drag) return; const x = e.clientX - drag.x, y = e.clientY - drag.y; drag.far = Math.max(drag.far, Math.hypot(x, y)); drag.dx = x; drag.dy = y; drag.s.style.translate = `${x}px ${y}px`; drag.s.style.rotate = Math.max(-28, Math.min(28, (e.movementX || 0) * 2.4)) + 'deg' });
['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => { if (!drag) return; const { s, dx = 0, dy = 0, far } = drag; drag = null; s.classList.remove('up'); s.style.translate = s.style.rotate = ''; if (far > 8) { s._far = 1; setTimeout(() => s._far = 0, 60); s.animate([{ translate: `${dx}px ${dy}px` }, { translate: `${-dx * .16}px ${-dy * .16}px`, offset: .45 }, { translate: `${dx * .06}px ${dy * .06}px`, offset: .7 }, { translate: '0px 0px' }], { duration: 760, easing: 'ease-out' }); if (n === 'pointerup') say2(s, 'ווווו!') } }));
document.addEventListener('click', e => { const q = s => e.target.closest(s); let b;
  if (b = q('.lt')) { move(b, 'spin'); return fx.poof(e.clientX, e.clientY, 18) }
  if (b = q('[data-toy]')) { if (!b._far) act(b, true); return }
  if (b = q('dialog .med img.nos')) return act(b, true);
  // פריט שנוסף למסיבה עף אל הרשימה
  if (b = q('[data-add]')) { if (still || b.getAttribute('aria-pressed') !== 'true') return; const g = [...document.querySelectorAll('.bag')].find(x => x.offsetWidth), r = b.getBoundingClientRect(), z = g?.getBoundingClientRect(); fx.poof(r.left + r.width / 2, r.top + r.height / 2, 10, ['#FFC93C']); if (!z || b.closest('dialog')) return; const m = document.createElement('img'); m.src = item(b.dataset.add).pic; m.className = 'tobag'; m.alt = ''; document.body.append(m); const dx = z.left + z.width / 2 - r.left, dy = z.top + z.height / 2 - r.top; m.style.left = r.left - 20 + 'px'; m.style.top = r.top - 20 + 'px'; m.animate([{ transform: 'scale(.3)' }, { transform: `translate(${dx * .25}px,${dy * .25 - 120}px) scale(1.25) rotate(-20deg)`, offset: .4 }, { transform: `translate(${dx}px,${dy}px) scale(.2) rotate(200deg)`, opacity: .6 }], { duration: 850, easing: 'cubic-bezier(.4,0,.4,1)' }).onfinish = () => m.remove(); return }
  if (q('a.btn[target]')) return fx.poof(e.clientX, e.clientY, 18);
  if (q('.pur') && !q('a,button,select,label,input,.play,p,h2,h3')) fx.poof(e.clientX, e.clientY, 16) });

/* בעמודי הערכות זה עובד גם במחשב. בטלפון ובטאבלט אין עכבר: הכרטיס שמגיע לאמצע המסך מגיב כמו במעבר עכבר. הדמות זזה והדפים נפתחים קצת,
   כרטיס אחד בכל פעם, ושוב מדי כמה שניות כל עוד הוא במרכז. ליצירות ולפעילויות בערכות יש הנפשה משלהן */
if (matchMedia('(hover:none)').matches || document.documentElement.dataset.kit) addEventListener('DOMContentLoaded', () => {
  const seen = new Map, REST = 5200, IN = 1900, wake = (t, fresh) => seen.set(t, performance.now() + (fresh ? IN : 250)), io = new IntersectionObserver(E => E.forEach(e => { const t = e.target; if (!e.isIntersecting) { seen.delete(t); t.classList.remove('near') } else wake(t, t.closest('.rv')) }), { rootMargin: '-24% 0px -24% 0px', threshold: .55 });
  document.querySelectorAll('.stage:not(.sc),a.mini').forEach(t => t.closest('#craft') || t.closest('.dcard') || io.observe(t));
  let free = 0;
  setInterval(() => {
    const now = performance.now(); if (still || document.hidden || now < free || document.querySelector('dialog[open]')) return;
    for (const [t, at] of seen) {
      if (t.closest('.rv')) { wake(t, 1); continue } if (now < at) continue;
      const c = t.querySelector('.lead-st,.solo,.pi .st'), pal = t.querySelector('.pal'); t.classList.add('near'); if (c) act(c); if (pal) setTimeout(() => move(pal, 'peek'), 90);
      setTimeout(() => t.classList.remove('near'), 1500); seen.set(t, now + REST); free = now + 750; break
    }
  }, 200)
});
