/* wing_r110_ground: קומת הקרקע, ריצה 110. שני משחקי חדר (50/50 מול הקיים, CASTLE.r110force כופה, CASTLE.r110games[id]): טבעות המגדל (tower) ושביל הסביבונים (exit_b) + 3 אביזרים: מכונת כתיבה (archive), מאוורר תקרה (garage), דגל מתנופף (tower). בלי אורות. */

addWing('r110_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r110_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r110gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r110_'+key]=room;C.feats.push('r110:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r110force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR110=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r110games=C.r110games||{};C.r110games[id]=f;reg('game_'+key,id);
}





/* ===== משחק 1: טבעות המגדל (tower). שלוש טבעות של שמונה נרות; מסובבים עד שבכל עמודה דולק נר אחד בדיוק ===== */
try{variant('tower','rings',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕯️ טבעות המגדל',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','שלוש טבעות מסתובבות, ועל כל אחת כמה נרות דולקים. מסובבים כל טבעת עם החצים עד שבכל עמודה דולק נר אחד בדיוק, לא יותר ולא פחות.',box);
  var N=8,base=[],off=[],cells=[],cnt=[],st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box),busy=false;
  var cols=[0,1,2,3,4,5,6,7];for(var i=7;i>0;i--){var j=rnd(i+1),t=cols[i];cols[i]=cols[j];cols[j]=t;}
  [[0,3],[3,6],[6,8]].forEach(function(r){var a=[0,0,0,0,0,0,0,0];for(var k=r[0];k<r[1];k++)a[cols[k]]=1;base.push(a);});
  function lit(r,c){return base[r][(c+off[r])%N];}
  function solved(){for(var c=0;c<N;c++){var s=0;for(var r=0;r<3;r++)s+=lit(r,c);if(s!==1)return false;}return true;}
  do{off=[rnd(8),rnd(8),rnd(8)];}while(solved());
  var wrap=el('div','display:grid;grid-template-columns:44px repeat(8,34px) 44px;gap:3px;justify-content:center;align-items:center;direction:ltr;margin:6px 0',null,box);
  function paint(){var ok=0;for(var c=0;c<N;c++){var s=0;for(var r=0;r<3;r++){var l=lit(r,c);s+=l;var e=cells[r][c];e.textContent=l?'🕯️':'·';e.style.background=l?'rgba(255,200,80,.28)':'rgba(255,255,255,.07)';}
      cnt[c].textContent=s;cnt[c].style.color=s===1?'#9f9':s===0?'#ccc':'#f99';if(s===1)ok++;}
    st.textContent='עמודות תקינות: '+ok+' מתוך 8';}
  function rot(r,d){if(g.won||g.dead||busy)return;off[r]=(off[r]+d+N)%N;tone(d>0?440:380,d>0?520:330,.07,'triangle',.04);paint();
    if(solved()){busy=true;st.textContent='🎉 בכל עמודה דולק נר אחד';sfx('ok');g.later(function(){g.win('הטבעות מיושרות והנרות דולקים.');},500);}}
  for(var r=0;r<3;r++)(function(r){cells.push([]);var lb=el('button',BTN+'width:44px;height:36px;min-height:36px;font-size:16px','◀',wrap);lb.setAttribute('aria-label','סיבוב טבעת '+(r+1)+' שמאלה');lb.onclick=function(){rot(r,1);};
    for(var c=0;c<N;c++)cells[r].push(el('div','width:34px;height:36px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:18px',null,wrap));
    var rb=el('button',BTN+'width:44px;height:36px;min-height:36px;font-size:16px','▶',wrap);rb.setAttribute('aria-label','סיבוב טבעת '+(r+1)+' ימינה');rb.onclick=function(){rot(r,-1);};})(r);
  el('div','',null,wrap);for(var c=0;c<N;c++)cnt.push(el('div','text-align:center;font-size:15px;font-weight:bold',null,wrap));el('div','',null,wrap);
  paint();
  g.solve=function(){for(var r=0;r<3;r++)off[r]=0;paint();if(solved()){busy=true;g.later(function(){g.win('הטבעות מיושרות והנרות דולקים.');},200);}};
});}catch(e){ERR('rings',e);}

/* ===== משחק 2: שביל הסביבונים (exit_b). עוברים בכל האריחים הפתוחים בדיוק פעם אחת, צעד אחר צעד ===== */
try{variant('exit_b','dpath',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🪀 שביל הסביבונים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','מתחילים מהסביבון 🪀 וזזים כל פעם לאריח פתוח סמוך (לא באלכסון). צריך לדרוך על כל האריחים הפתוחים בדיוק פעם אחת. לחיצה על האריח האחרון מחזירה צעד.',box);
  var N=5,open={},path=[],walk=[],cells=[],st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box),busy=false;
  function nb(p){var x=p%N,y=(p/N)|0,r=[];if(x>0)r.push(p-1);if(x<N-1)r.push(p+1);if(y>0)r.push(p-N);if(y<N-1)r.push(p+N);return r;}
  function gen(){var L=15+rnd(4);for(var tr=0;tr<200;tr++){var s=rnd(25),vis={},pth=[s];vis[s]=1;var cnt=0;
      (function dfs(){if(pth.length===L)return true;if(++cnt>4000)return false;var ns=nb(pth[pth.length-1]).filter(function(q){return !vis[q];});
        for(var i=ns.length-1;i>0;i--){var j=rnd(i+1),t=ns[i];ns[i]=ns[j];ns[j]=t;}
        for(var k=0;k<ns.length;k++){var q=ns[k];vis[q]=1;pth.push(q);if(dfs())return true;pth.pop();delete vis[q];}return false;})();
      if(pth.length===L){path=pth;open={};pth.forEach(function(q){open[q]=1;});return;}}
    path=[0,1,2,3,4,9,8,7,6,5,10,11,12,13,14];open={};path.forEach(function(q){open[q]=1;});}
  function paint(){var cur=walk[walk.length-1],vs={};walk.forEach(function(q){vs[q]=1;});
    for(var i=0;i<25;i++){var c=cells[i];if(!open[i]){c.textContent='';c.style.background='rgba(20,20,30,.6)';continue;}
      c.textContent=i===cur?'🪀':i===path[0]?'⭐':vs[i]?'✓':'';c.style.background=i===cur?'rgba(255,210,90,.55)':vs[i]?'rgba(90,200,120,.35)':'rgba(255,255,255,.16)';}
    st.textContent='דרכתם על '+walk.length+' מתוך '+path.length+' אריחים';}
  function tap(i){if(g.won||g.dead||busy||!open[i])return;var cur=walk[walk.length-1];
    if(i===cur&&walk.length>1){walk.pop();tone(300,250,.06,'triangle',.04);paint();return;}
    if(walk.length>1&&i===walk[walk.length-2]){walk.pop();tone(300,250,.06,'triangle',.04);paint();return;}
    if(nb(cur).indexOf(i)<0||walk.indexOf(i)>=0){tone(200,150,.08,'sawtooth',.04);return;}
    walk.push(i);tone(480,560,.06,'triangle',.04);paint();
    if(walk.length===path.length){busy=true;st.textContent='🎉 עברתם על כל האריחים';sfx('ok');g.later(function(){g.win('שביל הסביבונים הושלם.');},500);}}
  var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  gen();walk=[path[0]];
  for(var i=0;i<25;i++)(function(i){var c=el('button',BTN+'width:52px;height:52px;font-size:22px;border-radius:9px',null,grid);c.setAttribute('aria-label','אריח '+(i+1));c.onclick=function(){tap(i);};cells.push(c);})(i);
  var rs=el('button',BTN+'width:auto;padding:0 18px;font-size:16px;display:block;margin:4px auto','↺ מההתחלה',box);rs.onclick=function(){if(!busy){walk=[path[0]];paint();}};
  paint();
  g.solve=function(){walk=[path[0]];paint();path.slice(1).forEach(function(q,i){g.later(function(){tap(q);},i*40);});};
});}catch(e){ERR('dpath',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,8);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}

/* 1. הארכיון: מכונת כתיבה על מדף קיר; לחיצה מקלידה, המקשים קופצים והדף עולה */
try{var TX=-12.3,TZ=7.2,tg=grp(TX,0,TZ,PI/2),tT0=-99,tkeys=[],tpaper;
  bx(tg,.34,.03,.5,M(0x5a3a1c,.7),0,.93,0);bx(tg,.04,.18,.04,M(0x3a2410,.7),-.1,.84,-.18);bx(tg,.04,.18,.04,M(0x3a2410,.7),-.1,.84,.18);
  var tm=M(0x25272b,.45,.4);bx(tg,.26,.1,.3,tm,0,1.0,0);bx(tg,.24,.04,.12,tm,0,1.07,.08);
  cy(tg,.025,.3,M(0x111111,.6),0,1.1,-.12).rotation.z=PI/2;
  for(var tr=0;tr<3;tr++)for(var tc=0;tc<4;tc++){var tk=sp(tg,.014,.014,.014,M(0xe8e0c8,.4),(tc-1.5)*.05,1.055+tr*.01,.14-tr*.035);tkeys.push(tk);}
  tpaper=bx(tg,.2,1,.004,M(0xf4eedc,.9),0,1.1,-.14);tpaper.scale.y=.001;
  var tph=.001;A.push(function(t){if(!near(TX,TZ,6))return;var e=t-tT0,on=e>=0&&e<1.6;for(var i=0;i<tkeys.length;i++)tkeys[i].position.y=1.055+((i/4)|0)*.01+(on&&Math.floor(e*14)%12===i?-.012:0);
    if(on)tph=Math.min(.14,.03+e*.09);else tph=Math.max(.001,tph*.995);tpaper.scale.y=tph;tpaper.position.y=1.05+tph/2;});
  hit('h110_typewriter',TX+.05,1.05,TZ,.45,function(){tT0=NOW;sfx('pick');for(var k=0;k<5;k++)(function(k){setTimeout(function(){tone(1400+k*80,700,.04,'square',.025);},k*90);})(k);C.toast(['⌨️ טק טק טק. מכונת הכתיבה הקלידה שורה שלמה, וכולה שגיאות כתיב מכוונות.','⌨️ דינג. סוף שורה. הארכיונאי עדיין מסרב להחליף לה את הסרט.'][rnd(2)]);});
  reg('archive_typewriter','archive');}catch(e){ERR('typewriter',e);}

/* 2. המוסך: מאוורר תקרה; לחיצה מחליפה מהירות (כבוי, איטי, מהיר) */
try{var FX=7.0,FZ=9.4,fg=grp(FX,3.2,FZ,0),fb=new T.Group(),fsp=0,fw=0;
  fg.add(fb);cy(fg,.02,.35,M(0x333,.6),0,-.18,0);cy(fg,.07,.08,M(0x444,.5,.3),0,-.38,0);fb.position.y=-.4;
  for(var fi=0;fi<4;fi++){var bl=new T.Group();bl.rotation.y=fi*PI/2;fb.add(bl);var bb=bx(bl,.5,.012,.1,M(0x7a5a38,.7),.3,0,0);bb.rotation.z=.08;}
  A.push(function(t,dt){if(!near(FX,FZ,8))return;var tg2=[0,2.5,8][fsp];fw+=(tg2-fw)*.05;fb.rotation.y+=fw*(dt||.016);});
  hit('h110_fan',FX,2.8,FZ,.7,function(){fsp=(fsp+1)%3;sfx('pick');tone(150+fsp*60,200+fsp*60,.15,'sine',.03);C.toast(['🌀 מאוורר תקרה: '+['כבוי','סיבוב איטי','סיבוב מהיר'][fsp]+'.','🌀 '+['השקט חזר למוסך.','הרוח נושבת בעדינות על הכלים.','הניירות בשולחן מתעופפים. זה לא היה מתוכנן.'][fsp]][rnd(2)]);});
  reg('garage_fan','garage');}catch(e){ERR('fan',e);}

/* 3. מבוא המגדל: דגל חנוכה על מוט בקיר, מתנופף ברוח; לחיצה יוצרת משב */
try{var GX=3.5,GZ=-9.6,gg=grp(GX,0,GZ,-PI/2),gT0=-99,fl,fp,flBase;
  bx(gg,.9,.03,.03,M(0x4a3a20,.5,.5),0,2.55,.5);bx(gg,.03,.03,.5,M(0x4a3a20,.5,.5),-.4,2.55,.25);bx(gg,.03,.03,.5,M(0x4a3a20,.5,.5),.4,2.55,.25);
  sp(gg,.03,.03,.03,M(0xc89a3a,.3,.8),-.45,2.55,.5);sp(gg,.03,.03,.03,M(0xc89a3a,.3,.8),.45,2.55,.5);
  var ftex=C.canvasTex(128,160,function(ctx,w,h){ctx.fillStyle='#1a3a8a';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#e8e8f0';ctx.lineWidth=6;ctx.strokeRect(5,5,w-10,h-10);ctx.fillStyle='#ffd24a';ctx.font='70px serif';ctx.textAlign='center';ctx.fillText('🕎',w/2,90);ctx.fillStyle='#fff';ctx.font='bold 20px sans-serif';ctx.fillText('חג אורים',w/2,135);});
  fp=new T.PlaneGeometry(.7,.9,6,3);fl=new T.Mesh(fp,new T.MeshStandardMaterial({map:ftex,roughness:.8,side:T.DoubleSide}));fl.position.set(0,2.08,.5);gg.add(fl);flBase=fp.attributes.position.array.slice();
  var fpos=fp.attributes.position;
  A.push(function(t){if(!near(GX,GZ,7))return;var e=t-gT0,amp=.03+(e>=0&&e<3?.12*Math.exp(-e):0);
    for(var i=0;i<fpos.count;i++){var x=flBase[i*3],y=flBase[i*3+1],u=(x+.35)/.7,k=u*u;fpos.array[i*3+2]=Math.sin(t*3+u*5+y*2)*amp*(0.2+u*1.4)+(e>=0&&e<3?0:0);fpos.array[i*3+1]=y-k*.01;}
    fpos.needsUpdate=true;});
  hit('h110_banner',GX-.1,2.1,GZ,.6,function(){gT0=NOW;sfx('pick');tone(180,320,.5,'sine',.02);C.toast(['🚩 משב רוח עבר במבוא והדגל התנופף בגאווה. ואין חלון פתוח, אז זה סוד.','🚩 הדגל קפץ ברוח. מישהו אומר שזה רק הצינור.'][rnd(2)]);});
  reg('tower_banner','tower');}catch(e){ERR('banner',e);}

if(A.length)C.winAnim.push(function(t){var dt=NOW?Math.min(.1,t-NOW):.016;NOW=t;for(var i=0;i<A.length;i++)A[i](t,dt);});
});
