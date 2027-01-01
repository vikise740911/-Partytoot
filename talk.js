/* צרו איתנו קשר */
{
const Q=s=>document.querySelector(s),env=Q('#mail'),A='PartyToot.contact@gmail.com',wait=m=>new Promise(r=>setTimeout(r,m)),quiet=()=>document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
/* כפתור, כותרת המכתב, ומה שכתוב בו. זה גם הנושא והפתיח של המייל */
const L=[['שאלה על PartyTOOT','שלום, רציתי לשאול','רציתי לשאול משהו על המסיבה שאנחנו מתכננים:'],['משהו לא עובד באתר','שלום, משהו לא עובד','ניסיתי להוריד או לפתוח באתר את:'],['רעיון לערכה חדשה','שלום, יש לי רעיון','היינו שמחים לערכה או לבינגו בנושא:'],['פנייה של ספק מסיבות','שלום, אנחנו ספקים','אנחנו מכינים למסיבות:'],['איך הייתה המסיבה שלנו','תודה, היה כיף!','הכנו מסיבה בנושא, והכי אהבנו את:','אפשר לפרסם את זה באתר, עם השם הפרטי:']];
let k=0,job=0;const B=[...document.querySelectorAll('.tps .chip')];
const put=()=>{Q('.let b').textContent=L[k][1];Q('.let p').textContent=L[k][2];Q('#tkm').href=`mailto:${A}?subject=${encodeURIComponent(L[k][0])}&body=${encodeURIComponent('שלום,\n'+L[k][2]+'\n\n'+(L[k][3]?L[k][3]+'\n':''))}`};put();
const hop=()=>Q('.prt').animate([{transform:'none'},{transform:'scale(1.06,.92)',offset:.18},{transform:'translateY(-13%) rotate(-7deg)',offset:.5},{transform:'scale(1.05,.94)',offset:.82},{transform:'none'}],{duration:620,easing:'ease-out'});
const pick=async n=>{if(n===k)return;k=n;B.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));const j=++job;if(quiet())return put();env.classList.add('half');await wait(280);if(j!==job)return;put();env.classList.remove('half');hop()};
B.forEach((b,i)=>b.onclick=()=>pick(i));
/* קישורים מהתחתית: קופצים לכאן, והכפתור של הספקים גם בוחר את הנושא שלו */
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#talk"]');if(!a)return;e.preventDefault();history.replaceState(null,'','#talk');Q('#talk').scrollIntoView({behavior:quiet()?'auto':'smooth'});if(a.dataset.t)pick(+a.dataset.t)});
const T0=new URLSearchParams(location.search).get('t');if(L[T0]){k=+T0;B.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));put()}
let fly=0;Q('#tkm').onclick=async e=>{if(quiet())return;const touch=matchMedia('(hover:none)').matches;if(!touch)e.preventDefault();if(fly)return;fly=1;const to=Q('#tkm').href;env.classList.add('in');await wait(420);env.classList.add('shut');await wait(480);
await env.animate([{transform:'none'},{transform:'translate(5%,5%) rotate(4deg)',offset:.25},{transform:'translate(-90%,-80%) rotate(-16deg) scale(.35)',opacity:1,offset:.9},{transform:'translate(-100%,-90%) rotate(-18deg) scale(.3)',opacity:0}],{duration:900,easing:'cubic-bezier(.5,0,.7,.6)',fill:'forwards'}).finished;
if(!touch)location.href=to;await wait(700);env.getAnimations().forEach(a=>a.cancel());env.classList.remove('shut');env.animate([{transform:'translateY(30%)',opacity:0},{transform:'none',opacity:1}],{duration:500,easing:'ease-out'});await wait(420);env.classList.remove('in');fly=0};
Q('#tkc').onclick=async()=>{const b=Q('#tkc');try{await navigator.clipboard.writeText(A);b.textContent='הכתובת הועתקה'}catch{b.textContent=A}await wait(2600);b.textContent='להעתקת הכתובת'};
new IntersectionObserver((E,o)=>E.forEach(e=>{if(e.isIntersecting){o.disconnect();setTimeout(()=>{env.classList.remove('in');window.__o=1;quiet()||setTimeout(hop,450)},quiet()?0:350)}}),{threshold:.45}).observe(env)}
