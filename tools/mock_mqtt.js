
var mqtt={connect:function(url,opts){var h={};var c={subs:[],on:function(e,f){(h[e]=h[e]||[]).push(f);return c;},
 subscribe:function(tp){c.subs=[].concat(tp).map(function(t){return new RegExp('^'+t.replace(/#$/,'.*')+'$');});window.__brokerSub(c.subs.map(function(r){return r.source;}));},
 publish:function(t,m,o){window.__brokerPub(t,String(m),!!(o&&o.retain));},end:function(){}};
 window.__deliver=function(t,m){if(c.subs.some(function(r){return r.test(t);}))(h.message||[]).forEach(function(f){f(t,m);});};
 setTimeout(function(){(h.connect||[]).forEach(function(f){f();});},30);return c;}};
