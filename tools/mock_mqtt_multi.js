/* שרת MQTT מדומה. בדיקות רשת יכולות להגדיר window.__mockDown (השרת מושבת), window.__mockDownUrls (רשימת כתובות מושבתות), window.__mockDrop() (ניתוק פתאומי).
   אם קיים window.__brokerPubU/__brokerSubU מועברת גם כתובת השרת, כך שלכל שרת יש מצב שמור משלו. */
var mqtt={connect:function(url,opts){var h={};var c={subs:[],dead:false,on:function(e,f){(h[e]=h[e]||[]).push(f);return c;},
 subscribe:function(tp){c.subs=[].concat(tp).map(function(t){return new RegExp('^'+t.replace(/#$/,'.*')+'$');});var rs=c.subs.map(function(r){return r.source;});if(window.__brokerSubU)window.__brokerSubU(url,rs);else window.__brokerSub(rs);},
 publish:function(t,m,o){if(c.dead||window.__mockDown||(window.__mockDownUrls||[]).indexOf(url)>=0)return;var rt=!!(o&&o.retain);if(window.__brokerPubU)window.__brokerPubU(url,t,String(m),rt);else window.__brokerPub(t,String(m),rt);},
 end:function(){c.dead=true;}};
 /* כמה חיבורים בו-זמנית (חיבור בדיקה לשרת הבית): ההודעות מועברות לכל חיבור פעיל, והניתוק פוגע בחיבורים עם מינוי */
 (window.__mc=window.__mc||[]).push({c:c,h:h});
 window.__deliver=function(t,m){window.__mc.forEach(function(x){if(!x.c.dead&&x.c.subs.some(function(r){return r.test(t);}))(x.h.message||[]).forEach(function(f){f(t,m);});});};
 window.__mockDrop=function(){window.__mc.forEach(function(x){if(x.c.dead||!x.c.subs.length)return;x.c.dead=true;(x.h.close||[]).forEach(function(f){f();});});};
 setTimeout(function(){
  if(window.__mockDown||(window.__mockDownUrls||[]).indexOf(url)>=0){c.dead=true;(h.error||[]).forEach(function(f){f(new Error('down'));});return;}
  (h.connect||[]).forEach(function(f){f();});},30);return c;}};
