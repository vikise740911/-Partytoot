/* מעקב כניסות והורדות של Google Analytics.
   כל עוד השורה הבאה ריקה, שום דבר לא נטען ולא נשלח. כשיהיה חשבון, מדביקים בה את המספר שמתחיל ב־G- */
const GA_ID='';
if(GA_ID&&location.hostname.endsWith('partytoot.co.il')){
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.append(s);
window.dataLayer=[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID,{allow_google_signals:false});
// איזה קובץ הורידו, ומה הוסיפו למסיבה
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".pdf"]'),b=e.target.closest('[data-add]');
if(a)gtag('event','pdf_download',{file:decodeURIComponent(a.href.split('/').pop())});
if(b)gtag('event','add_to_party',{item:b.dataset.add})})}
