/* ארבעת השלבים של הבינגו, בקטן ליד הכותרת: קו סגול דק, מילוי לילך וצהוב, ורק הדמות בצבע מלא.
   הדמות עוברת את כל הדרך: יוצאת מהמדפסת, נגזרת, נשלפת מהקערה ומסומנת בכרטיס. בכל סיבוב דמות אחרת.
   בלי תנועה (still) רואים את ארבעת הציורים במצב הסופי */
const steps = (() => {
  const CAST = ['pir1', 'ani0', 'fai1', 'spa1', 'coo0', 'mon0', 'haw3'];
  const L1 = '#5B2A86', LI = '#E6DAF5', PA = '#F6F1FC', YE = '#FFC93C';
  const pic = (x, y, s) => `<image class="n" x="${x}" y="${y}" width="${s}" height="${s}"/>`;

  const printer = `<defs><clipPath id="stc"><rect x="0" y="55" width="96" height="60"/></clipPath></defs>
<g class="shk"><path d="M31 32V11h26l8 8v13" fill="#fff"/><path d="M57 11v8h8" fill="${LI}"/><path d="M38 20h11M38 26h19" stroke-width="2" opacity=".45"/>
<rect x="13" y="32" width="70" height="35" rx="8" fill="${LI}"/><path d="M14.2 45V40q0-6.8 6.8-6.8h54q6.8 0 6.8 6.8v5z" fill="${PA}" stroke="none"/><path d="M22 40h9" stroke-width="2.4"/><circle class="led" cx="73" cy="40" r="2.7" fill="${YE}" stroke="none"/><path d="M25 55h46" stroke-width="4.6"/></g>
<g clip-path="url(#stc)"><g class="sheet"><rect x="31" y="51" width="34" height="38" rx="2.5" fill="#fff"/>${pic(35, 58.5, 26)}</g></g>`;

  const loop = 'M57 60C55 67 52 69 50 72', ring = '<ellipse cx="46" cy="79.5" rx="6.2" ry="8" transform="rotate(26 46 79.5)"';
  const half = c => `<g class="${c}"><path d="M54 63L55.4 31Q55.8 25 59 22.500L60 60Z" fill="#fff"/><g fill="none"><path d="${loop}" stroke-width="7.4"/>${ring} stroke-width="8.600"/><g stroke="${YE}"><path d="${loop}" stroke-width="2.800"/>${ring} stroke-width="4"/></g></g></g>`;
  const cut = `<g class="pr"><path d="M57 9h25q3 0 3 3v43q0 3-3 3H57" fill="#fff"/><path d="M66 21h11M66 28h8" stroke-width="2" opacity=".45"/></g><g class="pl"><path d="M57 9H14q-3 0-3 3v43q0 3 3 3h43z" fill="#fff"/>${pic(17, 15.5, 36)}</g>
<path class="dash" d="M57 10v47" stroke-width="2" stroke-dasharray="3.600 4"/><g class="sc"><g transform="matrix(-1 0 0 1 114 0)">${half('sb')}</g>${half('sa')}<circle cx="57" cy="60" r="1.900" fill="${L1}" stroke="none"/></g>`;

  const slip = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 9}" y="${y - 10}" width="18" height="22" rx="2.500" fill="#fff"/><path d="M${x - 4} ${y - 4}h8" stroke-width="2" opacity=".45"/></g>`;
  const bowl = `<g class="bwl"><ellipse cx="48" cy="55" rx="35" ry="7.500" fill="${LI}"/>${slip(28, 49, -20)}${slip(69, 49, 17)}</g>
<g class="up"><g class="flp"><rect x="30" y="5" width="36" height="38" rx="3.500" fill="#fff"/><g class="bak"><rect x="34" y="9" width="28" height="30" rx="2" fill="${LI}" stroke="none"/><path d="M43.500 20.500q.4-4.500 4.700-4.500 4.500.1 4.500 4 0 2.600-2.600 4-2 1.200-2 3.200M48 32.200v.1" fill="none" stroke-width="3"/></g><g class="frt">${pic(33.5, 9.5, 29)}</g></g></g>
<g class="bwl"><path d="M38 86h20l2.500 4.500h-25z" fill="${YE}"/><path d="M13 55C13 75 29 87 48 87S83 75 83 55A35 7.500 0 0 1 13 55Z" fill="${YE}"/><path d="M20 66q4 9.500 13 14" fill="none" stroke="#fff" stroke-width="2.600" opacity=".8"/></g>`;

  const ST = 'M0-9.500L2.800-3.500 9.300-2.800 4.500 1.700 5.800 8.200 0 5-5.800 8.200-4.500 1.700-9.300-2.800-2.800-3.500Z';
  const star = (x, y, r, c = '') => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="${c}"><path d="${ST}" fill="${YE}" stroke-width="2.200"/></g></g>`;
  const bits = [[-30, -22, YE], [-16, -38, '#8E4EC6'], [6, -40, YE], [24, -26, '#B79ADB'], [30, -2, YE], [20, 18, '#8E4EC6']];
  const mark = `<g class="crd"><g transform="rotate(-4 48 48)"><rect x="16" y="7" width="64" height="82" rx="6" fill="#fff"/><path d="M33 17h30" stroke-width="4"/><g fill="${LI}" stroke="none"><rect x="22.500" y="26" width="24" height="26" rx="4"/><rect x="49.500" y="26" width="24" height="26" rx="4"/><rect x="22.500" y="56" width="24" height="26" rx="4"/></g><rect x="50.500" y="57" width="22" height="24" rx="3.500" fill="#fff" stroke-width="2"/><g class="hit">${pic(51.5, 59, 20)}</g>${star(34.5, 39, -8)}${star(61.5, 39, 10)}${star(34.5, 69, 6)}${star(74, 57, 12, 'last')}</g></g>
<g class="bts" stroke="none">${bits.map(([x, y, c], i) => `<g style="--x:${x}px;--y:${y}px" transform="translate(73 56)"><circle class="bt" r="${i % 2 ? 1.7 : 2.4}" fill="${c}"/></g>`).join('')}</g>`;

  const TXT = ['מדפיסים', 'גוזרים', 'שולפים', 'מסמנים'], SAY = ['בזזז, בזזז!', "צ'יק צ'ק!", 'מי יצא?', 'בינגו!'], MS = [1700, 1900, 1900, 1500], sleep = t => new Promise(r => setTimeout(r, t));

  return ol => {
    ol.innerHTML = [printer, cut, bowl, mark].map((s, i) => `<li class="s${i}" data-step="${i}"><svg class="ic" viewBox="0 0 96 96" aria-hidden="true" fill="none" stroke="${L1}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">${s}</svg><h3>${TXT[i]}</h3></li>`).join('');
    const L = [...ol.children]; let turn = -1, seen = false, busy = false, fl = null;
    const href = k => `img/c-${k}.webp`, ready = {};
    const load = k => ready[k] || (ready[k] = new Promise(r => { const m = new Image; m.onload = m.onerror = r; m.src = href(k) }));
    const dress = k => ol.querySelectorAll('.n').forEach(n => n.setAttribute('href', href(k)));
    const rest = () => { L.forEach(l => l.classList.remove('wait', 'go', 'gone')); fl?.remove(); fl = null };
    const ok = () => seen && !still && !document.hidden;
    const play = i => { const l = L[i]; l.classList.remove('wait', 'go', 'gone'); void l.offsetWidth; l.classList.add('go') };
    // הפתק עף מהציור הזה לציור הבא
    const SRC = ['.s0 .n', '.s1 .n', '.s2 .n'], DST = ['.s1 .n', '.s2 .bwl', '.s3 .n'];
    const fly = async (i, k) => { const o = ol.getBoundingClientRect(), a = ol.querySelector(SRC[i]).getBoundingClientRect(), b = ol.querySelector(DST[i]).getBoundingClientRect(); if (!a.width) return; fl = document.createElement('span'); fl.className = 'flyn'; fl.setAttribute('aria-hidden', 'true'); fl.style.cssText = `background-image:url(${href(k)});left:${a.left - o.left}px;top:${a.top - o.top}px;width:${a.width}px;height:${a.width}px`; ol.append(fl);
      const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = (i === 1 ? b.top + 4 : b.top + b.height / 2) - a.top - a.width / 2, s = i === 1 ? .5 : b.width / a.width; if (i) L[i].classList.add('gone');
      await fl.animate([{ transform: 'none', easing: 'cubic-bezier(.3,0,.6,1)' }, { transform: `translate(${dx * .5}px,${Math.min(dy, 0) - a.width * .9}px) rotate(-190deg) scale(1.15)`, offset: .5, easing: 'cubic-bezier(.4,0,.8,.6)' }, { transform: `translate(${dx}px,${dy}px) rotate(-360deg) scale(${s})` }], { duration: 640, fill: 'forwards' }).finished.catch(() => { }); fl?.remove(); fl = null; L[i].classList.remove('gone') };
    const run = async () => { if (busy || !ok()) return; busy = true;
      loop: while (ok()) { turn = (turn + 1) % CAST.length; const k = CAST[turn]; await load(k); if (!ok()) break;
        ol.querySelectorAll('.n').forEach(n => n.animate([{ opacity: 1 }, { opacity: 0 }], 200)); await sleep(180); if (!ok()) break; dress(k); load(CAST[(turn + 1) % CAST.length]); L.forEach(l => { l.classList.remove('go', 'gone'); l.classList.add('wait') }); await sleep(600);
        for (let i = 0; i < 4; i++) { if (!ok()) break loop; play(i); await sleep(MS[i]); if (!ok()) break loop; if (i < 3) await fly(i, k) }
        for (let j = 0; j < 12 && ok(); j++) await sleep(250) }
      rest(); busy = false; if (ok()) run() };
    dress(CAST[0]);
    new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (seen) setTimeout(run, 900) }, { threshold: .3 }).observe(ol);
    document.addEventListener('visibilitychange', () => run());
    document.addEventListener('click', e => { if (e.target.closest('[data-mo]')) return setTimeout(() => still ? rest() : run()); const l = e.target.closest('[data-step]'); if (!l || still) return; const i = +l.dataset.step, c = l.querySelector('.ic'), r = c.getBoundingClientRect(); play(i); say2(c, SAY[i]); fx.poof(r.left + r.width / 2, r.top + r.height / 2, 8, ['#FFC93C', '#8E4EC6']) });
    ol.addEventListener('pointerover', e => { if (e.pointerType === 'touch' || still) return; const l = e.target.closest('[data-step]'); if (l && !l.contains(e.relatedTarget) && !l.classList.contains('wait') && !l.querySelector('svg').getAnimations({ subtree: true }).length) play(+l.dataset.step) });
  }
})();
