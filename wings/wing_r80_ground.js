/* wing_r80_ground (ריצה 80): קומת הקרקע. 2 משחקי חדר (exit_b "חידת הגלילות", pool_b "מיון הבקבוקים"; מתחלפים 50/50 מול הקיים, CASTLE.r80force כופה) + 4 חפצים h80_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r80_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r80:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r80_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r80=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r80_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r80force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR80=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r80games=C.r80games||{})[id]=f;reg(key,id);
}

/* יציאת הכחולים: חידת הגלילות. 3x3 אסימונים בשלושה צבעים. מגלגלים שורות ועמודות עד שכל שורה בצבע אחד */
try{variant('exit_b','exit_b_rollers',function(box,g){
  head(box,'🎡 חידת הגלילות','תשעה אסימונים בשלושה צבעים. כפתור החץ ליד שורה מזיז אותה צעד אחד ימינה, והכפתור מעל עמודה מזיז אותה צעד למטה. מה שיוצא בצד חוזר בצד השני. סדרו שכל שורה תהיה בצבע אחד.');
  var CO=['#e63946','#3a86ff','#ffd23f'],st,mv=0,res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px',null,box),cells=[];
  function solved(s){for(var r=0;r<3;r++)if(s[r*3]!==s[r*3+1]||s[r*3]!==s[r*3+2])return false;return true;}
  function mvS(s,k){var n=s.slice(),i;if(k<3){var r=k;n[r*3]=s[r*3+2];n[r*3+1]=s[r*3];n[r*3+2]=s[r*3+1];}else{var c=k-3;n[c]=s[6+c];n[3+c]=s[c];n[6+c]=s[3+c];}return n;}
  function init(){do{st=[0,0,0,1,1,1,2,2,2];for(var i=0;i<14;i++)st=mvS(st,rnd(6));}while(solved(st));mv=0;}
  var gd=el('div','display:grid;grid-template-columns:repeat(4,48px);grid-template-rows:repeat(4,48px);gap:5px;justify-content:center;margin:0 auto 8px;direction:ltr',null,box);
  el('div','',null,gd);
  for(var c=0;c<3;c++)(function(c){var b=el('button',BTN+'width:48px;height:48px;font-size:22px',null,gd);b.textContent='⬇';b.setAttribute('aria-label','הזיזו עמודה למטה');b.onclick=function(){turn(3+c);};})(c);
  for(var r=0;r<3;r++){for(var c2=0;c2<3;c2++){cells.push(el('div','width:48px;height:48px;border-radius:50%;border:2px solid rgba(255,255,255,.5);box-sizing:border-box',null,gd));}
    (function(r){var b=el('button',BTN+'width:48px;height:48px;font-size:22px',null,gd);b.textContent='➡';b.setAttribute('aria-label','הזיזו שורה ימינה');b.onclick=function(){turn(r);};})(r);}
  function paint(){for(var i=0;i<9;i++)cells[i].style.background=CO[st[i]];res.textContent='מהלכים: '+mv;}
  function turn(k){if(g.won||g.fin)return;st=mvS(st,k);mv++;sfx('pick');tone(300+k*40,330+k*40,.05,'triangle',.04);paint();
    if(solved(st)){g.fin=true;res.textContent='🎉 כל שורה בצבע אחד ב-'+mv+' מהלכים!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('כל השורות סודרו בצבע אחד.');},500);}}
  var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ ערבוב מחדש',box);rs.onclick=function(){if(g.won||g.fin)return;init();paint();};
  init();paint();
  g.solve=function(){var key=function(s){return s.join('');},seen={},q=[[st,[]]],path=null;seen[key(st)]=1;
    for(var h=0;h<q.length&&!path;h++){var cur=q[h];if(solved(cur[0])){path=cur[1];break;}for(var k=0;k<6;k++){var n=mvS(cur[0],k),kk=key(n);if(seen[kk])continue;seen[kk]=1;q.push([n,cur[1].concat(k)]);}}
    (path||[]).forEach(function(k){turn(k);});};
});}catch(e){ERR('game exit_b',e);}

/* מרפסת הכחולים: מיון בקבוקי הבריכה. מוזגים רק על אותו צבע או על בקבוק ריק, עד שכל בקבוק מלא בצבע אחד */
try{variant('pool_b','pool_b_bottles',function(box,g){
  head(box,'🧴 מיון הבקבוקים','שלושה צבעי מיץ מעורבבים בחמישה בקבוקים, ושניים מהם ריקים. לחצו על בקבוק ואז על בקבוק אחר כדי לשפוך אליו. שופכים רק על אותו צבע או על בקבוק ריק, ורק אם יש מקום. כל בקבוק צריך להיות מלא בצבע אחד.');
  var CO=['#e63946','#2a9d8f','#ffd23f'],CAP=4,N=5,t,sel=-1,res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px',null,box),tb=[];
  function done0(x){return x.every(function(a){return a.length===0||(a.length===CAP&&a.every(function(v){return v===a[0];}));});}
  function pour(x,a,b){if(a===b||!x[a].length||x[b].length>=CAP)return null;var c=x[a][x[a].length-1];if(x[b].length&&x[b][x[b].length-1]!==c)return null;var n=x.map(function(q){return q.slice();});while(n[a].length&&n[a][n[a].length-1]===c&&n[b].length<CAP)n[b].push(n[a].pop());return n;}
  function key(x){return x.map(function(a){return a.join('');}).join('|');}
  function path(x){var seen={},q=[[x,[]]];seen[key(x)]=1;for(var h=0;h<q.length&&q.length<30000;h++){var cur=q[h];if(done0(cur[0]))return cur[1];for(var a=0;a<N;a++)for(var b=0;b<N;b++){var n=pour(cur[0],a,b);if(!n)continue;var k=key(n);if(seen[k])continue;seen[k]=1;q.push([n,cur[1].concat([[a,b]])]);}}return null;}
  function init(){var tries=0;do{var u=[0,0,0,0,1,1,1,1,2,2,2,2];for(var i=u.length-1;i>0;i--){var j=rnd(i+1),w=u[i];u[i]=u[j];u[j]=w;}t=[u.slice(0,4),u.slice(4,8),u.slice(8,12),[],[]];tries++;}while((done0(t)||!path(t))&&tries<40);sel=-1;}
  var row=el('div','display:flex;gap:6px;justify-content:center;margin:0 auto 10px;direction:ltr',null,box);
  for(var i=0;i<N;i++)(function(i){var b=el('button','width:52px;height:136px;padding:3px;border-radius:12px 12px 22px 22px;border:3px solid rgba(255,255,255,.4);background:rgba(255,255,255,.06);display:flex;flex-direction:column-reverse;gap:2px;cursor:pointer;touch-action:manipulation',null,row);b.setAttribute('aria-label','בקבוק');b.onclick=function(){tap(i);};tb.push(b);})(i);
  function paint(){for(var i=0;i<N;i++){var b=tb[i];b.textContent='';b.style.borderColor=i===sel?'#ffe9b0':'rgba(255,255,255,.4)';t[i].forEach(function(v){el('div','flex:0 0 28px;border-radius:5px;background:'+CO[v],null,b);});}}
  function tap(i){if(g.won||g.fin)return;if(sel<0){if(t[i].length){sel=i;sfx('pick');paint();}return;}
    if(sel===i){sel=-1;paint();return;}var n=pour(t,sel,i);if(!n){sfx('bad');res.textContent='אי אפשר לשפוך לשם.';sel=-1;paint();return;}
    t=n;sel=-1;res.textContent='';sfx('pick');tone(500,380,.12,'sine',.04);paint();
    if(done0(t)){g.fin=true;res.textContent='🎉 כל בקבוק בצבע אחד!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('הבקבוקים מוינו לפי צבע.');},500);}}
  var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ ערבוב מחדש',box);rs.onclick=function(){if(g.won||g.fin)return;init();res.textContent='';paint();};
  init();paint();
  g.solve=function(){var p=path(t)||[];p.forEach(function(m){tap(m[0]);tap(m[1]);});};
});}catch(e){ERR('game pool_b',e);}

/* ===== חפצים ===== */
var anim={},NOW=0,PG=new T.PlaneGeometry(1,1),UT=new T.TorusGeometry(1,.07,6,18),UCI=new T.CircleGeometry(1,24);
function noise(dur,vol,f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var n=Math.floor(AC.sampleRate*dur),b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);var s=AC.createBufferSource(),g=AC.createGain(),fl=AC.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f||2000;g.gain.value=vol||.12;s.buffer=b;s.connect(fl);fl.connect(g);g.connect(AC.destination);s.start();}catch(e){}}
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
var POS=window.R80POS||{};
function tor(g,r,tube,m,x,y,z,rx,ry){var o=new T.Mesh(UT,m);o.scale.set(r,r,r*tube);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,0);g.add(o);return o;}
/* 1. מבוא המגדל: קטפולטת צעצוע מעץ. לחיצה משגרת כדור שחוזר לכף */
try{var P=POS.cat||[-1.45,-9.8],cg=grp(P[0],0,P[1],POS.catR!=null?POS.catR:PI/2),ct=-9,cwd=M(0x8a5a2b,.7),cwd2=M(0x5a3a1a,.8),cbm=M(0xc0392b,.5),cbl=new T.Group();
  bx(cg,.7,.06,.34,cwd2,0,.03,0);bx(cg,.06,.34,.05,cwd,0,.23,.13);bx(cg,.06,.34,.05,cwd,0,.23,-.13);
  var arm=new T.Group();arm.position.set(0,.4,0);cg.add(arm);bx(arm,.55,.04,.05,cwd,.12,0,0);cy(arm,.07,.03,cwd2,.38,.03,0);bx(arm,.05,.12,.05,cwd2,-.2,-.05,0);
  var cball=sp(cg,.045,.045,.045,cbm,.5,.5,0);
  anim.ca=function(t){if(!inRoom('tower'))return;var e=t-ct,ph=e<.35?e/.35:0;
    if(e<0||e>2){arm.rotation.z=-.12+Math.sin(t*.8)*.03;cball.position.set(.5,.5,0);return;}
    if(e<.35){arm.rotation.z=-.12+ph*.9;cball.position.set(.5-ph*.12,.5+ph*.1,0);}
    else if(e<1.6){var u=(e-.35)/1.25;arm.rotation.z=.78-u*.9;cball.position.set(.38-Math.sin(u*PI)*.0+u*.1,.5+Math.sin(u*PI)*.9,0);if(u>.9)cball.position.x=.5;}
    else{arm.rotation.z=-.12;cball.position.set(.5,.5,0);}};
  hit('h80_catapult',P[0]+.1,.5,P[1],.8,function(){ct=NOW;sfx('pick');tone(200,700,.25,'triangle',.04);say(['🏹 קטפולטת צעצוע מעץ. הכדור מגיע עד התקרה וחוזר לכף, כי מהנדס זה לא סתם בנאי.','🏹 המהנדס הקטן מודיע: טווח הירי הוא בדיוק אפס, אבל עם סטייל.']);});
  reg('tower_catapult','tower');}catch(e){ERR('catapult',e);}
/* 3. מרפסת האדומים: תמנון מתנפח, זרועות מתנדנדות */
try{var P3=POS.oct||[-6.3,-10.3],og=grp(P3[0],POS.octY||-.1,P3[1],POS.octR!=null?POS.octR:.6),ok=0,oa=[],om=M(0xff7aa8,.35),om2=M(0xffffff,.4),om3=M(0x222222,.3);
  var ob=new T.Group();og.add(ob);
  sp(ob,.32,.3,.32,om,0,.62,0);sp(ob,.05,.07,.04,om2,-.1,.64,.29);sp(ob,.05,.07,.04,om2,.1,.64,.29);sp(ob,.02,.03,.02,om3,-.1,.64,.33);sp(ob,.02,.03,.02,om3,.1,.64,.33);
  for(var u=0;u<6;u++){var pv=new T.Group(),an=u*PI/3;pv.position.set(Math.cos(an)*.2,.4,Math.sin(an)*.2);pv.rotation.y=-an;ob.add(pv);var tn=cy(pv,.06,.4,om,.12,-.04,0);tn.rotation.z=-1.1;oa.push(pv);}
  anim.oc=function(t){if(!inRoom('pool_r'))return;var s=ok>t,k=s?3.2:1;ob.position.y=Math.sin(t*1.1)*.025+(s?Math.abs(Math.sin(t*5))*.06:0);ob.rotation.y=Math.sin(t*.4)*.2;for(var u=0;u<6;u++)oa[u].rotation.z=Math.sin(t*k*1.5+u*1.05)*(s?.35:.15);};
  hit('h80_octopus',P3[0],.7,P3[1],.8,function(){ok=NOW+2.2;sfx('pick');tone(900,500,.15,'sine',.05);tone(500,900,.15,'sine',.04);say(['🐙 תמנון מתנפח! שמונה זרועות, ואפס רגליים שנכנסות למים.','🐙 התמנון נאנח בקול שלא ברור אם זה אוויר או רגש.']);});
  reg('pool_r_octopus','pool_r');}catch(e){ERR('octopus',e);}
/* 4. מרפסת הכחולים: סוס ים מתנפח */
try{var P4=POS.sh||[9.3,-10.9],sg=grp(P4[0],POS.shY||-.1,P4[1],POS.shR!=null?POS.shR:-.6),sk=0,sb=new T.Group(),sm=M(0x19b5a5,.35),sm2=M(0xffd23f,.4),sm3=M(0x111111,.3);
  sg.add(sb);
  var sx=[[0,.95,0,.2],[0,.78,.03,.2],[0,.6,.02,.18],[0,.43,-.02,.15],[0,.28,-.07,.12],[0,.18,-.15,.09],[0,.14,-.23,.07]];
  sx.forEach(function(q){sp(sb,q[3],q[3]*1.1,q[3],sm,q[0],q[1],q[2]);});
  sp(sb,.15,.15,.15,sm,0,1.14,.08);cy(sb,.045,.22,sm,0,1.1,.28).rotation.x=PI/2-.2;
  sp(sb,.04,.05,.03,sm3,-.11,1.18,.14);sp(sb,.04,.05,.03,sm3,.11,1.18,.14);
  var fn=bx(sb,.04,.28,.26,sm2,0,.92,-.22);fn.rotation.x=.3;
  for(var u=0;u<5;u++)sp(sb,.05,.04,.05,sm2,0,.68+u*.11-.0,-.18-u*.0).scale.set(.04,.05,.04);
  var tl=tor(sb,.12,1,sm2,0,.08,-.26,0,PI/2);
  anim.sh=function(t){if(!inRoom('pool_b'))return;var s=sk>t;sb.position.y=Math.sin(t*(s?3.5:1.2))*(s?.05:.03);sb.rotation.z=Math.sin(t*(s?2.8:.8))*(s?.14:.06);sb.rotation.y=Math.sin(t*.5)*.25;};
  hit('h80_seahorse',P4[0],.8,P4[1],.8,function(){sk=NOW+2.5;sfx('pick');tone(600,900,.2,'sine',.04);say(['🪸 סוס ים מתנפח. בטבע האבא נושא את ההריון, והסוס הזה רק נושא אוויר.','🪸 סוס הים מנסה לשחות באוויר. הוא עדיין לא החליט אם זה עובד.']);});
  reg('pool_b_seahorse','pool_b');}catch(e){ERR('seahorse',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
