/* הסיפור של הפתיחה: מדפיסים, גוזרים, שולפים, מסמנים.
   בחירת נושא: הדמות קופצת מהעיגול אל המדפסת, הדף הקודם נושר, וכל תחנה מתחלפת בתורה. שום דבר לא מתחלף בבת אחת.
   בלי תנועה (still) רואים את ארבע התחנות במצב הסופי */
const steps = (() => {
  // הדמות הראשית קודם, ואחריה החמש שמלוות אותה בכרטיס
  const CAST = { pir: [17, 5, 23, 26, 9, 3], fai: [17, 1, 2, 14, 21, 4], ani: [17, 10, 21, 5, 3, 13], mon: [2, 6, 13, 29, 21, 4], spa: [27, 1, 4, 13, 16, 2], coo: [2, 7, 18, 10, 24, 8], swe: [0, 16, 3, 11, 21, 23], haw: [16, 1, 10, 19, 9, 3], spo: [4, 1, 7, 10, 26, 16], pjb: [20, 0, 13, 17, 28, 7] }, KEYS = Object.keys(CAST);
  const pic = (n, x, y, s) => `${n ? '' : `<rect class="bx" x="${x}" y="${y}" width="${s}" height="${s}" fill="none"/>`}<svg class="n" data-n="${n}" x="${x}" y="${y}" width="${s}" height="${s}"><image width="1400" height="1680"/></svg>`;
  const slip = (n, x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * .13}" fill="#fff"/>${pic(n, x, y, s)}`;
  const out = (d, w = 9) => `<g fill="#fff" stroke="#fff" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2A1840"/><circle cx="${x + r * .35}" cy="${y - r * .38}" r="${r * .36}" fill="#fff"/>`;

  /* 1: המדפסת. מגש הנייר מציץ מאחור, והדף יוצא מהחריץ */
  const body = '<rect x="15" y="32" width="90" height="46" rx="14"/>', tray = '<path d="M37 40V17q0-5 5-5h36q5 0 5 5v23z"/>';
  const printer = `<defs><clipPath id="stc"><rect x="-90" y="69.5" width="300" height="420"/></clipPath><clipPath id="sty"><rect x="20" y="-40" width="80" height="76"/></clipPath><linearGradient id="stp" x2="0" y2="1"><stop stop-color="#A56BD8"/><stop offset="1" stop-color="#6A34A0"/></linearGradient></defs>
<g class="shk"><g class="glp">${out(body)}<g clip-path="url(#sty)"><g class="fd">${out(tray)}<g fill="#E6DAF5">${tray}</g><image href="img/logo.svg" x="40" y="16.500" width="40" height="12.700"/></g></g><g fill="url(#stp)">${body}</g><rect x="20" y="36" width="80" height="6" rx="3" fill="#fff" opacity=".28"/>
${eye(47, 53, 4.4)}${eye(73, 53, 4.4)}<path d="M55.500 55q4.500 5 9 0" fill="none" stroke="#2A1840" stroke-width="2.6" stroke-linecap="round"/><circle class="led" cx="93" cy="52" r="4.6" fill="#FFC93C"/><rect x="25" y="65" width="70" height="9" rx="4.5" fill="#2A1840"/></g></g>
<g clip-path="url(#stc)"><g class="shx"><g class="sheet"><rect x="24" y="66" width="72" height="102" rx="1.500" fill="#fff"/><image class="pgi" x="24" y="66" width="72" height="101.700"/><rect x="24" y="66" width="72" height="4.500" fill="#2A1840" opacity=".16"/><rect class="bx pgx" width="10.400" height="10.400" fill="none"/></g></g></g>`;

  /* 2: המספריים. שני להבי מתכת עם שיפוע, בורג, וידיות עגולות עם חור אמיתי */
  const blade = '<path d="M56.200 79L54.600 38Q54.900 21 61.800 12.500Q64.600 40 65.600 77Q61 83 56.200 79Z"/>', shank = '<path d="M57 73Q62 80 57.500 86L52.500 93" fill="none"/>', ring = '<ellipse cx="45.500" cy="102.500" rx="9.400" ry="12.200" transform="rotate(30 45.500 102.500)" fill="none"/>';
  const half = m => { const t = d => `<g ${m ? 'transform="matrix(-1 0 0 1 120 0)"' : ''}><g class="${m ? 'sb' : 'sa'}">${d}</g></g>`;
    return [t(`<g stroke="#fff" stroke-linejoin="round" stroke-linecap="round"><g fill="#fff" stroke-width="7">${blade}</g><g stroke-width="15">${shank}</g><g stroke-width="13.500">${ring}</g></g>`),
      t(`<g fill="url(#stm${m})">${blade}</g><path d="M57.400 74L56.600 40Q57 27 60.600 19" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" opacity=".9"/><g stroke="url(#sth)" stroke-linecap="round"><g stroke-width="8.200">${shank}</g><g stroke-width="7">${ring}</g></g><path d="M37.200 101q1.200-7.500 7-10.600" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"/>`)] };
  const h1 = half(0), h2 = half(1);
  const cut = `<defs><linearGradient id="stm0" x2="1" y2="0"><stop stop-color="#F7F4FB"/><stop offset=".55" stop-color="#CFC4E0"/><stop offset="1" stop-color="#9F90BB"/></linearGradient><linearGradient id="stm1" x2="1" y2="0"><stop stop-color="#fff"/><stop offset=".6" stop-color="#E2DAEE"/><stop offset="1" stop-color="#B7AACE"/></linearGradient><linearGradient id="sth" gradientUnits="userSpaceOnUse" x1="40" y1="78" x2="56" y2="114"><stop stop-color="#FFD866"/><stop offset="1" stop-color="#F3A41B"/></linearGradient></defs>
<g class="cx"><g class="pr"><path d="M60 3h47q2 0 2 2v53q0 2-2 2H60z" fill="#fff"/>${pic(1, 63, 9, 43)}</g><g class="pl"><path d="M60 3H13q-2 0-2 2v53q0 2 2 2h47z" fill="#fff"/>${pic(0, 14, 9, 43)}</g><path class="dash" d="M60 5v54" stroke="#8E4EC6" stroke-width="1.800" stroke-dasharray="4.500 4"/></g>
<g class="sc">${h1[0]}${h2[0]}${h1[1]}${h2[1]}<circle cx="60" cy="77" r="4.200" fill="#5B2A86"/><circle cx="58.900" cy="75.900" r="1.300" fill="#C9A6EC"/></g>`;

  /* 3: הקערה. רואים לתוכה, והפתקים ערומים בפנים */
  const RIM = 'cx="60" cy="67" rx="50" ry="13"', pot = '<path d="M10 67C11 93 27 107 43 110.500Q42 116 37 117.500H83Q78 116 77 110.500C93 107 109 93 110 67Z"/>';
  const dots = [[21, 82], [99, 82], [30, 97], [90, 97]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="${3.900 - Math.abs(x - 60) * .028}" ry="3.900"/>`).join('');
  const bowl = `<defs><linearGradient id="stb" x2="1" y2="0"><stop stop-color="#F0A01C"/><stop offset=".32" stop-color="#FFDD78"/><stop offset=".62" stop-color="#FFC93C"/><stop offset="1" stop-color="#E8940F"/></linearGradient><clipPath id="stq"><path d="M-40-60H160V67H110A50 13 0 0 1 10 67H-40Z"/></clipPath></defs>
<g class="bwl"><g fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round">${pot}<ellipse ${RIM}/></g><ellipse ${RIM} fill="#A8620A"/></g>
<g clip-path="url(#stq)"><g class="bk"><g transform="rotate(-24 27 58)">${slip(3, 15, 44, 27)}</g><g transform="rotate(22 94 58)">${slip(4, 79, 44, 27)}</g><g transform="rotate(9 47 56)">${slip(2, 33, 42, 28)}</g><g transform="rotate(-10 74 57)">${slip(1, 59, 43, 28)}</g><g transform="rotate(4 60 68)">${slip(5, 46, 55, 28)}</g></g>
<g class="up"><g class="flp"><g class="bak"><rect x="35" y="-2" width="50" height="50" rx="7" fill="#fff"/><rect x="39" y="2" width="42" height="42" rx="5" fill="#8E4EC6"/><text x="60" y="34" text-anchor="middle" font-size="32" font-weight="700" fill="#fff" font-family="Fredoka">?</text></g><g class="frt"><rect x="33.500" y="-3.500" width="53" height="53" rx="8" fill="#fff"/>${pic(0, 36, -1, 48)}</g></g></g></g>
<g class="bwl"><path d="M10 67C11 93 27 107 43 110.500Q42 116 37 117.500H83Q78 116 77 110.500C93 107 109 93 110 67A50 13 0 0 1 10 67Z" fill="url(#stb)"/><g fill="#fff" opacity=".92">${dots}</g><image href="img/logo.svg" x="32" y="84.500" width="56" height="17.700"/><path d="M10 67A50 13 0 0 0 110 67" fill="none" stroke="#FFF1C4" stroke-width="5" stroke-linecap="round"/><path d="M18 80q3.500 13 14 20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/></g>`;

  /* 4: כרטיס הבינגו, כמו במשחק שבאתר: שישה ריבועים, מסגרת כחולה והשם של האתר */
  const STAR = '<path d="M52 10L63.8 36.3 92 39.2 71 58.4 77 86.5 52 72.2 27 86.5 33 58.4 12 39.2 40.2 36.3Z" fill="#fff" stroke="#fff" stroke-width="20" stroke-linejoin="round"/><path d="M52 10L63.8 36.3 92 39.2 71 58.4 77 86.5 52 72.2 27 86.5 33 58.4 12 39.2 40.2 36.3Z" fill="#FFC93C" stroke="#FFC93C" stroke-width="8" stroke-linejoin="round"/><g fill="#2A1840"><circle cx="42" cy="52" r="5"/><circle cx="62" cy="52" r="5"/></g><path d="M40 63q12 13 24 0" fill="none" stroke="#2A1840" stroke-width="5" stroke-linecap="round"/>';
  const star = (x, y, c, r, i) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.215)"><g class="slp ${c}" style="--i:${i}"><g transform="translate(-52 -52)">${STAR}</g></g></g>`;
  // [הציור, עמודה, שורה]. הפתק שנשלף הוא האמצעי למטה, והוא מסומן אחרון
  const CELL = [[1, 2, 0], [2, 1, 0], [3, 0, 0], [4, 2, 1], [0, 1, 1], [5, 0, 1]], X = c => 15 + c * 53, Y = r => 15 + r * 53;
  const bits = [[-64, -34, '#FFC93C'], [-40, -66, '#fff'], [-10, -78, '#E6DAF5'], [30, -70, '#FFC93C'], [60, -40, '#fff'], [70, 0, '#E6DAF5'], [48, 34, '#FFC93C'], [-68, 8, '#fff']];
  const mark = `<g class="crf"><g class="crd"><rect x="1" y="1" width="182" height="142" rx="15" fill="#2F6FD0"/><rect x="9" y="9" width="166" height="126" rx="9" fill="#fff"/>${CELL.map(([n, c, r]) => `<g class="${n ? '' : 'hit'}">${pic(n, X(c), Y(r), 48)}</g>`).join('')}<text x="15" y="130.500" font-size="8" font-weight="600" fill="#2A1840" font-family="Fredoka">PartyTOOT.co.il ©</text>${CELL.map(([n, c, r], i) => star(X(c) + 7, Y(r) + 7, n ? 'mk' : 'last', [-14, 11, -9, 12, -12, 9][i], i)).join('')}</g></g>
<g class="bts">${bits.map(([x, y, c], i) => `<g style="--x:${x}px;--y:${y}px" transform="translate(92 92)"><rect class="bt" x="-4" y="-3" width="${i % 2 ? 9 : 7}" height="7" rx="${i % 2 ? 1.5 : 3.500}" fill="${c}"/></g>`).join('')}</g>`;

  const TXT = ['מדפיסים', 'גוזרים', 'שולפים', 'מסמנים'], SAY = ['בזזז, בזזז!', "צ'יק צ'ק!", 'מי יצא?', 'בינגו!'], BOX = ['0 0 120 176', '0 0 120 120', '0 0 120 120', '0 0 184 144'], MS = [1700, 1900, 1900, 1500], sleep = t => new Promise(r => setTimeout(r, t));

  return (ol, circle, onTheme) => {
    ol.innerHTML = TXT.map((h, i) => `<li class="s${i}" data-step="${i}"><span class="pad"><svg viewBox="${BOX[i]}" aria-hidden="true">${[printer, cut, bowl, mark][i]}</svg></span><h3>${h}</h3></li>`).join('');
    const L = [...ol.children], q = s => ol.querySelector(s), href = k => `img/f-${k}.webp`, ready = {};
    let k = KEYS[0], shown = null, seen = false, job = 0, busy = null, pinned = false, fl = null, jp = null;
    const load = k => ready[k] || (ready[k] = Promise.all([href(k), `img/${k}-bingo.jpg`].map(u => { const m = new Image; m.src = u; return m.decode().catch(() => 0) })));
    // מלביש נושא על תחנה אחת בלבד, ותמיד כשהיא מחוץ לעין
    const dress = (i, k) => { L[i].querySelectorAll('.n').forEach(s => { const n = CAST[k][s.dataset.n]; s.setAttribute('viewBox', `${n % 5 * 280} ${Math.floor(n / 5) * 280} 280 280`); s.firstChild.setAttribute('href', href(k)) });
      if (!i) { const n = CAST[k][0], b = q('.pgx'); q('.pgi').setAttribute('href', `img/${k}-bingo.jpg`); b.setAttribute('x', 24 + 72 * (.029 + .19 * (n % 5))); b.setAttribute('y', 66 + 101.7 * (.142 + .137 * Math.floor(n / 5))) } };
    const clear = () => { fl?.remove(); jp?.remove(); fl = jp = null };
    const rest = () => { L.forEach(l => l.classList.remove('wait', 'go', 'gone', 'on')); clear() };
    const ok = () => seen && !still && !document.hidden;
    const play = (i, again) => { const l = L[i]; l.classList.remove('wait', 'go'); if (!again) l.classList.remove('gone'); void l.offsetWidth; l.classList.add('go') };
    const an = (s, f, d, o = {}) => q(s).animate(f, { duration: d, easing: 'ease-in-out', ...o }), end = a => a.finished.catch(() => 0);
    // לוחצים באמצע? כל תחנה קופאת במקום שהיא נמצאת בו, וממשיכה משם
    const freeze = l => { const E = new Set; l.querySelector('svg').getAnimations({ subtree: true }).forEach(a => { if (a instanceof CSSTransition) return; const e = a.effect.target; try { a.commitStyles(); E.add(e) } catch { } a.cancel() }); return () => { void l.offsetWidth; E.forEach(e => { e.style.transform = e.style.opacity = e.style.clipPath = e.style.fill = '' }) } };
    const toWait = i => { const go = freeze(L[i]), u = q('.up'), left = i === 2 && L[i].classList.contains('gone'); if (left) u.style.transition = 'none'; L[i].classList.remove('go', 'gone'); L[i].classList.add('wait'); go(); if (left) { void u.getBoundingClientRect(); u.style.transition = '' } };

    /* המעבר לנושא אחר */
    const swap = async (n, on) => { const first = shown === null; shown = n; onTheme(n); const jobs = [], out = i => !first && !L[i].classList.contains('wait');
      // הדף שהודפס נושר למטה
      if (out(0)) jobs.push((async () => { const go = freeze(L[0]), x = an('.shx', [{ transform: 'none', opacity: 1 }, { transform: 'translate(1px,9px) rotate(1.5deg)', opacity: 1, offset: .22 }, { transform: 'translate(-12px,96px) rotate(-11deg)', opacity: 0 }], 620, { fill: 'forwards', easing: 'cubic-bezier(.5,0,.8,.5)' }); await end(x); L[0].classList.remove('go', 'gone'); L[0].classList.add('wait'); go(); dress(0, n); x.cancel() })());
      else { dress(0, n) }
      // החיתוך הקודם מתרומם ונעלם, המספריים נפתחים ומחכים
      jobs.push((async () => { if (out(1)) { const a = an('.cx', [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-16px) scale(.86)', opacity: 0 }], 300, { delay: 60, fill: 'forwards', easing: 'ease-in' }); await end(a); toWait(1); a.cancel() } dress(1, n) })());
      // הפתקים צוללים לקערה, ואחרים צפים במקומם
      jobs.push((async () => { if (!first) { await sleep(130); toWait(2); const a = an('.bk', [{ transform: 'none' }, { transform: 'translateY(46px)' }], 380, { fill: 'forwards', easing: 'cubic-bezier(.5,0,.8,.5)' }); await end(a); dress(2, n); a.cancel() } else dress(2, n); await end(an('.bk', [{ transform: 'translateY(46px)' }, { transform: 'translateY(-7px)', offset: .6 }, { transform: 'none' }], 620, { easing: 'ease-out' })) })());
      // הכרטיס מתהפך, ובצד השני הנושא החדש. הכוכבים נדבקים אחד אחרי השני
      jobs.push((async () => { L[3].classList.remove('on'); if (!first) { await sleep(230); const a = an('.crf', [{ transform: 'none' }, { transform: 'translateY(-9px) scaleX(0)' }], 260, { fill: 'forwards', easing: 'ease-in' }); await end(a); toWait(3); dress(3, n); a.cancel() } else dress(3, n); await end(an('.crf', [{ transform: 'translateY(-9px) scaleX(0)' }, { transform: 'scale(1.04)', offset: .7 }, { transform: 'none' }], 420, { easing: 'ease-out' })); L[3].classList.add('on') })());
      // הדמות קופצת מהעיגול אל מגש המדפסת, והמדפסת בולעת
      jobs.push((async () => { await sleep(first ? 150 : 300); if (!on()) return; const c = circle(n), a = c.getBoundingClientRect(), o = ol.getBoundingClientRect(), t = q('.fd').getBoundingClientRect(); if (!a.width) return; clear(); jp = c.cloneNode(); jp.className = 'jmp'; jp.style.cssText = `left:${a.left - o.left}px;top:${a.top - o.top}px;width:${a.width}px;height:${a.height}px`; ol.append(jp); const me = jp;
        const dx = t.left + t.width / 2 - a.left - a.width / 2, dy = t.top + t.height * .1 - a.top - a.height / 2, up = Math.min(dy, 0) - Math.max(34, a.height * .9), s = Math.min(1.7, t.width * .8 / a.width);
        c.animate([{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(.2)', opacity: 0, offset: .55 }, { transform: 'scale(1.12)', opacity: 1, offset: .85 }, { transform: 'none' }], { duration: 1100, easing: 'ease-out' });
        await end(jp.animate([{ transform: 'none', opacity: 1, easing: 'cubic-bezier(.2,.6,.5,1)' }, { transform: `translate(${dx * .55}px,${up}px) rotate(${dx < 0 ? -14 : 14}deg) scale(${(1 + s) / 1.7})`, offset: .55, easing: 'cubic-bezier(.5,0,.8,.5)' }, { transform: `translate(${dx}px,${dy}px) scale(${s * .8})`, opacity: 1, offset: .84, easing: 'ease-in' }, { transform: `translate(${dx}px,${dy + t.height * .55}px) scale(${s * .3})`, opacity: 0 }], { duration: 820, fill: 'forwards' })); me.remove(); if (!on()) return;
        an('.fd', [{ transform: 'none' }, { transform: 'translateY(27px)', offset: .45 }, { transform: 'translateY(27px)', offset: .55 }, { transform: 'none' }], 900, { easing: 'ease-in-out' }); await end(an('.glp', [{ transform: 'none' }, { transform: 'scale(1.07,.88)', offset: .3 }, { transform: 'scale(.96,1.06)', offset: .62 }, { transform: 'none' }], 380)) })());
      await Promise.all(jobs) };

    // הפתק עף מהתחנה הזאת לתחנה הבאה (.bx: ריבוע נסתר בגודל הפתק)
    const SRC = ['.s0 .pgx', '.s1 .pl .bx', '.s2 .frt .bx'], DST = ['.s1 .pl .bx', '.s2 .bwl', '.s3 .hit .bx'];
    const fly = async (i, k, on) => { const o = ol.getBoundingClientRect(), a = q(SRC[i]).getBoundingClientRect(), b = q(DST[i]).getBoundingClientRect(), n = CAST[k][0]; if (!a.width) return; const f = fl = document.createElement('span'); f.className = 'flyn'; f.setAttribute('aria-hidden', 'true'); f.style.cssText = `background-image:url(${href(k)});background-position:${n % 5 * 25}% ${Math.floor(n / 5) * 20}%;left:${a.left - o.left}px;top:${a.top - o.top}px;width:${a.width}px;height:${a.width}px`; ol.append(f);
      const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = (i === 1 ? b.top + 6 : b.top + b.height / 2) - a.top - a.width / 2, s = i === 1 ? .5 : b.width / a.width; if (i) L[i].classList.add('gone');
      await end(f.animate([{ transform: 'none', easing: 'cubic-bezier(.3,0,.6,1)' }, { transform: `translate(${dx * .5}px,${Math.min(dy, 0) - 46}px) rotate(-190deg) scale(${(1 + s) / 2 * 1.2})`, offset: .5, easing: 'cubic-bezier(.4,0,.8,.6)' }, { transform: `translate(${dx}px,${dy}px) rotate(-360deg) scale(${s})` }], { duration: 640, fill: 'forwards' })); f.remove(); if (!on()) return;
      // הגזיר נפתח סביב הפתק שנחת
      if (!i) { L[1].classList.add('in'); await end(an('.cx', [{ transform: 'scale(.6) rotate(-5deg)', opacity: .2 }, { transform: 'scale(1.06)', opacity: 1, offset: .6 }, { transform: 'none' }], 280, { easing: 'ease-out' })); L[1].classList.remove('in') } };

    const run = async () => { const me = ++job, on = () => me === job && ok(); if (!on()) return; onTheme(k); if (busy) { ol.getAnimations({ subtree: true }).forEach(a => a.playbackRate = 3); await busy; if (!on()) return } clear();
      while (on()) { onTheme(k); await load(k); if (!on()) break; load(KEYS[(KEYS.indexOf(k) + 1) % KEYS.length]); await (busy = swap(k, on)); busy = null; if (!on()) break;
        for (let i = 0; i < 4; i++) { play(i); if (i) await sleep(MS[i]); else { await Promise.all(q('.sheet').getAnimations().map(end)); await sleep(350) } if (!on()) break; if (i < 3) await fly(i, k, on); if (!on()) break }
        for (let j = 0; j < 9 && on(); j++) await sleep(250); if (me !== job) return; if (!ok()) break; if (!pinned) k = KEYS[(KEYS.indexOf(k) + 1) % KEYS.length]; else { return } }
      if (me === job) still ? rest() : clear() };
    const all = k => { for (let i = 0; i < 4; i++) dress(i, k) };
    all(k); onTheme(k); if (!still) L.forEach(l => l.classList.add('wait'));
    new IntersectionObserver(e => { const v = e.at(-1).isIntersecting; if (v === seen) return; seen = v; if (seen && !(pinned && shown)) setTimeout(run, 500) }, { threshold: .3 }).observe(ol);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !(pinned && shown)) run() });
    document.addEventListener('click', e => { if (e.target.closest('[data-mo]')) return setTimeout(() => { if (still) { job++; rest(); all(k) } else { pinned = false; run() } }); const l = e.target.closest('[data-step]'); if (!l || still || l.classList.contains('wait')) return; const i = +l.dataset.step, r = l.querySelector('.pad').getBoundingClientRect(); play(i, 1); say2(l.querySelector('.pad'), SAY[i]); fx.poof(r.left + r.width / 2, r.top + r.height / 2, i === 3 ? 26 : 12) });
    ol.addEventListener('pointerover', e => { if (e.pointerType === 'touch' || still) return; const l = e.target.closest('[data-step]'); if (l && !l.contains(e.relatedTarget) && !l.classList.contains('wait') && !l.querySelector('svg').getAnimations({ subtree: true }).length) play(+l.dataset.step, 1) });
    return x => { k = x; pinned = true; if (still) { onTheme(x); load(x).then(() => { if (k !== x) return; ol.animate([{ opacity: .15 }, { opacity: 1 }], { duration: 260 }); all(x) }) } else run() }
  }
})();
