
var mqtt={connect:function(url,opts){var h={};var c={subs:[],on:function(e,f){(h[e]=h[e]||[]).push(f);return c;},
 subscribe:function(tp){c.subs=[].concat(tp).map(function(t){return new RegExp('^'+t.replace(/#$/,'.*')+'$');});window.__brokerSub(c.subs.map(function(r){return r.source;}));},
 publish:function(t,m,o){if(window.__offline)return;window.__brokerPub(t,String(m),!!(o&&o.retain));},end:function(){}};
 window.__deliver=function(t,m){if(window.__offline)return;if(c.subs.some(function(r){return r.test(t);}))(h.message||[]).forEach(function(f){f(t,m);});};
 window.__drop=function(){window.__offline=true;(h.close||[]).forEach(function(f){f();});};
 /* __offline: מדמה ניתוק רשת; חיבורים חדשים נכשלים עד שמחזירים false */
 if(window.__offline){setTimeout(function(){(h.close||[]).forEach(function(f){f();});},50);return c;}
 setTimeout(function(){(h.connect||[]).forEach(function(f){f();});},30);return c;}};
