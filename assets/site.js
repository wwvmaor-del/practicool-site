(function(){var W=2592e6;try{var q=new URLSearchParams(location.search),r=document.referrer||'',rh='',c=null,lb='',paid=0;
try{rh=new URL(r).hostname}catch(e){}
var C=function(v,n){return (v||'').toLowerCase().replace(/[^a-z0-9._-]/g,'').slice(0,n)};
var us=C(q.get('utm_source'),30),um=C(q.get('utm_medium'),20),PM=/^(cpc|ppc|paid|paid_?social|paidsocial|ads?|display|video|pmax)$/.test(um);
var gk=q.get('gclid')?'gclid':q.get('gbraid')?'gbraid':q.get('wbraid')?'wbraid':'';
var gv=gk&&/^[A-Za-z0-9_-]{10,200}$/.test(q.get(gk))?q.get(gk):'';
var ig=/^(ig|instagram)/.test(us)||/(^|\.)instagram\.com$/.test(rh);
if(gk){c='GA';lb='מודעת גוגל';paid=1}
else if(us){var L={google:['GA','GO','גוגל'],bing:['BA','BI','בינג'],facebook:['FA','FB','פייסבוק'],fb:['FA','FB','פייסבוק'],meta:['FA','FB','פייסבוק'],ig:['IA','IG','אינסטגרם'],instagram:['IA','IG','אינסטגרם'],youtube:['YA','YT','יוטיוב'],tiktok:['TA','TT','טיקטוק'],linkedin:['LA','LI','לינקדאין']}[us];
 if(L){c=PM?L[0]:L[1];lb=L[2]+(PM?' (ממומן)':'')}else{c='UT';lb='קישור קמפיין'+(PM?' (ממומן)':'')}paid=PM?1:0}
else if(q.get('fbclid')){c=ig?'IG':'FB';lb=ig?'אינסטגרם':'פייסבוק'}
else if(rh&&rh!==location.hostname&&!/(^|\.)practicool\.co\.il$/.test(rh)){
 var A=[[/chatgpt|openai|perplexity|gemini\.google|copilot|claude\.ai/,'AI','בינה מלאכותית'],[/(^|\.)google\.|com\.google\.android\.googlequicksearchbox/,'GO','גוגל אורגני'],[/(^|\.)bing\.com$/,'BI','בינג'],[/facebook\.com$|(^|\.)fb\.(me|com)$|messenger\.com$/,'FB','פייסבוק'],[/(^|\.)instagram\.com$/,'IG','אינסטגרם'],[/youtube\.com$|youtu\.be$/,'YT','יוטיוב'],[/tiktok\.com$/,'TT','טיקטוק'],[/linkedin\.com$|lnkd\.in$/,'LI','לינקדאין']];
 c='RF';lb='קישור מאתר אחר';for(var i=0;i<A.length;i++)if(A[i][0].test(rh)){c=A[i][1];lb=A[i][2];break}}
if(c){var o=null;try{o=JSON.parse(localStorage.getItem('pc_src'))}catch(e){}
 var oldPaid=o&&o.p&&Date.now()-o.t<W;if(paid||!oldPaid)localStorage.setItem('pc_src',JSON.stringify({c:c,s:lb,k:gk,id:gv,p:paid,t:Date.now()}))}}catch(e){}
window.pcSrc=function(){try{var o=JSON.parse(localStorage.getItem('pc_src')||'null');if(o&&o.c&&Date.now()-o.t<W)return o}catch(e){}return {c:'DR',s:'ישיר / לא ידוע',k:'',id:'',p:0}};
window.pcWaTag=function(a){try{var o=pcSrc(),u=new URL(a.href),t=u.searchParams.get('text')||'';if(/ · קוד [A-Z]{2}\)\s*$/.test(t))return;
var m=t.match(/^([\s\S]*\(נשלח מהאתר[^()]*)\)\s*$/);t=m?m[1]+' · קוד '+o.c+')':(t?t+'\n':'')+'(נשלח מהאתר · קוד '+o.c+')';
u.searchParams.set('text',t);a.href=u.toString().replace(/\+/g,'%20')}catch(e){}};
var h=function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a)pcWaTag(a)};
document.addEventListener('click',h,true);document.addEventListener('auxclick',h,true)})();
(function(){
document.addEventListener('click',function(e){
var lk=e.target.closest&&e.target.closest('a[href]');if(lk&&window.gtag){var hr=lk.getAttribute('href')||'';if(hr.indexOf('wa.me')>-1||hr.indexOf('tel:')===0){gtag('event',hr.indexOf('tel:')===0?'phone_click':'whatsapp_click',{lead_source:pcSrc().c});gtag('event','conversion',{send_to:'AW-18594996295/KuZTCL3W8MQdEMfA5KJF',value:1,currency:'ILS'})}}
var h=document.querySelector('.hdr'),b=document.getElementById('nx-burger');
if(h&&b){if(e.target.closest('#nx-burger')){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');return}
if(e.target.closest('.hdr .nav a')){h.classList.remove('open');b.setAttribute('aria-expanded','false')}}
var t=e.target.closest('.pc-tour-btn');if(t){var w=t.parentNode,f=document.createElement('iframe');f.src=w.getAttribute('data-src');f.title='סיור תלת־ממד';f.allow='fullscreen';f.setAttribute('allowfullscreen','');w.appendChild(f);t.remove();return}
var v=e.target.closest('.pc-vid');if(v&&v.getAttribute('data-mp4')&&!v.querySelector('video')){var m=document.createElement('video');m.src=v.getAttribute('data-mp4');m.controls=true;m.autoplay=true;m.muted=true;m.playsInline=true;m.setAttribute('playsinline','');v.appendChild(m);m.play&&m.play().catch(function(){});return}if(v&&!v.getAttribute('data-mp4')&&!v.querySelector('iframe')){var y=document.createElement('iframe');y.src='https://www.youtube-nocookie.com/embed/'+v.getAttribute('data-yt')+'?autoplay=1&rel=0';y.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';y.title='סרטון';v.appendChild(y)}});
document.addEventListener('submit',function(e){
if(!e.target||e.target.id!=='nx-form')return;e.preventDefault();
var g=function(i){var x=document.getElementById(i);return x?x.value.trim():''};
if(!g('f-name')||!g('f-phone')){var d=document.getElementById('nx-done');d.hidden=false;d.textContent='נא למלא שם וטלפון.';return}
var m='פנייה מטופס האתר\nשם: '+g('f-name')+'\nטלפון: '+g('f-phone')+'\nעיר / פרויקט: '+g('f-city')+'\nסוג לקוח: '+g('f-who')+(g('f-msg')?'\nהודעה: '+g('f-msg'):'')+'\n(נשלח מהאתר · דף: '+document.body.getAttribute('data-page')+' · טופס)';
var u='https://wa.me/972515002490?text='+encodeURIComponent(m);
var f=e.target,btn=f.querySelector('button[type=submit]'),d3=document.getElementById('nx-done');
if(f.__busy)return;f.__busy=true;if(btn){btn.disabled=true;btn.textContent='שולח…'}
var hp=f.querySelector('[name=botcheck]');
var data={access_key:'0ac1bba8-fb1a-41e3-a861-c75ad4f730e2',subject:'פנייה חדשה מהאתר – '+g('f-name'),from_name:'אתר פרקטי-קור',
'שם':g('f-name'),'טלפון':g('f-phone'),'עיר / פרויקט':g('f-city'),'סוג לקוח':g('f-who'),'הודעה':g('f-msg'),
'נשלח מדף':document.body.getAttribute('data-page')||'','מקור הגעה':pcSrc().s,'מזהה קליק גוגל':(pcSrc().k?pcSrc().k+': '+pcSrc().id:''),botcheck:hp&&hp.checked?true:''};
fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
.then(function(r){return r.json()}).then(function(j){if(!j||!j.success)throw 0;
f.reset();if(btn){btn.textContent='נשלח ✓'}if(window.gtag)gtag('event','generate_lead',{method:'form'});d3.hidden=false;
d3.innerHTML='<b>תודה! קיבלנו את הפרטים ונחזור אליכם בהקדם.</b><br>רוצים מהר יותר? <a href="'+u+'" target="_blank" rel="noopener">המשיכו איתנו בוואטסאפ</a>'})
.catch(function(){f.__busy=false;if(btn){btn.disabled=false;btn.textContent='שלחו ונחזור אליכם'}d3.hidden=false;
d3.innerHTML='לא הצלחנו לשלוח כרגע. <a href="'+u+'" target="_blank" rel="noopener">שלחו לנו את הפנייה בוואטסאפ</a> או התקשרו 051-500-2490.'})});
})();
window.pcsInit=function(){
var el=document.getElementById('pcs-data');if(!el)return;var D=JSON.parse(el.textContent);
var nf=function(x){return x.toLocaleString('he-IL')};
var val=function(n){var c=document.querySelector('input[name="'+n+'"]:checked');return c?c.value:null};
var chosen=null;
var REC={live:['mini_split','mini_multi','vrf'],invest:['split','mini','mini_split']};
var TXT={big:'גדול',small:'קטן',unknown:'לא ידוע'};
function render(){
 var rooms=val('rooms'),shaft=val('shaft'),use=val('use');var res=document.getElementById('pcs-res');
 if(!rooms){return}
 document.getElementById('pcs-hint').hidden=true;res.hidden=false;if(shaft&&use&&!window.__pcsSeen){window.__pcsSeen=1;setTimeout(function(){res.scrollIntoView({behavior:'smooth',block:'start'})},150)}document.getElementById('pcs-note').hidden=false;document.getElementById('pcs-cta').hidden=false;
 var P=D.prices[rooms];var cards=D.options.map(function(o){
  var off=(shaft==='small'&&+rooms>=4&&(o.k==='split'||o.k==='mini_split'));
  var rec=!off&&REC[use].indexOf(o.k)>=0;
  return {o:o,off:off,rec:rec,p:P[o.k]||{}};
 });
 cards.sort(function(a,b){return (b.rec-a.rec)||(a.off-b.off)});
 if(!chosen||cards.some(function(c){return c.o.k===chosen&&c.off}))chosen=(cards.find(function(c){return c.rec})||cards[0]).o.k;
 res.innerHTML=cards.map(function(c){
  var rows='';
  if(c.p.il)rows+='<div class="pcs-row"><span>טורנדו, אלקטרה, תדיראן ועוד</span><b>'+nf(c.p.il[0])+' – '+nf(c.p.il[1])+' ₪</b></div>';
  if(c.p.jp)rows+='<div class="pcs-row"><span>מיצובישי הבי</span><b>החל מ-'+nf(c.p.jp[0])+' ₪</b></div>';
  var badge=c.off?'<span class="pcs-badge no">לא מתאים למסתור קטן בדירה כזו</span>':(c.rec?'<span class="pcs-badge">מתאים לכם</span>':'');
  var nm=c.o.n,ds=c.o.d;
  if(rooms==='6'&&c.o.k==='mini'){nm='מיני מרכזי + עילי בחדר הורים';ds='בדירת 6 חדרים: מיני לסלון ולחדרים · מזגן עילי בחדר ההורים'}
  return '<button type="button" class="pcs-card'+(c.off?' off':'')+'" data-k="'+c.o.k+'" aria-pressed="'+(c.o.k===chosen)+'"'+(c.off?' disabled':'')+'>'+badge+'<h3>'+nm+'</h3><p class="d">'+ds+'</p>'+rows+'</button>';
 }).join('');
 var opt=D.options.find(function(o){return o.k===chosen});
 var sum='דירת '+(rooms==='6'?'6+':rooms)+' חדרים · מסתור: '+TXT[shaft]+' · '+(use==='live'?'למגורים':'להשקעה')+'\nהאפשרות שמעניינת אותי: '+((rooms==='6'&&opt.k==='mini')?'מיני מרכזי + עילי בחדר הורים':opt.n)+'\n(נשלח מהאתר · מחשבון מחיר)';
 document.getElementById('pcs-wa').href='https://wa.me/'+D.wa+'?text='+encodeURIComponent('שלום, אשמח להצעת מחיר מדויקת.\n'+sum);
 document.getElementById('pcs-plan').href='https://wa.me/'+D.wa+'?text='+encodeURIComponent('שלום, מצרף/ת תוכנית דירה ואשמח לקבל סיור תלת־ממד והצעה.\n'+sum);
}
window.__pcs={render:render,pick:function(k){chosen=k;render()}};
if(!window.__pcsBound){window.__pcsBound=1;
document.addEventListener('change',function(e){if(e.target.closest&&e.target.closest('#pcs'))window.__pcs.render()});
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.pcs-card');if(c&&!c.disabled){window.__pcs.pick(c.getAttribute('data-k'))}});}
render();
};
window.pcsInit();