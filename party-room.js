/* חדר המסיבה: צילום אחד של חדר, דלת, שולחן ועוגה, וההדפסים של הנושא מונחים עליו.
   תמונות קלות ותנועת CSS בלבד. partyRoom(אלמנט, {pick, wish}) */
const partyRoom = (el, cb = {}) => {
  const D = 'img/room/', q = s => el.querySelector(s), qa = s => [...el.querySelectorAll(s)], E = 'cubic-bezier(.2,1.4,.4,1)';
  // מיקומים מתוך הצילום: [שמאל, למעלה, רוחב, גובה], בחלקים מהתמונה
  const G = window.ROOMG, set = (e, [x, y, w, h]) => { e.style.left = x * 100 + '%'; e.style.top = y * 100 + '%'; e.style.width = w * 100 + '%'; e.style.height = h * 100 + '%' };
  // הבמה היא תמונה רחבה, AR רוחב על 1 גובה. נקודה על השולחן (במטרים) → חלק מהבמה
  const AR = 2.7, tp = (x, y, z) => [x / z + .36, (-.2696 - (y - 1.25) / z) * AR];
  const POS = { cc0: [.505, .003, 2.27], cc1: [.76, .003, 2.52], cc2: [-.75, .003, 2.52], cup: [-.5, .003, 2.3] };
  // cc3 הוא אותו צילום של cc2, בצד השני של השולחן. ההזזה לצדדים: [מחשב, טלפון]
  const SRC = { cc3: 'cc2' }, DX = { cc0: [.006, -.055], cc1: [.03, .03], cc2: [0, 0], cc3: [.722, .722], cup: [0, .052], cake: [0, 0] }, src = k => SRC[k] || k, IT = ['cc1', 'cc2', 'cc3', 'cake', 'cc0', 'cup'], WALL = -.385;
  let th = '', lit = 0, open = false, flags = null, ready = null, moving = 0;

  el.innerHTML = `<div class="pr-in"><div class="pr-stage"><div class="pr-room"><img class="pr-bg" alt=""><div class="pr-hole"><div class="pr-guests"></div><i class="pr-sun"></i></div><button type="button" class="pr-door" aria-label="לפתוח את הדלת" aria-expanded="false"><span class="pr-leaf"><img class="pr-wood" alt=""><img class="pr-post" alt=""><i class="pr-edge"></i><i class="pr-sh"></i></span></button></div>
  <div class="pr-table"><img class="pr-cloth" alt="">${IT.map(k => `<img class="pr-s" data-s="${k}" src="${D}${src(k)}-s.webp" alt="" draggable="false">`).join('')}<span class="pr-card"><img src="img/logo.svg" alt="PartyTOOT" draggable="false"></span>${IT.map(k => k === 'cake'
    ? `<button type="button" class="pr-it pr-cake" data-i="cake" aria-label="עוגה עם ההדפס. לחיצה מכבה את האור ואת הנרות"><img src="${D}cake.webp" alt="" draggable="false"><img class="pr-print" alt="" draggable="false">${'<i class="pr-fl"><b></b></i>'.repeat(7)}</button>`
    : `<button type="button" class="pr-it" data-i="${k}" aria-label="${k === 'cup' ? 'כוס לימונדה' : 'קאפקייק עם עיגול'}"><span class="pr-top"><i></i><b><img alt="" draggable="false"><img alt="" draggable="false"></b></span><img class="pr-ph" src="${D}${src(k)}.webp" alt="" draggable="false">${k === 'cup' ? '<span class="pr-fizz"></span>' : ''}</button>`).join('')}</div></div>
  <div class="pr-flags" aria-hidden="true"></div><i class="pr-dim"></i><i class="pr-glow"></i></div>`;
  qa('img').forEach(i => i.decoding = 'sync');
  const inn = q('.pr-in'); inn.style.zIndex = 1; const room = q('.pr-room'), door = q('.pr-door'), leaf = q('.pr-leaf'), cake = q('.pr-cake'), fl = qa('.pr-fl'), tb = q('.pr-table'), stage = q('.pr-stage');

  /* ---- הבמה ממלאת את המסגרת בכל גודל. בטלפון רואים את העוגה, והדלת מתקרבת אליה ---- */
  let tall = null, SW = 0;
  const lay = () => {
    const w = el.clientWidth, h = el.clientHeight, lim = Math.min(600, Math.max(230, Math.min(330, innerHeight - 500)) * AR * .84), t = w < (tall ? lim + 16 : lim); if (!w) return; SW = Math.max(w, h * AR); const sh = SW / AR;
    stage.style.cssText = `width:${SW}px;height:${sh}px;left:${t ? Math.min(0, w * .47 - SW * .36) : (w - SW) / 2}px;top:${(h - sh) * .62}px`;
    if (t) el.style.setProperty('--cl', Math.min(50.5, ((w * .53 - 10) / SW + .36 - .145) * 100) + '%'); // כרטיס הלוגו לא נחתך בטלפון צר
    if (t !== tall) { tall = t; el.classList.toggle('tall', t); const n = +t; set(q('.pr-cloth'), G.table); set(q('.pr-bg'), G.room); room.style.left = (t ? WALL * 100 : 0) + '%';
      IT.forEach(k => { const f = r => [r[0] + DX[k][n], r[1], r[2], r[3]]; set(q(`[data-i=${k}]`), f(G[src(k)])); set(q(`[data-s=${k}]`), f(G[src(k) + '-s'])) });
      set(door, G.leaf); set(q('.pr-hole'), [G.leaf[0] - .001, G.leaf[1], G.leaf[2] + .002, G.leaf[3]]) }
    // הדגלים תלויים על הקיר בלבד, ונגמרים במשקוף, כדי שהכרזה על הדלת תישאר גלויה
    { const f = stage.offsetLeft + (G.leaf[0] - .012 + (t ? WALL : 0)) * SW; q('.pr-flags').style.right = Math.max(0, w - f) + 'px' }
    door.style.setProperty('--lw', G.leaf[2] * SW + 'px');
    // הדפס העוגה: פרספקטיבה מדויקת לפי ארבע הפינות של הדף
    const c = G.cake, W = cake.offsetWidth, H = cake.offsetHeight; if (!W) return; const f = (x, y, z) => { const p = tp(x, y, z); return [(p[0] - c[0]) / c[2] * W, (p[1] - c[1]) / c[3] * H] };
    const y = .1445, a = .2345, z = 2.4, d = .1585, P = [f(-a, y, z + d), f(a, y, z + d), f(a, y, z - d), f(-a, y, z - d)], im = q('.pr-print'), iw = 480, ih = 322; im.style.width = iw + 'px'; im.style.height = ih + 'px'; im.style.transform = homo(iw, ih, P);
    { const r = tp(0, .2, 2.5); el.style.setProperty('--gx', (stage.offsetLeft + r[0] * SW) / w * 100 + '%'); el.style.setProperty('--gy', (stage.offsetTop + r[1] * sh) / h * 100 + '%') }
    fl.forEach((e, i) => { const p = f((i - 3) * .069, .216, 2.5475); e.style.left = p[0] + 'px'; e.style.top = p[1] + 'px'; e.style.setProperty('--u', W * .036 + 'px') });
    // עיגולים על מקלות
    ['cc0', 'cc1', 'cc2', 'cc3'].forEach(k => { const o = POS[src(k)]; top(k, [o[0], o[1] + .125, o[2]], tall ? .070 : .092, .084) }); top('cup', [POS.cup[0] + .046, POS.cup[1] + .195, POS.cup[2] + .005], .030, .070)
  };
  const top = (k, p, h, r) => { const e = q(`[data-i=${k}]`), g = G[src(k)], a = tp(...p), m = SW / p[2], s = e.querySelector('.pr-top'); s.style.left = (a[0] - g[0]) * SW + 'px'; s.style.top = (a[1] - g[1]) * SW / AR + 'px'; s.style.setProperty('--h', h * m + 'px'); s.style.setProperty('--r', r * m + 'px') };
  const homo = (w, h, [a, b, c, d]) => { const sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], x1 = b[0] - c[0], x2 = d[0] - c[0], y1 = b[1] - c[1], y2 = d[1] - c[1], D = x1 * y2 - x2 * y1, g = (sx * y2 - x2 * sy) / D, i = (x1 * sy - sx * y1) / D; const m = [b[0] - a[0] + g * b[0], d[0] - a[0] + i * d[0], a[0], b[1] - a[1] + g * b[1], d[1] - a[1] + i * d[1], a[1], g, i, 1]; return `matrix3d(${[m[0] / w, m[3] / w, 0, m[6] / w, m[1] / h, m[4] / h, 0, m[7] / h, 0, 0, 1, 0, m[2], m[5], 0, 1].map(v => +v.toFixed(8)).join()})` };

  /* ---- טעינה והחלפת נושא ---- */
  const list = x => [x + '-room', x + '-leaf', x + '-table', x + '-ch', x + '-post'].concat([0, 1, 2, 3, 4, 5].map(n => x + n)).map(n => D + n + '.webp').concat(`img/dc-${x}-c.webp`, [0, 1, 2].map(n => FLG[x + n] ));
  const keep = [], got = {}, load = x => got[x] || (got[x] = Promise.all(list(x).map(u => { const i = new Image; i.src = u; keep.push(i); return i.decode().catch(() => { }) })));
  let variant = 'c';
  const dress = x => {
    th = x; variant = 'c'; el.dataset.t = x; q('.pr-bg').src = D + x + '-room' + '.webp'; q('.pr-wood').src = D + x + '-leaf.webp'; q('.pr-cloth').src = D + x + '-table.webp'; q('.pr-post').src = D + x + '-post.webp'; q('.pr-post').classList.toggle('wide', 'fai spa coo'.includes(x)); q('.pr-print').src = `img/dc-${x}-c.webp`;
    q('.pr-guests').innerHTML = [0, 1, 2].map(i => `<span class="pr-g" style="--i:${i};background-image:url(${D}${x}-ch.webp)"></span>`).join('');
    ['cc0', 'cc1', 'cc2', 'cc3', 'cup'].forEach((k, i) => { const m = q(`[data-i=${k}]`).querySelectorAll('.pr-top img'), a = [1, 2, 3, 0, 5][i], b = [4, 5, 0, 2, 1][i]; m[0].src = D + x + a + '.webp'; m[1].src = D + x + b + '.webp' })
  };
  const hang = x => { const f = q('.pr-flags'); f.innerHTML = ''; flags = garland(f, [x + '0', x + '2', x + '1'], { span: W => W < 330 ? W : W / 2, w: () => Math.max(34, Math.min(60, el.clientHeight * .122)), sag: () => el.clientHeight * .03, rope: '#fff' }) };
  const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  /* החלפת נושא: החדר הישן נשאר שלם מאחור, עם הדגלים שלו, והחדש נבנה מוסתר ונפתח מעליו בעיגול.
     לחיצה בזמן מעבר מזרזת אותו, והבחירה האחרונה באה אחריו */
  let busy = false, want = null, run = null;
  const setT = async (x, from) => {
    want = [x, from]; run?.updatePlaybackRate(2.6); if (busy) return; busy = true;
    while (want) { const [y, f] = want; want = null; await load(y); if (!want && y !== th) await swap(y, f) }
    busy = false
  };
  const swap = async (x, from) => {
    if (!th || still) { const first = !th; flags?.(); relight(0); swing(false); dress(x); lay(); hang(x); if (first) enter(); return }
    const old = inn.cloneNode(true), fl0 = flags, live = q('.pr-flags'); old.classList.add('pr-old'); ['dark', 'out', 'open'].forEach(c => old.classList.toggle(c, el.classList.contains(c))); old.dataset.t = th; old.inert = true; old.style.zIndex = 0;
    // הכול באותו רגע: הדגלים החיים עוברים לחדר הישן, והחדש מוסתר לפני שהוא משתנה
    const r = el.getBoundingClientRect(), X = from ? from[0] - r.left : r.width / 2, Y = from ? Math.max(0, from[1] - r.top) : 0, R = Math.hypot(Math.max(X, r.width - X), r.height - Y) + 20, shut = `circle(0px at ${X}px ${Y}px)`;
    inn.style.clipPath = shut; live.replaceWith(live.cloneNode(false)); old.querySelector('.pr-flags').replaceWith(live); el.append(old);
    el.classList.add('swap'); relight(0); swing(false); dress(x); lay(); hang(x); await frame(); el.classList.remove('swap');
    run = inn.animate([{ clipPath: shut }, { clipPath: `circle(${R}px at ${X}px ${Y}px)` }], { duration: 800, easing: 'cubic-bezier(.45,0,.25,1)' }); inn.style.clipPath = ''; enter(true); if (want) run.updatePlaybackRate(2.6);
    await run.finished.catch(() => { }); run = null; old.remove(); fl0?.()
  };
  /* הדברים נוחתים על השולחן */
  const enter = again => { if (still) return; ['cake', 'cc0', 'cup', 'cc1', 'cc2', 'cc3'].slice(+!!again).forEach((k, i) => drop(q(`[data-i=${k}]`), 150 + i * 5, (again ? 260 : 120) + i * 95)) };
  const shad = k => q(`[data-s=${k}]`);
  const drop = (e, h, d = 0) => { const T = 620, K = [], N = 14; for (let i = 0; i <= N; i++) { const u = i / N; K.push({ transform: `translateY(${-h * (1 - u * u)}px) rotate(${(1 - u) * 5}deg)`, offset: u * .5, opacity: Math.min(1, u * 3) }) } K.push({ transform: 'scale(1.07,.9)', offset: .58 }, { transform: 'translateY(-7%) scale(.97,1.04)', offset: .72 }, { transform: 'scale(1.025,.97)', offset: .86 }, { transform: 'none', offset: 1 }); e.animate(K, { duration: T * 1.5, delay: d, fill: 'backwards' }); shad(e.dataset.i)?.animate([{ opacity: 0 }, { opacity: 1, offset: .5 }, { opacity: 1 }], { duration: T * 1.5, delay: d, fill: 'backwards' }) };

  /* ---- הדלת ---- */
  const swing = v => { if (v === open) return; open = v; door.classList.remove('ajar'); el.classList.toggle('open', v); door.setAttribute('aria-expanded', v); door.setAttribute('aria-label', v ? 'לסגור את הדלת' : 'לפתוח את הדלת');
    if (v && !still) { const r = q('.pr-hole').getBoundingClientRect(); setTimeout(() => open && fx.poof(r.left + r.width / 2, r.top + r.height * .55, 26), 420) } };
  door.onclick = () => { swing(!open); pick('post') };
  door.onpointerenter = e => { if (e.pointerType !== 'touch') { if (!open) door.classList.add('ajar'); pick('post') } }; door.onpointerleave = () => door.classList.remove('ajar');
  q('.pr-hole').onclick = e => { if (open && !e.target.closest('.pr-g')) swing(false) };
  q('.pr-guests').onclick = e => { const g = e.target.closest('.pr-g'); if (!g || still) return; g.animate([{ transform: 'none' }, { transform: 'translateY(6%) scale(1.15,.8)', offset: .15 }, { transform: 'translateY(-42%) scale(.9,1.12) rotate(-9deg)', offset: .42 }, { transform: 'translateY(5%) scale(1.16,.82)', offset: .7 }, { transform: 'none' }], { duration: 760, easing: 'ease-out' }); fx.poof(e.clientX, e.clientY, 10) };

  /* ---- העוגה והנרות: 0 דולקים באור · 1 חושך · 2 כבויים ---- */
  const relight = v => { lit = v; el.classList.toggle('dark', v === 1); el.classList.toggle('out', v === 2); cake.setAttribute('aria-label', ['עוגה עם ההדפס. לכבות את האור', 'לכבות את הנרות', 'להדליק שוב את הנרות'][v]); cb.wish?.(v) };
  const smoke = () => fl.forEach((e, i) => { if (still) return; for (let k = 0; k < 3; k++) { const s = document.createElement('i'); s.className = 'pr-smoke'; e.append(s); const dx = (Math.random() - .5) * 34; s.animate([{ transform: 'translate(-50%,0) scale(.3)', opacity: .75 }, { transform: `translate(calc(-50% + ${dx}px),-90px) scale(2.2)`, opacity: 0 }], { duration: 1100 + k * 260, delay: Math.abs(i - 3) * 60 + k * 120, easing: 'ease-out', fill: 'both' }).finished.then(() => s.remove(), () => s.remove()) } });
  const wish = () => { if (lit === 0) relight(1); else if (lit === 1) { smoke(); relight(2); const r = cake.getBoundingClientRect(); jelly(cake); if (!still) setTimeout(() => { fx.boom(r.left + r.width / 2, r.top + r.height * .3, KS[th], .9) }, 260) } else relight(0) };
  const KS = { pir: 'pir', fai: 'fai', spa: 'spa', coo: 'coo', paj: 'pjb' };
  const jelly = e => still || e.animate([{ transform: 'none' }, { transform: 'scale(1.05,.9)', offset: .16 }, { transform: 'scale(.965,1.07) skewX(-2deg)', offset: .36 }, { transform: 'scale(1.025,.965) skewX(1.5deg)', offset: .56 }, { transform: 'scale(.99,1.02)', offset: .76 }, { transform: 'none' }], { duration: 800, easing: 'ease-out' });
  // העכבר עושה רוח: הלהבות נוטות, ותנועה מהירה מעליהן מכבה אותן
  let lx = 0, lt = 0, lean = 0, tilt = 0, raf = 0;
  const calm = () => { raf = 0; lean *= .9; tilt *= .9; cake.style.setProperty('--lean', lean.toFixed(2) + 'deg'); if (Math.abs(lean) > .3) raf = requestAnimationFrame(calm); else cake.style.setProperty('--lean', '0deg') };
  cake.onpointermove = e => { const dt = e.timeStamp - lt, v = dt > 0 && dt < 90 ? (e.clientX - lx) / dt : 0; lx = e.clientX; lt = e.timeStamp; if (still) return; lean = Math.max(-62, Math.min(62, lean + v * 16)); if (!raf) raf = requestAnimationFrame(calm); const r = cake.getBoundingClientRect(); if (Math.abs(v) > 2.6 && e.clientY < r.top + r.height * .35 && lit < 2 && !moving) { moving = 1; setTimeout(() => moving = 0, 900); if (lit === 0) lit = 1; wish() } };
  cake.onpointerenter = e => { if (e.pointerType !== 'touch') pick('cake') };
  cake.onclick = () => { if (moving) return; pick('cake'); jelly(cake); wish() };

  /* ---- קאפקייקס וכוס: מרימים, מנערים וזורקים. לחיצה מקפיצה ---- */
  const hop = e => { if (still) return; const k = e.dataset.i; e.animate([{ transform: 'none' }, { transform: 'scale(1.16,.8)', offset: .14 }, { transform: 'translateY(-46%) scale(.93,1.1) rotate(-7deg)', offset: .4 }, { transform: 'scale(1.17,.8)', offset: .68 }, { transform: 'translateY(-6%) scale(.97,1.04)', offset: .84 }, { transform: 'none' }], { duration: 760, easing: 'ease-out' }); shad(k)?.animate([{ opacity: 1 }, { opacity: .35, offset: .4 }, { opacity: 1, offset: .68 }, { opacity: 1 }], { duration: 760 }); e.querySelector('.pr-top').classList.toggle('flip'); const r = e.getBoundingClientRect(); if (k === 'cup') fizz(); else fx.poof(r.left + r.width / 2, r.top + r.height * .3, 12) };
  const fizz = () => { const f = q('.pr-fizz'); for (let i = 0; i < 18; i++) { const b = document.createElement('i'), s = 2 + Math.random() * 4; b.style.cssText = `left:${10 + Math.random() * 80}%;width:${s}px;height:${s}px`; f.append(b); b.animate([{ transform: 'translateY(0)', opacity: 0 }, { opacity: 1, offset: .2 }, { transform: `translate(${(Math.random() - .5) * 8}px,-${f.offsetHeight * .95}px)`, opacity: .9 }], { duration: 700 + Math.random() * 700, delay: Math.random() * 500, fill: 'both', easing: 'ease-in' }).finished.then(() => b.remove(), () => b.remove()) } };
  qa('.pr-it:not(.pr-cake)').forEach(e => {
    let g = null; const k = e.dataset.i;
    e.onpointerenter = v => { if (v.pointerType === 'touch') return; pick('circ'); if (!still && !g) e.querySelector('.pr-top').classList.toggle('flip') };
    e.onpointerdown = v => { if (v.button || still || v.pointerType === 'touch') return; v.preventDefault(); e.setPointerCapture(v.pointerId); g = { x: v.clientX, y: v.clientY, X: 0, Y: 0, vx: 0, vy: 0, a: 0, far: 0, tx: 0, ty: 0 }; e.classList.add('up'); const run = () => { if (!g) return; g.vx = (g.vx + (g.tx - g.X) * .22) * .68; g.vy = (g.vy + (g.ty - g.Y) * .22) * .68; g.X += g.vx; g.Y += g.vy; g.a += (Math.max(-34, Math.min(34, g.vx * 1.7)) - g.a) * .2; e.style.transform = `translate(${g.X}px,${g.Y}px) rotate(${g.a}deg)`; shad(k).style.opacity = Math.max(0, 1 - g.far / 60); requestAnimationFrame(run) }; run() };
    e.onpointermove = v => { if (!g) return; g.tx = v.clientX - g.x; g.ty = v.clientY - g.y; g.far = Math.max(g.far, Math.hypot(g.tx, g.ty)) };
    e.onpointerup = e.onpointercancel = () => { if (!g) return; const { X, Y, vx, vy, a, far } = g; g = null; e.style.transform = ''; if (far < 7) { e.classList.remove('up'); shad(k).style.opacity = ''; return }
      e._far = 1; setTimeout(() => e._far = 0, 80); // זריקה: ממשיך בתנופה, וחוזר למקום בקשת ונוחת
      const mx = X + vx * 7, my = Math.min(Y + vy * 7, Y) - 26, K = [], N = 24; for (let i = 0; i <= N; i++) { const u = i / N, p = 1 - u; K.push({ transform: `translate(${p * p * X + 2 * u * p * mx}px,${p * p * Y + 2 * u * p * my * 1.4}px) rotate(${a * p + Math.sign(vx || 1) * (Math.abs(vx) > 9 ? 360 : 0) * u}deg)`, offset: u * .66 }) } K.push({ transform: 'scale(1.15,.82)', offset: .75 }, { transform: 'translateY(-7%) scale(.96,1.05)', offset: .87 }, { transform: 'none', offset: 1 });
      e.animate(K, { duration: 900 }).finished.finally(() => e.classList.remove('up')); shad(k).style.opacity = ''; shad(k).animate([{ opacity: 0 }, { opacity: 0, offset: .4 }, { opacity: 1, offset: .7 }, { opacity: 1 }], { duration: 900 }); setTimeout(() => { if (k === 'cup') fizz(); else { const r = e.getBoundingClientRect(); fx.poof(r.left + r.width / 2, r.bottom - 8, 12) } }, 620) };
    e.onclick = () => { if (e._far) return; pick('circ'); hop(e) }
  });
  el.addEventListener('pointerdown', e => { if (e.target.closest('.pr-flags')) pick('flags') }); const pick = f => cb.pick?.(f);
  el.addEventListener('pointermove', e => { const f = q('.pr-flags canvas'); if (f?._h) pick('flags') }, { passive: true });

  new ResizeObserver(() => { lay() }).observe(el);
  new IntersectionObserver(E => el.classList.toggle('off', !E.at(-1).isIntersecting), { rootMargin: '60px' }).observe(el);
  lay();
  return { set: setT, load, wish, gust: () => flags?.gust?.(), focus(f) { if (still) return; if (f === 'post') { if (!open) door.classList.add('ajar') } else door.classList.remove('ajar'); if (f === 'circ') qa('.pr-it:not(.pr-cake)').forEach((e, i) => setTimeout(() => hop(e), i * 90)); if (f === 'cake') jelly(cake); if (f === 'flags') flags?.gust?.() }, variant(v) { if (v === variant) return; variant = v; const p = q('.pr-print'); p.src = `img/dc-${th}-${v}.webp`; still || p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }) }, swing }
};
