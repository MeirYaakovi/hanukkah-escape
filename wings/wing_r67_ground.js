/* wing_r67_ground (ריצה 67): קומת הקרקע. 2 משחקי חדר (garage "פריצת הארגז" מאסטרמיינד, hall "פירמידת הסופגניות" סכומים; מתחלפים 50/50 עם הקיים, CASTLE.r67force כופה) + 3 חפצים h67_ (ערפל בהפקה, כרטסת בארכיון, מצוף פעמון במרפסת הכחולה) + תיקון חפיפה: שלט "מחיאות כפיים" הסתיר את שלט ON AIR בהפקה. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r67_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},anim={},NOW=0;
function F(id){(C.feats=C.feats||[]).push('r67:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r67_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12),UCN=new T.CylinderGeometry(.15,1,1,10);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r67=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r67_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r67force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR67=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r67games=C.r67games||{})[id]=f;reg(key,id);
}

/* מוסך: פריצת הארגז. מנעול של 4 צבעים שונים מתוך 6, 8 ניסיונות; בכל ניסיון נאמר כמה במקום הנכון וכמה בצבע נכון במקום שגוי */
try{variant('garage','garage_codebreak',function(box,g){
  head(box,'🔐 פריצת הארגז','בארגז הכלים מנעול עם 4 צבעים שונים (מתוך 6). בחרו 4 צבעים וקבלו רמז: ✔ צבע נכון במקום נכון, ◐ צבע נכון במקום שגוי. יש 8 ניסיונות.');
  var COL=['#e53935','#fdd835','#43a39b','#1e88e5','#8e24aa','#fb8c00'],NM=['אדום','צהוב','ירוק','כחול','סגול','כתום'];
  var pool=[0,1,2,3,4,5],sec=[],i;
  for(i=0;i<4;i++)sec.push(pool.splice(rnd(pool.length),1)[0]);
  var cur=[],tries=0,MAX=8;
  var hist=el('div','display:flex;flex-direction:column;gap:3px;max-height:190px;overflow:auto;margin:4px auto;max-width:320px;direction:ltr',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
  var slots=[];
  function dot(par,c,sz){var d=el('div','width:'+sz+'px;height:'+sz+'px;border-radius:50%;border:2px solid rgba(255,255,255,.35);background:'+(c==null?'rgba(255,255,255,.08)':COL[c]),null,par);return d;}
  function paintRow(){row.textContent='';for(var k=0;k<4;k++)dot(row,cur[k],34);}
  var pal=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px 0;direction:ltr',null,box);
  var msg=el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);
  function guess(){
    var ex=0,ms=0,k,j;
    for(k=0;k<4;k++){if(cur[k]===sec[k])ex++;else if(sec.indexOf(cur[k])>=0)ms++;}
    tries++;
    var r=el('div','display:flex;align-items:center;gap:8px;justify-content:center',null,hist);
    for(k=0;k<4;k++)dot(r,cur[k],22);
    el('span','font-size:15px;min-width:90px;text-align:center','✔ '+ex+'  ◐ '+ms,r);
    hist.scrollTop=hist.scrollHeight;
    if(ex===4){msg.textContent='🎉 המנעול נפתח!';sfx('ok');tone(600,900,.3,'sine',.06);g.later(function(){g.win('פרצתם את ארגז הכלים.');},500);return;}
    sfx('bad');cur=[];paintRow();
    if(tries>=MAX){msg.textContent='נגמרו הניסיונות. המנעול התאפס, נסו שוב.';tries=0;hist.textContent='';sec=[];pool=[0,1,2,3,4,5];for(j=0;j<4;j++)sec.push(pool.splice(rnd(pool.length),1)[0]);}
    else msg.textContent='נותרו '+(MAX-tries)+' ניסיונות.';
  }
  function add(c){if(g.won||cur.length>=4)return;if(cur.indexOf(c)>=0){msg.textContent='כל צבע מופיע במנעול פעם אחת בלבד.';sfx('bad');return;}cur.push(c);sfx('pick');paintRow();if(cur.length===4)guess();}
  for(i=0;i<6;i++)(function(c){var b=el('button',BTN+'width:48px;background:'+COL[c],null,pal);b.setAttribute('aria-label',NM[c]);b.onclick=function(){add(c);};})(i);
  var un=el('button',BTN+'display:block;margin:6px auto;padding:0 18px;font-size:15px','⌫ מחקו',box);un.onclick=function(){if(g.won)return;cur.pop();paintRow();};
  paintRow();
  g.solve=function(){cur=[];for(var k=0;k<4;k++)cur.push(sec[k]);paintRow();guess();};
});}catch(e){ERR('game garage',e);}

/* סלון: פירמידת הסופגניות. כל משבצת היא סכום שתי המשבצות שמתחתיה. קובעים את שורת התחתית כך שהמספרים הגלויים יתאימו */
try{variant('hall','hall_pyramid',function(box,g){
  head(box,'🍩 פירמידת הסופגניות','כל משבצת שווה לסכום שתי המשבצות שמתחתיה. כוונו את ארבע המשבצות התחתונות (1 עד 9) כך שכל המספרים הזהובים יתאימו, ואז לחצו "בדקו".');
  function calc(b){var r=[b.slice()],k,j;for(k=1;k<4;k++){var p=r[k-1],n=[];for(j=0;j<p.length-1;j++)n.push(p[j]+p[j+1]);r.push(n);}return r;}
  var sol,rev,tries=0;
  function allRev(){var a=[];for(var r=1;r<4;r++)for(var c=0;c<4-r;c++)a.push([r,c]);return a;}
  function count(rv,P){var n=0,a,b,c,d,q,ok,k;for(a=1;a<10;a++)for(b=1;b<10;b++)for(c=1;c<10;c++)for(d=1;d<10;d++){q=calc([a,b,c,d]);ok=true;for(k=0;k<rv.length;k++)if(q[rv[k][0]][rv[k][1]]!==P[rv[k][0]][rv[k][1]]){ok=false;break;}if(ok)n++;if(n>1)return n;}return n;}
  do{sol=[1+rnd(9),1+rnd(9),1+rnd(9),1+rnd(9)];var P=calc(sol),pl=allRev(),rv=[];while(rv.length<4)rv.push(pl.splice(rnd(pl.length),1)[0]);tries++;if(count(rv,P)===1){rev=rv;break;}}while(tries<150);
  if(!rev)rev=allRev();
  var tgt=calc(sol),cur=[1,1,1,1];
  var wrap=el('div','display:flex;flex-direction:column;align-items:center;gap:5px;margin:6px 0;direction:ltr',null,box);
  var cells=[];
  function isRev(r,c){for(var k=0;k<rev.length;k++)if(rev[k][0]===r&&rev[k][1]===c)return true;return false;}
  for(var r=3;r>=0;r--){var rw=el('div','display:flex;gap:5px',null,wrap);cells[r]=[];for(var c=0;c<4-r;c++){
    if(r===0){(function(c){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:2px',null,rw);
      var up=el('button',BTN+'min-height:30px;min-width:56px;font-size:14px','▲',col),cell=el('div','min-width:56px;height:44px;line-height:44px;text-align:center;font-size:22px;font-weight:bold;border-radius:8px;background:rgba(255,255,255,.14);border:2px solid #9ad',null,col),dn=el('button',BTN+'min-height:30px;min-width:56px;font-size:14px','▼',col);
      up.setAttribute('aria-label','הגדילו');dn.setAttribute('aria-label','הקטינו');
      up.onclick=function(){if(g.won)return;cur[c]=cur[c]===9?1:cur[c]+1;paint();sfx('pick');};dn.onclick=function(){if(g.won)return;cur[c]=cur[c]===1?9:cur[c]-1;paint();sfx('pick');};cells[0][c]=cell;})(c);}
    else{var cl=el('div','min-width:56px;height:44px;line-height:44px;text-align:center;font-size:22px;font-weight:bold;border-radius:8px;'+(isRev(r,c)?'background:#6b4f12;color:#ffe9b0;border:2px solid #ffd24a':'background:rgba(255,255,255,.06);color:rgba(255,255,255,.45);border:2px dashed rgba(255,255,255,.3)'),isRev(r,c)?String(tgt[r][c]):'?',rw);cells[r][c]=cl;}
  }}
  function paint(){for(var c=0;c<4;c++)cells[0][c].textContent=cur[c];}
  var msg=el('div','text-align:center;font-size:15px;min-height:22px;margin:8px 0',null,box);
  var ok=el('button',BTN+'display:block;margin:0 auto;padding:0 22px;font-size:17px','בדקו',box);
  ok.onclick=function(){if(g.won)return;var q=calc(cur),bad=0,k;for(k=0;k<rev.length;k++)if(q[rev[k][0]][rev[k][1]]!==tgt[rev[k][0]][rev[k][1]])bad++;
    if(!bad){msg.textContent='🎉 הפירמידה מאוזנת!';sfx('ok');tone(520,780,.25,'sine',.06);g.later(function(){g.win('פירמידת הסופגניות הושלמה.');},500);}
    else{msg.textContent=bad===1?'מספר זהוב אחד עדיין לא מתאים.':bad+' מספרים זהובים עדיין לא מתאימים.';sfx('bad');}};
  paint();
  g.solve=function(){cur=sol.slice();paint();ok.onclick();};
});}catch(e){ERR('game hall',e);}

/* ===== תיקון חפיפה: שלט "מחיאות כפיים" (r60) נתלה בדיוק מול שלט ON AIR בהפקה והסתיר את חציו; מזיזים אותו ואת אזור הלחיצה שלו הצידה אל הקיר המערבי ===== */
try{var DX=-2.35,moved=0;
  scene.children.forEach(function(o){if(o.userData&&o.userData.r60&&o.isGroup&&Math.abs(o.position.y-3.15)<.01&&Math.abs(o.position.x)<.05&&o.position.z>6&&o.position.z<10){o.position.x+=DX;moved++;}
    if(o.userData&&o.userData.item==='h60_applause'){o.position.x+=DX;moved++;}});
  if(moved)reg('studio_signfix','studio');
}catch(e){ERR('signfix',e);}

/* ===== חפצים ===== */
/* 1. הפקה: מכונת ערפל על רגליים, לחיצה פולטת פאפים עולים */
try{var fg=grp(2.0,0,6.7,.3),fT=-9,PUF=[],pm=new T.MeshBasicMaterial({color:0xe6eaf2,transparent:true,opacity:.32,depthWrite:false});
  bx(fg,.1,.5,.1,M(0x222428,.5,.5),-.22,.25,-.12);bx(fg,.1,.5,.1,M(0x222428,.5,.5),.22,.25,-.12);bx(fg,.1,.5,.1,M(0x222428,.5,.5),0,.25,.18);
  bx(fg,.7,.26,.4,M(0x1c1d21,.4,.4),0,.62,0);bx(fg,.5,.04,.32,M(0x6b6f78,.4,.6),0,.77,0);
  cy(fg,.07,.14,M(0x888d96,.35,.7),0,.64,.26).rotation.x=PI/2;sp(fg,.025,.025,.025,MB(0xff4040),.28,.7,.21);
  for(var u=0;u<5;u++){var pf=new T.Mesh(US,pm);pf.visible=false;fg.add(pf);PUF.push(pf);}
  anim.fg=function(t){if(!inRoom('studio'))return;var p=(t-fT)/3.2;if(p<0||p>1){if(PUF[0].visible)for(var i=0;i<5;i++)PUF[i].visible=false;return;}
    for(var i=0;i<5;i++){var q=p*1.5-i*.12;if(q<0||q>1){PUF[i].visible=false;continue;}PUF[i].visible=true;var s=.08+q*.4;PUF[i].scale.set(s,s*.8,s);PUF[i].position.set(Math.sin(i*2+t)*.08*q+.05*i,.64+q*1.1,.35+q*.5);}};
  hit('h67_fog',2.0,.7,6.7,.6,function(){fT=NOW;sfx('pick');tone(140,90,.9,'sawtooth',.03);say(['🌫️ מכונת הערפל נושפת. הבמה נראית דרמטית מאוד, בעיקר לנעלים.','🌫️ "קאט!" צעק הבמאי, כי אי אפשר לראות את השחקנים.','🌫️ ערפל על הבמה. כל מי שנכנס לשם הופך לבלש.']);});
  reg('studio_fog','studio');}catch(e){ERR('fog',e);}

/* 2. ארכיון: ארון כרטסת קטן, לחיצה שולפת מגירה וקופץ ממנה כרטיס */
try{var cc=grp(-6.2,0,4.95,0),cT=-9,dr=[],cm=M(0x6a4a2a,.7);
  bx(cc,1.1,1.2,.5,cm,0,.6,0);
  for(var r=0;r<3;r++)for(var c=0;c<3;c++){var d=new T.Group();d.position.set(-.34+c*.34,.2+r*.34,.26);cc.add(d);bx(d,.3,.28,.02,M(0x8a6238,.6),0,0,0);bx(d,.12,.03,.02,M(0xc9a24b,.4,.6),0,.04,.015);bx(d,.1,.05,.005,MB(0xf3ead0),0,-.06,.012);
    if(r===1&&c===1){bx(d,.28,.24,.28,M(0x7a5430,.7),0,0,-.15);}dr.push(d);}
  var card=bx(cc,.14,.09,.005,MB(0xfff6dc),0,0,0);card.visible=false;var mid=dr[4];
  anim.cc=function(t){if(!inRoom('archive'))return;var p=(t-cT)/3;if(p<0||p>1){if(mid.position.z!==.26){mid.position.z=.26;card.visible=false;}return;}
    var o=p<.2?p/.2:(p>.8?(1-p)/.2:1);mid.position.z=.26+o*.22;card.visible=p>.2&&p<.8;if(card.visible){var q=(p-.2)/.6;card.position.set(0,.55+Math.sin(PI*Math.min(1,q*1.2))*.3,.55+q*.15);card.rotation.z=q*6;}};
  hit('h67_catalog',-6.2,.7,5.4,.7,function(){cT=NOW;sfx('pick');tone(220,330,.12,'triangle',.04);say(['🗄️ כרטסת. הכרטיס אומר: "ראו גם: כרטיס אחר".','🗄️ מגירה נשלפה, כרטיס עף. הספרנית הרימה גבה.','🗄️ בכרטסת כתוב הכול. רק לא איפה היא.']);});
  reg('archive_catalog','archive');}catch(e){ERR('catalog',e);}

/* 3. מרפסת בריכה כחולה: מצוף פעמון אדום-לבן, מתנדנד ומצלצל בלחיצה */
try{var bg=grp(4.4,0,-7.8,0),bT=-9,bt=new T.Group();bg.add(bt);
  cy(bg,.05,.1,M(0x3a3a3a,.6),0,.05,0);
  var bb=new T.Group();bb.position.y=.12;bg.add(bb);
  cy(bb,.2,.18,M(0xd32f2f,.6),0,.09,0);cy(bb,.17,.2,M(0xf5f5f5,.6),0,.28,0);cy(bb,.14,.2,M(0xd32f2f,.6),0,.48,0);
  bx(bb,.03,.35,.03,M(0x555a62,.5,.5),-.1,.8,0);bx(bb,.03,.35,.03,M(0x555a62,.5,.5),.1,.8,0);bx(bb,.24,.03,.03,M(0x555a62,.5,.5),0,.98,0);
  var bell=new T.Group();bell.position.y=.96;bb.add(bell);var bs=new T.Mesh(new T.CylinderGeometry(.04,.11,.14,12,1,true),new T.MeshStandardMaterial({color:0xc9a24b,roughness:.35,metalness:.7,side:T.DoubleSide}));bs.position.y=-.08;bell.add(bs);sp(bell,.025,.025,.025,M(0x333333,.5),0,-.16,0);
  anim.bg=function(t){if(!inRoom('pool_b'))return;var a=bT>t-3?Math.max(0,1-(t-bT)/3):0;bb.rotation.z=Math.sin(t*(a>0?5:.9))*(.04+a*.18);bb.rotation.x=Math.cos(t*.7)*.03;bell.rotation.z=Math.sin(t*(a>0?11:1.3))*(.1+a*.6);};
  hit('h67_buoybell',4.4,.7,-7.8,.7,function(){bT=NOW;sfx('pick');tone(880,820,.7,'sine',.07);setTimeout(function(){tone(1180,1100,.6,'sine',.04);},180);say(['🔔 דונג! מצוף פעמון. הוא מזהיר את הדגים מהסופגניות.','🔔 המצוף מצלצל לאנשהו בים, וגם בבריכה.','🔔 צלצול של ספינה. כאן הספינה היחידה היא הסדין שעל הכיסא.']);});
  reg('pool_b_buoybell','pool_b');}catch(e){ERR('buoybell',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
