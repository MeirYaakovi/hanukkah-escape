/* wing_r30_ground (ריצה 27): קומת הקרקע. 3 משחקי חדר (garage "תיבת ההילוכים" פאזל הזזה, archive "מקלות הארכיון" ניים, studio "קוד הצבעים" מאסטרמיינד; מתחלפים עם הקיים, CASTLE.r30force כופה) + 6 חפצים h30_. בלי אורות חדשים, גאומטריות משותפות, אנימציה אחת. */
addWing('r30_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r30:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r30_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r30_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר (מתחלפים 50/50 עם הקיים; C.r30force=true כופה את החדש) ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r30force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR30=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r30games=C.r30games||{})[id]=f;reg(key,id);
}
/* מוסך: תיבת ההילוכים. פאזל הזזה 3x3 (8 גלגלי שיניים ממוספרים) */
try{variant('garage','gearbox',function(box,g){
  head(box,'⚙️ תיבת ההילוכים','החליקו את גלגלי השיניים אל החלל הריק עד שהם מסודרים 1 עד 8, והחלל הריק בפינה השמאלית התחתונה.');
  var b=[1,2,3,4,5,6,7,8,0],hist=[],i,e=8,btn=[];
  var N=[[1,3],[0,2,4],[1,5],[0,4,6],[1,3,5,7],[2,4,8],[3,7],[4,6,8],[5,7]];
  function mv(k){b[e]=b[k];b[k]=0;e=k;}
  var prev=-1;for(i=0;i<60;i++){var ns=N[e].filter(function(q){return q!==prev;}),q=ns[rnd(ns.length)];hist.push(e);prev=e;mv(q);}
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px','',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;direction:ltr',null,box);
  function done2(){for(var k=0;k<8;k++)if(b[k]!==k+1)return false;return true;}
  function paint(){for(var k=0;k<9;k++){var v=b[k];btn[k].textContent=v?'⚙️'+v:'';btn[k].style.visibility=v?'visible':'hidden';}
    if(done2()&&!g.won){st.textContent='🎉 תיבת ההילוכים מסונכרנת!';sfx('ok');g.later(function(){g.win('סידרתם את תיבת ההילוכים.');},400);}}
  function press(k){if(g.won)return;if(N[e].indexOf(k)<0)return;mv(k);paint();tone(200+k*20,260,.06,'square',.03);}
  for(i=0;i<9;i++)(function(k){var x=el('button',BTN+'width:76px;height:76px;font-size:24px;font-weight:bold','',grid);x.setAttribute('aria-label','גלגל שיניים');btn.push(x);x.onclick=function(){sfx('pick');press(k);};})(i);
  /* מעקב היסטוריה פשוט: מחשבים פתרון בזמן הבדיקה ע"י BFS */
  function bfs(){var key=function(a){return a.join('');},goal='123456780',q=[b.slice()],seen={},par={};seen[key(b)]=1;var qi=0;
    while(qi<q.length){var s=q[qi++];if(key(s)===goal){var path=[],c=key(s);while(par[c]){path.push(par[c].m);c=par[c].p;}return path.reverse();}
      var z=s.indexOf(0);for(var j=0;j<N[z].length;j++){var n2=s.slice(),t=N[z][j];n2[z]=n2[t];n2[t]=0;var kk=key(n2);if(!seen[kk]){seen[kk]=1;par[kk]={p:key(s),m:t};q.push(n2);}}}return [];}
  paint();
  g.solve=function(){var p=bfs();p.forEach(function(k){if(!g.won)press(k);});};
});}catch(e){ERR('game garage',e);}
/* ארכיון: מקלות הארכיון. ניים; לוקחים 1 עד 3 מקלות, מי שלוקח את האחרון מנצח. השחקן מתחיל */
try{variant('archive','archive_nim',function(box,g){
  head(box,'📏 מקלות הארכיון','בתורכם קחו 1, 2 או 3 מקלות. מי שלוקח את המקל האחרון מנצח. אתם פותחים. רמז: חשבו על כפולות של 4.');
  var n=[13,17,21][rnd(3)],st=el('div','text-align:center;font-size:17px;min-height:26px;margin-bottom:6px','',box);
  var row=el('div','display:flex;flex-wrap:wrap;gap:4px;justify-content:center;direction:ltr;min-height:60px;margin-bottom:8px',null,box);
  var bs=el('div','display:flex;gap:10px;justify-content:center',null,box);
  function paint(){row.textContent='';for(var k=0;k<n;k++)el('div','width:10px;height:56px;border-radius:3px;background:linear-gradient(#e8c98a,#b88a4a)','',row);}
  function aiMove(){if(n<=0)return;var t=n%4;if(t===0)t=1+rnd(3);if(t>n)t=n;n-=t;paint();if(n===0){st.textContent='הארכיון לקח את המקל האחרון. מתחילים מחדש.';sfx('bad');n=[13,17,21][rnd(3)];paint();}else st.textContent='הארכיון לקח '+t+'. נשארו '+n+'. תורכם.';}
  function take(k){if(g.won||k>n)return;n-=k;sfx('pick');tone(400,500,.05,'triangle',.04);paint();if(n===0){st.textContent='🎉 לקחתם את המקל האחרון!';sfx('ok');g.later(function(){g.win('ניצחתם את הארכיון במקלות.');},400);return;}aiMove();}
  [1,2,3].forEach(function(k){var x=el('button',BTN+'width:90px;font-size:18px','קח '+k,bs);x.onclick=function(){take(k);};});
  st.textContent='נשארו '+n+' מקלות. תורכם.';paint();
  g.solve=function(){var guard=40;while(!g.won&&guard-->0){var k=n%4;if(k<1)k=1;take(k);}};
});}catch(e){ERR('game archive',e);}
/* חדר ההפקה: קוד הצבעים. מאסטרמיינד 4 מתוך 5 צבעים, 8 ניסיונות */
try{variant('studio','studio_colorcode',function(box,g){
  head(box,'🎛️ קוד הצבעים','פענחו את רצף 4 הצבעים. אחרי כל ניסיון: ● = צבע נכון במקום נכון, ○ = צבע נכון במקום אחר. יש 8 ניסיונות.');
  var COL=['#e5484d','#3b82f6','#22c55e','#facc15','#a855f7'],sec=[],cur=[0,0,0,0],tries=0,i;
  for(i=0;i<4;i++)sec.push(rnd(5));
  var hist=el('div','display:flex;flex-direction:column;gap:3px;align-items:center;font-size:15px;margin-bottom:6px;direction:ltr',null,box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:4px','',box);
  var pick=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin-bottom:8px',null,box),pb=[];
  function pc(){pb.forEach(function(x,k){x.style.background=COL[cur[k]];});}
  for(i=0;i<4;i++)(function(k){var x=el('button',BTN+'width:56px;height:56px;border-radius:50%;','',pick);x.setAttribute('aria-label','צבע '+(k+1));pb.push(x);x.onclick=function(){if(g.won)return;cur[k]=(cur[k]+1)%5;sfx('pick');pc();};})(i);
  var go=el('button',BTN+'display:block;margin:0 auto;padding:0 24px;font-size:18px','בדיקה',box);
  function score(a){var ex=0,co=0,cs=[0,0,0,0,0],gs=[0,0,0,0,0],k;for(k=0;k<4;k++){if(a[k]===sec[k])ex++;else{cs[sec[k]]++;gs[a[k]]++;}}for(k=0;k<5;k++)co+=Math.min(cs[k],gs[k]);return [ex,co];}
  function submit(){if(g.won)return;var s=score(cur),r=el('div','display:flex;gap:4px;align-items:center',null,hist);
    cur.forEach(function(c){el('span','width:18px;height:18px;border-radius:50%;display:inline-block;background:'+COL[c],'',r);});
    el('span','margin-inline-start:8px;letter-spacing:2px',new Array(s[0]+1).join('●')+new Array(s[1]+1).join('○')||'-',r);tries++;tone(500+s[0]*80,600,.08,'sine',.04);
    if(s[0]===4){st.textContent='🎉 פוענח!';sfx('ok');g.later(function(){g.win('פענחתם את קוד הצבעים.');},400);}
    else if(tries>=8){st.textContent='נגמרו הניסיונות. קוד חדש.';sfx('bad');hist.textContent='';tries=0;for(var k=0;k<4;k++)sec[k]=rnd(5);}
    else st.textContent='נשארו '+(8-tries)+' ניסיונות.';}
  go.onclick=function(){sfx('pick');submit();};pc();st.textContent='8 ניסיונות.';
  g.solve=function(){cur=sec.slice();pc();submit();};
});}catch(e){ERR('game studio',e);}

/* ===== חפצים ===== */
var anim={};
function say(a){C.toast(a[rnd(a.length)]);}
/* 1. סלון: שולחן שחמט עם פרש מתנדנד */
try{var cg=grp(-2.6,0,-2.7,.5),kn;
  bx(cg,.08,.7,.08,M(0x4a3020,.8),0,.35,0);cy(cg,.2,.04,M(0x4a3020,.8),0,.02,0);
  var bt=C.canvasTex(64,64,function(c,w,h){for(var r=0;r<8;r++)for(var q=0;q<8;q++){c.fillStyle=(r+q)%2?'#2a1a10':'#e8d5a8';c.fillRect(q*8,r*8,8,8);}});
  var tpb=new T.Mesh(new T.BoxGeometry(.6,.04,.6),[M(0x4a3020,.8),M(0x4a3020,.8),new T.MeshStandardMaterial({map:bt,roughness:.7}),M(0x4a3020,.8),M(0x4a3020,.8),M(0x4a3020,.8)]);tpb.position.y=.72;cg.add(tpb);
  [[-.15,-.1],[.1,.15],[.2,-.2],[-.2,.2]].forEach(function(p,k){cy(cg,.035,.1,M(k%2?0x1a1a1a:0xf0e8d8,.5),p[0],.79,p[1]);sp(cg,.035,.035,.035,M(k%2?0x1a1a1a:0xf0e8d8,.5),p[0],.86,p[1]);});
  kn=new T.Group();kn.position.set(0,.74,0);cg.add(kn);cy(kn,.04,.14,M(0xd4af37,.3,.8),0,.07,0);bx(kn,.05,.07,.1,M(0xd4af37,.3,.8),0,.17,.03);
  anim.chess=function(t){kn.rotation.z=Math.sin(t*3)*.18;};
  hit('h30_chess',-2.6,.8,-2.7,.7,function(){sfx('pick');tone(330,440,.1,'triangle',.04);say(['♟️ שח: הפרש מתנדנד. "מתייוון" לא יודע לשחק, הוא רק מזיז כלים.','♟️ מישהו השאיר משחק באמצע. הלבן בשח בעוד שלוש מהלכים.']);});
  reg('hall_chess','hall');}catch(e){ERR('chess',e);}
/* 2. מוסך: לוח כלים על הקיר עם מפתח ברגים מתנדנד */
try{var pg=grp(5.9,0,10.5,PI),wr;
  var pt=C.canvasTex(128,96,function(c,w,h){c.fillStyle='#5a6b5a';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.35)';for(var y=8;y<h;y+=12)for(var x=8;x<w;x+=12){c.beginPath();c.arc(x,y,1.6,0,7);c.fill();}
    c.strokeStyle='#ffe9b0';c.lineWidth=3;c.beginPath();c.moveTo(20,30);c.lineTo(20,70);c.moveTo(40,28);c.lineTo(52,72);c.moveTo(70,30);c.lineTo(70,68);c.strokeRect(86,34,22,34);c.stroke();});
  var pm=new T.Mesh(new T.PlaneGeometry(1.2,.9),new T.MeshStandardMaterial({map:pt,roughness:.85}));pm.position.set(0,1.45,.04);pg.add(pm);
  bx(pg,1.26,.05,.05,M(0x4a3020,.8),0,1.92,.04);bx(pg,1.26,.05,.05,M(0x4a3020,.8),0,.98,.04);
  wr=new T.Group();wr.position.set(.1,1.8,.09);pg.add(wr);bx(wr,.05,.45,.02,M(0xb8b8c0,.3,.8),0,-.22,0);cy(wr,.07,.03,M(0xb8b8c0,.3,.8),0,-.46,0).rotation.x=PI/2;
  anim.wrench=function(t){wr.rotation.z=Math.sin(t*1.8)*.12;};
  hit('h30_pegboard',5.9,1.45,10.3,.8,function(){sfx('pick');tone(700,500,.12,'square',.04);say(['🔧 לוח הכלים: כל מפתח במקומו. חוץ מאחד שמתנדנד ולא מפסיק.','🔧 מישהו צייר על הלוח קווי מתאר לכלים. אחד חסר, ואף אחד לא מודה.']);});
  reg('garage_pegboard','garage');}catch(e){ERR('pegboard',e);}
/* 3. ארכיון: עגלת ספרים עם גלגלים וספר שקופץ */
try{var bg=grp(-6.1,0,9.6,-.4),bkp;
  bx(bg,.8,.04,.4,M(0x6a4a2a,.8),0,.3,0);bx(bg,.8,.04,.4,M(0x6a4a2a,.8),0,.7,0);bx(bg,.04,.9,.4,M(0x6a4a2a,.8),-.4,.45,0);bx(bg,.04,.9,.4,M(0x6a4a2a,.8),.4,.45,0);bx(bg,.04,.5,.04,M(0x6a4a2a,.8),-.38,1.0,.18);bx(bg,.04,.5,.04,M(0x6a4a2a,.8),-.38,1.0,-.18);
  [[-.35,.15],[.35,.15],[-.35,-.15],[.35,-.15]].forEach(function(p){var w=cy(bg,.07,.04,M(0x222222,.7),p[0],.07,p[1]);w.rotation.z=PI/2;});
  var cols=[0x7a1e1e,0x1e4a7a,0x2e6a3a,0x8a6a1e,0x5a2a6a];
  for(var bi=0;bi<5;bi++){bx(bg,.1,.26+(bi%2)*.05,.3,M(cols[bi],.7),-.3+bi*.12,.46,0);bx(bg,.1,.22+(bi%3)*.04,.3,M(cols[(bi+2)%5],.7),-.28+bi*.13,.86,0);}
  bkp=bx(bg,.3,.05,.22,M(0xd4af37,.5,.3),.1,.76,0);
  anim.bkcart=function(t){var u=Math.max(0,Math.sin(t*2.2));bkp.position.y=.76+u*.1;bkp.rotation.z=u*.2;};
  hit('h30_bookcart',-6.1,.7,9.6,.7,function(){sfx('pick');tone(250,200,.15,'triangle',.04);say(['📚 עגלת ספרים: ספר אחד קופץ מהמדף. האוצרת אומרת שזה "חסר קטלוג".','📚 על העגלה פתק: "להחזיר לפי סדר האלף-בית. לא לפי הצבע."']);});
  reg('archive_bookcart','archive');}catch(e){ERR('bookcart',e);}
/* 4. מבוא המגדל: פנס ירח מנייר תלוי מהתקרה (מסתובב ומתנדנד) */
try{var wg=grp(0,0,-6.4,0),mn=new T.Group();
  mn.position.set(0,2.55,0);mn.scale.setScalar(.8);wg.add(mn);
  cy(mn,.008,.5,M(0x8a8a92,.4,.6),0,.25,0);
  var mm=new T.MeshStandardMaterial({color:0xfff2c0,emissive:0xffd77a,emissiveIntensity:.55,roughness:.8});
  sp(mn,.2,.2,.2,mm,0,-.05,0);
  var cut=new T.Mesh(US,M(0x1b2a4a,.9));cut.scale.set(.17,.17,.17);cut.position.set(.09,-.02,.07);mn.add(cut);
  var tg2=M(0xd4af37,.4,.6);cy(mn,.05,.04,tg2,0,.2,0);
  anim.moon=function(t){mn.rotation.y=t*.5;mn.rotation.z=Math.sin(t*1.1)*.06;};
  hit('h30_moonlamp',0,2.4,-6.4,.8,function(){sfx('pick');tone(600,900,.2,'sine',.03);say(['🌙 פנס ירח מנייר מסתובב לאט. עוד לילה של חנוכה.','🌙 הירח התלוי אומר: "אל תפחדו מהחושך, יש לכם נרות".']);});
  reg('tower_moonlamp','tower');}catch(e){ERR('moonlamp',e);}
/* 5. מרפסת בריכה אדומה: טירת חול עם דגל וסרטן */
try{var sg=grp(-10.2,0,-10.2,0),cr;
  var sm=M(0xe0c080,.95);cy(sg,.55,.22,sm,0,.11,0);cy(sg,.35,.3,sm,0,.37,0);cy(sg,.2,.3,sm,0,.67,0);
  [[-.4,.1],[.4,.1]].forEach(function(p){cy(sg,.09,.4,sm,p[0],.42,p[1]);});
  cy(sg,.012,.4,M(0x6a4a2a,.8),0,1.0,0);var fl=bx(sg,.2,.12,.01,M(0xe5484d,.6),.1,1.12,0);
  cr=new T.Group();cr.position.set(.1,.02,.7);sg.add(cr);sp(cr,.1,.05,.07,M(0xd2552a,.6),0,.06,0);[-1,1].forEach(function(s){sp(cr,.04,.04,.04,M(0xd2552a,.6),s*.13,.1,.05);sp(cr,.015,.015,.02,M(0x111111,.5),s*.04,.12,.06);});
  anim.crab=function(t){cr.position.x=.1+Math.sin(t*.8)*.5;cr.rotation.y=Math.cos(t*.8)>0?0:PI;fl.rotation.y=Math.sin(t*3)*.3;};
  hit('h30_sandcastle',-10.2,.5,-10.2,.8,function(){sfx('pick');tone(180,140,.15,'sine',.05);say(['🏰 טירת חול קטנה. סרטן הולך הצידה ומפקח על הבנייה.','🏰 על הדגל כתוב "נס". הסרטן טוען שזו הטירה שלו.']);});
  reg('pool_r_sandcastle','pool_r');}catch(e){ERR('sandcastle',e);}
/* 6. יציאת הכחולים: ערימת מזוודות עם תווית מתנדנדת */
try{var lg2=grp(9.6,0,2.3,-.5),tg;
  bx(lg2,.7,.45,.3,M(0x7a3a1e,.7),0,.23,0);bx(lg2,.55,.35,.25,M(0x1e4a7a,.7),.03,.62,0);bx(lg2,.5,.02,.31,M(0xd4af37,.4,.5),0,.23,0);bx(lg2,.06,.1,.31,M(0xd4af37,.4,.5),0,.23,0);
  var stk=C.canvasTex(64,64,function(c,w,h){c.fillStyle='#f4ead0';c.fillRect(0,0,w,h);c.fillStyle='#c33';c.fillRect(8,8,48,12);c.fillStyle='#246';c.fillRect(8,26,34,6);c.fillRect(8,38,40,6);});
  var tgm=new T.Mesh(new T.PlaneGeometry(.14,.18),new T.MeshStandardMaterial({map:stk,side:T.DoubleSide,roughness:.8}));
  tg=new T.Group();tg.position.set(.3,.5,.16);lg2.add(tg);tgm.position.y=-.1;tg.add(tgm);
  anim.tag=function(t){tg.rotation.z=Math.sin(t*2.3)*.25;};
  hit('h30_luggage',9.6,.5,2.3,.7,function(){sfx('pick');tone(220,180,.15,'square',.03);say(['🧳 מזוודות של מי שהספיק לברוח. התווית אומרת: "לא סופגניות".','🧳 מזוודה כבדה מאוד. אולי יש בה נס, אולי ספרים.']);});
  reg('exit_b_luggage','exit_b');}catch(e){ERR('luggage',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){for(var i=0;i<AL.length;i++)AL[i](t);});
});
