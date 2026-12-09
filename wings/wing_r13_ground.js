/* wing_r13_ground (ריצה 13): קומת הקרקע. 2 משחקי חדר (studio "סימון הקלאפר", tower "נרות לפי גובה"; מתחלפים עם הקיים, CASTLE.r13force כופה)
   + אביר שריון (hall), רמזור (garage), גלובוס (archive), כיסא מציל (pool_b). בלי אורות חדשים, גאומטריות משותפות, אנימציה אחת. */
addWing('r13_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r13:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r13_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g13=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r13_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var R={};['hall','studio','garage','archive','tower','pool_r','pool_b','exit_r','exit_b'].forEach(function(i){R[i]=C.ridx(i);});
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר (מתחלפים 50/50 עם הקיים; C.r13force=true כופה את החדש) ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r13force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR13=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;reg(key,id);
}
/* חדר ההפקה: סימון הקלאפר - חוזרים על רצף הצבעים של הקלאפר */
variant('studio','studio_clapper',function(box,g){
  head(box,'🎬 סימון הקלאפר','הקלאפר מהבהב ברצף של צבעים. צפו, ואז חזרו על הרצף באותו סדר. טעות מפעילה את הרצף מחדש, והוא תמיד אותו רצף.');
  var COL=['#e5484d','#3b82f6','#22c55e','#f5c518'],NAME=['אדום','כחול','ירוק','צהוב'],N=4,seq=[],i,pos=0,busy=true,btns=[];
  for(i=0;i<N;i++)seq.push(rnd(4));
  var st=el('div','text-align:center;font-size:17px;min-height:26px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:260px;margin:0 auto',null,box);
  function lit(k,on){btns[k].style.opacity=on?'1':'.45';btns[k].style.transform=on?'scale(1.06)':'none';}
  for(i=0;i<4;i++)(function(k){var b=el('button',BTN+'min-height:70px;background:'+COL[k]+';opacity:.45;transition:all .12s',null,grid);b.setAttribute('aria-label',NAME[k]);btns.push(b);
    b.onclick=function(){if(g.won||busy)return;lit(k,1);g.later(function(){lit(k,0);},180);tone(260+k*110,260+k*110,.15,'triangle',.07);
      if(k!==seq[pos]){sfx('bad');pos=0;st.textContent='❌ טעות, צפו שוב';g.later(play,900);return;}
      pos++;if(pos>=N){st.textContent='🎉 מצוין! הסצנה צולמה';sfx('ok');g.later(function(){g.win('חזרתם נכון על רצף הקלאפר והסצנה צולמה.');},350);}else st.textContent='יפה... '+pos+' מתוך '+N;};})(i);
  function play(){busy=true;st.textContent='👀 צפו ברצף';var j=0;(function step(){if(g.dead)return;if(j>=N){busy=false;pos=0;st.textContent='🎬 עכשיו אתם!';return;}var k=seq[j++];lit(k,1);tone(260+k*110,260+k*110,.2,'triangle',.07);g.later(function(){lit(k,0);g.later(step,220);},480);})();}
  g.later(play,500);
  g.solve=function(){busy=false;pos=0;for(var j=0;j<N&&!g.won;j++)btns[seq[j]].click();};
});
/* מבוא המגדל: נרות לפי גובה - מחליפים שני נרות עד שהם עולים מהנמוך לגבוה */
variant('tower','tower_candlesort',function(box,g){
  head(box,'🕯️ נרות לפי גובה','סדרו את חמשת הנרות מהנמוך ביותר (מימין) אל הגבוה ביותר (משמאל). לחצו על נר, ואז על נר אחר, כדי להחליף ביניהם.');
  var H=[1,2,3,4,5],a=H.slice(),sel=-1,cells=[],i,tries=0;
  do{for(i=4;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}}while(a.join()===H.join()&&tries++<20);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;align-items:flex-end;height:150px;direction:rtl',null,box);
  function done(){for(var k=0;k<5;k++)if(a[k]!==k+1)return false;return true;}
  function paint(){for(var k=0;k<5;k++){var b=cells[k];b.style.height=(30+a[k]*22)+'px';b.style.background=k===sel?'#ffd27a':(a[k]===k+1?'#9be29b':'#f3ead2');b.textContent='🔥';b.style.justifyContent='flex-start';}}
  for(i=0;i<5;i++)(function(k){var b=el('button',BTN+'width:48px;display:flex;align-items:flex-start;justify-content:center;color:#c2410c;border-radius:6px 6px 4px 4px;font-size:22px',null,row);cells.push(b);
    b.onclick=function(){if(g.won)return;sfx('pick');tone(400,500,.06,'sine',.05);if(sel<0){sel=k;}else{if(sel!==k){var t2=a[sel];a[sel]=a[k];a[k]=t2;}sel=-1;}paint();
      if(done()){st.textContent='🎉 הנרות מסודרים!';sfx('ok');g.later(function(){g.win('סידרתם את הנרות מהנמוך לגבוה.');},350);}else st.textContent='לחצו על נר ואז על נר להחלפה';};})(i);
  st.textContent='לחצו על נר ואז על נר להחלפה';paint();
  g.solve=function(){for(var p=0;p<5;p++){var q=a.indexOf(p+1);if(q!==p){cells[q].click();cells[p].click();}}};
});

/* ===== חפצים ===== */
/* 1. סלון: אביר שריון עם עיניים זוהרות, לחיצה = הרמת הכידון וצליל מתכת */
try{var h0=R.hall,ag=grp(2.7,0,1.0,-PI/2),sv=M(0x9aa2ad,.35,.8),dk2=M(0x2a2d33,.5,.5),eye=new T.MeshBasicMaterial({color:0xffb347}),arm,sw=0;
  bx(ag,.55,.08,.55,M(0x4a3020,.8),0,.04,0);
  [-.1,.1].forEach(function(x){bx(ag,.1,.7,.12,sv,x,.43,0);bx(ag,.13,.06,.2,dk2,x,.1,.04);});
  bx(ag,.42,.5,.26,sv,0,1.0,0);bx(ag,.3,.1,.2,dk2,0,.74,0);
  sp(ag,.14,.15,.14,sv,0,1.4,0);bx(ag,.16,.03,.02,eye,0,1.42,.14);
  var pl=cy(ag,.015,.12,M(0xe5484d,.6),0,1.62,0);
  bx(ag,.1,.35,.1,sv,-.27,1.05,0);arm=new T.Group();arm.position.set(.27,1.2,0);ag.add(arm);bx(arm,.1,.35,.1,sv,0,-.15,0);
  cy(arm,.015,1.5,M(0x6b4423,.7),.05,.2,.08);var tip=new T.Mesh(new T.ConeGeometry(1,1,6),sv);tip.scale.set(.04,.18,.04);tip.position.set(.05,.98,.08);arm.add(tip);
  A.push(function(t){eye.color.setHex(Math.sin(t*2.4)>0?0xffb347:0xc47a1a);if(sw>0){sw-=.02;arm.rotation.z=Math.sin((1.2-sw)*PI*2)*.5;}else arm.rotation.z=0;});
  hit('h13_knight',2.7,1.0,1.0,.8,function(){sw=1.2;sfx('pick');tone(900,300,.12,'square',.05);setTimeout(function(){tone(700,250,.15,'square',.05);},140);C.toast(['🛡️ האביר מניף את הכידון: "מי שם?!" ואז נרדם שוב.','🛡️ קלאנג! האביר טוען שהוא שומר על הסביבונים.'][rnd(2)]);});
  reg('hall_knight','hall');}catch(e){ERR('knight',e);}
/* 2. מוסך: רמזור קטן על מעמד, מתחלף ירוק-צהוב-אדום; לחיצה מאיצה */
try{var g0=R.garage,tg=grp(9.9,0,5.5,0),L3=[new T.MeshBasicMaterial({color:0x3a1010}),new T.MeshBasicMaterial({color:0x3a3410}),new T.MeshBasicMaterial({color:0x103a18})],ON=[0xff3030,0xffd23a,0x30e060],OFF=[0x3a1010,0x3a3410,0x103a18],ph=0,spd=1,nx=0;
  cy(tg,.04,2.0,M(0x333338,.5,.5),0,1.0,0);bx(tg,.3,.8,.22,M(0x1c1c20,.6),0,2.15,0);
  for(var q=0;q<3;q++)sp(tg,.09,.09,.04,L3[q],0,2.4-q*.25,.12);
  A.push(function(t){if(t<nx)return;nx=t+1.1/spd;ph=(ph+1)%3;for(var q=0;q<3;q++)L3[q].color.setHex(q===ph?ON[q]:OFF[q]);if(spd>1&&Math.random()<.35)spd=1;});
  hit('h13_traffic',9.9,2.1,5.5,.8,function(){spd=5;sfx('pick');tone(300,600,.1,'square',.05);C.toast('🚦 הרמזור הולך לאיבוד ומחליף צבעים בטירוף. נהג דמיוני צופר.');});
  reg('garage_trafficlight','garage');}catch(e){ERR('traffic',e);}
/* 3. ארכיון: גלובוס על מעמד, מסתובב לאט; לחיצה מסובבת מהר */
try{var a0=R.archive,gg=grp(-10.9,0,6.4,0),gl,gs=.3,ring;
  cy(gg,.2,.04,M(0x4a3020,.8),0,.02,0);cy(gg,.03,.8,M(0x6b4423,.6),0,.4,0);
  var gm=new T.MeshStandardMaterial({color:0x2e6fb0,roughness:.5}),lm2=M(0x4f9d4f,.8);
  gl=new T.Group();gl.position.y=1.0;gg.add(gl);sp(gl,.3,.3,.3,gm,0,0,0);
  sp(gl,.12,.1,.1,lm2,.18,.08,.2);sp(gl,.1,.12,.08,lm2,-.15,.1,.22);sp(gl,.14,.08,.12,lm2,-.05,-.12,-.26);sp(gl,.08,.06,.08,lm2,.2,-.05,-.2);
  ring=new T.Mesh(new T.TorusGeometry(.36,.012,5,18),M(0xc9a64a,.3,.8));ring.rotation.set(PI/2-.4,0,.4);ring.position.y=1.0;gg.add(ring);
  A.push(function(t){gl.rotation.y+=gs*.016;if(gs>.3)gs-=.04;});
  hit('h13_globe',-10.9,1.0,6.4,.8,function(){gs=6;sfx('pick');tone(250,700,.35,'sine',.05);C.toast('🌍 הגלובוס מסתובב מהר. מי יודע לאן הוא יעצור הפעם?');});
  reg('archive_globe','archive');}catch(e){ERR('globe',e);}
/* 4. בריכה כחולה: כיסא מציל גבוה עם משרוקית; לחיצה = שריקה */
try{var p0=R.pool_b,lg=grp(4.8,0,-11.5,PI/2),wh=0,fl;
  [[-.3,-.25],[.3,-.25],[-.3,.25],[.3,.25]].forEach(function(p){cy(lg,.03,1.5,M(0xe8e8e8,.4,.4),p[0],.75,p[1]);});
  bx(lg,.8,.06,.7,M(0xf5f0e0,.7),0,1.5,0);bx(lg,.8,.5,.06,M(0xf5f0e0,.7),0,1.78,.32);bx(lg,.7,.04,.08,M(0x3b82f6,.6),0,1.05,-.25);
  bx(lg,.5,.04,.12,M(0x3b82f6,.6),0,.45,-.3);cy(lg,.15,.04,M(0xe5484d,.6),.55,1.0,0);
  fl=new T.Mesh(new T.PlaneGeometry(.45,.3),new T.MeshStandardMaterial({color:0x3b82f6,side:T.DoubleSide,roughness:.8}));fl.position.set(-.3,2.4,-.25);lg.add(fl);cy(lg,.01,1.0,M(0xdddddd,.4,.5),-.3,2.0,-.25);fl.position.set(-.12,2.4,-.25);
  A.push(function(t){fl.rotation.y=Math.sin(t*3)*.4;fl.rotation.z=Math.sin(t*2.2)*.08;if(wh>0){wh-=.02;lg.rotation.z=Math.sin(wh*40)*.02*wh;}else lg.rotation.z=0;});
  hit('h13_lifeguard',4.8,1.4,-11.5,.9,function(){wh=1;sfx('pick');tone(2400,2800,.18,'sine',.06);setTimeout(function(){tone(2800,2200,.25,'sine',.06);},200);C.toast('🏊 פתיל! המציל שורק: "אין לרוץ ליד הבריכה!" (ואז שוכח למה).');});
  reg('pool_b_lifeguard','pool_b');}catch(e){ERR('lifeguard',e);}

if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
