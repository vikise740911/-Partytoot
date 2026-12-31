/* הסצנות של הפעילויות בעמודי הערכות. לכל פעילות סצנה קטנה שנושמת לאט, ואפשר לשחק בה.
   scene.html(סוג, ערכה) מחזיר את התמונה, scene.wire(אלמנט) מפעיל אותה. הכול נעצר עם כפתור עצירת התנועה (still) */
const scene = (() => {
  const I = 'img/kit/', KSN = { pir: 'pir', fai: 'fai', spa: 'spa', coo: 'coo', paj: 'pjb' },
    im = (c, s, x = '') => `<img class="${c}" src="img/${s}" alt="" loading="lazy" draggable="false" ${x}>`,
    pill = t => `<button type="button" class="hint">${t}</button>`,
    clamp = (a, v, b) => Math.max(a, Math.min(b, v)), wait = ms => new Promise(r => setTimeout(r, ms));
  const E = 'cubic-bezier(.2,1.4,.4,1)', an = (e, f, d, o = {}) => still || !e ? { finished: Promise.resolve(), cancel() { } } : e.animate(f, { duration: d, easing: 'ease-out', ...o });
  const jelly = e => an(e, [{ transform: 'none' }, { transform: 'scale(1.1,.88)', offset: .18 }, { transform: 'scale(.93,1.09)', offset: .4 }, { transform: 'scale(1.04,.96)', offset: .65 }, { transform: 'none' }], 620);
  const nope = e => an(e, [{ transform: 'none' }, { transform: 'translateX(-5%) rotate(-2deg)' }, { transform: 'translateX(5%) rotate(2deg)' }, { transform: 'translateX(-3%)' }, { transform: 'none' }], 380);
  const mid = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] };

  /* ---- נייר העטיפה של חבילה עוברת: [צבע, דוגמה, סרט, סוג] לכל שכבה, מבחוץ פנימה ---- */
  const WRAP = {
    pir: [['#E0313A', '#fff', '#FFC93C', 's'], ['#1C1C28', '#fff', '#E0313A', 'd'], ['#2A9CBD', '#BFE6F1', '#FFC93C', 'w']],
    fai: [['#F48FB4', '#FFD9E6', '#7CCFB6', 'd'], ['#8FD6C0', '#E4F7F0', '#F48FB4', 's'], ['#B98AF0', '#E9DBFF', '#FFC93C', 'x']],
    coo: [['#F26D5B', '#FFD0C7', '#FFC93C', 'd'], ['#FFC93C', '#FFF0BF', '#F26D5B', 's'], ['#27B2BE', '#C6EEF1', '#FFC93C', 'x']],
    paj: [['#D81B4C', '#FF9BB6', '#FFC93C', 'x'], ['#7A3FC0', '#CDB0F2', '#FF9BC4', 'd'], ['#6B3F1E', '#E9C79B', '#FF6F8F', 's']]
  };
  let uid = 0;
  const gift = ([a, b, r, t]) => {
    const id = 'w' + ++uid, P = { s: `<rect width="26" height="26" fill="${a}"/><rect width="13" height="26" fill="${b}"/>`, d: `<rect width="26" height="26" fill="${a}"/><circle cx="7" cy="7" r="4" fill="${b}"/><circle cx="20" cy="20" r="4" fill="${b}"/>`, w: `<rect width="26" height="26" fill="${a}"/><path d="M0 9q6.500-8 13 0t13 0M0 22q6.500-8 13 0t13 0" fill="none" stroke="${b}" stroke-width="3"/>`, x: `<rect width="26" height="26" fill="${a}"/><path d="M13 4l2.600 5.500 6 .7-4.500 4 1.300 6L13 17.200 7.600 20.200l1.300-6-4.500-4 6-.7z" fill="${b}"/>` }[t];
    const box = '<rect x="22" y="78" width="196" height="150" rx="9"/><rect x="12" y="58" width="216" height="44" rx="9"/>', bow = '<path d="M120 60C96 58 58 52 52 30 48 12 74 4 92 18c14 11 23 28 28 42zM120 60c24-2 62-8 68-30 4-18-22-26-40-12-14 11-23 28-28 42z"/>', tail = '<path d="M116 56 88 96l20-4 8 16 10-46zM124 56l28 40-20-4-8 16-10-46z"/>';
    return `<svg viewBox="0 0 240 240"><defs><pattern id="${id}" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(${t === 's' ? 24 : 0})">${P}</pattern><linearGradient id="${id}g"><stop stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1b0a30" stop-opacity=".22"/></linearGradient></defs>
<g fill="#fff" stroke="#fff" stroke-width="13" stroke-linejoin="round">${box}${bow}${tail}</g><rect x="22" y="78" width="196" height="150" rx="9" fill="url(#${id})"/><rect x="103" y="78" width="34" height="150" fill="${r}"/><rect x="22" y="78" width="196" height="150" rx="9" fill="url(#${id}g)"/><path d="M22 102h196v9H22z" fill="#1b0a30" opacity=".2"/><rect x="12" y="58" width="216" height="44" rx="9" fill="url(#${id})"/><rect x="101" y="58" width="38" height="44" fill="${r}"/><rect x="12" y="58" width="216" height="44" rx="9" fill="url(#${id}g)"/>
<g fill="${r}">${tail}${bow}</g><path d="M112 52C100 34 84 24 72 26c-6 2-4 14 6 18 10 5 24 7 34 8zM128 52c12-18 28-28 40-26 6 2 4 14-6 18-10 5-24 7-34 8z" fill="#1b0a30" opacity=".2"/><rect x="107" y="44" width="26" height="24" rx="8" fill="${r}"/><rect x="107" y="44" width="26" height="24" rx="8" fill="#fff" opacity=".22"/></svg>`
  };

  /* ---- מסכת שינה: הצורה של הדף להדפסה, מבד סגול עם תפר וכתר זהב ---- */
  const MASK = `<svg class="msk" viewBox="0 0 240 160"><defs><linearGradient id="mskg" x2=".3" y2="1"><stop stop-color="#B07BEA"/><stop offset=".5" stop-color="#8E4EC6"/><stop offset="1" stop-color="#5B2A86"/></linearGradient><linearGradient id="mskc" x2="0" y2="1"><stop stop-color="#FFE48A"/><stop offset="1" stop-color="#F3A81C"/></linearGradient></defs><path d="M4 92 0 78M236 92l4-14" stroke="#43196B" stroke-width="9"/><path d="M120 62c40-8 86-6 102 10 14 16 10 52-12 66-24 14-56 10-72-8-8-10-12-14-18-14s-10 4-18 14c-16 18-48 22-72 8C8 124 4 88 18 72c16-16 62-18 102-10z" fill="url(#mskg)" stroke="#43196B" stroke-width="3"/><path d="M120 71c38-7 79-6 94 8 11 13 8 40-10 51-21 12-47 9-60-6-9-11-15-17-24-17s-15 6-24 17c-13 15-39 18-60 6-18-11-21-38-10-51 15-14 56-15 94-8z" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="7 6" opacity=".75"/><path d="M34 82c22-10 52-11 70-7" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".28"/><path d="M82 66 72 22l24 18 24-32 24 32 24-18-10 44c-24-5-52-5-76 0z" fill="url(#mskc)" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><g fill="#fff"><circle cx="72" cy="20" r="6"/><circle cx="120" cy="7" r="6.500"/><circle cx="168" cy="20" r="6"/></g><circle cx="120" cy="47" r="7" fill="#EF5A8C"/><circle cx="96" cy="52" r="4.500" fill="#4FA3F7"/><circle cx="144" cy="52" r="4.500" fill="#4FA3F7"/></svg>`;

  /* ---- מערכת השמש: [שם, מרחק מהשמש, זווית, רוחב] ---- */
  const PL = [['חמה', 27, -20, 5.5], ['נוגה', 34.5, 24, 8], ['כדור הארץ', 43, -22, 8.6], ['מאדים', 51, 20, 7], ['צדק', 60, -10, 15.5], ['שבתאי', 74, 21, 21], ['אורנוס', 81, -21, 11], ['נפטון', 87, 2, 10]];
  const ORB = PL.map(([, r, a]) => [97 - r * Math.cos(a / 57.3), 43.5 + r * Math.sin(a / 57.3)]);
  /* ---- החידון: שאלות מתוך הדף, ומספר התשובה הנכונה ---- */
  const QZ = [['כמה כוכבי לכת ישנם במערכת השמש?', ['מיליונים', 'חמישה', 'מאה', 'שמונה'], 3], ['מה שמו של האדם הראשון שנחת על הירח?', ['ירון לונדון', 'אילן רמון', 'ניל ארמסטרונג', 'דרדס אבא'], 2], ['מהו מטאור?', ['שם של חללית', 'כך מכונה השמש', 'כוכב נופל', 'אבן של כדור הארץ'], 2]];
  const TG = [[4, 9, 43, 'סוכרייה על מקל!'], [7, 57, 24, 'שוקולד!'], [36, 59, 15.5, 'הפתעה!'], [53, 5, 38, 'קאפקייק!'], [59, 46, 35, 'סוכריות!']];

  const H = {
    door: k => `${im('fill', `kit/${k}-wall.webp`)}<div class="gar" aria-hidden="true"></div><div class="dr"><span class="dp">${im('', `room/card-${k}-post.webp`)}<i class="hole"></i></span><span class="gs">${[0, 1, 2].map(i => `<i style="background-image:url(img/room/${k}-ch.webp);--i:${i}"></i>`).join('')}</span><span class="lf"><i style="background-image:url(img/room/card-${k}-post.webp)"></i></span></div>${pill('לפתוח את הדלת')}`,
    bingo: k => `<div class="bk">${im('', `kit/${k}-b1.webp`)}</div><div class="slp" aria-hidden="true"><i style="background-image:url(${I}${k}-b0.webp)"></i></div><div class="crd">${im('', `kit/${k}-b0.webp`)}${[0, 1, 2, 3, 4, 5].map(i => `<button type="button" class="cl" style="left:${2.8 + 32.4 * (i % 3)}%;top:${3.4 + 48.4 * (i / 3 | 0)}%" data-i="${i}" aria-label="ציור ${i + 1} בכרטיס"></button>`).join('')}</div>`,
    parcel: k => `${[0, 1, 2].map(i => im('tk t' + i, `kit/${k}-p${i}.webp`)).join('')}<div class="gf">${im('prz', `c-${KSN[k]}${{ pir: 3, fai: 2, coo: 5, paj: 1 }[k]}.webp`)}${WRAP[k].map((w, i) => `<span class="ly" style="--s:${[1, .88, .77][i]};z-index:${3 - i}">${gift(w)}</span>`).join('')}</div>${pill('לפתוח שכבה')}`,
    hunt: k => `${im('fill br', k === 'pir' ? 'gm-hunt2.jpg' : 'gm-hunt.jpg')}<div class="cls">${[0, 1, 2].map(i => im('cu u' + i, `kit/${k}-h${i}.webp`)).join('')}</div>${im('chs fl', k === 'pir' ? 'c-pir3.webp' : 'c-fai5.webp')}${pill('לפתוח רמז')}`,
    cake: k => `<div class="cz">${im('fill', `kit/${k}-cake.webp`)}${[0, 1, 2, 3, 4, 5, 6].map(i => `<i class="fm" style="left:${28.97 + 7.01 * i}%"><b></b></i>`).join('')}<i class="dim"></i></div>${pill('לכבות את הנרות')}`,
    solar: () => `${im('fill', 'kit/spa-wall.webp')}${PL.map(([, r]) => `<i class="ob" style="--r:${r}cqw"></i>`).join('')}${im('sun', 'kit/spa-sun.webp')}${PL.map(([n, , , w], i) => `<button type="button" class="pl" data-i="${i}" style="--w:${w}cqw;--x:${ORB[i][0].toFixed(1)}cqw;--y:${ORB[i][1].toFixed(1)}cqw">${im('', `kit/spa-p${i + 1}.webp`)}<b>${n}</b></button>`).join('')}${pill('לערבב את הכוכבים')}`,
    quiz: () => `${im('fill', 'kit/spa-wall.webp')}${im('fl q1', 'c-spa3.webp')}${im('fl q2', 'c-spa4.webp')}<div class="qz"><p></p><div></div></div>`,
    target: () => `${im('fill', 'kit/coo-wall.webp')}${TG.map(([x, y, w, t], i) => `<button type="button" class="tg" data-t="${t}" style="left:${x}cqw;top:${y}cqw;width:${w}cqw" aria-label="לזרוק אל המטרה: ${t}">${im('', `kit/coo-t${i}.webp`)}</button>`).join('')}`,
    truth: () => `${im('fill br', 'gm-truth.jpg')}${['T', 'D'].map((c, i) => `<button type="button" class="td td${i}" data-c="${c === 'T' ? 't' : 'd'}" aria-label="לפתוח קלף: ${c === 'T' ? 'אמת' : 'חובה'}"><span>${im('', `kit/paj-${c}.webp`)}<i class="${c}">${im('', `kit/paj-${c === 'T' ? 't' : 'd'}0.webp`)}</i></span></button>`).join('')}`,
    mask: () => `${im('fill', 'kit/paj-wall.webp')}${im('shp', 'paj-mask.jpg')}<div class="tdy">${im('', 'c-ted.webp')}${MASK}<span class="zz" aria-hidden="true"><b>z</b><b>z</b><b>Z</b></span></div>${pill('לילה טוב, דובי')}`
  };
  const photo = { hat: ['kd-hat.jpg', '50% 30%'], wand: ['kd-wand.jpg', '34% 50%'], pizza: ['cr-pizza.jpg', '50% 55%'], rocket: ['kit/spa-rocketw.webp', '50% 50%'], alien: ['cr-alien.jpg', '50% 50%'] };
  const ph = c => `<div class="half" data-fun="${c}">${im('fill br', photo[c][0], `style="object-position:${photo[c][1]}"`)}</div>`;

  const W = {
    door(el, k) {
      const d = el.querySelector('.dr'), b = el.querySelector('.hint'), set = v => { el.classList.toggle('open', v); b.textContent = v ? 'לסגור את הדלת' : 'לפתוח את הדלת'; if (v && !still) setTimeout(() => fx.poof(...mid(d), 22), 420) };
      garland(el.querySelector('.gar'), [k + '0', k + '2', k + '1'], { span: w => w, w: w => clamp(32, w * .118, 88), sag: w => w * .045, rope: '#fff' });
      b.onclick = d.onclick = () => set(!el.classList.contains('open'));
      d.onpointerenter = e => e.pointerType === 'mouse' && el.classList.add('ajar'); d.onpointerleave = () => el.classList.remove('ajar');
      return async () => { set(true); await wait(2600); if (!el.dataset.mine) set(false) }
    },
    bingo(el, k) {
      const c = [...el.querySelectorAll('.cl')], s = el.querySelector('.slp'), si = s.firstChild, ST = { pir: 'pir1', fai: 'fai3', spa: 'spa1', coo: 'coo1', paj: 'pjb1' }[k]; let left, cur, busy = 0;
      const next = () => { cur = left.pop(); c.forEach(b => b.classList.toggle('hit', +b.dataset.i === cur)); if (cur === undefined) return; si.style.backgroundPosition = `${(2.8 + 32.4 * (cur % 3)) / .702}% ${(3.4 + 48.4 * (cur / 3 | 0)) / .554}%`; an(s, [{ transform: 'translateY(60%) rotate(24deg) scale(.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], 480, { easing: E }) };
      const reset = () => { c.forEach(b => b.classList.remove('on')); left = [4, 1, 3, 5, 0, 2].sort(() => Math.random() - .5); busy = 0; next() };
      el.style.setProperty('--mk', `url(${new URL(`img/c-${ST}.webp`, document.baseURI)})`);
      const hit = b => { if (busy || b.classList.contains('on')) return; if (+b.dataset.i !== cur) return nope(s); b.classList.add('on'); b.classList.remove('hit'); if (left.length) setTimeout(next, 350); else { busy = 1; cur = -1; const r = el.getBoundingClientRect(); if (el.dataset.mine) fx.boom(r.left + r.width / 2, r.top + r.height * .6, KSN[k], .9); setTimeout(reset, 2600) } };
      c.forEach(b => b.onclick = () => hit(b)); reset(); const f = () => busy || hit(c[cur]); f.rest = 2300; return f
    },
    parcel(el) {
      const L = [...el.querySelectorAll('.ly')], T = [...el.querySelectorAll('.tk')], g = el.querySelector('.gf'), z = el.querySelector('.prz'), b = el.querySelector('.hint'); let n = 0, tm = 0;
      const down = () => T.forEach(t => t.classList.remove('show'));
      const open = () => {
        down(); clearTimeout(tm);
        if (n === 3) { n = 0; L.forEach((l, i) => { l.style.visibility = ''; an(l, [{ transform: 'scale(.3)', opacity: 0 }, { transform: `scale(calc(var(--s)*1.08))`, opacity: 1, offset: .7 }, { transform: 'scale(var(--s))' }], 520, { delay: i * 60, fill: 'backwards' }) }); b.textContent = 'לפתוח שכבה'; return }
        const l = L[n], svg = l.querySelector('svg');
        if (!still) [['polygon(0 0,50% 0,46% 14%,54% 28%,47% 42%,54% 56%,46% 70%,53% 84%,48% 100%,0 100%)', -1], ['polygon(50% 0,100% 0,100% 100%,48% 100%,53% 84%,46% 70%,54% 56%,47% 42%,54% 28%,46% 14%)', 1]].forEach(([p, s]) => { const h = document.createElement('span'); h.className = 'hf'; h.style.clipPath = p; h.append(svg.cloneNode(true)); g.append(h); h.animate([{ transform: 'scale(var(--s))', opacity: 1 }, { transform: `translate(${s * 34}%,-16%) rotate(${s * 24}deg)`, opacity: 1, offset: .45 }, { transform: `translate(${s * 78}%,70%) rotate(${s * 74}deg)`, opacity: 0 }], { duration: 900, easing: 'cubic-bezier(.2,.6,.5,1)' }).onfinish = () => h.remove(); h.style.setProperty('--s', getComputedStyle(l).getPropertyValue('--s')) });
        l.style.visibility = 'hidden'; const t = T[n]; t.classList.add('show'); n++; jelly(g); fx.poof(...mid(g), 14, [WRAP[el.dataset.k][n - 1][0], WRAP[el.dataset.k][n - 1][1], '#FFC93C']);
        tm = setTimeout(() => { down(); if (n === 3) { an(z, [{ transform: 'none' }, { transform: 'translateY(-30%) scale(1.1) rotate(-8deg)', offset: .4 }, { transform: 'none' }], 800); fx.poof(...mid(z), 24) } }, 2300); b.textContent = n === 3 ? 'לעטוף שוב' : 'לפתוח שכבה'
      };
      b.onclick = g.onclick = open; T.forEach(t => t.onclick = () => t.classList.toggle('show')); return open
    },
    hunt(el, k) {
      const C = [...el.querySelectorAll('.cu')], z = el.querySelector('.chs'), b = el.querySelector('.hint'); let n = 0;
      const go = () => { C.forEach(c => c.classList.remove('show')); if (n < 3) { C[n].classList.add('show'); n++; b.textContent = n < 3 ? 'לרמז הבא' : 'לפתוח את האוצר'; return } n = 0; b.textContent = 'לפתוח רמז'; move(z, 'hop'); const [x, y] = mid(z); fx.spout(x, y - 10, 34, ['#FFC93C', '#FFE48A', '#F3A81C']); setTimeout(() => fx.poof(x, y - 40, 20, ['#FFC93C', '#fff']), 260) };
      b.onclick = go; C.forEach((c, i) => c.onclick = () => { if (c.classList.contains('show')) return go(); n = i; go() }); z.onclick = () => { n = 3; go() };
      return async () => { go(); await wait(2400); if (!el.dataset.mine) C.forEach(c => c.classList.remove('show')) }
    },
    cake(el, k) {
      const c = el.querySelector('.cz'), F = [...el.querySelectorAll('.fm')], b = el.querySelector('.hint'); let lx = 0, lt = 0, busy = 0;
      const lit = v => { el.classList.toggle('out', !v); b.textContent = v ? 'לכבות את הנרות' : 'להדליק שוב' };
      const blow = async () => {
        if (busy) return; if (el.classList.contains('out')) return lit(true); busy = 1; el.classList.add('dark'); await wait(still ? 0 : 650); lit(false);
        F.forEach((f, i) => { if (still) return; for (let j = 0; j < 3; j++) { const s = document.createElement('i'); s.className = 'smk'; f.append(s); s.animate([{ transform: 'translate(-50%,0) scale(.3)', opacity: .8 }, { transform: `translate(calc(-50% + ${(Math.random() - .5) * 34}px),-80px) scale(2.2)`, opacity: 0 }], { duration: 1100 + j * 250, delay: Math.abs(i - 3) * 50 + j * 90, fill: 'both' }).onfinish = () => s.remove() } });
        await wait(still ? 0 : 380); el.classList.remove('dark'); const r = c.getBoundingClientRect(); fx.boom(r.left + r.width / 2, r.top + r.height * .35, KSN[k], .8); await wait(500); busy = 0
      };
      b.onclick = c.onclick = blow; c.onpointermove = e => { const dt = e.timeStamp - lt, v = dt > 0 && dt < 90 ? (e.clientX - lx) / dt : 0; lx = e.clientX; lt = e.timeStamp; if (!still) c.style.setProperty('--lean', clamp(-50, v * 26, 50) + 'deg') }; c.onpointerleave = () => c.style.setProperty('--lean', '0deg');
      /* משב רוח קטן עובר בלהבות, וניצוצות מעל העוגה */
      return async () => { if (el.classList.contains('out')) return lit(true); for (const a of [-34, 30, -18, 10, 0]) { c.style.setProperty('--lean', a + 'deg'); await wait(330) } const r = c.getBoundingClientRect(); fx.poof(r.left + r.width / 2, r.top + r.height * .12, 12, ['#FFC93C', '#FFE48A', '#fff']) }
    },
    solar(el) {
      const P = [...el.querySelectorAll('.pl')], b = el.querySelector('.hint'); let next = 8;
      const spot = [[14, 30], [30, 16], [47, 30], [22, 52], [42, 56], [60, 14], [62, 62], [66, 38]];
      const home = p => { p.style.translate = ''; p.classList.remove('mix') };
      b.onclick = () => { if (next < 8) { P.forEach((p, i) => setTimeout(() => home(p), still ? 0 : i * 110)); next = 8; b.textContent = 'לערבב את הכוכבים'; return } const s = [...spot].sort(() => Math.random() - .5); P.forEach((p, i) => { p.classList.add('mix'); p.style.translate = `${(s[i][0] - ORB[i][0]).toFixed(1)}cqw ${(s[i][1] - ORB[i][1]).toFixed(1)}cqw` }); next = 0; b.textContent = 'מי הכי קרוב לשמש?' };
      P.forEach((p, i) => p.onclick = () => { const m = p.querySelector('img'); if (next === 8) return jelly(m); if (i !== next) return nope(p); home(p); next++; setTimeout(() => fx.poof(...mid(p), 10), still ? 0 : 420); b.textContent = next < 8 ? 'ומי אחריו?' : 'לערבב את הכוכבים'; if (next === 8) setTimeout(() => { const r = el.getBoundingClientRect(); fx.boom(r.left + r.width / 2, r.top + r.height / 2, 'spa', .8) }, 700) });
      return () => P.forEach((p, i) => an(p.querySelector('img'), [{ transform: 'none' }, { transform: 'scale(1.35)' }, { transform: 'none' }], 520, { delay: i * 130 }))
    },
    quiz(el) {
      const q = el.querySelector('.qz'), t = q.firstChild, a = q.lastChild; let n = 0;
      const show = () => { const [h, A, ok] = QZ[n]; t.textContent = h; a.innerHTML = A.map(x => `<button type="button">${x}</button>`).join(''); [...a.children].forEach((b, i) => b.onclick = () => { if (a.dataset.w) return; if (i !== ok) { b.classList.add('no'); b.setAttribute('aria-label', A[i] + ', לא נכון'); return nope(b) } b.classList.add('yes'); a.dataset.w = 1; $('live').textContent = 'נכון!'; fx.poof(...mid(b), 24); move(el.querySelector('.q1'), 'hop'); setTimeout(() => { delete a.dataset.w; n = (n + 1) % QZ.length; an(q, [{ opacity: 1 }, { opacity: 0 }], 180).finished.then(() => { show(); an(q, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], 320) }) }, 1300) }) }; show(); let u = 0; return () => { const e = el.querySelector(u++ % 2 ? '.q2' : '.q1'); move(e, u % 2 ? 'hop' : 'shake') }
    },
    target(el) {
      const BAG = '<svg viewBox="0 0 60 60"><path d="M9 14c12 5 30 5 42 0 6 12 6 24 0 36-12-5-30-5-42 0-6-12-6-24 0-36z" fill="#EF5A8C" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M16 21c9 3 19 3 28 0M16 43c9-3 19-3 28 0" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/><g fill="#FFC93C"><circle cx="24" cy="31" r="3"/><circle cx="32" cy="35" r="3"/><circle cx="36" cy="28" r="3"/></g></svg>';
      const toss = (x, y, tg) => { const r = el.getBoundingClientRect(), b = document.createElement('span'); b.className = 'toss'; b.innerHTML = BAG; b.style.left = x + 'px'; b.style.top = y + 'px'; el.append(b); if (still) { setTimeout(() => b.remove(), 900); return }
        const sx = r.width / 2 - x, sy = r.height * 1.1 - y, K = []; for (let i = 0; i <= 12; i++) { const u = i / 12; K.push({ transform: `translate(${sx * (1 - u)}px,${sy * (1 - u) - Math.sin(u * 3.1416) * r.height * .3}px) rotate(${-540 * (1 - u)}deg) scale(${2.3 - 1.3 * u})` }) }
        b.animate(K, { duration: 560, easing: 'linear' }).onfinish = () => { b.animate([{ transform: 'scale(1.35,.7)' }, { transform: 'scale(.9,1.1)' }, { transform: 'none' }], 260); if (tg) { jelly(tg); say2(tg, tg.dataset.t); fx.poof(r.left + x, r.top + y, 16) } b.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${r.height}px) rotate(80deg)`, opacity: 1 }], { duration: 620, delay: tg ? 900 : 90, easing: 'ease-in', fill: 'forwards' }).onfinish = () => b.remove() } };
      el.addEventListener('click', e => { const t = e.target.closest('.tg'), r = el.getBoundingClientRect(); if (t && !e.detail) { const q = t.getBoundingClientRect(); return toss(q.left + q.width / 2 - r.left, q.top + q.height / 2 - r.top, t) } toss(e.clientX - r.left, e.clientY - r.top, t) });
      let u = 3; return () => { const t = el.querySelectorAll('.tg')[u % 5]; u += 2; const  q = t.getBoundingClientRect(), r = el.getBoundingClientRect(); toss(q.left + q.width * .5 - r.left, q.top + q.height * .55 - r.top, t) }
    },
    truth(el) {
      const B = [...el.querySelectorAll('.td')], n = { t: 0, d: 0 };
      const flip = async b => { const c = b.dataset.c; if (b.classList.contains('on')) { b.classList.remove('on'); await wait(still ? 0 : 380); n[c] = (n[c] + 1) % 4; b.querySelector('i img').src = `${I}paj-${c}${n[c]}.webp`; return } B.forEach(x => x !== b && x.classList.contains('on') && flip(x)); b.classList.add('on') };
      B.forEach(b => b.onclick = () => flip(b)); let u = 0; return async () => { const b = B[++u % 2]; if (!b.classList.contains('on')) flip(b); await wait(2600); if (!el.dataset.mine && b.classList.contains('on')) flip(b) }
    },
    mask(el) {
      const b = el.querySelector('.hint'), t = el.querySelector('.tdy'), go = () => { const v = el.classList.toggle('zzz'); b.textContent = v ? 'בוקר טוב, דובי' : 'לילה טוב, דובי'; jelly(t) }; b.onclick = t.onclick = go; return async () => { go(); await wait(4200); if (!el.dataset.mine) go() }
    }
  };

  return {
    html(s, k) { const t = s.split('+'); return photo[t[0]] ? `<div class="stage sc sc-ph n${t.length}">${t.map(ph).join('')}</div>` : `<div class="stage sc sc-${s}" data-sc="${s}" data-k="${k}">${H[s](k)}</div>` },
    /* כל סצנה מתעוררת כשמתקרבים אליה. כשהיא באמצע המסך היא מדגימה את עצמה שוב ושוב, עם הפסקה,
       עד שנוגעים בה. כשיוצאים וחוזרים היא מתחילה מחדש */
    wire(root) {
      const run = async el => {
        if (el._run) return; el._run = 1; await wait(1700);
        while (el._vis && el.isConnected && !el.dataset.mine) { if (!still && !document.hidden && !document.querySelector('dialog[open]')) await el._demo(); await wait(el._demo.rest || 4200) }
        el._run = 0
      };
      const show = new IntersectionObserver(L => L.forEach(e => { const el = e.target; el._vis = e.isIntersecting; if (el._vis) { delete el.dataset.mine; run(el) } }), { rootMargin: '-12% 0px -16% 0px', threshold: .6 });
      const near = new IntersectionObserver(L => L.forEach(e => { if (!e.isIntersecting) return; near.unobserve(e.target); const el = e.target; el._demo = W[el.dataset.sc](el, el.dataset.k); ['pointerdown', 'keydown'].forEach(n => el.addEventListener(n, () => el.dataset.mine = 1)); if (el._demo) show.observe(el) }), { rootMargin: '500px 0px' });
      const life = new IntersectionObserver(L => L.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '80px' });
      root.querySelectorAll('.sc').forEach(e => { life.observe(e); if (e.dataset.sc) near.observe(e) })
    }
  }
})();
