/* wing_r57_ground: קומת הקרקע, ריצה 56. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r57force כופה, CASTLE.r57games[id]):
   "כבו את הנרות" (hall), "נצנוצי המנוע" (garage) + 4 אביזרים: קערת דגים (archive), מכונת קפה (tower), מכונת מסטיק (pool_r), ג'וקבוקס (pool_b). בלי אורות. */

addWing('r57_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r57_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r57=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r57_'+key]=room;C.feats.push('r57:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r57force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR57=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r57games=C.r57games||{};C.r57games[id]=f;reg('game_'+key,id);
}








/* ===== משחק 1: כבו את הנרות (hall). פאזל אורות 3x3: לחיצה הופכת את הנר ואת שכניו ===== */
try{variant('hall','lightsout',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕯️ כבו את הנרות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','לחיצה על נר הופכת אותו ואת ארבעת שכניו (למעלה, למטה, ימין, שמאל). כבו את כל הנרות.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var s=[0,0,0,0,0,0,0,0,0],cells=[],mv=0,presses=[];
  function flip(i){var r=Math.floor(i/3),c=i%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)s[rr*3+cc]^=1;});}
  do{s=[0,0,0,0,0,0,0,0,0];presses=[];for(var i=0;i<9;i++)if(rnd(2)){flip(i);presses.push(i);}}while(s.reduce(function(a,b){return a+b;},0)<3);
  var s0=s.slice();
  function paint(){for(var i=0;i<9;i++){cells[i].textContent=s[i]?'🕯️':'⚫';cells[i].style.background=s[i]?'rgba(255,200,80,.25)':'rgba(255,255,255,.06)';}}
  function tap(i){if(g.won||g.dead)return;flip(i);mv++;tone(s[i]?500:360,s[i]?560:320,.06,'triangle',.04);paint();
    if(s.every(function(v){return !v;})){st.textContent='🎉 כל הנרות כבו ב-'+mv+' לחיצות';sfx('ok');g.later(function(){g.win('כיביתם את כל הנרות בסלון.');},500);}else st.textContent='לחיצות: '+mv;}
  for(var i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:64px;height:64px;font-size:30px',null,wrap);b.setAttribute('aria-label','נר '+(k+1));b.onclick=function(){tap(k);};cells.push(b);})(i);
  var rs=el('button',BTN+'display:block;margin:8px auto;width:auto;padding:0 18px','↺ מההתחלה',box);
  rs.onclick=function(){if(g.won)return;s=s0.slice();mv=0;st.textContent='';paint();};
  paint();st.textContent='הדליקו... כלומר כבו!';
  g.solve=function(){s=s0.slice();paint();presses.forEach(function(i){cells[i].onclick();});};
});}catch(e){ERR('lightsout',e);}

/* ===== משחק 2: נצנוצי המנוע (garage). סימון זיכרון: 4 מנורות, רצף שמתארך עד 6 ===== */
try{variant('garage','enginesimon',function(box,done,g){
  var N=6,ICON=['🔴','🟡','🟢','🔵'],FQ=[262,330,392,523];
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔧 נצנוצי המנוע',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','המנוע מנצנץ ברצף. חזרו עליו בדיוק. בכל סבב הרצף מתארך, עד '+N+' נצנוצים.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(2,76px);gap:10px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var seq=[],round=0,pos=0,busy=true,pads=[];
  for(var i=0;i<N;i++)seq.push(rnd(4));
  function flash(k){pads[k].style.background='rgba(255,230,140,.6)';tone(FQ[k],FQ[k],.18,'triangle',.05);g.later(function(){pads[k].style.background='rgba(255,255,255,.1)';},260);}
  function play(){busy=true;st.textContent='צפו ברצף...';for(var i=0;i<=round;i++)(function(j){g.later(function(){flash(seq[j]);if(j===round){g.later(function(){busy=false;pos=0;st.textContent='תורכם ('+(round+1)+')';},350);}},500+j*600);})(i);}
  function press(k,force){if(g.won||g.dead||(busy&&!force))return;flash(k);
    if(k!==seq[pos]){st.textContent='טעות. מתחילים את הרצף מחדש.';tone(180,120,.2,'sawtooth',.04);round=0;pos=0;busy=true;g.later(play,900);return;}
    pos++;if(pos>round){round++;if(round>=N){st.textContent='🎉 המנוע מסונכרן';sfx('ok');g.later(function(){g.win('סנכרנתם את נצנוצי המנוע במוסך.');},500);}else{busy=true;g.later(play,800);}}}
  for(var i=0;i<4;i++)(function(k){var b=el('button',BTN+'width:76px;height:76px;font-size:34px',ICON[k],wrap);b.setAttribute('aria-label','מנורה '+(k+1));b.onclick=function(){press(k);};pads.push(b);})(i);
  g.later(play,400);
  g.solve=function(){round=N-1;pos=0;busy=false;for(var i=0;i<N&&!g.won;i++)press(seq[i],true);};
});}catch(e){ERR('enginesimon',e);}

/* ===== אביזרים ===== */
/* 1. ארכיון: קערת דגים על שרפרף, דג זהב שוחה בעיגול ובועות */
try{var FX=-10.2,FZ=10.1,fg=grp(FX,0,FZ,0),fish=new T.Group(),fb1,fb2,fs=0;
  cy(fg,.2,.05,M(0x4a3a2a,.7),0,.025,0);cy(fg,.04,.6,M(0x6b4a2a,.6),0,.33,0);cy(fg,.26,.04,M(0x6b4a2a,.6),0,.64,0);
  var wat=new T.MeshStandardMaterial({color:0x9ad4ee,transparent:true,opacity:.35,roughness:.1});
  sp(fg,.22,.2,.22,wat,0,.86,0);
  sp(fish,.05,.03,.025,M(0xff8a1a,.5),0,0,0);var tl=new T.Mesh(new T.ConeGeometry(.025,.05,4),M(0xff8a1a,.5));tl.rotation.z=PI/2;tl.position.x=-.06;fish.add(tl);
  fish.position.y=.86;fg.add(fish);
  fb1=sp(fg,.01,.01,.01,M(0xe8f6ff,.2),.05,.8,.03);fb2=sp(fg,.008,.008,.008,M(0xe8f6ff,.2),-.04,.8,-.05);
  A.push(function(t){if(!near(FX,FZ,7))return;fs=Math.max(0,fs-.016);var a=t*(.8+fs*2);fish.position.x=Math.cos(a)*.13;fish.position.z=Math.sin(a)*.13;fish.rotation.y=-a+PI;fish.position.y=.86+Math.sin(t*1.5)*.02;
    fb1.position.y=.76+((t*.15)%.2);fb2.position.y=.76+((t*.12+.1)%.2);});
  hit('h57_fishbowl',FX,.85,FZ,.5,function(){fs=2;sfx('pick');tone(900,1300,.06,'sine',.03);tone(1300,1700,.06,'sine',.03);C.toast(['🐠 דג הזהב עשה סיבוב מהיר. הוא שומר על הארכיון מפני עש ספרים.','🐠 הדג מביט בספרים בעין אחת. אולי הוא קורא בין השורות.'][rnd(2)]);});
  reg('archive_fishbowl','archive');}catch(e){ERR('fishbowl',e);}

/* 2. מבוא המגדל: מכונת קפה עם אדים עולים ולחצן אדום */
try{var KX=2.8,KZ=-13.8,kg=grp(KX,0,KZ,0),ksp=[],ks=0,kled;
  bx(kg,.5,.07,.4,M(0x3a3f46,.6,.3),0,.035,0);bx(kg,.46,.55,.34,M(0x2b2f35,.5,.4),0,.34,0);
  bx(kg,.3,.08,.02,M(0x111111,.6),0,.5,.18);bx(kg,.14,.1,.12,M(0xcfd3d8,.3,.8),0,.28,.12);
  cy(kg,.05,.07,M(0xf0f0f0,.5),0,.12,.14);bx(kg,.06,.02,.06,M(0x222222,.8),0,.07,.14);
  kled=sp(kg,.015,.015,.015,new T.MeshBasicMaterial({color:0xff2200}),.17,.5,.19);
  var smk=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false});
  for(var i=0;i<3;i++){ksp.push(sp(kg,.025,.025,.025,smk,0,.2,.14));}
  A.push(function(t){if(!near(KX,KZ,7))return;ks=Math.max(0,ks-.016);for(var i=0;i<3;i++){var u=((t*.4+i/3)*(1+ks))%1;ksp[i].position.set(Math.sin(t*2+i*2)*.02,.2+u*.25,.14);ksp[i].scale.setScalar(.02+u*.03);}
    kled.scale.setScalar(.012+(ks>0?.012*(Math.sin(t*20)>0?1:0):0));});
  hit('h57_coffee',KX,.4,KZ,.5,function(){ks=1.5;sfx('pick');tone(160,100,.4,'sawtooth',.03);tone(400,500,.1,'sine',.03);C.toast(['☕ המכונה רעשה, נחרה והפיקה אדים. קפה לא יצא, אבל נכנסו לאווירה.','☕ "ההפקה תתחיל אחרי הקפה." אין קפה, אז ההפקה נדחתה.'][rnd(2)]);});
  reg('tower_coffee','tower');}catch(e){ERR('coffee',e);}

/* 3. מרפסת בריכה אדומה: מכונת מסטיק, כדורים צבעוניים והידית מסתובבת */
try{var GX=-10.5,GZ=-11.4,gg=grp(GX,0,GZ,PI/2),gk,gs=0,gball=[];
  cy(gg,.14,.05,M(0x333333,.6),0,.025,0);cy(gg,.04,.5,M(0xcc2222,.5,.3),0,.3,0);
  var gl2=new T.MeshStandardMaterial({color:0xdff0ff,transparent:true,opacity:.3,roughness:.1});
  sp(gg,.17,.17,.17,gl2,0,.7,0);
  [0xff4466,0xffd23f,0x44c0ff,0x66dd66,0xff8a1a,0xcc66ff].forEach(function(c,i){gball.push(sp(gg,.04,.04,.04,M(c,.4),Math.cos(i*1.05)*.08,.6+(i%3)*.07,Math.sin(i*1.05)*.08));});
  bx(gg,.14,.1,.04,M(0xcc2222,.5,.3),0,.42,.07);gk=bx(gg,.1,.02,.02,M(0xcfd3d8,.3,.8),0,.42,.1);
  A.push(function(t){if(!near(GX,GZ,7))return;gs=Math.max(0,gs-.016);gk.rotation.z=gs>0?gs*gs*9:0;for(var i=0;i<6;i++)gball[i].position.y=.6+(i%3)*.07+(gs>0?Math.abs(Math.sin(gs*14+i))*.03:0);});
  hit('h57_gumball',GX,.5,GZ,.5,function(){gs=1.4;sfx('pick');tone(500,300,.1,'square',.03);tone(700,500,.1,'square',.03);C.toast(['🍬 הידית נסובה וכדור צבעוני התגלגל... ישר חזרה פנימה. אין מטבעות, אין מסטיק.','🍬 המכונה שואלת מטבע של 5 שקלים. מי בכלל נושא מטבעות בחנוכה אם לא דמי חנוכה?'][rnd(2)]);});
  reg('poolr_gumball','pool_r');}catch(e){ERR('gumball',e);}

/* 4. בריכה כחולה: ג'וקבוקס עם תקליט וצלילי תווים צפים */
try{var BX=10.8,BZ=-6.9,bg=grp(BX,0,BZ,-PI/2),bn=[],bs=0,bdisc;
  bx(bg,.6,.08,.3,M(0x4a2a1a,.6),0,.04,0);bx(bg,.56,.9,.28,M(0xb02a2a,.45,.2),0,.56,0);
  var arch=new T.Mesh(new T.CylinderGeometry(.24,.24,.28,16,1,false,0,PI),M(0xb02a2a,.45,.2));arch.rotation.x=PI/2;arch.rotation.z=PI/2;arch.position.set(0,1.0,0);bg.add(arch);
  bx(bg,.38,.34,.02,M(0xffd27a,.4),0,.98,.145);
  bdisc=cy(bg,.12,.015,M(0x111111,.4),0,.98,.16);bdisc.rotation.x=PI/2;
  bx(bg,.4,.05,.02,M(0xc9a02c,.35,.7),0,.62,.145);bx(bg,.4,.05,.02,M(0x66ccff,.4,.2),0,.4,.145);
  var nm=M(0xffe9b0,.4);for(var i=0;i<3;i++)bn.push(sp(bg,.025,.025,.012,nm,0,1.3,.1));
  A.push(function(t){if(!near(BX,BZ,7))return;bs=Math.max(0,bs-.016);bdisc.rotation.y=t*(1+bs*6);
    for(var i=0;i<3;i++){var u=((t*.3+i/3)%1);bn[i].position.set(Math.sin(u*6+i*2)*.15,1.15+u*.5,.1);bn[i].scale.setScalar(bs>0||u<.9?.025:.001);}});
  hit('h57_jukebox',BX,.8,BZ,.55,function(){bs=2;sfx('pick');[523,659,784,1047].forEach(function(f,i){setTimeout(function(){tone(f,f,.2,'triangle',.04);},i*150);});C.toast(['🎵 הג׳וקבוקס ניגן ארבעה תווים וחזר לשתוק. הוא מכיר רק את ההתחלה של השיר.','🎵 התקליט מסתובב והמוזיקה חמקה. בטח בגלל המים.'][rnd(2)]);});
  reg('poolb_jukebox','pool_b');}catch(e){ERR('jukebox',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
