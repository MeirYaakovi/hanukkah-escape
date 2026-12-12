/* wing_r96_ground: קומת הקרקע, ריצה 96. שני משחקי חדר (50/50 מול הקיים, CASTLE.r96force כופה, CASTLE.r96games[id]): מצלמת המסילה (studio) וקופת הבר (pool_b) + 4 אביזרים: מטרת חץ וקשת (exit_b), חמנית (exit_r), לוויתן מתנפח (pool_b), קופסת נגינה (exit_r). בלי אורות. */

addWing('r96_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r96_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r96gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r96_'+key]=room;C.feats.push('r96:ground-'+key);}
function near(x,z,r){try{var c=window.curRoom;if(c&&c.b)return x>c.b[0]-r&&x<c.b[1]+r&&z>c.b[2]-r&&z<c.b[3]+r;return true;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r96force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR96=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r96games=C.r96games||{};C.r96games[id]=f;reg('game_'+key,id);
}




/* ===== משחק 1: מצלמת המסילה (studio). המצלמה מחליקה עד שהיא נתקלת בציוד; מתכננים סדר פקודות ומגיעים לכוכב ===== */
try{variant('studio','dollycam',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎥 מצלמת המסילה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','המצלמה לא עוצרת באמצע: היא מחליקה על המסילה עד שהיא פוגעת בארגז או בקצה הבמה. בונים תוכנית של כיווני החלקה כך שהמצלמה תיעצר בדיוק על הכוכב.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var N=5,grid=el('div','display:grid;grid-template-columns:repeat(5,46px);gap:3px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var cells=[];for(var i=0;i<N*N;i++)cells.push(el('div','width:46px;height:46px;border-radius:8px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:26px',null,grid));
  var prog=el('div','text-align:center;direction:ltr;font-size:24px;min-height:34px;letter-spacing:3px;margin:4px 0',null,box);
  var pad=el('div','display:flex;gap:8px;justify-content:center;margin:6px 0;direction:ltr',null,box);
  var ctl=el('div','display:flex;gap:8px;justify-content:center;margin:6px 0',null,box);
  var DX=[0,0,-1,1],DY=[-1,1,0,0],AR=['⬆️','⬇️','⬅️','➡️'];
  var obs,start,goal,limit,cmds,pos,running=false,best;
  function slide(o,p,d){var x=p%N,y=(p/N)|0;for(;;){var nx=x+DX[d],ny=y+DY[d];if(nx<0||ny<0||nx>=N||ny>=N||o[ny*N+nx])break;x=nx;y=ny;}return y*N+x;}
  function bfs(o,s,t){var dist={},par={},q=[s];dist[s]=0;while(q.length){var c=q.shift();if(c===t)break;for(var d=0;d<4;d++){var n=slide(o,c,d);if(dist[n]==null){dist[n]=dist[c]+1;par[n]=[c,d];q.push(n);}}}
    if(dist[t]==null)return null;var path=[],c2=t;while(c2!==s){path.unshift(par[c2][1]);c2=par[c2][0];}return path;}
  function gen(){for(var tr=0;tr<400;tr++){var o=[];for(var i=0;i<N*N;i++)o.push(0);var k=5+rnd(3);while(k>0){var c=rnd(N*N);if(!o[c]){o[c]=1;k--;}}
      var free=[];for(i=0;i<N*N;i++)if(!o[i])free.push(i);var s=free[rnd(free.length)],t=free[rnd(free.length)];if(s===t)continue;
      var p=bfs(o,s,t);if(p&&p.length>=3&&p.length<=5){obs=o;start=s;goal=t;best=p;limit=p.length+1;return;}}
    obs=[];for(var j=0;j<N*N;j++)obs.push(0);obs[12]=1;obs[6]=1;obs[18]=1;start=10;goal=14;best=bfs(obs,start,goal)||[3];limit=best.length+1;}
  function draw(){for(var i=0;i<N*N;i++){var c=cells[i];c.textContent=obs[i]?'📦':i===pos?'🎥':i===goal?'⭐':'';c.style.background=i===goal?'rgba(255,214,90,.22)':'rgba(255,255,255,.08)';}
    prog.textContent=cmds.map(function(d){return AR[d];}).join(' ')||'—';runB.style.opacity=cmds.length&&!running?1:.5;}
  function newRound(){gen();cmds=[];pos=start;running=false;st.textContent='פקודות: 0 מתוך '+limit;draw();}
  for(var d=0;d<4;d++)(function(d){var b=el('button',BTN+'width:58px;height:52px;font-size:26px',AR[d],pad);b.setAttribute('aria-label','החלקה '+AR[d]);b.onclick=function(){if(g.won||g.dead||running)return;if(cmds.length>=limit){st.textContent='התוכנית מלאה. מוחקים פקודה או מפעילים.';return;}cmds.push(d);tone(500+d*60,520+d*60,.05,'triangle',.04);st.textContent='פקודות: '+cmds.length+' מתוך '+limit;draw();};})(d);
  var bk=el('button',BTN+'width:96px;height:44px;font-size:15px','מחקו אחרונה',ctl),cl=el('button',BTN+'width:80px;height:44px;font-size:15px','נקו הכול',ctl),runB=el('button',BTN+'width:100px;height:44px;font-size:15px;font-weight:bold','🎬 צלמו',ctl);
  bk.onclick=function(){if(running||g.won)return;cmds.pop();st.textContent='פקודות: '+cmds.length+' מתוך '+limit;draw();};
  cl.onclick=function(){if(running||g.won)return;cmds=[];pos=start;st.textContent='פקודות: 0 מתוך '+limit;draw();};
  function run(){if(running||g.won||g.dead||!cmds.length)return;running=true;pos=start;draw();var i=0;
    (function step(){if(g.dead||g.won)return;if(i>=cmds.length){running=false;if(pos===goal){st.textContent='🎉 והנה הצילום המושלם!';sfx('ok');g.later(function(){g.win('המצלמה נעצרה בדיוק על הכוכב.');},500);}
        else{st.textContent='המצלמה נעצרה במקום אחר. התוכנית נמחקה, ננסה שוב.';tone(220,150,.25,'sawtooth',.05);g.later(function(){cmds=[];pos=start;st.textContent='פקודות: 0 מתוך '+limit;draw();},1300);draw();}return;}
      pos=slide(obs,pos,cmds[i]);i++;tone(300,380,.12,'sine',.04);draw();g.later(step,420);})();}
  runB.onclick=run;
  newRound();
  g.solve=function(){newRound();cmds=best.slice();draw();run();};
});}catch(e){ERR('dollycam',e);}

/* ===== משחק 2: קופת הבר (pool_b). בוחרים בדיוק K מטבעות מהמגש שסכומם הוא המחיר ===== */
try{variant('pool_b','barchange',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🍹 קופת הבר',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','הלקוח ביקש לשלם בדיוק במספר מטבעות מסוים, בלי עודף. לוחצים על מטבעות מהמגש כדי לבחור או לבטל, ומשלמים כשהסכום והכמות מתאימים.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:44px;line-height:1.35;margin:2px 0;font-weight:bold',null,box);
  var info=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(4,58px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var VALS=[1,2,3,4,5,6,7,9,10,12,15,20],coins,sel,target,K,bs=[],sol;
  function newRound(){var pool=VALS.slice(),D=[];while(D.length<5){D.push(pool.splice(rnd(pool.length),1)[0]);}
    for(var tr=0;tr<200;tr++){coins=[];for(var i=0;i<8;i++)coins.push(D[rnd(D.length)]);K=3+rnd(2);var idx=[];while(idx.length<K){var r=rnd(8);if(idx.indexOf(r)<0)idx.push(r);}
      var s=0;idx.forEach(function(r){s+=coins[r];});var cnt=0;
      (function walk(i,left,sum){if(cnt>3)return;if(left===0){if(sum===s)cnt++;return;}if(i>=8||8-i<left)return;walk(i+1,left-1,sum+coins[i]);walk(i+1,left,sum);})(0,K,0);
      if(cnt>=1&&cnt<=3){target=s;sol=idx;break;}}
    sel=[0,0,0,0,0,0,0,0];st.textContent='המחיר: '+target+' שקלים, בדיוק '+K+' מטבעות';paint();}
  function paint(){var n=0,s=0;for(var i=0;i<8;i++){var b=bs[i];b.textContent='₪'+coins[i];b.style.background=sel[i]?'rgba(255,200,60,.45)':'rgba(255,255,255,.1)';b.style.borderColor=sel[i]?'#ffd45a':'rgba(255,255,255,.3)';if(sel[i]){n++;s+=coins[i];}}
    info.textContent='נבחרו '+n+' מטבעות, סכום '+s;payB.style.opacity=n===K?1:.55;}
  for(var i=0;i<8;i++)(function(i){var b=el('button',BTN+'width:58px;height:54px;font-size:20px;font-weight:bold',null,grid);bs.push(b);b.onclick=function(){if(g.won||g.dead)return;sel[i]=sel[i]?0:1;tone(700+coins[i]*20,760+coins[i]*20,.05,'square',.025);paint();};})(i);
  var payB=el('button',BTN+'width:150px;height:46px;display:block;margin:6px auto 0;font-weight:bold','💰 שלמו',box);
  function pay(){if(g.won||g.dead)return;var n=0,s=0;for(var i=0;i<8;i++)if(sel[i]){n++;s+=coins[i];}
    if(n===K&&s===target){st.textContent='🎉 שולם בדיוק, הקופה נסגרה בצלצול';sfx('ok');g.later(function(){g.win('שילמתם בדיוק, והבר פתח את הארגז.');},500);}
    else{st.textContent=n!==K?'צריך בדיוק '+K+' מטבעות, ובחרתם '+n+'.':'הסכום הוא '+s+' ולא '+target+'.';tone(220,160,.18,'sawtooth',.05);}}
  payB.onclick=pay;
  newRound();
  g.solve=function(){sel=[0,0,0,0,0,0,0,0];sol.forEach(function(r){sel[r]=1;});paint();pay();};
});}catch(e){ERR('barchange',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,6);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}
var HP=new T.Vector3();

/* 1. יציאת הכחולים: מטרת חץ וקשת על חבילת קש; לחיצה שולחת חץ שננעץ וגם רוטט */
try{var QX=7.05,QZ=-1.3,qg=grp(QX,0,QZ,0),qar=[],qn=0,qT0=-99,qcur=-1,qslot=[0,0];
  var hay=M(0xc9a64a,.95),hay2=M(0xa98530,.95),wd=M(0x6a4422,.7);
  bx(qg,.64,.4,.34,hay,0,.2,0);bx(qg,.66,.025,.36,hay2,0,.1,0);bx(qg,.66,.025,.36,hay2,0,.3,0);
  var tg=new T.Group();tg.position.set(0,.5,.19);tg.rotation.x=-.12;qg.add(tg);
  cy(tg,.27,.025,M(0xf2efe6,.8),0,0,0).rotation.x=PI/2;cy(tg,.2,.03,M(0x202020,.8),0,0,.004).rotation.x=PI/2;cy(tg,.14,.034,M(0x2a6ac0,.8),0,0,.008).rotation.x=PI/2;cy(tg,.08,.038,M(0xd03030,.8),0,0,.012).rotation.x=PI/2;cy(tg,.025,.042,M(0xf0c040,.6),0,0,.016).rotation.x=PI/2;
  bx(qg,.03,.3,.03,wd,-.17,.52,-.06).rotation.z=.15;bx(qg,.03,.3,.03,wd,.17,.52,-.06).rotation.z=-.15;
  var bow=new T.Group();bow.position.set(.5,.3,.1);bow.rotation.z=.25;qg.add(bow);var bo=new T.Mesh(new T.TorusGeometry(1,.06,5,12,PI),wd);bo.scale.set(.3,.3,.3);bo.rotation.z=-PI/2;bo.position.set(-.05,0,0);bow.add(bo);bx(bow,.006,.6,.006,M(0xeeeeee,.5),-.05,0,0);
  var ash=M(0xd9c9a0,.7),afe=M(0xc03030,.7),ahd=M(0x888888,.4,.7);
  for(var qi=0;qi<4;qi++){var ag=new T.Group();ag.visible=false;bx(ag,.012,.012,.5,ash,0,0,.25);cn(ag,.016,.07,ahd,0,0,-.01,-PI/2,0);bx(ag,.05,.004,.1,afe,0,0,.46);bx(ag,.004,.05,.1,afe,0,0,.46);qg.add(ag);qar.push(ag);}
  A.push(function(t){if(!near(QX,QZ,10)||qcur<0)return;var e=t-qT0,a=qar[qcur];
    if(e<.3){var u=e/.3;a.position.set(qslot[0],.5+qslot[1]+(1-u)*.5,.2+(1-u)*2.3);a.rotation.set(0,0,0);}
    else{a.position.set(qslot[0],.5+qslot[1],.2);var w=Math.exp(-(e-.3)*5)*Math.sin((e-.3)*38)*.12;a.rotation.set(w,w*.7,0);}});
  hit('h96_archery',QX,.5,QZ+.2,.65,function(){var i=qn%4;if(i===0)qar.forEach(function(o){o.visible=false;});qn++;qcur=i;qslot=[(Math.random()-.5)*.26,(Math.random()-.5)*.24];qT0=NOW;qar[i].visible=true;
    tone(260,700,.12,'sawtooth',.03);setTimeout(function(){tone(180,120,.12,'square',.05);},300);
    var d=Math.hypot(qslot[0],qslot[1]);C.toast(i===3?'🏹 החץ הרביעי ננעץ. אחרי זה מישהו אסף את כל החצים מהקש והתחילו מחדש.':d<.07?'🏹 בול! החץ ננעץ ממש במרכז המטרה, והקש נאנח.':d<.16?'🏹 החץ פגע בטבעת הכחולה ורטט רגע ארוך.':'🏹 החץ ננעץ בקצה המטרה. הקשת אמרה שזה בגלל הרוח בטירה.');});
  reg('exitb_archery','exit_b');}catch(e){ERR('archery',e);}

/* 2. יציאת האדומים: חמנית בעציץ שמסובבת את הפרח אחרי השמש; לחיצה מנדנדת אותה ומפזרת גרעינים */
try{var SX=-6.4,SZ=0.7,sg=grp(SX,0,SZ,0),sT0=-99,sang=0,stem=new T.Group(),shead=new T.Group(),seeds=[];
  cy(sg,.13,.22,M(0xb0552e,.9),0,.11,0);cy(sg,.115,.02,M(0x3a2a1a,1),0,.215,0);
  stem.position.set(0,.22,0);sg.add(stem);cy(stem,.018,1.0,M(0x3f8a34,.8),0,.5,0);
  var lf=M(0x4aa03c,.8);sp(stem,.14,.015,.07,lf,.13,.4,0).rotation.z=.4;sp(stem,.14,.015,.07,lf,-.13,.62,0).rotation.z=-.4;
  shead.position.set(0,1.02,.02);stem.add(shead);
  cy(shead,.12,.06,M(0x4a2c14,.9),0,0,0).rotation.x=PI/2;cy(shead,.05,.07,M(0x6a4420,.9),0,0,.005).rotation.x=PI/2;
  var pet=M(0xf4c820,.7);for(var si=0;si<16;si++){var sa=si/16*PI*2;var pp=sp(shead,.03,.085,.01,pet,Math.cos(sa)*.17,Math.sin(sa)*.17,-.01);pp.rotation.z=sa-PI/2;}
  var sdm=M(0x2a2018,.6);for(var sj=0;sj<5;sj++){var sd=sp(sg,.012,.02,.008,sdm,0,0,0);sd.visible=false;seeds.push(sd);}
  stem.rotation.x=.05;
  var sLast=0;A.push(function(t){if(!near(SX,SZ,10))return;var dt=Math.min(.1,t-sLast);sLast=t;sang=Math.sin(t*.35)*.7;shead.rotation.y=sang;shead.rotation.x=Math.sin(t*.23)*.12;
    var e=t-sT0,sw=e>=0&&e<3?Math.exp(-e*1.4)*Math.sin(e*7)*.2:0;stem.rotation.z=sw+Math.sin(t*.7)*.015;stem.rotation.x=.06+Math.sin(t*.5)*.01;
    for(var i=0;i<5;i++){var s=seeds[i];if(e>=0&&e<1.2){s.visible=true;var u=e;s.position.set(Math.sin(i*1.3+1)*.25*u,1.0+(u*1.6-u*u*2.4)*.45-.0,.15+Math.cos(i*2)*.15*u);}else s.visible=false;}});
  hit('h96_sunflower',SX,.7,SZ,.55,function(){sT0=NOW;sfx('pick');tone(500,330,.18,'sine',.03);C.toast(['🌻 חמנית ענקית. היא מסובבת את הפרח אחרי שמש שאין בפנים, ועכשיו גם אחריכם.','🌻 לחצתם על החמנית, ומשהו אפל התפזר ממנה. זה היה גרעין.','🌻 החמנית התנדנדה והסתכלה עליכם מלמעלה. היא מרגישה שהיא הכי גבוהה פה.'][rnd(3)]);});
  reg('exitr_sunflower','exit_r');}catch(e){ERR('sunflower',e);}

/* 3. מרפסת בריכה כחולה: לוויתן מתנפח לבריכה; מתנשם בעדינות, ובלחיצה מצפצף ומתיז מים */
try{var LX=4.75,LZ=-9.6,lg=grp(LX,0,LZ,PI/2),lT0=-99,lb=new T.Group(),ltail=new T.Group(),lsp=[];
  lb.position.y=.2;lg.add(lb);
  var lbl=M(0x3a86d8,.5),lwh=M(0xf0f4ff,.5),lbk=M(0x111111,.4);
  sp(lb,.42,.19,.2,lbl,0,0,0);sp(lb,.34,.12,.17,lwh,.04,-.07,0);
  ltail.position.set(-.4,.03,0);lb.add(ltail);sp(ltail,.1,.04,.05,lbl,-.06,.03,0).rotation.z=.5;sp(ltail,.03,.1,.07,lbl,-.12,.11,.045).rotation.z=.3;sp(ltail,.03,.1,.07,lbl,-.12,.11,-.045).rotation.z=-.3;
  sp(lb,.01,.02,.01,lbk,.32,.09,.12);sp(lb,.01,.02,.01,lbk,.32,.09,-.12);sp(lb,.012,.012,.012,lbk,.38,.04,.17);sp(lb,.012,.012,.012,lbk,.38,.04,-.17);
  sp(lb,.09,.02,.05,lbl,.05,-.12,.2).rotation.z=.4;sp(lb,.09,.02,.05,lbl,.05,-.12,-.2).rotation.z=-.4;
  sp(lb,.025,.012,.025,lwh,.15,.19,0);
  var wm=new T.MeshStandardMaterial({color:0x9fd8ff,roughness:.2,transparent:true,opacity:.75});for(var li=0;li<4;li++){var d=new T.Mesh(US,wm);d.scale.set(.025,.04,.025);d.visible=false;lb.add(d);lsp.push(d);}
  var lLast=0;A.push(function(t){if(!near(LX,LZ,10))return;var br=Math.sin(t*1.5);lb.scale.set(1,1+br*.02,1+br*.025);var e=t-lT0,on=e>=0&&e<1.4;ltail.rotation.z=on?Math.sin(e*14)*.35*Math.max(0,1-e/1.4):Math.sin(t*.9)*.05;lb.rotation.z=on?Math.sin(e*9)*.08*(1-e/1.4):0;
    for(var i=0;i<4;i++){var d=lsp[i];if(on){d.visible=true;var u=((e*1.1+i*.2)%1.0);d.position.set(.15+Math.sin(i*2.2)*.05*u,.21+u*.55-u*u*.25,Math.cos(i*1.7)*.06*u);d.scale.set(.025*(1-u*.4),.04*(1-u*.4),.025*(1-u*.4));}else d.visible=false;}});
  hit('h96_whale',LX,.25,LZ,.5,function(){lT0=NOW;sfx('pick');tone(1100,500,.12,'square',.03);setTimeout(function(){tone(700,1300,.14,'square',.025);},130);C.toast(['🐋 לוויתן מתנפח כחול. כשלחצתם עליו הוא צפצף והתיז סילון מים מהחור שבגב.','🐋 הלוויתן נאנח באוויר שנשאר לו, וקצת מים עפו. הוא עדיין מעדיף ים.'][rnd(2)]);});
  reg('poolb_whale','pool_b');}catch(e){ERR('whale',e);}

/* 4. יציאת האדומים: קופסת נגינה על שרפרף; הפתיחה מרימה מכסה ורקדנית מסתובבת לצלילי מנגינה */
try{var BX=-8.6,BZ=0.2,mg=grp(BX,0,BZ,PI/2),mon=0,mseq=0,mlid=new T.Group(),mdan=new T.Group(),mang=0,msp=0,mLast=0;
  var mw=M(0x7a4a22,.6),mgl=M(0xd8b04a,.3,.8);
  cy(mg,.17,.03,mw,0,.5,0);for(var mi=0;mi<3;mi++){var ma=mi/3*PI*2+.5;cy(mg,.014,.5,mw,Math.cos(ma)*.12,.25,Math.sin(ma)*.12);}
  bx(mg,.26,.1,.18,M(0x5a3418,.5),0,.57,0);bx(mg,.27,.012,.19,mgl,0,.5185,0);
  mlid.position.set(0,.62,-.09);mg.add(mlid);bx(mlid,.26,.015,.18,M(0x6a4020,.5),0,0,.09);bx(mlid,.2,.002,.12,M(0xb02848,.8),0,-.009,.09);
  mdan.position.set(0,.62,0);mg.add(mdan);cy(mdan,.004,.1,mgl,0,.05,0);cn(mdan,.045,.06,M(0xf0a8c0,.7),0,.1,0);sp(mdan,.016,.016,.016,M(0xf2d0b0,.7),0,.15,0);bx(mdan,.07,.006,.006,M(0xf2d0b0,.7),0,.125,0);
  var MN=[392,494,587,523,440,587,659,587,523,494,440,392];
  A.push(function(t){if(!near(BX,BZ,10))return;var dt=Math.min(.1,t-mLast);mLast=t;var ta=mon?-1.9:0;mlid.rotation.x+=(ta-mlid.rotation.x)*Math.min(1,dt*4);msp+=((mon?3:0)-msp)*Math.min(1,dt*2.5);mang+=msp*dt;mdan.rotation.y=mang;mdan.position.y=.62+(mon?.01*Math.sin(t*6):0);});
  hit('h96_musicbox',BX,.58,BZ,.4,function(){mon=mon?0:1;sfx('pick');if(mon){var my=++mseq;for(var i=0;i<24;i++)(function(i){setTimeout(function(){if(mon&&my===mseq)tone(MN[i%12]*2,MN[i%12]*2*.998,.4,'sine',.03);},i*330);})(i);setTimeout(function(){if(my===mseq)mon=0;},24*330+200);}else mseq++;
    C.toast(mon?['🎵 קופסת הנגינה נפתחה. רקדנית קטנה מסתובבת ונשמעת מנגינה מתכתית וישנה.','🎵 המכסה עלה, והרקדנית התחילה לרקוד. אף אחד לא זוכר מי סובב את המפתח.'][rnd(2)]:'🎵 המכסה נסגר, והמנגינה נקטעה באמצע התו.');});
  reg('exitr_musicbox','exit_r');}catch(e){ERR('musicbox',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
