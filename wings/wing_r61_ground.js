/* wing_r61_ground (ריצה 61): קומת הקרקע. 2 משחקי חדר (studio "מיקסר הערוצים", exit_r "מאזני המזוודות"; 50/50 עם הקיים, CASTLE.r61force כופה) + 4 חפצים h61_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r61_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r61:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r61_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r61=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r61_'+key]=room;}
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
    if(old&&!C.r61force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR61=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r61games=C.r61games||{})[id]=f;reg(key,id);
}

/* חדר ההפקה: מיקסר ערוצים. 4 פיידרים (0-4), לחיצה על כפתור מעלה את הערוץ ב-1 ואת הבא אחריו ב-2 (מודולו 5). יישרו לסימני היעד */
try{variant('studio','studio_mixer',function(box,g){
  head(box,'🎚️ מיקסר הערוצים','כל כפתור מעלה את הערוץ שלו ב-1 ואת הערוץ שאחריו ב-2 (אחרי 4 חוזרים ל-0). הביאו כל ערוץ לסימן הזהב.');
  var N=4,s=[0,0,0,0],t=[0,0,0,0],pr=[],i,n=0;
  function ap(a,k){a[k]=(a[k]+1)%5;a[(k+1)%N]=(a[(k+1)%N]+2)%5;}
  do{t=[0,0,0,0];pr=[];for(i=0;i<5;i++){var k=rnd(N);pr.push(k);ap(t,k);}}while(t.join()==='0,0,0,0');
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box),bars=[],tk=[],bt=[];
  for(i=0;i<N;i++)(function(k){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:6px',null,row);
    var tr=el('div','position:relative;width:48px;height:150px;border-radius:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.25)',null,col);
    var b=el('div','position:absolute;left:0;right:0;bottom:0;background:#6cd0ff;border-radius:0 0 7px 7px;transition:height .15s',null,tr);bars.push(b);
    var m=el('div','position:absolute;left:-3px;right:-3px;height:4px;background:#ffd24a;box-shadow:0 0 6px #ffd24a',null,tr);tk.push(m);
    var bn=el('button',BTN+'width:56px;height:48px','▲',col);bn.setAttribute('aria-label','ערוץ '+(k+1));bt.push(bn);
    bn.onclick=function(){if(g.won)return;n++;ap(s,k);sfx('pick');tone(200+k*60,260+k*60,.08,'triangle',.04);paint();
      if(s.join()===t.join()){st.textContent='🎉 המיקס מושלם!';sfx('ok');g.later(function(){g.win('המיקסר מכוון.');},500);}};})(i);
  function paint(){for(var k=0;k<N;k++){bars[k].style.height=(s[k]/4*150)+'px';tk[k].style.bottom=(t[k]/4*150-2)+'px';}st.textContent='לחיצות: '+n;}
  paint();
  g.solve=function(){pr.forEach(function(k){bt[k].onclick();});};
});}catch(e){ERR('game studio',e);}

/* יציאת האדומים: מאזני מזוודות. מחלקים משקלים לשני כפות כך שיהיו שווים */
try{variant('exit_r','exit_scale',function(box,g){
  head(box,'🧳 מאזני המזוודות','לחצו על מזוודה כדי להעביר אותה בין הכפות. האיזון נדרש בדיוק, כדי שהמטוס לא יטה.');
  var w=[],side=[],i,L,R;
  do{L=[1+rnd(8),1+rnd(8),1+rnd(8)];var a=1+rnd(8),sum=L[0]+L[1]+L[2],b=sum-a;R=[a,b];}while(b<1||b>9);
  w=L.concat(R);var order=[0,1,2,3,4].sort(function(){return Math.random()-.5;});
  w=order.map(function(k){return w[k];});var isL=order.map(function(k){return k<3;});
  side=w.map(function(){return 0;});
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px;direction:ltr',null,box);
  var pans=el('div','display:flex;gap:8px;direction:ltr',null,box);
  var pl=el('div','flex:1;min-height:70px;border:2px dashed rgba(255,255,255,.3);border-radius:10px;padding:4px;display:flex;gap:6px;flex-wrap:wrap;align-content:flex-start',null,pans);
  var pr2=el('div','flex:1;min-height:70px;border:2px dashed rgba(255,255,255,.3);border-radius:10px;padding:4px;display:flex;gap:6px;flex-wrap:wrap;align-content:flex-start',null,pans);
  var bs=[];
  for(i=0;i<w.length;i++)(function(k){var b=el('button',BTN+'width:56px;height:56px;font-size:20px;background:#8b5a2b','🧳'+w[k],side[k]?pr2:pl);bs.push(b);b.setAttribute('aria-label','מזוודה '+w[k]+' ק"ג');
    b.onclick=function(){if(g.won)return;side[k]^=1;(side[k]?pr2:pl).appendChild(b);sfx('pick');tone(300+w[k]*30,200,.07,'square',.03);chk();};})(i);
  function sums(){var l=0,r=0;w.forEach(function(v,k){if(side[k])r+=v;else l+=v;});return[l,r];}
  function chk(){var s=sums();st.textContent=s[0]+' ק"ג  ⚖️  '+s[1]+' ק"ג';
    if(s[0]===s[1]&&s[0]>0&&side.indexOf(1)>=0&&side.indexOf(0)>=0){st.textContent+='  🎉';sfx('ok');g.later(function(){g.win('המשקל מאוזן.');},500);}}
  chk();
  g.solve=function(){var want=isL.map(function(v){return v?0:1;});bs.forEach(function(b,k){if(side[k]!==want[k])b.onclick();});};
});}catch(e){ERR('game exit_r',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. מוסך: מנורת לבה */
try{var lv=grp(4.9,0,7.5,0),lb=[],lh=0,lm=new T.MeshStandardMaterial({color:0xff4a90,emissive:0xaa1050,roughness:.4});
  cy(lv,.14,.08,M(0x333338,.5,.4),0,.04,0);cy(lv,.07,.12,M(0x333338,.5,.4),0,.5,0).scale.set(.07,.5,.07);
  var lg=new T.Mesh(UC,new T.MeshStandardMaterial({color:0xffb0d0,transparent:true,opacity:.35,roughness:.2}));lg.scale.set(.09,.3,.09);lg.position.y=.35;lv.add(lg);
  cy(lv,.1,.06,M(0x333338,.5,.4),0,.67,0);
  for(var u=0;u<3;u++){var o=new T.Mesh(US,lm);o.scale.setScalar(.045);lv.add(o);lb.push(o);}
  anim.lv=function(t){if(!inRoom('garage'))return;var sp2=lh>t?3:.8;for(var u=0;u<3;u++)lb[u].position.set(Math.sin(t*sp2*.7+u*2)*.03,.35+Math.sin(t*sp2*.6+u*2.1)*.12,0);};
  hit('h61_lavalamp',4.9,.4,7.5,.5,function(){lh=NOW+3;sfx('pick');tone(300,500,.2,'sine',.03);say(['🟣 מנורת לבה במוסך. הכי רגועה בבניין.','🟣 הכתם הורוד עלה, ירד, והחליט לעלות שוב.']);});
  reg('garage_lavalamp','garage');}catch(e){ERR('lavalamp',e);}
/* 2. מרפסת אדומים: ברווז גומי על ערימת מגבות */
try{var dk=grp(-10.6,0,-13.35,.5),dh,db2=0;
  var tc=[0xf0f0f0,0x4aa8e0,0xf0a0b0];for(var u=0;u<3;u++)bx(dk,.5,.09,.36,M(tc[u],.95),0,.045+u*.09,0);
  var ym=M(0xffd820,.5);sp(dk,.1,.07,.07,ym,0,.37,0);dh=new T.Group();dh.position.set(.07,.42,0);dk.add(dh);sp(dh,.05,.05,.05,ym,0,.04,0);bx(dk,.04,.015,.03,M(0xff8020,.5),.13,.42,0);
  anim.dk=function(t){if(!inRoom('pool_r'))return;dk.rotation.z=db2>t?Math.sin(t*14)*.12:0;dh.rotation.z=Math.sin(t*1.3)*.06;};
  hit('h61_duck',-10.6,.35,-13.35,.5,function(){db2=NOW+1.2;sfx('pick');tone(700,500,.1,'square',.04);setTimeout(function(){tone(700,500,.1,'square',.04);},140);say(['🦆 ברווז גומי על מגבות. הוא לא יודע שאין לו מה לעשות פה.','🦆 קוואק צייץ. הצליל נשמע כמו מכונת כביסה.']);});
  reg('poolr_duck','pool_r');}catch(e){ERR('duck',e);}
/* 3. מרפסת כחולים: פלמינגו מתנפח צף */
try{var fl2=grp(10.2,0,-13.7,-.6),fn,fb=0;
  var pm=M(0xff7aa8,.5);cy(fl2,.012,.2,pm,-.06,.1,0);cy(fl2,.012,.2,pm,.06,.1,.03);sp(fl2,.4,.14,.28,pm,0,.22,0);
  fn=new T.Group();fn.position.set(.3,.28,0);fl2.add(fn);cy(fn,.035,.4,pm,0,.2,0);sp(fn,.07,.05,.05,pm,0,.42,0);bx(fn,.1,.02,.03,M(0x222222,.6),.07,.42,0);
  anim.fl2=function(t){if(!inRoom('pool_b'))return;fl2.position.y=Math.sin(t*1.2)*.02+.02;fn.rotation.z=-.15+Math.sin(t*(fb>t?6:1.5))*.12;};
  hit('h61_flamingo',10.2,.5,-13.7,.55,function(){fb=NOW+2.5;sfx('pick');tone(500,800,.15,'sine',.03);say(['🦩 פלמינגו מתנפח. עומד על רגל אחת גם בלי רגל.','🦩 לחצת עליו, והוא נאנח. אוויר חם.']);});
  reg('poolb_flamingo','pool_b');}catch(e){ERR('flamingo',e);}
/* 4. יציאת האדומים: ינשוף על מדף קיר */
try{var ow=grp(-6.2,2.0,-2.92,0),oh,ob=0;
  bx(ow,.6,.04,.24,M(0x5a3a1a,.8),0,0,.1);bx(ow,.04,.14,.04,M(0x5a3a1a,.8),-.22,-.08,.02);bx(ow,.04,.14,.04,M(0x5a3a1a,.8),.22,-.08,.02);
  sp(ow,.1,.15,.09,M(0x9a7a50,.9),0,.17,.1);
  oh=new T.Group();oh.position.set(0,.35,.1);ow.add(oh);sp(oh,.09,.08,.08,M(0xaa8a60,.9),0,0,0);
  var ey=M(0xffd040,.3);sp(oh,.028,.028,.02,ey,-.04,.01,.075);sp(oh,.028,.028,.02,ey,.04,.01,.075);bx(oh,.025,.035,.03,M(0xc07020,.6),0,-.02,.09);
  anim.ow=function(t){if(!inRoom('exit_r'))return;oh.rotation.y=ob>t?Math.sin(t*6)*1.4:Math.sin(t*.5)*.4;};
  hit('h61_owl',-6.2,2.2,-2.9,.5,function(){ob=NOW+2.5;sfx('pick');tone(350,300,.3,'sine',.04);say(['🦉 הוא מסובב את הראש 270 מעלות. את ההוכחה הוא לא מסביר.','🦉 "הוּ". בלי שאלות נוספות.']);});
  reg('exit_owl','exit_r');}catch(e){ERR('owl',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
