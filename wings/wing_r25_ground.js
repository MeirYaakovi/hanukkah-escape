/* wing_r25_ground (ריצה 24): קומת הקרקע. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים, CASTLE.r25force כופה):
   "חיתוך בזמן" (studio, משחק תזמון) ו"הנר הכבד" (hall, שקילה במאזניים) + קלפר (studio), עכבר בחור (hall), ארגז כלים (garage),
   שעון חול (archive), דג קופץ (pool_b), תיבת דואר (exit_b). בלי אורות, גאומטריות משותפות, אנימציה זולה. */
addWing('r25_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r25_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r25_'+key]=room;C.feats.push('r25:ground-'+key);}
var R={};['hall','studio','garage','archive','pool_b','exit_b'].forEach(function(i){try{R[i]=C.ridx(i);}catch(e){}});
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r25force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR24=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: חיתוך בזמן (חדר ההפקה). סמן רץ על סרט הצילום, לוחצים "חתכו" כשהוא בתוך האזור הירוק. 3 חיתוכים ברצף, האזור מצטמצם ===== */
try{variant('studio','cutscene',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎬 חיתוך בזמן',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','העורך חייב לחתוך את הסרט בדיוק בין הצילומים. לחצו "חתכו" כשהסמן באזור הירוק. שלושה חיתוכים רצופים, ואחרי כל חיתוך האזור מצטמצם. פספוס מתחיל מחדש.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var bar=el('div','position:relative;height:44px;border-radius:8px;background:repeating-linear-gradient(90deg,#222 0 14px,#333 14px 18px);border:2px solid #555;overflow:hidden;direction:ltr;margin:6px 4px',null,box);
  var zone=el('div','position:absolute;top:0;bottom:0;background:rgba(80,220,120,.55);border-left:2px solid #6f6;border-right:2px solid #6f6',null,bar);
  var mk=el('div','position:absolute;top:-2px;bottom:-2px;width:4px;margin-left:-2px;background:#ff4455;box-shadow:0 0 6px #f45',null,bar);
  var btn=el('button',BTN+'display:block;margin:10px auto 0;padding:0 26px;font-size:20px','✂️ חתכו!',box);
  var pos=0,dir=1,hits=0,zc=.5,zw=.3,spd=.022;
  function newZone(){zw=[.3,.2,.12][Math.min(hits,2)];zc=zw/2+.05+Math.random()*(.9-zw);zone.style.left=((zc-zw/2)*100)+'%';zone.style.width=(zw*100)+'%';}
  function paint(){mk.style.left=(pos*100)+'%';}
  function reset(){hits=0;spd=.022;newZone();st.textContent='חיתוכים: 0 מתוך 3';}
  reset();paint();
  g.every(function(){if(g.won)return;pos+=dir*spd;if(pos>=1){pos=1;dir=-1;}else if(pos<=0){pos=0;dir=1;}paint();},30);
  btn.onclick=function(){if(g.won||g.dead)return;
    if(Math.abs(pos-zc)<=zw/2){hits++;sfx('pick');tone(700+hits*150,700+hits*150,.08,'square',.04);
      if(hits>=3){g.won=true;st.textContent='🎉 חיתוך מושלם! הסצנה נשמרה';sfx('ok');g.later(function(){g.dead=true;done('חתכתם את הסרט בזמן בחדר ההפקה.');},350);return;}
      spd+=.006;st.textContent='חיתוכים: '+hits+' מתוך 3';newZone();}
    else{sfx('bad');tone(200,100,.2,'sawtooth',.05);st.textContent='✂️ פספוס! הסרט נקרע. מתחילים מחדש';reset();}};
  g.solve=function(){for(var i=0;i<5&&!g.won;i++){pos=zc;btn.onclick();}};
});}catch(e){ERR('cutscene',e);}

/* ===== משחק 2: הנר הכבד (הסלון). 9 נרות, אחד כבד יותר. שני שקילות במאזניים ואז בוחרים ===== */
try{variant('hall','heavycandle',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','⚖️ הנר הכבד',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','תשעה נרות נראים זהים, אבל אחד מהם כבד יותר. לחצו על נר כדי להניח אותו בכף השמאלית, בכף הימנית או להחזיר. יש לכם רק שתי שקילות, ואז בוחרים את הכבד. מספר נרות שווה בכל כף.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:44px;margin-bottom:6px;line-height:1.4',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;direction:ltr',null,box),bs=[];
  var bar=el('div','display:flex;gap:10px;justify-content:center;margin-top:10px',null,box);
  var wb=el('button',BTN+'padding:0 16px','⚖️ שקלו',bar),pb=el('button',BTN+'padding:0 16px','🎯 זה הכבד',bar);
  var h=0,s=[],used=0,pick=false,last='';
  var COL=['rgba(255,255,255,.1)','rgba(60,140,255,.5)','rgba(255,90,90,.5)'],LBL=['','⬅️','➡️'];
  function paint(){for(var i=0;i<9;i++){bs[i].style.background=COL[s[i]];bs[i].textContent='🕯️'+(i+1)+LBL[s[i]];bs[i].style.borderColor=pick?'#ffd966':'rgba(255,255,255,.3)';}
    wb.style.opacity=used>=2||pick?.4:1;pb.textContent=pick?'↩️ חזרה לשקילה':'🎯 זה הכבד';}
  function reset(){h=rnd(9);s=[0,0,0,0,0,0,0,0,0];used=0;pick=false;last='';paint();st.textContent='שקילות שנותרו: 2';}
  function weigh(){if(g.won||g.dead||pick||used>=2)return;var L=0,Rr=0,wl=0,wr=0,i;
    for(i=0;i<9;i++){if(s[i]===1){L++;if(i===h)wl=1;}if(s[i]===2){Rr++;if(i===h)wr=1;}}
    if(!L||L!==Rr){st.textContent='מניחים מספר שווה של נרות בכל כף (לפחות אחד).';sfx('bad');return;}
    used++;last=wl?'L':wr?'R':'E';sfx('pick');tone(300,wl||wr?200:300,.25,'triangle',.05);
    st.textContent=(last==='L'?'⬅️ הכף השמאלית ירדה, יש בה נר כבד.':last==='R'?'➡️ הכף הימנית ירדה, יש בה נר כבד.':'⚖️ המאזניים שווים. הכבד מחוץ לכפות.')+' נותרו '+(2-used)+' שקילות.';
    for(i=0;i<9;i++)s[i]=0;paint();if(used>=2){pick=true;paint();st.textContent+=' בחרו את הנר הכבד.';}}
  function choose(i){if(h===i){g.won=true;st.textContent='🎉 מצאתם את הנר הכבד!';sfx('ok');g.later(function(){g.dead=true;done('מצאתם את הנר הכבד בשתי שקילות.');},350);}
    else{sfx('bad');st.textContent='😅 זה לא הכבד. מערבבים נרות ומתחילים מחדש';g.later(reset,1100);}}
  for(var k=0;k<9;k++)(function(i){var b=el('button',BTN+'font-size:15px;direction:rtl',null,grid);bs.push(b);b.setAttribute('aria-label','נר '+(i+1));
    b.onclick=function(){if(g.won||g.dead)return;if(pick){choose(i);return;}s[i]=(s[i]+1)%3;sfx('pick');paint();};})(k);
  wb.onclick=weigh;pb.onclick=function(){if(g.won||g.dead)return;pick=!pick;if(!pick&&used>=2){pick=true;}paint();st.textContent=pick?'לחצו על הנר שלדעתכם כבד.':'שקילות שנותרו: '+(2-used);};
  reset();
  g.solve=function(){function set(L,Rg){var i;for(i=0;i<9;i++)s[i]=0;L.forEach(function(x){s[x]=1;});Rg.forEach(function(x){s[x]=2;});}
    set([0,1,2],[3,4,5]);weigh();var grp3=last==='L'?[0,1,2]:last==='R'?[3,4,5]:[6,7,8];
    set([grp3[0]],[grp3[1]]);weigh();var p=last==='L'?grp3[0]:last==='R'?grp3[1]:grp3[2];
    pick=true;bs[p].onclick();};
});}catch(e){ERR('heavycandle',e);}

/* 1. חדר ההפקה: קלפר על שולחן קטן, לחיצה = הזרוע נסגרת בטרק */
try{var cg=grp(3.0,0,8.5,-PI/2),arm,clap=0;
  bx(cg,.7,.55,.5,M(0x5a3a22,.8),0,.275,0);
  var bd=bx(cg,.55,.4,.04,M(0x16161a,.6),0,.75,0);
  for(var q=0;q<4;q++)bx(cg,.07,.05,.042,M(0xf0f0f0,.6),-.2+q*.13,.6,0);
  var ah=new T.Group();ah.position.set(-.275,.97,0);cg.add(ah);arm=ah;
  bx(ah,.55,.09,.045,M(0x16161a,.6),.275,0,0);for(var q2=0;q2<4;q2++)bx(ah,.07,.095,.047,M(0xf0f0f0,.6),.08+q2*.13,0,0);
  A.push(function(t){if(clap>0){clap-=.045;arm.rotation.z=clap>0?Math.min(.9,clap*1.5):0;}else{arm.rotation.z=.28+Math.sin(t*.6)*.02;}});
  hit('r25_clapper',3.0,.9,8.5,.7,function(){if(clap>0)return;clap=1;arm.rotation.z=.9;setTimeout(function(){tone(900,120,.07,'square',.09);},330);sfx('pick');C.toast(['🎬 "אקשן!" טראח! הפעם דווקא ההפקה הצליחה בצילום הראשון.','🎬 הקלפר טרק: "סצנה 8, טייק 14". מישהו שוב שכח את הטקסט.'][rnd(2)]);});
  reg('studio_clapper','studio');}catch(e){ERR('clapper',e);}

/* 2. הסלון: עכבר בחור קטן בתחתית הקיר המערבי, לחיצה = הוא יוצא ובורח בחזרה */
try{var mg=grp(-3.33,0,1.9,PI/2),mo,run=0;
  var hl=new T.Mesh(US,M(0x050505,1,0));hl.scale.set(.16,.17,.02);hl.position.set(0,.17,0);mg.add(hl);bx(mg,.4,.05,.05,M(0x6b4423,.8),0,.02,.02);
  mo=new T.Group();mo.position.set(0,0,.05);mg.add(mo);var gy=M(0x8d8a86,.9),pk=M(0xe9a0a8,.8);
  sp(mo,.055,.05,.09,gy,0,.07,0);sp(mo,.035,.035,.04,gy,0,.08,.1);sp(mo,.025,.025,.012,pk,.04,.12,.08);sp(mo,.025,.025,.012,pk,-.04,.12,.08);
  var tl=bx(mo,.008,.008,.12,pk,0,.04,-.14);
  A.push(function(t){tl.rotation.y=Math.sin(t*6)*.5;if(run>0){run-=.012;var p=1-run;mo.position.z=.05+Math.sin(p*PI)*.45;}else mo.position.z=.05+Math.max(0,Math.sin(t*.7))*.02;});
  hit('r25_mouse',-3.2,.15,1.9,.55,function(){if(run>0)return;run=1;sfx('pick');tone(1800,2400,.06,'triangle',.04);setTimeout(function(){tone(2200,1600,.06,'triangle',.04);},130);C.toast(['🐭 עכבר מציץ מהחור, מריח סופגניה וחוזר לחור בבהלה.','🐭 "ציק ציק!" העכבר גנב פירור ונעלם.'][rnd(2)]);});
  reg('hall_mouse','hall');}catch(e){ERR('mouse',e);}

/* 3. מוסך: ארגז כלים אדום, לחיצה = המכסה נפתח וסוגר שוב אחרי שניות */
try{var tg=grp(8.0,0,5.0,0),lid,tc=0;
  bx(tg,.8,.3,.4,M(0xc0392b,.6,.3),0,.15,0);bx(tg,.8,.02,.4,M(0x1a1a1a,.9),0,.31,0);
  var lh=new T.Group();lh.position.set(-.4,.32,0);tg.add(lh);lid=lh;bx(lh,.8,.04,.4,M(0xc0392b,.6,.3),.4,0,0);bx(lh,.2,.03,.05,M(0x888888,.4,.7),.4,.045,0);
  var wr=bx(tg,.5,.03,.05,M(0xb8b8c0,.3,.8),0,.3,.05);wr.rotation.y=.3;sp(tg,.07,.07,.07,M(0xffd24a,.5),.2,.34,-.08);
  A.push(function(t){var want=tc>0?1.5:0;lid.rotation.z+=(want-lid.rotation.z)*.12;if(tc>0)tc-=.016;});
  hit('r25_toolbox',8.0,.4,5.0,.7,function(){tc=2.2;sfx('pick');tone(200,350,.12,'square',.05);C.toast(['🧰 ארגז הכלים נפתח: מפתח ברגים, ברווז צהוב ופקק של בקבוק יין. הכול חיוני.','🧰 המכסה חורק. בפנים רק ברגים בלי אום, אום בלי ברגים.'][rnd(2)]);});
  reg('garage_toolbox','garage');}catch(e){ERR('toolbox',e);}

/* 4. ארכיון: שעון חול גדול על מעמד עץ, החול יורד לאט, לחיצה = השעון מתהפך ומתחיל מחדש */
try{var hg=grp(-8.4,0,5.1,PI/4),hgr,sT,sB,hang=0,hgt0=0,hgT=0,hgNow=0,gl=new T.MeshStandardMaterial({color:0xbfe6f0,roughness:.1,transparent:true,opacity:.35}),sandM=M(0xe8c15a,.9);
  cy(hg,.2,.05,M(0x5a3a22,.8),0,.025,0);cy(hg,.04,.5,M(0x5a3a22,.8),0,.28,0);
  hgr=new T.Group();hgr.position.set(0,1.05,0);hg.add(hgr);
  cy(hgr,.22,.04,M(0x5a3a22,.8),0,-.38,0);cy(hgr,.22,.04,M(0x5a3a22,.8),0,.38,0);
  [0,2,4].forEach(function(i){var a=i*PI/3*1.0;cy(hgr,.02,.76,M(0x6b4423,.8),Math.cos(a)*.18,0,Math.sin(a)*.18);});
  sp(hgr,.15,.17,.15,gl,0,.2,0);sp(hgr,.15,.17,.15,gl,0,-.2,0);
  sT=sp(hgr,.11,.12,.11,sandM,0,.2,0);sB=sp(hgr,.11,.12,.11,sandM,0,-.2,0);
  A.push(function(t){hgNow=t;if(hang>0){hang-=.02;hgr.rotation.z=(1-hang)*PI+hgT;if(hang<=0){hgT+=PI;hgt0=t;}}
    else{var f=Math.max(0,1-(t-hgt0)/40);sT.scale.set(.11,.12*f+.001,.11);sT.position.y=.2-.12*(1-f)*.9;sB.scale.set(.11,.12*(1-f)+.001,.11);sB.position.y=-.32+.12*(1-f);}});
  hit('r25_hourglass',-8.4,1.05,5.1,.7,function(){if(hang>0)return;hang=1;sfx('pick');tone(300,500,.3,'sine',.05);C.toast(['⏳ שעון החול התהפך. הארכיון קיבל עוד זמן, אבל הפינאלה לא.','⏳ גרגרי החול זורמים בשקט. בארכיון אפילו הזמן מדבר בלחש.'][rnd(2)]);});
  reg('archive_hourglass','archive');}catch(e){ERR('hourglass',e);}

/* 5. בריכה כחולה: דג זהב קופץ מהמים בקשת (לבד כל כמה שניות, ובלחיצה), עם טבעת מים */
try{var fg=grp(5.6,.25,-9.4,0),fish,fj=-1,fnext=3,rm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false,side:2}),rg1=new T.Mesh(new T.RingGeometry(.8,1,16),rm),orf=M(0xff8a1a,.6);
  fish=new T.Group();fg.add(fish);fish.visible=false;sp(fish,.16,.07,.06,orf,0,0,0);var ft=bx(fish,.01,.1,.07,orf,-.2,0,0);ft.rotation.z=.4;sp(fish,.015,.015,.015,M(0x111111,.5),.1,.02,.05);
  rg1.rotation.x=-PI/2;rg1.position.set(0,.01,0);fg.add(rg1);
  A.push(function(t){if(fj<0&&t>fnext){fj=0;}
    if(fj>=0){fj+=.025;var p=fj;if(p>=1){fj=-1;fnext=t+6+Math.random()*4;fish.visible=false;rm.opacity=.8;}else{fish.visible=true;fish.position.set(p*1.4-.2,Math.sin(p*PI)*.6,0);fish.rotation.z=Math.cos(p*PI)*.9;}}
    if(rm.opacity>0){rm.opacity=Math.max(0,rm.opacity-.02);var k=1.2-rm.opacity*.9;rg1.scale.set(k*.5,k*.5,k*.5);rg1.position.x=1.2;}});
  hit('r25_fishjump',6.2,.5,-9.4,.9,function(){if(fj>=0)return;fj=0;sfx('pick');tone(500,900,.12,'sine',.05);setTimeout(function(){tone(900,300,.2,'sine',.05);},500);C.toast(['🐟 דג זהב מזנק מהבריכה, מצדיע ונופל חזרה בפלופ.','🐟 "פלופ!" הדג עושה רושם על התיירים ושוחה הלאה.'][rnd(2)]);});
  reg('pool_b_fishjump','pool_b');}catch(e){ERR('fishjump',e);}

/* 6. יציאה כחולה: תיבת דואר אדומה על עמוד, לחיצה = הדגל עולה ומכתב נשלף */
try{var xg=grp(5.3,0,-1.3,PI/2),flg,fl=0,fup=false;
  cy(xg,.04,1.0,M(0x4a3a2a,.8),0,.5,0);bx(xg,.34,.24,.5,M(0x2a5aa8,.5,.2),0,1.12,0);var rf=cy(xg,.17,.5,M(0x2a5aa8,.5,.2),0,1.24,0);rf.rotation.x=PI/2;rf.scale.set(.17,.5,.17);
  bx(xg,.3,.14,.02,M(0x111111,.9),0,1.1,.26);
  flg=new T.Group();flg.position.set(.19,1.15,0);xg.add(flg);bx(flg,.03,.2,.03,M(0xd23030,.6),0,.1,0);bx(flg,.03,.07,.1,M(0xd23030,.6),0,.2,.04);
  var ltr=bx(xg,.16,.1,.01,M(0xfaf5e6,.9),0,1.1,.28);ltr.visible=false;
  A.push(function(t){var want=fup?0:-1.5;flg.rotation.z+=(want-flg.rotation.z)*.15;if(fl>0){fl-=.016;if(fl<=0){fup=false;ltr.visible=false;}}});
  flg.rotation.z=-1.5;
  hit('r25_mailbox',5.3,1.1,-1.3,.7,function(){fup=true;fl=2.5;ltr.visible=true;sfx('pick');tone(600,800,.08,'triangle',.05);C.toast(['📮 תיבת דואר: מכתב אחד נשלף. "מכתב ממנהל הטירה: נא לא להשאיר תעודות על הפסנתר".','📮 הדגל עלה, והדוור המשיך לשרוק בדרך. אין חבילות היום.'][rnd(2)]);});
  reg('exit_b_mailbox','exit_b');}catch(e){ERR('mailbox',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
