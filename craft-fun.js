/* מדבקה חיה לכל יצירה: נחה בפינת הצילום, ובמעבר עכבר (או כשהכרטיס מגיע לאמצע המסך בטלפון) מספרת סיפור קצר.
   יחידות: cqw = אחוז מגובה הצילום. הכול נעצר עם כפתור עצירת התנועה (still). */
{
  const O = s => `<g class="o">${s}</g>${s}`,
    V = (c, x, y, w, b, s) => `<svg class="p ${c}" style="left:${x}%;top:${y}%;width:${w}%" viewBox="${b}">${s}</svg>`,
    I = (c, x, y, w, f) => `<img class="p ${c}" style="left:${x}%;top:${y}%;width:${w}%" src="img/${f}.webp" alt="" loading="lazy">`,
    B = (c, x, y, t) => `<b class="p say2 hid ${c}" style="left:${x}%;top:${y}%">${t}</b>`,
    R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(''),
    HEART = 'M12 21C5 15 2 11 2 7a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 8-10 14z',
    STAR = 'M12 1l3.2 6.9 7.5.9-5.6 5.1 1.5 7.4L12 17.6l-6.6 3.7 1.5-7.4L1.3 8.8l7.5-.9z';

  const wing = (a, b, c) => `<path d="M2-4C8-34 44-44 46-22 47-6 22 3 2 1z" fill="${a}"/><path d="M2 1C20 1 36 10 31 25 26 38 8 30 2 6z" fill="${b}"/><circle cx="31" cy="-21" r="7" fill="${c}"/><circle cx="18" cy="-12" r="4" fill="#fff"/><circle cx="20" cy="17" r="5" fill="${c}"/>`;
  const fly = (a, b, c) => O(`<g class="wing">${wing(a, b, c)}</g><g transform="scale(-1 1)"><g class="wing">${wing(a, b, c)}</g></g><path class="ln" d="M-1-12C-4-24-9-29-13-30M1-12C4-24 9-29 13-30" fill="none" stroke="#2A1840" stroke-width="2.4" stroke-linecap="round"/><rect x="-4" y="-15" width="8" height="36" rx="4" fill="#5B2A86"/>`);
  const lantern = O(`<path class="ln" d="M30 0V8M30 74V92" fill="none" stroke="#FFC93C" stroke-width="3"/><rect x="19" y="7" width="22" height="7" rx="2" fill="#FFC93C"/><ellipse cx="30" cy="40" rx="29" ry="27" fill="#EF4B5F"/><path d="M30 13c-13 8-13 46 0 54 13-8 13-46 0-54z" fill="#FF7A6B"/><rect x="19" y="66" width="22" height="7" rx="2" fill="#FFC93C"/><path d="M26 82h8l2 18H24z" fill="#FFC93C"/>`);
  const lips = '<path d="M2 14C10 4 18 2 24 8c6-6 14-4 22 6-6 3-14 3-22 1-8 2-16 2-22-1zM3 17c7 2 14 2 21 0 7 2 14 2 21 0-6 12-14 15-21 15S9 29 3 17z" fill="#E8347A"/>';
  const sector = (a, b, r) => { const q = t => [50 + r * Math.cos(t), 50 + r * Math.sin(t)].map(v => v.toFixed(1)); return `M50 50L${q(a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${q(b)}z` };
  const pep = L => L.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#D8432F"/>`).join('');

  const F = {
    wand: {
      h: V('bfly', 5, 64, 26, '-50 -40 100 76', fly('#FF6FA5', '#B98AF0', '#FFC93C')), follow: 1
    },
    hat: {
      h: I('ship', 2, 71, 25, 'c-pir2') + V('wave hid', -30, 86, 330, '0 0 330 18', `<path d="M0 6${R(33, () => 'q2.5-5 5 0t5 0')}V22H0z" fill="#2F6FD0"/><path d="M0 11${R(33, () => 'q2.5-4 5 0t5 0')}V22H0z" fill="#4FA3F7"/>`),
      p(c) {
        c.a('.wave', [{ opacity: 1, translate: '0 18cqw' }, { opacity: 1, translate: '-10cqw 0', offset: .14 }, { opacity: 1, translate: '-24cqw 0', offset: .84 }, { opacity: 1, translate: '-30cqw 18cqw' }], 3900);
        c.a('.ship', [{ translate: '0 0' }, { translate: '0 -5cqw', offset: .13 }, { translate: `${c.W + 4}cqw -5cqw`, offset: .58, easing: 'step-end' }, { translate: '-44cqw -5cqw', offset: .581 }, { translate: '0 -5cqw', offset: .88 }, { translate: '0 0' }], 3900);
        c.a('.ship', [{ rotate: '-6deg' }, { rotate: '7deg' }], 480, 120, { n: 7, alt: 1 })
      }
    },
    rocket: {
      h: `<span class="p ship" style="left:4%;top:64%;width:32%">` + V('chute hid', 6, -108, 88, '0 0 80 78', O('<path d="M2 36a38 34 0 0 1 76 0q-9.500-8-19 0-9.500-8-19 0-9.500-8-19 0-9.500-8-19 0z" fill="#FFC93C"/><path d="M21 36C21 16 30 4 40 2c10 2 19 14 19 34q-9.500-8-19 0-9.500-8-19 0z" fill="#EF4B5F"/><path class="ln" d="M2 36L40 78 78 36M21 36L40 78 59 36" fill="none" stroke="#5B2A86" stroke-width="1.800"/>')) + `<img class="rk" src="img/c-spa1.webp" alt="" loading="lazy"></span>`,
      p(c) {
        c.a('.ship', [{ translate: '0 0', easing: 'ease-in' }, { translate: '105cqw -115cqw', offset: .3, easing: 'step-end' }, { translate: '0 -120cqw', offset: .36, easing: 'cubic-bezier(.3,.3,.5,1)' }, { translate: '0 0' }], 3900, 520);
        c.a('.rk', [{ translate: '-.6cqw .5cqw' }, { translate: '.6cqw -.5cqw' }], 70, 0, { n: 8, alt: 1 });
        c.a('.rk', [{ rotate: '0deg' }, { rotate: '0deg', offset: .34 }, { rotate: '-43deg', offset: .35 }, { rotate: '-43deg', offset: .93 }, { rotate: '0deg' }], 3900, 520);
        c.a('.ship', [{ rotate: '-7deg' }, { rotate: '7deg' }, { rotate: '-7deg' }], 1300, 1950, { n: 1.75 });
        c.a('.chute', [{ opacity: 1 }, { opacity: 1, offset: .9 }, { opacity: 0, translate: '6cqw 8cqw' }], 2500, 1900);
        for (let i = 0; i < 12; i++) c.puff(10 + rnd(-6, 8), 92 + rnd(-6, 4), rnd(5, 10), 420 + i * 45, i % 3 ? '#fff' : '#FFC93C')
      }
    },
    alien: {
      h: V('beam hid', 6, 26, 44, '0 0 44 76', '<path d="M15 0h14l15 76H0z" fill="#FFE68A" opacity=".8"/><path d="M19 0h6l6 76H13z" fill="#fff" opacity=".6"/>') + I('al hid', 20, 100, 17, 'c-spa0') + I('ufo', 3, 74, 29, 'c-spa4'),
      p(c) {
        c.a('.ufo', [{ translate: '0 0' }, { translate: '-3cqw -30cqw', offset: .1 }, { translate: '7.500cqw -64cqw', offset: .22 }, { translate: '7.500cqw -64cqw', offset: .76 }, { translate: '0 0' }], 3900);
        c.a('.ufo', [{ rotate: '0deg' }, { rotate: '-12deg' }, { rotate: '10deg' }, { rotate: '0deg' }], 900, 0);
        c.a('.beam', [{ opacity: 0, scale: '1 0' }, { opacity: 1, scale: '1 1', offset: .16 }, { opacity: 1, scale: '1 1', offset: .84 }, { opacity: 0, scale: '0 1' }], 2050, 850);
        c.a('.al', [{ opacity: 1, translate: '0 0', scale: 1 }, { opacity: 1, translate: '0 -40cqw', scale: 1, offset: .6 }, { opacity: 1, translate: '0 -80cqw', scale: .25 }], 1350, 1150, { e: 'ease-in' });
        c.a('.al', [{ rotate: '-14deg' }, { rotate: '14deg' }], 260, 1150, { n: 5, alt: 1 });
        c.a('.ufo', [{ scale: '1 1' }, { scale: '1.16 .84' }, { scale: '.9 1.12' }, { scale: '1 1' }], 420, 2480)
      }
    },
    lamp: {
      v: 'radial-gradient(circle at 20% 78%,rgba(255,196,84,.42),rgba(24,8,52,.8) 62%)',
      h: R(6, i => V('lt hid', [30, 50, 70, 86, 40, 62][i], 102, [13, 10, 15, 9, 9, 12][i], '0 0 60 100', lantern).replace('<svg', `<svg data-i="${i}"`)) + V('lan', 8, 58, 23, '0 0 60 100', lantern),
      p(c) {
        c.veil(3900);
        c.a('.lan', [{ rotate: '0deg' }, { rotate: '13deg' }, { rotate: '-11deg' }, { rotate: '8deg' }, { rotate: '-5deg' }, { rotate: '0deg' }], 3700, 0, { o: '50% 0' });
        c.a('.lan', [{ filter: 'brightness(1)' }, { filter: 'brightness(1.28)', offset: .2 }, { filter: 'brightness(1.28)', offset: .8 }, { filter: 'brightness(1)' }], 3900);
        c.a('.lt', [{ opacity: 1, translate: '0 0' }, { opacity: 1, translate: '4cqw -45cqw' }, { opacity: 1, translate: '-4cqw -90cqw' }, { opacity: 1, translate: '2cqw -135cqw' }], 2700, 350, { s: 150, e: 'linear' })
      }
    },
    dreidel: {
      h: V('dr', 6, 60, 26, '0 0 70 100', `<g class="o"><path d="M31 2h8v18h21v47L35 98 10 67V20h21z"/></g><path d="M31 2h8v22h-8z" fill="#5B2A86"/><path d="M10 66h50L35 98z" fill="#5B2A86"/><path d="M35 66h25L35 98z" fill="#43196B"/><svg x="10" y="20" width="50" height="47" viewBox="0 0 50 47"><g class="strip">${R(16, i => `<rect x="${i * 50}" width="50.500" height="47" fill="${i % 2 ? '#FFC93C' : '#4FA3F7'}"/><text x="${i * 50 + 25}" y="36" text-anchor="middle" font-size="36" font-weight="700" fill="${i % 2 ? '#43196B' : '#fff'}">${'נגהפ'[i % 4]}</text>`)}</g></svg>`) + B('wd', 32, 66, 'נס!'),
      p(c) {
        const from = c.s.k || 0, k = Math.floor(rnd(0, 4)), st = c.q('.strip')[0]; c.s.k = k; c.q('.wd')[0].textContent = ['נס!', 'גדול!', 'היה!', 'פה!'][k];
        c.a('.strip', [{ transform: `translateX(${-50 * from}px)` }, { transform: `translateX(${-50 * (12 + k)}px)` }], 2700, 0, { e: 'cubic-bezier(.12,.6,.25,1)' }); st.style.transform = `translateX(${-50 * k}px)`;
        c.a('.dr', c.path(24, t => [18 * Math.sin(t * 6.283) * (1 - t) + 10 * Math.sin(t * 3.14), -7 * Math.sin(t * 9.42) * (1 - t)]), 2700, 0, { e: 'linear' });
        c.a('.dr', [{ rotate: '0deg' }, { rotate: '5deg' }, { rotate: '-6deg' }, { rotate: '9deg' }, { rotate: '-13deg' }, { rotate: '16deg' }, { rotate: '0deg' }], 2900, 0, { o: '50% 98%' });
        c.a('.wd', c.pop, 1300, 2750)
      }
    },
    bmask: {
      h: I('rab hid', 1, 100, 31, 'k-bunny') + I('car', 6, 66, 24, 'k-carrot'),
      p(c) {
        c.a('.rab', [{ opacity: 1, translate: '0 0' }, { opacity: 1, translate: '0 -46cqw', offset: .14 }, { opacity: 1, translate: '0 -43cqw', offset: .2 }, { opacity: 1, translate: '0 -43cqw', offset: .8 }, { opacity: 1, translate: '0 -48cqw', offset: .85 }, { opacity: 1, translate: '0 4cqw' }], 3700);
        c.a('.rab', [{ scale: '1 1' }, { scale: '1.05 .95' }], 110, 900, { n: 16, alt: 1, o: '50% 100%' });
        c.a('.car', [{ translate: '0 0', clipPath: 'inset(-9% -9% -9% -9%)' }, { translate: '17cqw 9cqw', clipPath: 'inset(-9% -9% -9% -9%)', offset: .2, easing: 'step-end' }, { translate: '12cqw 9cqw', clipPath: 'inset(-9% -9% -9% 24%)', offset: .36, easing: 'step-end' }, { translate: '7cqw 9cqw', clipPath: 'inset(-9% -9% -9% 46%)', offset: .5, easing: 'step-end' }, { translate: '2cqw 9cqw', clipPath: 'inset(-9% -9% -9% 68%)', offset: .64, easing: 'step-end' }, { translate: '0 0', clipPath: 'inset(-9% -9% -9% 110%)', offset: .76 }, { translate: '0 0', clipPath: 'inset(-9% -9% -9% 110%)' }], 3500);
        [1260, 1750, 2240, 2660].forEach(d => { for (let i = 0; i < 5; i++) c.bit(20, 82, d, i % 3 ? '#F79A2E' : '#4DB07C') });
        c.a('.car', [{ scale: 0 }, { scale: 1.2, offset: .6 }, { scale: 1 }], 480, 3500)
      }
    },
    card: {
      h: V('env', 4, 70, 33, '0 0 90 62', `<g class="o"><rect x="2" y="2" width="86" height="58" rx="5"/></g><path class="flo" d="M4 6h82L45-34z" fill="#8E4EC6"/><rect x="2" y="2" width="86" height="58" rx="5" fill="#5B2A86"/><g class="let"><rect x="11" y="6" width="68" height="48" rx="3" fill="#fff"/><path transform="translate(30 12) scale(1.250)" d="${HEART}" fill="#FF6FA5"/></g><path d="M2 7l43 30L88 7v48a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5z" fill="#B98AF0"/><path d="M4 59l33-27M86 59L53 32" stroke="#8E4EC6" stroke-width="2"/><path class="flc" d="M3 4h84L49 36q-4 3-8 0z" fill="#8E4EC6"/><circle class="flc" cx="45" cy="31" r="7" fill="#FFC93C"/>`) + R(7, i => V('ht hid', 14 + i % 3 * 5, 66, [9, 7, 11, 8, 6, 10, 7][i], '0 0 24 24', O(`<path d="${HEART}" fill="${['#FF6FA5', '#EF4B5F', '#FFC93C'][i % 3]}"/>`)).replace('<svg', `<svg data-i="${i}"`)),
      p(c) {
        c.a('.env', [{ rotate: '0deg' }, { rotate: '-6deg' }, { rotate: '6deg' }, { rotate: '-4deg' }, { rotate: '0deg' }], 420);
        c.a('.flc', [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)', offset: .08 }, { transform: 'scaleY(0)', offset: .92 }, { transform: 'scaleY(1)' }], 3100, 400);
        c.a('.flo', [{ transform: 'scaleY(0)' }, { transform: 'scaleY(0)', offset: .07 }, { transform: 'scaleY(1)', offset: .15 }, { transform: 'scaleY(1)', offset: .86 }, { transform: 'scaleY(0)', offset: .92 }, { transform: 'scaleY(0)' }], 3100, 400);
        c.a('.let', [{ transform: 'translateY(0)' }, { transform: 'translateY(0)', offset: .14 }, { transform: 'translateY(-34px)', offset: .3 }, { transform: 'translateY(-34px)', offset: .72 }, { transform: 'translateY(0)', offset: .86 }, { transform: 'translateY(0)' }], 3100, 400);
        c.q('.ht').forEach((e, i) => c.an(e, c.path(14, t => [Math.sin(t * 7 + i) * 6 + t * (i * 11 - 6), -t * (50 + i % 3 * 12)], t => ({ opacity: t < .7 ? 1 : (1 - t) / .3, scale: Math.min(1, t * 5) })), 1900, 1050 + i * 130, { e: 'ease-out' }))
      }
    },
    lolly: {
      h: R(8, i => V('ball hid', 15, 70, [9, 12, 8, 10, 9, 12, 8, 10][i], '0 0 20 20', O(`<circle cx="10" cy="10" r="9" fill="${PAL[[0, 2, 3, 4, 5, 3, 0, 2][i]]}"/><path d="M5 8a5 5 0 0 1 4-4" class="ln" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`))) + V('lol', 7, 52, 25, '0 0 70 122', `<g class="o"><circle cx="35" cy="35" r="33"/><rect x="31" y="60" width="8" height="60" rx="4"/></g><rect x="31" y="60" width="8" height="60" rx="4" fill="#E6DAF5"/><g class="disc2"><circle cx="35" cy="35" r="33" fill="#fff"/>${R(6, i => `<path transform="rotate(${i * 60} 35 35)" d="M35 35C40 22 52 20 60 14A33 33 0 0 1 68 34C56 30 46 30 35 35z" fill="${['#FF6FA5', '#FFC93C', '#4FA3F7'][i % 3]}"/>`)}</g><path class="ln" d="M12 26a25 25 0 0 1 12-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`),
      p(c) {
        c.a('.disc2', [{ transform: 'rotate(0)' }, { transform: 'rotate(-40deg)', offset: .1 }, { transform: 'rotate(1440deg)' }], 3000, 0, { e: 'cubic-bezier(.4,0,.2,1)' });
        c.a('.lol', [{ rotate: '0deg' }, { rotate: '-14deg' }, { rotate: '16deg' }, { rotate: '-8deg' }, { rotate: '0deg' }], 2800, 0, { o: '50% 100%' });
        c.q('.ball').forEach((e, i) => { const g = i * .785 - 2.4; c.an(e, c.path(16, t => [Math.cos(g + t * 5) * 34 * Math.sin(t * 3.14) + 4, Math.sin(g + t * 5) * 28 * Math.sin(t * 3.14) - 8], t => ({ opacity: 1, scale: Math.min(1, t * 6, (1 - t) * 6) })), 2300, 450 + i * 40) })
      }
    },
    frame: {
      h: V('draw', 0, 0, 100, '0 0 100 100', '<path class="ln ink" d="M52 90C40 81 33 75 33 67a9 9 0 0 1 19-3 9 9 0 0 1 19 3c0 8-7 14-19 23z" fill="none" stroke="#EF4B5F" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>') + V('cray', 5, 62, 27, '0 0 60 72', O('<path d="M2 70l5-17 12 10z" fill="#EF4B5F"/><path d="M7 53L42 8l14 11-37 44z" fill="#EF4B5F"/><path d="M13 45l12 10-3 4-12-10zM37 14l14 11-3 4-14-11z" fill="#43196B"/><path d="M42 8l5-5q3-2 7 1l4 3q3 3 1 7l-3 5z" fill="#FF8A8F"/>')),
      p(c) {
        const P = c.q('.ink')[0], L = P.getTotalLength(), n = 30, f = [{ translate: '0 0', offset: 0 }]; P.style.strokeDasharray = L + 1;
        for (let i = 0; i <= n; i++) { const p = P.getPointAtLength(L * i / n); f.push({ translate: `${p.x - 6}cqw ${p.y - 93.5}cqw`, offset: .12 + .6 * i / n }) }
        f.push({ translate: '0 0', offset: .85 }, { translate: '0 0', offset: 1 }); c.a('.cray', f, 3300, 0, { e: 'linear' });
        c.a('.cray', [{ rotate: '-4deg' }, { rotate: '5deg' }], 130, 420, { n: 15, alt: 1, o: '0 100%' });
        c.an(P, [{ strokeDashoffset: L, opacity: 1 }, { strokeDashoffset: L, opacity: 1, offset: .12 * 3300 / 4400 }, { strokeDashoffset: 0, opacity: 1, offset: .72 * 3300 / 4400 }, { strokeDashoffset: 0, opacity: 1, offset: .86 }, { strokeDashoffset: 0, opacity: 0 }], 4400, 0, { e: 'linear' });
        c.an(P, [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(.95)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], 900, 2450)
      }
    },
    mask: {
      v: 'linear-gradient(rgba(35,12,74,.86),rgba(67,25,107,.72))',
      h: R(8, i => V('tw hid', [12, 30, 52, 70, 86, 20, 80, 45][i], [14, 34, 12, 30, 48, 48, 74, 56][i], [7, 5, 8, 5, 7, 5, 6, 5][i], '0 0 24 24', `<path d="${STAR}" fill="#FFC93C"/>`).replace('<svg', `<svg data-i="${i}"`)) + R(3, i => `<b class="p zz hid" data-i="${i}" style="left:${32 + i * 3}%;top:62%;font-size:${7 + i * 3}cqw">Z</b>`) + V('moon', 4, 60, 30, '0 0 90 100', O('<path d="M48 22a37 37 0 1 0 38 56A33 33 0 0 1 48 22z" fill="#FFC93C"/><path d="M16 36C16 14 36 2 58 6c14 3 22 12 24 22-8-4-14-5-20-3L52 22C38 20 26 26 16 36z" fill="#8E4EC6"/><path d="M12 38c10-13 24-20 42-19l1 7C40 26 28 32 18 43z" fill="#fff"/><circle cx="82" cy="32" r="7" fill="#fff"/>') + '<path d="M22 58q5 5 10 1" fill="none" stroke="#43196B" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="70" r="5" fill="#FF9BB8"/><path d="M36 74q4 5 9 2" fill="none" stroke="#43196B" stroke-width="3" stroke-linecap="round"/>'),
      p(c) {
        c.veil(4000);
        c.a('.moon', [{ translate: '0 0', rotate: '0deg' }, { translate: '2cqw -7cqw', rotate: '-9deg' }, { translate: '0 -3cqw', rotate: '6deg' }, { translate: '2cqw -7cqw', rotate: '-7deg' }, { translate: '0 0', rotate: '0deg' }], 4000);
        c.a('.tw', [{ opacity: 0, scale: 0, rotate: '-40deg' }, { opacity: 1, scale: 1.2, offset: .15 }, { opacity: .5, scale: .8, offset: .4 }, { opacity: 1, scale: 1.1, offset: .7 }, { opacity: 0, scale: 0, rotate: '30deg' }], 2900, 350, { s: 90 });
        c.a('.zz', [{ opacity: 0, translate: '0 0', scale: .4 }, { opacity: 1, translate: '6cqw -12cqw', scale: .8, offset: .3 }, { opacity: 1, translate: '3cqw -26cqw', scale: 1, offset: .7 }, { opacity: 0, translate: '10cqw -40cqw', scale: 1.2 }], 2200, 500, { s: 480, e: 'linear' })
      }
    },
    basket: {
      h: I('f0', 20, 80, 17, 'k-strawberry') + I('f1', 2, 72, 15, 'k-orange') + I('f2', 13, 70, 15, 'k-cherry'),
      p(c) {
        [[44, -30], [66, -28], [104, -22]].forEach(([x, y], i) => {
          c.a('.f' + i, c.path(20, t => { const u = t < .42 ? t / .42 : t < .62 ? 1 : 1 - (t - .62) / .38; return [x * u, y * u - Math.sin(u * 3.1416) * 34] }, t => ({ scale: t > .36 && t < .66 ? .01 : t > .3 && t < .42 ? .6 : 1, rotate: `${t < .5 ? t * 760 : (1 - t) * 760}deg` })), 3000, i * 260, { e: 'linear' })
        });
        [0, 1, 2].forEach(i => c.later(1250 + i * 260, () => { for (let j = 0; j < 5; j++) c.spark([54, 74, 122][i] + rnd(-7, 7), 52 + rnd(-8, 4)) }))
      }
    },
    bunny: {
      h: V('sock', 7, 62, 24, '0 0 70 92', O('<path d="M18 2h34v40c0 6 3 9 8 13 9 8 8 22-1 29-10 8-24 4-31-5-8-10-10-20-10-34z" fill="#FF6FA5"/><path d="M18 14h34v9H18zM18 33h34v9H18z" fill="#fff"/><path d="M18 2h34v9H18z" fill="#8E4EC6"/><path d="M41 86c9 2 19-3 23-13-9-3-20 2-23 13z" fill="#8E4EC6"/>')) + I('bn hid', 5, 57, 26, 'k-bunny'),
      p(c) {
        c.a('.sock', [{ scale: '1 1', opacity: 1 }, { scale: '1.12 .86' }, { scale: '.9 1.14' }, { scale: '1.24 .8' }, { scale: '1.1 1.2', opacity: 1 }, { scale: '.3 .3', opacity: 0 }], 900, 0, { o: '50% 100%' });
        c.a('.sock', [{ opacity: 0 }, { opacity: 0 }], 2500, 895);
        c.a('.sock', [{ opacity: 1, scale: .2 }, { opacity: 1, scale: 1.15, offset: .6 }, { opacity: 1, scale: 1 }], 420, 3390);
        c.a('.bn', c.path(30, t => { const u = t < .5 ? t * 2 : 2 - t * 2; return [u * 44, -Math.abs(Math.sin(t * 3.1416 * 4)) * 17] }, t => ({ opacity: 1, rotate: `${Math.sin(t * 12.56) * 7}deg`, scale: t < .04 ? .5 : 1 })), 2500, 890, { e: 'linear' });
        [860, 3380].forEach(d => { for (let i = 0; i < 9; i++) c.puff(18 + rnd(-10, 10), 82 + rnd(-14, 8), rnd(5, 10), d + rnd(0, 90), i % 3 ? '#fff' : '#FFC1DA') })
      }
    },
    butterfly: {
      h: V('cat', 4, 77, 33, '0 0 104 56', O(`${R(5, i => `<g class="seg" data-i="${i}"><path class="ln" d="M${14 + i * 17} 44v9" stroke="#43196B" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="${14 + i * 17}" cy="36" r="12.500" fill="${i % 2 ? '#FFC93C' : '#4DB07C'}"/></g>`)}<g class="seg" data-i="5"><path class="ln" d="M82 14L77 4M91 14l6-10" stroke="#43196B" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="87" cy="28" r="16" fill="#4DB07C"/></g>`) + '<g class="seg" data-i="5"><circle cx="82" cy="25" r="2.600" fill="#2A1840"/><circle cx="93" cy="25" r="2.600" fill="#2A1840"/><path d="M82 32q6 6 11 0" fill="none" stroke="#2A1840" stroke-width="2.500" stroke-linecap="round"/><circle cx="77" cy="32" r="3" fill="#FF9BB8"/><circle cx="98" cy="32" r="3" fill="#FF9BB8"/></g>') + V('bf2 hid', 10, 70, 26, '-50 -40 100 76', fly('#4FA3F7', '#FF6FA5', '#FFC93C')),
      p(c) {
        c.a('.seg', [{ transform: 'translateY(0)' }, { transform: 'translateY(-9px)' }, { transform: 'translateY(0)' }], 420, 0, { s: 60, n: 2 });
        c.a('.cat', [{ translate: '0 0', opacity: 1, scale: 1, rotate: '0deg' }, { translate: '10cqw 0', opacity: 1, scale: 1, rotate: '0deg', offset: .7 }, { translate: '10cqw -6cqw', opacity: 1, scale: '.5 .9', rotate: '360deg', offset: .93 }, { translate: '10cqw -6cqw', opacity: 0, scale: '.1 1', rotate: '540deg' }], 1300);
        c.a('.cat', [{ opacity: 0 }, { opacity: 0 }], 2050, 1295); c.a('.cat', [{ opacity: 1, translate: '-42cqw 0' }, { opacity: 1, translate: '0 0' }], 900, 3340, { e: 'ease-out' }); c.a('.seg', [{ transform: 'translateY(0)' }, { transform: 'translateY(-9px)' }, { transform: 'translateY(0)' }], 420, 3340, { s: 50, n: 1 });
        for (let i = 0; i < 9; i++) c.spark(30 + rnd(-10, 10), 76 + rnd(-12, 8), 1260 + i * 20);
        c.a('.bf2', c.path(26, t => [10 + t * 62 + Math.sin(t * 9) * 15, -t * 105 + Math.sin(t * 12) * 8], t => ({ opacity: 1, scale: Math.min(1, t * 9 + .1), rotate: `${Math.sin(t * 9) * 22}deg` })), 2200, 1270, { e: 'linear' });
        c.a('.bf2 .wing', [{ transform: 'scaleX(1)' }, { transform: 'scaleX(.3)' }], 120, 1270, { n: 18, alt: 1 })
      }
    },
    flower: {
      h: V('flw', 5, 53, 25, '0 0 80 142', O(`<path class="ln" d="M40 60C38 90 44 110 40 140" fill="none" stroke="#4DB07C" stroke-width="7" stroke-linecap="round"/><path d="M41 112c4-16 18-20 30-17-3 14-15 22-30 17z" fill="#4DB07C"/>${R(6, i => `<g transform="rotate(${i * 60} 40 40)"><ellipse class="pet" data-i="${i}" cx="40" cy="14" rx="13" ry="16" fill="${i % 2 ? '#FF8A3C' : '#FF6FA5'}"/></g>`)}<circle cx="40" cy="40" r="16" fill="#FFC93C"/>`) + '<circle cx="34.500" cy="37" r="2.300" fill="#2A1840"/><circle cx="45.500" cy="37" r="2.300" fill="#2A1840"/><path d="M33 44q7 7 14 0" fill="none" stroke="#2A1840" stroke-width="2.400" stroke-linecap="round"/>') + I('bee hid', 11, 58, 15, 'c-ani3'),
      p(c) {
        c.a('.pet', [{ transform: 'scale(1)' }, { transform: 'scale(0)', offset: .12 }, { transform: 'scale(0)', offset: .3 }, { transform: 'scale(1.25)', offset: .75 }, { transform: 'scale(1)' }], 1100, 0, { s: 110 });
        c.a('.flw', [{ rotate: '0deg' }, { rotate: '9deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '-5deg' }, { rotate: '0deg' }], 3400, 200, { o: '50% 100%' });
        c.a('.bee', c.path(34, t => { const r = t < .15 ? 60 - t * 230 : t > .8 ? 25 + (t - .8) * 330 : 25, g = t * 13 + 3.4; return [Math.cos(g) * r, Math.sin(g) * r * .62 - 4] }, t => ({ opacity: 1, scale: `${Math.sin(t * 13 + 3.4) > 0 ? -1 : 1} 1` })), 3000, 750, { e: 'linear' });
        c.a('.bee', [{ rotate: '-7deg' }, { rotate: '7deg' }], 90, 750, { n: 33, alt: 1 })
      }
    },
    box: {
      h: V('cup2', 6, 58, 25, '0 0 70 112', `<g class="o"><path d="M8 52h54l-5 56H13z"/></g>${[['#EF4B5F', 13, -9], ['#FFC93C', 28, 0], ['#4FA3F7', 43, 9]].map(([f, x, r], i) => `<g transform="rotate(${r} ${x + 7} 90)"><g class="pen" data-i="${i}">${O(`<path d="M${x} 24h14v70h-14z" fill="${f}"/><path d="M${x + 5} 24h4v70h-4z" fill="#fff" opacity=".35"/><path d="M${x} 24l7-20 7 20z" fill="#FFE2B8"/><path d="M${x + 4.400} 11.500L${x + 7} 4l2.600 7.500z" fill="${f}"/>`)}</g></g>`).join('')}<path d="M8 52h54l-5 56H13z" fill="#8E4EC6"/><path d="M8.500 60h53l-.8 9H9.400z" fill="#43196B"/><path transform="translate(23 76)" d="${HEART}" fill="#FF6FA5"/>`),
      p(c) {
        c.a('.pen', [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(8px) rotate(0)', offset: .1 }, { transform: 'translateY(-150px) rotate(360deg)', offset: .5, easing: 'ease-in' }, { transform: 'translateY(6px) rotate(720deg)', offset: .88 }, { transform: 'translateY(0) rotate(720deg)' }], 1350, 0, { s: 420, n: 1, e: 'ease-out' });
        c.a('.cup2', [{ scale: '1 1' }, { scale: '1.12 .88' }, { scale: '1 1' }], 300, 0, { o: '50% 100%' });[1190, 1610, 2030].forEach(d => c.a('.cup2', [{ scale: '1 1' }, { scale: '1.12 .88' }, { scale: '.96 1.05' }, { scale: '1 1' }], 380, d, { o: '50% 100%' }));
        [620, 1040, 1460].forEach((d, k) => { for (let i = 0; i < 6; i++) c.spark(18 + k * 3 + rnd(-10, 10), 22 + rnd(-10, 12), d) })
      }
    },
    plant: {
      h: V('pot', 5, 57, 25, '0 0 70 112', O('<g class="grow"><path class="ln" d="M35 74V34" stroke="#4DB07C" stroke-width="6" stroke-linecap="round" fill="none"/><g class="bloom"><circle cx="35" cy="12" r="9" fill="#FF6FA5"/><circle cx="46" cy="20" r="9" fill="#FF6FA5"/><circle cx="42" cy="33" r="9" fill="#FF6FA5"/><circle cx="28" cy="33" r="9" fill="#FF6FA5"/><circle cx="24" cy="20" r="9" fill="#FF6FA5"/><circle cx="35" cy="23" r="8" fill="#FFC93C"/></g></g><path d="M35 72c-2-14-14-18-24-15 2 11 12 18 24 15zM35 72c2-14 14-18 24-15-2 11-12 18-24 15z" fill="#4DB07C"/><path d="M10 82h50l-6 28H16z" fill="#FF8A3C"/><path d="M6 72h58v13H6z" fill="#F2701D"/>')) + R(9, i => V('drop hid', 24 + i % 3 * 3 - 4, 42, 3, '0 0 10 14', '<path d="M5 0c3 5 5 7 5 9.500a5 4.500 0 0 1-10 0C0 7 2 5 5 0z" fill="#4FA3F7"/>').replace('<svg', `<svg data-i="${i}"`)) + V('can hid', 27, 22, 36, '0 0 110 76', O('<path class="ln" d="M84 26c26-10 28 34 2 34" fill="none" stroke="#5B2A86" stroke-width="7"/><path d="M40 20h46v50H40z" fill="#8E4EC6"/><path d="M41 58L16 24l-9 5-5-8 20-12 5 8-3 3 17 20z" fill="#5B2A86"/><path d="M44 20c4-16 34-16 38 0z" fill="#5B2A86"/>') + `<path transform="translate(51 33)" d="${HEART}" fill="#FFC93C"/>`),
      p(c) {
        c.a('.grow', [{ transform: 'scale(1)' }, { transform: 'scale(1,0)', offset: .08 }, { transform: 'scale(1,0)', offset: .45 }, { transform: 'scale(1,1.1)', offset: .82 }, { transform: 'scale(1)' }], 3000);
        c.a('.bloom', [{ transform: 'scale(1)' }, { transform: 'scale(0)', offset: .07 }, { transform: 'scale(0)', offset: .72 }, { transform: 'scale(1.35)', offset: .9 }, { transform: 'scale(1)' }], 3400);
        c.a('.can', [{ opacity: 1, translate: '90cqw -30cqw', rotate: '0deg' }, { opacity: 1, translate: '0 0', rotate: '0deg', offset: .24 }, { opacity: 1, translate: '0 0', rotate: '-24deg', offset: .36 }, { opacity: 1, translate: '0 0', rotate: '-24deg', offset: .7 }, { opacity: 1, translate: '0 0', rotate: '0deg', offset: .78 }, { opacity: 1, translate: '90cqw -30cqw', rotate: '0deg' }], 3300);
        c.a('.drop', [{ opacity: 1, translate: '0 0' }, { opacity: 1, translate: '-3cqw 27cqw' }], 420, 1150, { s: 95, e: 'ease-in' });
        for (let i = 0; i < 7; i++) c.spark(17 + rnd(-12, 12), 64 + rnd(-10, 8), 2950 + i * 30)
      }
    },
    man: {
      h: V('mn', 6, 50, 27, '0 0 80 134', O(['L', 'R'].map((s, i) => { const m = i ? 1 : -1, X = v => 40 + m * v; return `<g class="leg${s}"><path class="ln t" d="M${X(3)} 82L${X(12)} 106L${X(12)} 128L${X(20)} 129" stroke="#FF8A3C"/></g><g class="arm${s}"><path class="ln t" d="M${X(2)} 50L${X(18)} 62L${X(31)} 48" stroke="${i ? '#FF6FA5' : '#4DB07C'}"/><circle cx="${X(31)}" cy="47" r="5" fill="#FFC93C"/></g>` }).join('') + '<path class="ln t" d="M40 40V84" stroke="#4DB07C"/><g class="hd"><circle cx="40" cy="22" r="18" fill="#FFC93C"/><path d="M22 18C24 4 56 4 58 18 48 12 32 12 22 18z" fill="#FF6FA5"/></g>') + '<g class="hd"><circle cx="34" cy="22" r="2.500" fill="#2A1840"/><circle cx="46" cy="22" r="2.500" fill="#2A1840"/><path d="M32 28q8 8 16 0" fill="none" stroke="#2A1840" stroke-width="2.600" stroke-linecap="round"/></g>'),
      p(c) {
        const w = (s, L, d = 420) => c.a(s, L.map(v => ({ transform: `rotate(${v}deg)` })), d * (L.length - 1));
        w('.armL', [0, 75, -40, 75, -40, 75, 20, 0]); w('.armR', [0, 40, -75, 40, -75, 40, -75, 0]); w('.legL', [0, 32, 0, 0, 32, 0, 16, 0]); w('.legR', [0, 0, -32, 0, 0, -32, -16, 0]); w('.hd', [0, 14, -14, 14, -14, 14, -14, 0]);
        c.a('.mn', c.path(32, t => [Math.sin(t * 6.283) * 11, -Math.abs(Math.sin(t * 3.1416 * 7)) * 7]), 2940, 0, { e: 'linear' });
        c.a('.mn', [{ scale: '1 1' }, { scale: '-1 1' }, { scale: '1 1' }], 520, 1500)
      }
    },
    notes: {
      h: V('trail hid', 0, 0, 100, '0 0 100 100', '<path class="ln tp" fill="none" stroke="#fff" stroke-width="1.300" stroke-dasharray="2.500 2.500" stroke-linecap="round"/>') + V('nt', 6, 68, 25, '0 0 60 60', O('<path d="M3 3h54v38L41 57H3z" fill="#FFC93C"/>') + `<path d="M57 41L41 57V41z" fill="#E5A800"/><path transform="translate(15 12) scale(1.250)" d="${HEART}" fill="#EF4B5F"/>`) + V('pln hid', 5, 70, 26, '-34 -24 68 48', O('<path d="M32 0L-30-20l12 20-12 20z" fill="#FFC93C"/>') + '<path d="M32 0L-18 0l-12 20z" fill="#E5A800"/>'),
      p(c) {
        const f = t => [Math.sin(t * 6.283) * 26 + 30 * Math.sin(t * 3.1416), -Math.sin(t * 3.1416) * 50 - Math.sin(t * 12.566) * 12], n = 36;
        c.a('.nt', [{ scale: '1 1', opacity: 1 }, { scale: '.5 1' }, { scale: '.5 .5', rotate: '-20deg' }, { scale: '.1 .3', opacity: 1 }], 480); c.a('.nt', [{ opacity: 0 }, { opacity: 0 }], 2600, 478); c.a('.nt', [{ scale: '.1 .3' }, { scale: '1.15 1.15', offset: .6 }, { scale: '1 1' }], 420, 3076);
        c.a('.pln', c.path(n, f, t => { const a = f(Math.max(0, t - .01)), b = f(Math.min(1, t + .01)); return { opacity: 1, scale: Math.min(1, .3 + t * 9), rotate: `${c.turn(Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3, t)}deg` } }), 2600, 478, { e: 'linear' });
        let d = ''; for (let i = 0; i <= n; i++) { const p = f(i / n); d += (i ? 'L' : 'M') + (18 + p[0]).toFixed(1) + ' ' + (79 + p[1]).toFixed(1) } c.q('.tp')[0].setAttribute('d', d);
        c.a('.trail', [{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: .95, offset: .75 }, { opacity: 0 }], 3000, 478)
      }
    },
    carton: {
      h: R(12, i => V('coin hid', 16, 74, 7, '0 0 24 24', O(i % 4 === 3 ? `<path d="M5 3h14l4 7-11 12L1 10z" fill="${['#4FA3F7', '#FF6FA5', '#4DE0BC'][i % 3]}"/>` : `<circle cx="12" cy="12" r="11" fill="#FFC93C"/><path transform="translate(5 5) scale(.58)" d="${STAR}" fill="#E5A800"/>`))) + I('ch', 4, 66, 31, 'k-chest') + I('op hid', 2, 60, 36, 'c-pir3'),
      p(c) {
        c.a('.ch', [{ rotate: '0deg' }, { rotate: '-7deg' }, { rotate: '7deg' }, { rotate: '-8deg' }, { rotate: '8deg' }, { rotate: '0deg' }], 640, 0, { o: '50% 100%' }); c.a('.ch', [{ opacity: 0 }, { opacity: 0 }], 2500, 640);
        c.a('.op', [{ opacity: 1, scale: '1.15 .7' }, { opacity: 1, scale: '.94 1.12', offset: .1 }, { opacity: 1, scale: '1 1', offset: .18 }, { opacity: 1, scale: '1 1', offset: .93 }, { opacity: 1, scale: '1.1 .7' }], 2500, 640, { o: '50% 100%' });
        c.a('.ch', [{ scale: '1.1 .8' }, { scale: '.95 1.08' }, { scale: '1 1' }], 300, 3140, { o: '50% 100%' });
        c.q('.coin').forEach((e, i) => { const x = rnd(-14, 70), h = rnd(30, 52); c.an(e, c.path(16, t => [x * t, -h * 4 * t * (1 - t * .78)], t => ({ opacity: t > .9 ? 0 : 1, scale: `${Math.cos(t * 14).toFixed(2)} 1` })), 1500, 700 + i * 75, { e: 'linear' }) })
      }
    },
    cook: {
      h: V('dgh hid', 1, 79, 38, '0 0 100 48', O('<path d="M4 28C2 10 22 4 44 6c20-6 50 2 52 20 1 14-22 20-46 19C26 47 5 44 4 28z" fill="#F3D9A8"/><path d="M14 24c4-9 16-12 28-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" class="ln"/>')) + V('ck', 5, 65, 29, '0 0 24 24', `<g class="o"><path d="${STAR}"/></g><path d="${STAR}" fill="#D9924A" stroke="#D9924A" stroke-width="1.600" stroke-linejoin="round"/><path d="${STAR}" transform="translate(2.300 2.300) scale(.81)" fill="none" stroke="#fff" stroke-width=".8" stroke-linejoin="round" stroke-dasharray="1.200 1.100"/><circle cx="9.500" cy="10.500" r="1" fill="#43196B"/><circle cx="14.500" cy="10.500" r="1" fill="#43196B"/><path d="M9.500 13q2.500 2.400 5 0" fill="none" stroke="#43196B" stroke-width="1" stroke-linecap="round"/>`) + V('cut hid', 4, 62, 32, '0 0 24 24', `<path d="${STAR}" fill="none" stroke="#fff" stroke-width="3.800" stroke-linejoin="round"/><path d="${STAR}" fill="none" stroke="#9AA4C4" stroke-width="1.900" stroke-linejoin="round"/>`),
      p(c) {
        c.a('.ck', [{ opacity: 1, scale: 1 }, { opacity: 1, scale: 0, offset: .07 }, { opacity: 0, offset: .071 }, { opacity: 0, offset: .375 }, { opacity: 1, scale: '1 .7', translate: '0 0', offset: .38 }, { opacity: 1, scale: '.95 1.1', translate: '0 0', offset: .5 }, { opacity: 1, scale: 1, translate: '8cqw -46cqw', rotate: '360deg', offset: .66, easing: 'ease-in' }, { opacity: 1, scale: 1, translate: '0 0', rotate: '720deg', offset: .82 }, { opacity: 1, scale: '1.15 .85', translate: '0 0', rotate: '720deg', offset: .87 }, { opacity: 1, scale: 1, translate: '0 0', rotate: '720deg' }], 3600);
        c.a('.dgh', [{ opacity: 1, scale: 0 }, { opacity: 1, scale: '1.1 .9', offset: .14 }, { opacity: 1, scale: '1 1', offset: .25 }, { opacity: 1, scale: '1 1', offset: .42 }, { opacity: 1, scale: '1.08 .8', offset: .47 }, { opacity: 1, scale: '1 1', offset: .55 }, { opacity: 1, scale: '1 1', offset: .82 }, { opacity: 0, scale: .6 }], 2700, 150);
        c.a('.cut', [{ opacity: 1, translate: '0 -100cqw', easing: 'ease-in' }, { opacity: 1, translate: '0 4cqw', scale: '1 .9', offset: .45 }, { opacity: 1, translate: '0 4cqw', scale: '1 .9', offset: .6 }, { opacity: 1, translate: '0 -100cqw' }], 1500, 650);
        for (let i = 0; i < 9; i++) c.puff(19 + rnd(-15, 15), 92 + rnd(-6, 3), rnd(3, 7), 1330 + i * 8, '#fff')
      }
    },
    kiss: {
      h: I('mer', 4, 64, 32, 'k-meringue') + R(6, i => V('lip hid', [44, 66, 14, 78, 50, 30][i], [62, 40, 36, 68, 20, 14][i], [17, 14, 15, 13, 15, 12][i], '0 0 48 34', O(lips)).replace('<svg', `<svg data-i="${i}"`)) + B('mw', 28, 57, 'מואה!'),
      p(c) {
        c.a('.mer', [{ scale: '1 1' }, { scale: '1.12 .86' }, { scale: '.92 1.12' }, { scale: '1 1' }], 380, 0, { n: 6, o: '50% 100%' });
        c.q('.lip').forEach((e, i) => c.an(e, [{ opacity: 0, scale: 2.6, rotate: '0deg' }, { opacity: 1, scale: .86, rotate: `${[-14, 12, 18, -10, -22, 9][i]}deg`, offset: .09 }, { opacity: 1, scale: 1, rotate: `${[-14, 12, 18, -10, -22, 9][i]}deg`, offset: .14 }, { opacity: 1, scale: 1, rotate: `${[-14, 12, 18, -10, -22, 9][i]}deg`, offset: .8 }, { opacity: 0, scale: 1, rotate: `${[-14, 12, 18, -10, -22, 9][i]}deg` }], 2700 - i * 150, 200 + i * 300));
        c.a('.mw', c.pop, 1200, 1700)
      }
    },
    choc: {
      h: V('pop', 6, 53, 26, '0 0 74 128', `<g class="o"><circle cx="37" cy="37" r="34"/><rect x="33" y="60" width="8" height="66" rx="4"/></g><rect x="33" y="60" width="8" height="66" rx="4" fill="#FFE2B8"/><g class="bl"><circle cx="37" cy="37" r="34" fill="#5A2E1C"/><path d="M12 32a26 26 0 0 1 15-19" fill="none" stroke="#9A6248" stroke-width="5" stroke-linecap="round"/>${R(16, i => { const g = i * 2.4, r = 7 + i * 1.45; return `<g transform="translate(${(37 + Math.cos(g) * r).toFixed(1)} ${(37 + Math.sin(g) * r).toFixed(1)}) rotate(${i * 47})"><rect class="sp" data-i="${i}" x="-4.500" y="-2" width="9" height="4" rx="2" fill="${PAL[i % 6]}"/></g>` })}</g>`),
      p(c) {
        c.a('.sp', [{ transform: 'scale(1)' }, { transform: 'scale(0)', offset: .1 }, { transform: 'scale(0)', offset: .35 }, { transform: 'scale(1.7)', offset: .45 }, { transform: 'scale(1)', offset: .55 }, { transform: 'scale(1)' }], 2600, 0, { s: 55 });
        c.a('.bl', [{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], 2900);
        c.a('.pop', [{ rotate: '0deg' }, { rotate: '-12deg' }, { rotate: '12deg' }, { rotate: '-9deg' }, { rotate: '7deg' }, { rotate: '0deg' }], 3000, 0, { o: '50% 100%' });
        for (let i = 0; i < 30; i++) c.rain(i < 12 ? rnd(4, 34) : rnd(0, c.W), 500 + i * 45, PAL[i % 6], i < 12 ? 62 : 104)
      }
    },
    pizza: {
      h: V('pz', 3, 60, 37, '0 0 100 100', `${O(`<path d="${sector(0, 5.24, 48)}" fill="#E59A3C"/><path d="${sector(.05, 5.19, 41)}" fill="#FFDB6B"/>`)}${pep([[72, 66], [50, 78], [30, 62], [28, 38], [48, 24], [54, 60]])}<g class="str"><path class="ln" d="M54 45C62 48 66 34 74 35M60 32C68 38 70 24 78 26M66 48C74 54 80 40 88 43" fill="none" stroke="#FFDB6B" stroke-width="4" stroke-linecap="round"/></g><g class="slc">${O(`<path d="${sector(5.28, 6.24, 48)}" fill="#E59A3C"/><path d="${sector(5.33, 6.19, 41)}" fill="#FFE38A"/>`)}${pep([[75, 35]])}</g>`),
      p(c) {
        c.a('.slc', [{ transform: 'translate(0,0)' }, { transform: 'translate(5px,-3px)', offset: .12 }, { transform: 'translate(3px,-2px)', offset: .2 }, { transform: 'translate(62px,-38px) rotate(10deg)', offset: .5 }, { transform: 'translate(66px,-44px) rotate(14deg)', offset: .62 }, { transform: 'translate(82px,-56px) rotate(-6deg)', offset: .68 }, { transform: 'translate(82px,-56px) rotate(8deg)', offset: .78 }, { transform: 'translate(0,0)', offset: .95 }, { transform: 'translate(0,0)' }], 3300);
        c.a('.str', [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(.3)', opacity: 1, offset: .2 }, { transform: 'scale(2.5,2.3)', opacity: 1, offset: .5 }, { transform: 'scale(2.7,2.5)', opacity: 1, offset: .62 }, { transform: 'scale(.4,.3)', opacity: 1, offset: .67 }, { transform: 'scale(.2)', opacity: 0, offset: .72 }, { transform: 'scale(.2)', opacity: 0 }], 3300);
        c.a('.pz', [{ rotate: '0deg' }, { rotate: '-7deg', offset: .5 }, { rotate: '-9deg', offset: .62 }, { rotate: '6deg', offset: .7 }, { rotate: '0deg', offset: .8 }, { rotate: '0deg' }], 3300)
      }
    }
  };

  let busy = null;
  const mk = (st, k) => {
    const f = F[k], el = document.createElement('span'); el.className = 'fun f-' + k; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = (f.v ? `<i class="veil" style="background:${f.v}"></i>` : '') + `<span class="sq">${f.h}</span>`;
    st.insertBefore(el, st.querySelector('.say')); const sq = el.querySelector('.sq'); let L = [], T = [], tmp = [], on = false;
    const c = {
      s: {}, W: 100, q: s => [...sq.querySelectorAll(s)],
      pop: [{ opacity: 1, scale: 0 }, { opacity: 1, scale: 1.2, offset: .15 }, { opacity: 1, scale: 1, offset: .24 }, { opacity: 1, scale: 1, offset: .86 }, { opacity: 0, scale: .7 }],
      an(e, fr, d, w = 0, o = {}) { if (o.o) e.style.transformOrigin = o.o; const x = e.animate(fr, { duration: d, delay: w, iterations: o.n || 1, direction: o.alt ? 'alternate' : 'normal', easing: 'linear', fill: 'none' }); if (!fr.some(z => z.easing)) x.effect.updateTiming({ easing: o.e || (fr.length > 3 ? 'linear' : 'ease-in-out') }); L.push(x); return x },
      a(s, fr, d, w = 0, o = {}) { c.q(s).forEach(e => c.an(e, fr.map(z => ({ ...(o.e || z.easing || fr.length < 3 ? {} : { easing: 'ease-in-out' }), ...z })), d, w + (o.s || 0) * (+e.dataset.i || 0), o)) },
      path: (n, f, g) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, p = f(t); return { translate: `${p[0].toFixed(2)}cqw ${p[1].toFixed(2)}cqw`, ...(g ? g(t) : {}) } }),
      turn(v, t) { if (!t) c.s.r = v; while (v - c.s.r > 180) v -= 360; while (v - c.s.r < -180) v += 360; return c.s.r = v },
      later(d, f) { T.push(setTimeout(f, d)) },
      veil(d) { const v = el.querySelector('.veil'); L.push(v.animate([{ opacity: 0 }, { opacity: 1, offset: .14 }, { opacity: 1, offset: .82 }, { opacity: 0 }], { duration: d })) },
      dot(x, y, w, cls, col, fr, d, dl = 0, e = 'ease-out') { const i = document.createElement('i'); i.className = 'p ' + cls; i.style.cssText = `left:${x}%;top:${y}%;width:${w}%;background:${col};opacity:0`; sq.append(i); tmp.push(i); const z = i.animate(fr, { duration: d, delay: dl, easing: e }); z.onfinish = () => i.remove(); L.push(z) },
      puff(x, y, r, d, col) { c.dot(x - r / 2, y - r / 2, r, 'dt', col, [{ opacity: .95, scale: .3 }, { opacity: .9, scale: 1.3, offset: .4 }, { opacity: 0, scale: 1.7, translate: `${rnd(-9, 9)}cqw ${rnd(-5, 3)}cqw` }], rnd(500, 850), d) },
      bit(x, y, d, col) { const a = rnd(-12, 12); c.dot(x, y, rnd(1.6, 3), 'dt', col, [{ opacity: 1, translate: '0 0' }, { opacity: 1, translate: `${a * .6}cqw ${rnd(-12, -5)}cqw`, offset: .4 }, { opacity: 0, translate: `${a}cqw 16cqw` }], 620, d) },
      spark(x, y, d = 0) { const w = rnd(3, 6.5); c.dot(x - w / 2, y - w / 2, w, 'sk', any(['#FFC93C', '#fff', '#FFC93C', '#FF9BC4']), [{ opacity: 1, scale: 0, rotate: '0deg' }, { opacity: 1, scale: 1, rotate: '50deg', offset: .35 }, { opacity: 0, scale: .2, rotate: '130deg', translate: `${rnd(-4, 4)}cqw ${rnd(3, 11)}cqw` }], rnd(600, 950), d) },
      rain(x, d, col, y) { c.dot(x, -6, 3.2, 'sprk', col, [{ opacity: 1, translate: '0 0', rotate: '0deg' }, { opacity: 1, translate: `0 ${y}cqw`, rotate: `${rnd(180, 700)}deg` }], y * 9, d, 'ease-in') }
    };
    const size = () => { const r = st.getBoundingClientRect(); c.W = r.width / r.height * 100; return r };
    const stop = () => { L.forEach(a => a.cancel()); T.forEach(clearTimeout); tmp.forEach(i => i.remove()); L = []; T = []; tmp = []; on = false; if (busy === me) busy = null };

    /* שרביט פרפר: הפרפר עף אחרי העכבר, משאיר אבק כוכבים וחוזר לנחות */
    let goal = null, raf = 0;
    const chase = auto => {
      if (on) return; on = true; busy = me; size(); const e = c.q('.bfly')[0], W = c.q('.wing').map(w => w.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(.28)' }], { duration: 125, iterations: Infinity, direction: 'alternate' })); L.push(...W);
      let x = 0, y = 0, vx = 0, vy = 0, last = performance.now(), t0 = last, tr = 0;
      const step = n => {
        const dt = Math.min(.034, (n - last) / 1000), t = (n - t0) / 1000; last = n; if (still || !st.isConnected) { cancelAnimationFrame(raf); e.style.translate = e.style.rotate = ''; stop(); return }
        if (auto && t < 3) goal = [c.W * .5 + Math.sin(t * 2.4 + 3.6) * c.W * .36, 40 + Math.sin(t * 4.8) * 24]; else if (auto) goal = null;
        const gx = goal ? goal[0] - 18 + Math.sin(t * 5) * 5 : 0, gy = goal ? goal[1] - 86 + Math.cos(t * 7) * 4 : 0;
        vx += ((gx - x) * 26 - vx * 6.5) * dt; vy += ((gy - y) * 26 - vy * 6.5) * dt; x += vx * dt; y += vy * dt;
        e.style.translate = `${x.toFixed(2)}cqw ${y.toFixed(2)}cqw`; e.style.rotate = `${Math.max(-38, Math.min(38, vx * .4)).toFixed(1)}deg`;
        if (n > tr && Math.hypot(vx, vy) > 14) { tr = n + 55; c.spark(18 + x + rnd(-4, 4), 78 + y + rnd(-3, 5)) }
        if (!goal && Math.hypot(x, y) < .5 && Math.hypot(vx, vy) < 3) { e.style.translate = e.style.rotate = ''; W.forEach(w => w.cancel()); on = false; if (busy === me) busy = null; L = []; tmp = tmp.filter(i => i.isConnected); return }
        raf = requestAnimationFrame(step)
      }; raf = requestAnimationFrame(step)
    };
    const play = () => { if (on || still) return; if (f.follow) return chase(true); on = true; busy = me; size(); f.p(c); const A = L; Promise.allSettled(A.map(a => a.finished)).then(() => { if (L === A) stop() }) };
    const me = { st, play, stop, k, h: st.dataset.fun };
    if (f.follow) {
      st.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || still) return; const r = size(); goal = [(e.clientX - r.left) / r.height * 100, (e.clientY - r.top) / r.height * 100]; chase() });
      st.addEventListener('pointerleave', () => goal = null)
    } else st.addEventListener('pointerenter', e => e.pointerType === 'mouse' && play());
    st.addEventListener('focus', () => st.matches(':focus-visible') && play());
    return me
  };

  const all = [];
  // בדף הבית: כרטיסי היצירה. בעמודי הערכות: הצילומים של היצירות, וגם לחיצה מפעילה את המדבקה
  window.craftFun = () => { document.querySelectorAll('#craft .card .stage,#mg .card .stage[data-open^="c:"],.half[data-fun]').forEach(st => { if (st._fun) return; const h = st.dataset.fun, k = h || st.closest('.card').dataset.id.slice(2); if (!F[k]) return; const m = st._fun = mk(st, k); all.push(m); if (h) st.addEventListener('click', () => m.play()) }) }; window.craftFun();
  /* בטלפון אין עכבר: המדבקה של הכרטיס שבאמצע המסך מתנגנת, אחת בכל פעם.
     בעמודי הערכות זה קורה גם במחשב, וחוזר על עצמו כל עוד הצילום במרכז */
  {
    const touch = matchMedia('(hover:none)').matches, seen = new Set, mk = o => new IntersectionObserver(E => E.forEach(e => { const m = all.find(m => m.st === e.target); e.isIntersecting ? (m.at = performance.now() + 1500, seen.add(m)) : (seen.delete(m), m.done = 0) }), o);
    const io = mk({ rootMargin: '-28% 0px -28% 0px', threshold: .6 }), big = mk({ rootMargin: '-12% 0px -16% 0px', threshold: .6 });
    all.forEach(m => m.h ? big.observe(m.st) : (touch || m.st.closest('#mg')) && io.observe(m.st));
    setInterval(() => { if (busy || still || document.hidden) return; const n = performance.now(), m = [...seen].find(m => m.h ? n > m.at : !m.done); if (m) { m.done = 1; m.at = n + 8200; m.play() } }, 500)
  }
  new MutationObserver(() => still && all.forEach(m => m.stop())).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
}
