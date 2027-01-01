// רכיבים משותפים לכל העמודים: כרטיס, חלון הסבר ורשימת "המסיבה שלי"
const W='pdf/',$=i=>document.getElementById(i);
const url=f=>W+encodeURI(f.split('/').pop()).replace(/#/g,'%23');
const get=(n,f,c='btn',l='')=>`<a class="${c}" href="${url(f)}" target="_blank" rel="noopener"${l?` aria-label="${l}"`:''}>${n}</a>`;
const spr=(k,i)=>`background-image:url(img/s-${k}.webp);background-position:${i%5*25}% ${Math.floor(i/5)*20}%`;
const KN={pir:'פיראטים',fai:'פיות',spa:'חלל',coo:'ילדים מבשלים',paj:"מסיבת פיג'מות"},KS={pir:'pir',fai:'fai',spa:'spa',coo:'coo',paj:'pjb'};
// צבע אחד לכל נושא, בכל מקום באתר. T הוא צבע הטקסט שמעליו

const tk=id=>{const[t,k]=id.split(':');return t==='g'?(G[k].l?G[k].i[0].slice(0,3):NPI[G[k].h]):t==='c'?'':k};
const kn=k=>k==='paj'?KN[k]:'יום הולדת '+KN[k];
const NPI={'דייג הפתעות':'fish','נחש מה ההפתעה':'gift','משחק השוקולד':'choc','מרוץ הכדור':'ball'};
const LS={'p:pir':'pir1','p:fai':'fai2','p:coo':'coo1','p:paj':'pjb1','h:pir':'pir3','h:fai':'fai5'};
/* קישוטים: איזה דף זה, ואיך קוראים לו */
const dk=n=>n.startsWith('כרזה')?'post':n==='דגלים'?'flags':n.startsWith('הדפס')?(n.endsWith('בנות')?'cake2':'cake'):n==='עיגולים'?'circ':'ast',DC={post:'כרזה על הדלת',flags:'שרשרת דגלים',cake:'הדפס לעוגה',cake2:'הדפס לעוגה',circ:'עיגולים לקאפקייקס',ast:'מדבקות אסטרונאוטים'};
/* המשחק או היצירה של כל תחנה בערכה */
const HOW=(i,t)=>{const h={hat:'c:hat',wand:'c:wand',rocket:'c:rocket',alien:'c:alien',mask:'c:mask',pizza:'c:pizza',bingo:'b:'+KS[t],parcel:'p:'+t,hunt:'h:'+t,solar:'g:מערכת השמש',quiz:'g:חידון החלל',target:'g:קליעה למטרה',truth:'g:אמת או חובה'}[i];return h&&h[0]==='g'?'g:'+G.findIndex(g=>g.h===h.slice(2)):h};
/* דף הוראות להורדה לכל משחק ויצירה שאין להם קובץ אחר. נוצר בכלי instructions.py */
const INS={'g:8':'Surprise Fishing','g:9':'Guess the Surprise','g:10':'Chocolate Game','g:11':'Ball Race','c:bunny':'Sock Bunny','c:butterfly':'Butterfly','c:flower':'Laughing Flower','c:box':'Pencil Box','c:basket':'Basket','c:man':'Mr Elastic','c:plant':'Flower Pot','c:notes':'Fridge Notes','c:carton':'Treasure Carton','c:choc':'Chocolate Balls','c:pizza':'Personal Pizza','c:kiss':'Meringue Kisses','c:cook':'Shaped Cookies'},insl=id=>INS[id]?{l:[['דף הוראות','Instructions/'+INS[id]+' - Instructions.pdf']]}:{};
/* הזמנים מופיעים רק בהסבר, לא בכרטיסים */
const isT=m=>/דקות/.test(m),TN='הערכה בלבד, לפעילות של 15 ילדים.';
const mins=m=>{const x=(m||[]).find(s=>s.includes('דקות'));return x?Math.max(...x.match(/\d+/g)):0};
const item=id=>{const[t,k]=id.split(':');
if(t==='b'){const b=B[k];return{h:'בינגו '+b.n,m:['כ־25 דקות','32 כרטיסים'],min:25,l:[['להורדה',b.f]],pic:`img/c-${k}0.webp`,d:'בכל משחק 32 כרטיסים שונים, 30 ציורים בפתקיות לגזירה ודף מעקב למי שמנהל את המשחק.',n:['דפי המשחק, מודפסים, רצוי על דף עבה','מספריים','קערה לפתקיות','מדבקות, טוש או צבע לסימון, לכל ילד'],p:['גוזרים את הכרטיסים ואת הפתקיות לפי הקווים.','מכניסים את הפתקיות לקערה.','שומרים בצד את דף המעקב, הדף עם כל הציורים.'],g:['כל ילד מקבל כרטיס, ומדבקות, טוש או צבע לסימון. בכל כרטיס שישה ציורים.','ילד או ילדת יום ההולדת מערבבים את הפתקיות, מוציאים אחת ומראים לכולם.','מניחים את הפתקית על הציור שלה בדף המעקב, כדי לזכור מה כבר יצא.','מי שהציור אצלו מסמן אותו בכרטיס.','ממשיכים לשלוף. מי שמסמן ראשון את כל ששת הציורים צועק בינגו!'],med:[`img/${k}-bingo.jpg`,`img/${k}-bingo2.jpg`]}}
if(t==='g'){const x=G[k];return{...x,...insl(id),min:mins(x.m),pic:x.f?`img/${x.f[0]}.jpg`:x.l?`img/${x.i[0]}.jpg`:`img/c-${NPI[x.h]}.webp`,med:x.f||x.l?[...(x.f||[]),...(x.i||[])].map(i=>`img/${i}.jpg`):null}}
if(t==='p'||t==='h'){const p=t==='p',x=G[p?0:1],s={paj:"פיג'מות"}[k]||KN[k],M='img/';return{...x,f:0,i:0,s,h:x.h+' '+s,min:mins(x.m),l:[['להורדה',x.l.find(l=>l[0]===({coo:'מבשלים'}[k]||s))[1]]],pic:`img/c-${LS[id]}.webp`,pp:p?[`img/${k}-parcel.jpg`,`${M}${k}-parcel2.jpg`]:[`${M}${k}-hunt-a.jpg`,`${M}${k}-hunt-b.jpg`],med:p?[`img/${k}-parcel.jpg`,`${M}${k}-parcel2.jpg`]:[`${M}${k}-hunt-a.jpg`,`${M}${k}-hunt-b.jpg`,`${M}${k}-hunt-c.jpg`,`img/gm-hunt${k==='pir'?2:''}.jpg`]}}
if(t==='c'){const x=K.find(c=>c.k===k);return{...x,...insl(id),p:null,ph:1,pic:`img/${x.v?x.v[0]:'cr-'+k}.jpg`}}
if(t==='k')return{h:kn(k),m:['שעתיים'],kit:1,l:T[k].stops.flatMap(s=>s[4]),pic:`img/c-${KS[k]}0.webp`};
if(t==='e'){const[n,f]=item('d:'+k).l[id.split(':')[2]],z=dk(n);return{h:DC[z]+(n.includes(',')?n.slice(n.indexOf(',')):'')+', '+KN[k],m:[],ph:1,l:[['להורדה',f]],pic:`img/room/card-${k}-${z}.webp`}}
return{h:'קישוטי '+KN[k],m:[],l:[...T[k].stops[0][4],...T[k].stops.at(-1)[4]],pic:`img/st-${T[k].s}.png`}};
/* סל המסיבה, נשמר בדפדפן. ערכה (k) או כל הקישוטים (d) נכנסים לסל כפריטים נפרדים */
const parts=id=>{const[t,k]=id.split(':');return t==='d'?item(id).l.map((_,i)=>`e:${k}:${i}`):t==='k'?[...T[k].stops.map(s=>HOW(s[3],k)).filter(Boolean),...parts('d:'+k)]:[id]};
let bag=[];try{bag=[...new Set(JSON.parse(localStorage.ptBag||'[]').flatMap(i=>{try{return parts(i).filter(p=>item(p).h)}catch{return[]}}))]}catch{}
try{localStorage.removeItem('ptNeed')}catch{}
let got={};try{got=JSON.parse(localStorage.ptDone||'{}')}catch{}
const save=()=>{try{localStorage.ptBag=JSON.stringify(bag)}catch{}},inBag=id=>parts(id).every(p=>bag.includes(p));
const BI='<svg class="p" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h18l-2 10H5zM7.5 10l3-6M16.5 10l-3-6M9.5 13.5v3M14.5 13.5v3"/></svg>',YI='<svg class="y" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l6 6L20.5 6"/></svg>',DI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v11M7 10l5 5 5-5M4 20h16"/></svg>';
/* הוסף למסיבה: הכפתור הראשי בכל האתר. dlb: הורדה מיידית של הקובץ, בחלון ההסבר ובסל */
const add=(id,h,c='',n='הוסף למסיבה')=>`<button type="button" class="add ${c}" data-add="${id}" aria-pressed="${inBag(id)}" aria-label="${n}: ${h}">${BI}${YI}<span class="ad"><span>${n==='הוסף למסיבה'?'למסיבה':n}</span><span>במסיבה</span></span></button>`;
const dlb=(n,f,h)=>`<a class="dlb${n?'':' i'}" href="${url(f)}" download="PartyTOOT - ${h}.pdf" data-f="${f}" aria-label="להורדה מיידית: ${h}" title="להורדה מיידית">${n?`<span>${n}</span>`:''}${DI}</a>`;
/* הזוג הקבוע: סל, ולידו הורדה מיידית. כשיש כמה קבצים האייקון פותח את החלון לבחירה. בלי קובץ אין אייקון */
const duo=(id,x=item(id))=>`<div class="duo">${add(id,x.h)}${!x.l||!x.l.length?'':x.l.length===1?dlb('',x.l[0][1],x.h):`<button type="button" class="dlb i" data-open="${id}" aria-haspopup="dialog" aria-label="בחירת קובץ להורדה: ${x.h}" title="להורדה">${DI}</button>`}</div>`;
const DDX={post:'מדפיסים ותולים על הדלת, שכולם יראו איפה המסיבה.',flags:'גוזרים את הדגלים ומחברים אותם לחוט או לסרט.',cake:'מדפיסים על דף אכיל, גוזרים לפי הקו ומניחים על העוגה. ההדפסה חייבת להיות בדיו אכיל, למשל בחנות לציוד אפייה.',circ:'גוזרים את העיגולים, מדביקים על קיסמים ותוקעים בקאפקייקס.',ast:'מדפיסים על דף מדבקות, לפי מספר הילדים, וגוזרים. כותבים על כל מדבקה את השם של אחד האסטרונאוטים ומדביקים על החולצה. בכל דף ארבע מדבקות.'};
const dls=(x,n='')=>(x.l||[]).map(([m,f])=>dlb(m==='להורדה'?n:m,f,m==='להורדה'?x.h:x.h+', '+m)).join('');
const sync=()=>{document.querySelectorAll('[data-add]').forEach(b=>b.setAttribute('aria-pressed',inBag(b.dataset.add)));document.querySelectorAll('.bag').forEach(b=>{b.querySelector('b').textContent=bag.length;b.classList.toggle('has',!!bag.length)});save()};
const drawBag=()=>{const I=bag.map(i=>[i,item(i)]),GR=[['משחקים','bgph'],['יצירות','c'],['קישוטים','e']].map(([n,k])=>[n,I.filter(([i])=>k.includes(i[0]))]).filter(([,l])=>l.length);
const row=([i,x])=>`<div class="it"><img${x.ph?' class="ph"':''} src="${x.pic}" alt=""><div><h3>${(p=>p?`<a href="${p}.html">${x.h}</a>`:x.h)(PG[i[0]==='p'?'g:חבילה עוברת':i[0]==='h'?'g:חפש את המטמון':i[0]==='g'?'g:'+x.h:i])}</h3>${x.l?`<div class="ln">${dls(x,'להורדה')}</div>`:'<p class="small">בלי הדפסה</p>'}</div><button type="button" class="x noprint" data-rm="${i}" aria-label="להסיר את ${x.h}">${XI}</button></div>`;
$('bagb').innerHTML=`<div class="hd"><h2 id="bt">המסיבה שלי</h2><button type="button" class="x noprint" data-x aria-label="סגירה">${XI}</button></div>`+(!I.length?`<div class="empty"><img class="st" src="img/c-pjb1.webp" alt=""><h3>הסל עוד ריק</h3><p>לוחצים על "למסיבה" ליד משחק, יצירה או קישוט, והכול נאסף כאן. מכאן גם מורידים את הקבצים, בחינם.</p></div>`:
GR.map(([n,l])=>`<h4>${n}</h4>${l.map(row).join('')}`).join('')+
zbox()+`<div class="files noprint"><button type="button" class="sec" data-clear>לרוקן את הסל</button></div><p class="sig"><img src="img/logo.svg" alt=""><span>PartyTOOT.co.il</span></p>`);mark2()};
/* כל קובצי הסל ב־ZIP אחד. נבנה בדפדפן של הגולש. הקבצים כבר דחוסים, אז רק אוספים אותם */
const zfiles=()=>{const u=new Map,names=new Set;bag.forEach(i=>{const x=item(i);(x.l||[]).forEach(([m,f])=>{if(u.has(f))return;const b=(x.h+(m==='להורדה'?'':', '+m)).replace(/[\\/:*?"<>|]/g,'').trim();let n=b,k=2;while(names.has(n))n=b+' '+k++;names.add(n);u.set(f,n+'.pdf')})});return[...u]};
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=t[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}})();
const mkzip=F=>{const d=new Date,tm=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,dt=d.getFullYear()-1980<<9|d.getMonth()+1<<5|d.getDate(),P=[],C=[];let o=0,cs=0;
F.forEach(([n,b])=>{const nm=new TextEncoder().encode(n),c=CRC(b),rec=(z,len)=>{const h=new DataView(new ArrayBuffer(len)),s=z?2:0;h.setUint32(0,z?0x02014b50:0x04034b50,true);if(z)h.setUint16(4,20,true);[[4,20],[6,0x800],[8,0],[10,tm],[12,dt]].forEach(([p,v])=>h.setUint16(p+s,v,true));[[14,c],[18,b.length],[22,b.length]].forEach(([p,v])=>h.setUint32(p+s,v,true));h.setUint16(26+s,nm.length,true);if(z)h.setUint32(42,o,true);return new Uint8Array(h.buffer)};
C.push(rec(1,46),nm);cs+=46+nm.length;P.push(rec(0,30),nm,b);o+=30+nm.length+b.length});
const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,F.length,true);e.setUint16(10,F.length,true);e.setUint32(12,cs,true);e.setUint32(16,o,true);return new Blob([...P,...C,e],{type:'application/zip'})};
let zurl='',zrun=0;const INAPP=/FBAN|FBAV|Instagram|; wv\)/.test(navigator.userAgent);
const zbox=()=>{zrun++;const n=zfiles().length;return n<2?'':`<div class="zip"><button type="button" class="btn" data-zip><span>להורדת כל הקבצים (ZIP)</span>${DI}</button><p class="small" role="status">${INAPP?'אם ההורדה לא מתחילה, פותחים את האתר בדפדפן הרגיל, למשל כרום או ספארי.':`${n} קבצים בקובץ אחד. אפשר גם להוריד כל קובץ בנפרד.`}</p></div>`};
const dozip=async b=>{const box=b.closest('.zip'),p=box.querySelector('p'),sp=b.querySelector('span'),L=zfiles(),me=++zrun,F=[];b.setAttribute('aria-disabled','true');sp.textContent='אוספים את הקבצים';
try{for(const[f,n]of L){p.textContent=`קובץ ${F.length+1} מתוך ${L.length}`;const r=await fetch(url(f));if(!r.ok)throw 0;F.push([n,new Uint8Array(await r.arrayBuffer())]);if(me!==zrun)return}
if(zurl)URL.revokeObjectURL(zurl);zurl=URL.createObjectURL(mkzip(F));const a=document.createElement('a');a.className='btn';a.href=zurl;a.download='PartyTOOT - המסיבה שלי.zip';a.innerHTML=`<span>לשמירת ה־ZIP</span>${DI}`;b.replaceWith(a);p.textContent='הקובץ מוכן. ההורדה לא התחילה? לוחצים שוב על הכפתור.';a.click();
L.forEach(([f])=>got[f]=1);try{localStorage.ptDone=JSON.stringify(got)}catch{}mark2();dispatchEvent(new Event('dl'))}
catch{if(me!==zrun)return;b.removeAttribute('aria-disabled');sp.textContent='לנסות שוב';p.textContent='לא הצלחנו לאסוף את הקבצים. אפשר לנסות שוב, או להוריד כל קובץ בנפרד.'}};
const mark2=()=>document.querySelectorAll('.it .dlb').forEach(a=>a.classList.toggle('done',!!got[a.dataset.f]));
const XI='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"/></svg>';
/* חלון הסבר. הכפתורים נשארים תמיד למטה: הוספה לסל, והורדה מיידית */
const ls=(t,l,o)=>l?`<h4>${t}</h4><${o}>${l.map(x=>`<li>${x}</li>`).join('')}</${o}>`:'';
const show=id=>{const x=item(id),c=id[0]==='c';if(id[0]==='e')x.d=DDX[dk(item('d:'+id.split(':')[1]).l[id.split(':')[2]][0]).replace('cake2','cake')];
const fg=(t,s,h='')=>`<figure>${t?`<figcaption>${t}</figcaption>`:''}<img class="ph" src="img/${s}.jpg" alt="${h}"></figure>`;
const med=c?(x.b?fg('ככה מתחילים','cr-b-'+x.k):'')+(x.v?x.v.map((s,i)=>fg(x.b&&!i?'ככה זה נראה':'',s,x.h+', צילום '+(i+1))).join(''):x.b?fg('ככה זה יוצא','cr-'+x.k,x.h):`<img class="ph" src="${x.pic}" alt="${x.h}">`):x.med?x.med.map(m=>/gm-/.test(m)?`<img class="ph" src="${m}" alt="${x.il?'צילום להמחשה':'צילום מהמשחק'}: ${x.h}">`:`<img src="${m}" alt="דף מתוך ${x.h}">`).join(''):`<img class="${id[0]==='e'?'ph':'st nos'}" src="${x.pic}" alt="">`;
$('dlg').innerHTML=`<div class="dl2"><div class="txt"><div class="hd"><h2 id="dt" tabindex="-1">${x.h}</h2><button type="button" class="x" data-x aria-label="סגירה">${XI}</button></div>${x.m.length?`<p class="mt">${x.m.join(' · ')}</p>`+(x.m.some(isT)?`<p class="tn">${TN}</p>`:''):''}${x.d?`<p>${x.d}</p>`:''}${ls('מה צריך',x.n,'ul')}${ls('מכינים מראש',x.p,'ol')}${ls(c?'איך מכינים':'איך משחקים',x.g,'ol')}${x.x?`<details><summary>${x.x[0]}</summary><p>${x.x[1]}</p></details>`:''}<div class="files">${add(id,x.h)}${dls(x,'להורדה')}</div><p class="sig"><img src="img/logo.svg" alt=""><span>PartyTOOT.co.il</span></p></div><div class="med">${med}</div></div>`;
$('dlg').showModal();$('dlg').scrollTop=0;$('dt').focus({preventScroll:true})};
/* הכרטיס האחיד */
const card=(id,cls='')=>{const x=item(id),[t,k]=id.split(':');let pic,look='הצצה והסבר';
if(t==='b')pic=`<img class="pg b${/pir|spa|coo/.test(k)?'':' l'}" src="img/${k}-bingo2.jpg" alt="" loading="lazy"><img class="pg a" src="img/${k}-bingo.jpg" alt="" loading="lazy"><img class="lead-st st" src="${x.pic}" alt="" loading="lazy">`;
else if(t==='p'||t==='h')pic=`<img class="pg b" src="${x.pp[1]}" alt="" loading="lazy"><img class="pg a" src="${x.pp[0]}" alt="" loading="lazy"><img class="lead-st st" src="${x.pic}" alt="" loading="lazy">`;
else if(t==='c')pic=`<img class="ph" src="${x.pic}" alt="" loading="lazy">${x.v||x.b?`<img class="ph bf" src="img/${x.v?x.v[1]:'cr-b-'+k}.jpg" alt="" loading="lazy">`:''}<span class="say">הייתי ${x.w}</span>`;
else if(t==='g'){const im=(c,n,x='jpg')=>`<img class="${c}" src="img/${n}.${x}" alt="" loading="lazy">`,L=n=>/truth|rocks/.test(n)?' l':'';
/* צילום אמיתי בראש, הדף להדפסה מאחוריו ודמות מלפנים. בלי צילום: שני דפים ודמות. בלי דפים: חפץ, ודמות שמציצה מאחוריו */
if(x.tri)pic=im('pg b bk l',x.i[0])+`<span class="pg c snap">${im('',x.f[1])}</span><span class="pg a snap">${im('',x.f[0])}</span>`+im('lead-st st','c-'+x.c,'webp');
else if(x.f)pic=(x.i?im('pg b bk'+L(x.i[0]),x.i[0]):`<span class="pg b snap">${im('',x.f[1])}</span>`)+`<span class="pg a snap">${im('',x.f[0])}${x.f[1]&&x.i?im('two',x.f[1]):''}</span>`+im('lead-st st','c-'+x.c,'webp');
else if(x.i)pic=(x.i[1]?im('pg b',x.i[1]):'')+im('pg a'+(x.i[1]?'':' one'),x.i[0])+im('lead-st st','c-'+x.c,'webp');
else pic=im('pal st','c-'+x.b,'webp')+im('solo prop st','c-'+NPI[x.h],'webp')}
return `<article class="card ${cls}" data-id="${id}"><button type="button" class="stage" data-open="${id}" aria-haspopup="dialog" aria-label="הסבר על ${x.h}">${pic}<span class="look">${look}</span></button><h3><a data-open="${id}" href="${PG[t==='p'?'g:חבילה עוברת':t==='h'?'g:חפש את המטמון':t==='g'?'g:'+x.h:id]}.html">${x.s||x.h}</a></h3>${t==='c'||x.m.every(isT)?'':`<p class="mt">${x.m.filter(m=>!isT(m)).join(' · ')}</p>`}${t==='g'?`<p class="d">${x.d}</p>`:''}<div class="acts">${duo(id,x)}</div></article>`};
/* אירועים */
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
if(b=q('[data-add]')){const i=b.dataset.add,P=parts(i),was=inBag(i),first=!bag.length;bag=was?bag.filter(z=>!P.includes(z)):[...new Set([...bag,...P])];sync();document.querySelectorAll('.bag').forEach(g=>{g.classList.remove('hint');if(first){void g.offsetWidth;g.classList.add('hint')}g.classList.remove('bump');void g.offsetWidth;g.classList.add('bump')});$('live').textContent=was?'הוסר מהמסיבה שלי':'נוסף למסיבה שלי. מורידים את הקבצים מתוך המסיבה שלי'}
else if(b=q('a[data-f]')){got[b.dataset.f]=1;try{localStorage.ptDone=JSON.stringify(got)}catch{}mark2();dispatchEvent(new Event('dl'))}
else if(b=q('[data-open]')){if(b.tagName==='A'){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault()}show(b.dataset.open)}
else if(q('.bag')){drawBag();$('bag').showModal()}
else if(b=q('[data-rm]')){bag.splice(bag.indexOf(b.dataset.rm),1);sync();drawBag()}
else if(b=q('[data-zip]')){if(b.getAttribute('aria-disabled')!=='true')dozip(b)}
else if(q('[data-clear]')){bag=[];sync();drawBag()}
else if(b=q('[data-print]')){document.body.className=b.dataset.print;print()}
else if(q('[data-x]')||e.target.tagName==='DIALOG')(q('dialog')).close()});

document.body.insertAdjacentHTML('beforeend','<dialog id="dlg" aria-labelledby="dt"></dialog><dialog id="bag" aria-labelledby="bt"><div class="bagb" id="bagb"></div></dialog><p class="vh" id="live" aria-live="polite"></p>');
document.querySelectorAll('.bag').forEach(b=>b.insertAdjacentHTML('afterbegin',BI));sync();
/* תנועה: מי שביקש במכשיר שלו פחות תנועה מקבל את האתר בלי אנימציות */
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let still=RM;try{localStorage.removeItem('ptStill')}catch{}
const setStill=v=>{still=v;document.documentElement.classList.toggle('still',v)};
/* כניסה בתנועה כשמגיעים לפריט: הדפים עולים, המדבקה נדבקת והכותרת קופצת מילה אחר מילה */
// SLOW מאריך את התנועה, HOLD הוא ההשהיה לפני שהיא מתחילה (באלפיות שנייה)
const pops=(root=document)=>{if(still)return;let SLOW=1.55,HOLD=110;const E='cubic-bezier(.2,1.5,.4,1)',an=(e,f,d,w=0)=>e&&e.animate(f,{duration:d*SLOW,delay:HOLD+w*SLOW,easing:E,fill:'backwards'});
// בעמודי הערכות הכניסה קצרה יותר, כי הפעילות גדולה
// הכיתוב והכפתורים שמתחת לכותרת נכנסים מיד אחריה, ולא מחכים לה גלויים על המסך
const tail=h=>{const L=[];for(let n=h.nextElementSibling;n&&n.matches('p,.chips');n=n.nextElementSibling)L.push(n);return L};
const follow=(h,w)=>tail(h).forEach((n,i)=>{if(!n.classList.contains('rv'))return;n.classList.remove('rv');n.animate([{transform:'translateY(16px)',opacity:0},{transform:'none',opacity:1}],{duration:520,delay:HOLD+(w+140+i*90)*SLOW,easing:'ease-out',fill:'backwards'})});
const enter=(e,w)=>{const kit=e.matches('.stop');SLOW=kit?1.15:1.55;HOLD=kit?70:110;e.classList.remove('rv');if(e.matches('h2,h3'))follow(e,w);if(e.matches('.proom,.drow')){e.animate([{transform:'translateY(36px)',opacity:0},{transform:'none',opacity:1}],{duration:800,delay:HOLD+w*SLOW,easing:'ease-out',fill:'backwards'});return}if(e.matches('h2')){[...e.childNodes].forEach(n=>{if(n.nodeType===3)n.replaceWith(...n.data.split(/(\s+)/).map(t=>{if(!t.trim())return t;const b=document.createElement('span');b.style.display='inline-block';b.textContent=t;return b}))});[...e.children].forEach((b,i)=>an(b,[{transform:'translateY(70%) rotate(8deg) scale(.6)',opacity:0},{transform:'none',opacity:1}],620,i*85));return}
if(e.matches('.card,.stop')){const q=t=>e.querySelector(t);an(e.querySelector('.stage'),[{transform:'translateY(70px) scale(.72) rotate(-5deg)',opacity:0},{transform:'none',opacity:1}],640,w);an(q('.pg.b'),[{transform:'translateY(120%) rotate(-40deg)'},{}],700,w+140);an(q('.pg.a'),[{transform:'translateY(130%) rotate(40deg)'},{}],720,w+240);an(q('.lead-st')||q('.solo'),[{transform:'scale(2.6) rotate(-50deg)',opacity:0},{transform:'scale(.82) rotate(8deg)',opacity:1,offset:.6},{}],620,w+430);const sn=e.querySelectorAll('.snap img:not(.two)');sn.forEach(m=>m.animate([{filter:'brightness(1.9) saturate(0) contrast(.55)'},{filter:'brightness(1.9) saturate(0) contrast(.55)',offset:.25},{filter:'none'}],{duration:1500*SLOW,delay:HOLD+(w+320)*SLOW,easing:'ease-out',fill:'backwards'}));an(q('.pal'),[{transform:'translateY(75%) scale(.8)'},{transform:'translateY(-12%) scale(1.04)',offset:.6},{}],760,w+620);[...e.children].filter(c=>!c.matches('.stage')).forEach((c,i)=>an(c,[{transform:'translateY(18px)',opacity:0},{transform:'none',opacity:1}],420,w+180+i*60));return}
an(e,[{transform:'translateY(50px) scale(.85)',opacity:0},{transform:'none',opacity:1}],600,w)};
const pics=(e,max=700)=>{const m=[...e.querySelectorAll('img')].filter(i=>i.getAttribute('src')&&(!i.complete||!i.naturalWidth));return m.length?Promise.race([Promise.allSettled(m.map(i=>i.decode())),new Promise(r=>setTimeout(r,max))]):Promise.resolve()};
const io=new IntersectionObserver(L=>{let i=0;L.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||b.boundingClientRect.left-a.boundingClientRect.left).forEach(e=>{io.unobserve(e.target);const w=Math.min(6,i++)*70;pics(e.target).then(()=>enter(e.target,w))})},{rootMargin:'0px 0px -11% 0px'}),
// פעילות בעמוד ערכה היא גדולה, אז היא מחכה קצת יותר מהשאר
ioBig=new IntersectionObserver(L=>L.forEach(e=>{if(!e.isIntersecting)return;ioBig.unobserve(e.target);pics(e.target,500).then(()=>enter(e.target,0))}),{rootMargin:'0px 0px -17% 0px'});
// התמונות נטענות מראש, והכניסה מחכה להן (עד 0.7 שנייה), כדי שהתנועה תיראה גם בגלילה מהירה וברשת איטית
const near=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){near.unobserve(e.target);e.target.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')}}),{rootMargin:'2400px 0px'});
root.querySelectorAll('main section:not(.hero) h2,.card,.stop,.how li,.grp>h3,.proom,.drow').forEach(e=>{if(e.closest('.stop')&&e.matches('h2'))return;const r=e.getBoundingClientRect();if(r.bottom<0)return;e.classList.add('rv');if(e.matches('h2,h3'))tail(e).forEach(n=>n.classList.add('rv'));(e.matches('.stop')?ioBig:io).observe(e);near.observe(e)})};
setStill(still);
/* מציגים את העמוד פעם אחת, כשהוא שלם. אם משהו איטי, לא מחכים יותר משנייה וחצי */
const ready=(more=[])=>{const D=document,H=D.documentElement,im=[...D.querySelectorAll('.top img,.hero img')],w=[D.fonts.load('800 40px "Playpen Sans Hebrew"','אב'),D.fonts.load('400 18px Fredoka','אב'),D.fonts.load('600 18px Fredoka','אב'),...im.map(i=>i.decode()),...more.map(u=>{const i=new Image;i.src=u;return i.decode()})];
return Promise.race([Promise.allSettled(w),new Promise(r=>setTimeout(r,1500))]).then(()=>{const t=location.hash&&D.getElementById(location.hash.slice(1));if(t)t.scrollIntoView({behavior:'instant'});H.classList.replace('boot','booting');setTimeout(()=>H.classList.remove('booting'),450)})};
/* הצל מתחת לשורה העליונה מתחזק כשהתוכן עובר מתחתיו */
{const T=document.querySelector('.top'),f=()=>T.classList.toggle('scr',scrollY>12);addEventListener('scroll',f,{passive:true});f()}
