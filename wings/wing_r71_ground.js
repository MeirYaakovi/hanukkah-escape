/* wing_r71_ground: קומת הקרקע, ריצה 71. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r71force כופה, CASTLE.r71games[id]):
   "טבעות ההצלה" (pool_r), "קובייה מתגלגלת" (exit_b) + 5 אביזרים: צנחן צעצוע (hall), חותמת "מאושר" (archive), מכונת גומי לעיסה (exit_b), זבוב סביב נורה (garage), מובייל ציפורי נייר (tower). בלי אורות. */

addWing('r71_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r71_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r71gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r71_'+key]=room;C.feats.push('r71:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r71force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR71=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r71games=C.r71games||{};C.r71games[id]=f;reg('game_'+key,id);
}


/* ===== משחק 1: טבעות ההצלה (pool_r). טבעות סיניות, 4 טבעות ===== */
try{variant('pool_r','rings',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🛟 טבעות ההצלה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','ארבע טבעות הצלה תקועות על מוט. צריך להוריד את כולן. את הטבעת הראשונה אפשר להזיז תמיד. כל טבעת אחרת זזה רק אם הטבעת שלפניה עדיין על המוט וכל הטבעות שלפניה אותה כבר ירדו.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  var row=el('div','display:flex;gap:10px;justify-content:center;margin:10px 0;direction:rtl',null,box);
  var S=[1,1,1,1],bs=[],mv=0;
  function can(s,i){if(i===0)return true;if(!s[i-1])return false;for(var j=0;j<i-1;j++)if(s[j])return false;return true;}
  function paint(){for(var i=0;i<4;i++){bs[i].textContent=S[i]?'🛟':'⚪';bs[i].style.opacity=S[i]?'1':'.5';bs[i].setAttribute('aria-label','טבעת '+(i+1)+(S[i]?' על המוט':' ירדה'));}}
  function flip(i){if(g.won||g.dead)return false;if(!can(S,i)){st.textContent='הטבעת תקועה. משהו לפניה מפריע.';tone(200,150,.12,'sawtooth',.04);return false;}
    S[i]=S[i]?0:1;mv++;tone(S[i]?420:620,S[i]?520:760,.07,'triangle',.04);paint();
    if(!S[0]&&!S[1]&&!S[2]&&!S[3]){st.textContent='🎉 כל הטבעות ירדו אחרי '+mv+' מהלכים';sfx('ok');g.later(function(){g.win('שחררתם את כל טבעות ההצלה מהמוט.');},500);}
    else st.textContent='מהלכים: '+mv;return true;}
  for(var i=0;i<4;i++)(function(i){var b=el('button',BTN+'width:60px;height:60px;font-size:30px',null,row);bs.push(b);b.onclick=function(){flip(i);};})(i);
  var rs=el('button',BTN+'width:130px;height:44px;display:block;margin:8px auto 0','התחילו מחדש',box);rs.onclick=function(){if(g.won)return;S=[1,1,1,1];mv=0;paint();st.textContent='הכול מחדש';};
  paint();st.textContent='מהלכים: 0';
  g.solve=function(){var guard=0;S=[1,1,1,1];mv=0;paint();
    var seen={},q=[[S.slice(),[]]],path=null;seen[S.join('')]=1;
    while(q.length&&!path){var c=q.shift();for(var i=0;i<4;i++){if(!can(c[0],i))continue;var n=c[0].slice();n[i]=n[i]?0:1;var k=n.join('');if(seen[k])continue;seen[k]=1;var p=c[1].concat([i]);if(k==='0000'){path=p;break;}q.push([n,p]);}}
    (path||[]).forEach(function(i){if(guard++<40)flip(i);});};
});}catch(e){ERR('rings',e);}

/* ===== משחק 2: קובייה מתגלגלת (exit_b). מגלגלים קובייה על לוח 4x4 ליעד כך שהפן העליון יהיה המבוקש ===== */
try{variant('exit_b','rolldie',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎲 קובייה מתגלגלת',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הקובייה מתגלגלת מרובע לרובע, והפן שהיה למעלה משתנה בכל גלגול. הגיעו לרובע היעד כשהמספר העליון הוא המספר המבוקש. מותר עד 8 גלגולים, ואז הקובייה חוזרת להתחלה.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(4,52px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var pad=el('div','display:grid;grid-template-columns:repeat(3,52px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var DX=[0,0,1,-1],DY=[-1,1,0,0];
  function roll(s,d){var t=s.f.slice(),f=s.f;/* top,bottom,north,south,east,west */
    if(d===0){t=[f[3],f[2],f[0],f[1],f[4],f[5]];}else if(d===1){t=[f[2],f[3],f[1],f[0],f[4],f[5]];}
    else if(d===2){t=[f[5],f[4],f[2],f[3],f[0],f[1]];}else{t=[f[4],f[5],f[2],f[3],f[1],f[0]];}
    return {x:s.x+DX[d],y:s.y+DY[d],f:t};}
  function ok(s,d){var x=s.x+DX[d],y=s.y+DY[d];return x>=0&&x<4&&y>=0&&y<4;}
  var START={x:0,y:3,f:[1,6,2,5,3,4]},cur,goal,moves=0;
  function newRound(){var s=START,n=5+rnd(3),k=0,last=-1;while(k<n){var d=rnd(4);if(!ok(s,d)||(last>=0&&d===(last^1)))continue;s=roll(s,d);last=d;k++;}
    if(s.x===START.x&&s.y===START.y){newRound();return;}goal={x:s.x,y:s.y,t:s.f[0]};cur=START;moves=0;paint();st.textContent='היעד: '+goal.t+' למעלה. גלגולים: 0 מתוך 8';}
  function paint(){grid.textContent='';for(var y=0;y<4;y++)for(var x=0;x<4;x++){var c=el('div','width:52px;height:52px;border-radius:6px;border:2px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold',null,grid);
    if(x===goal.x&&y===goal.y){c.style.background='rgba(255,200,80,.2)';c.textContent='🎯'+goal.t;}
    if(x===cur.x&&y===cur.y){c.style.background='rgba(120,200,255,.35)';c.textContent='🎲'+cur.f[0];}}}
  function go(d){if(g.won||g.dead||!ok(cur,d))return;cur=roll(cur,d);moves++;tone(260+cur.f[0]*40,300+cur.f[0]*40,.05,'triangle',.04);paint();
    if(cur.x===goal.x&&cur.y===goal.y&&cur.f[0]===goal.t){st.textContent='🎉 הקובייה נחתה נכון אחרי '+moves+' גלגולים';sfx('ok');g.later(function(){g.win('הקובייה הגיעה ליעד עם המספר הנכון.');},500);return;}
    if(moves>=8){st.textContent='נגמרו הגלגולים. הקובייה חוזרת להתחלה.';cur=START;moves=0;g.later(function(){paint();st.textContent='היעד: '+goal.t+' למעלה. גלגולים: 0 מתוך 8';},900);return;}
    st.textContent='היעד: '+goal.t+' למעלה. גלגולים: '+moves+' מתוך 8';}
  var lab=['▲','▼','◀','▶'],pos=[[1,0],[1,2],[0,1],[2,1]];
  for(var q=0;q<9;q++){var d0=-1;for(var d=0;d<4;d++)if(pos[d][0]===q%3&&pos[d][1]===Math.floor(q/3))d0=d;
    if(d0<0){el('div','',null,pad);continue;}(function(d){var b=el('button',BTN+'width:52px;height:52px',lab[d],pad);b.setAttribute('aria-label',['צפונה','דרומה','מערבה','מזרחה'][d]);b.onclick=function(){go(d);};})(d0);}
  newRound();
  g.solve=function(){var seen={},q=[[cur,[]]],path=null;seen[cur.x+','+cur.y+','+cur.f.join('')]=1;
    function bfs(s0,lim){seen={};q=[[s0,[]]];seen[s0.x+','+s0.y+','+s0.f.join('')]=1;while(q.length){var c=q.shift();if(c[0].x===goal.x&&c[0].y===goal.y&&c[0].f[0]===goal.t)return c[1];if(c[1].length>=lim)continue;
      for(var d=0;d<4;d++){if(!ok(c[0],d))continue;var n=roll(c[0],d),k=n.x+','+n.y+','+n.f.join('');if(seen[k])continue;seen[k]=1;q.push([n,c[1].concat([d])]);}}return null;}
    path=bfs(cur,8-moves);if(!path){cur=START;moves=0;paint();path=bfs(cur,8);}
    (path||[]).forEach(function(d){go(d);});};
});}catch(e){ERR('rolldie',e);}

/* ===== אביזרים ===== */

/* 1. סלון: צנחן צעצוע תלוי מהתקרה, מתנדנד ומקפץ בלחיצה */
try{var CX=2.3,CZ=2.3,cg=grp(CX,3.2,CZ,0),cp=new T.Group(),cs=0,ct0=0;
  cg.add(cp);
  bx(cp,.006,1.0,.006,M(0xdddddd,.8),0,-.5,0);
  var cm2=new T.Mesh(new T.SphereGeometry(1,14,6,0,PI*2,0,PI/2),new T.MeshStandardMaterial({color:0xe84a3a,roughness:.6,side:T.DoubleSide}));cm2.scale.set(.3,.2,.3);cm2.position.set(0,-1.0,0);cp.add(cm2);
  var cstripe=new T.Mesh(new T.SphereGeometry(1,14,6,0,PI/3,0,PI/2),new T.MeshStandardMaterial({color:0xf5f0e0,roughness:.6,side:T.DoubleSide}));cstripe.scale.set(.301,.201,.301);cstripe.position.set(0,-1.0,0);cp.add(cstripe);
  for(var cq=0;cq<4;cq++){var cl=bx(cp,.003,.3,.003,M(0xdddddd,.8),Math.cos(cq*PI/2)*.1,-1.15,Math.sin(cq*PI/2)*.1);cl.rotation.z=Math.cos(cq*PI/2)*.33;cl.rotation.x=-Math.sin(cq*PI/2)*.33;}
  bx(cp,.07,.1,.04,M(0x2f5f9e,.7),0,-1.37,0);sp(cp,.04,.04,.04,M(0xe8b890,.7),0,-1.28,0);bx(cp,.02,.07,.02,M(0x333,.7),-.045,-1.42,0);bx(cp,.02,.07,.02,M(0x333,.7),.045,-1.42,0);
  A.push(function(t){if(!near(CX,CZ,7))return;cs=Math.max(0,cs-.013);cp.rotation.z=Math.sin(t*.7)*.05+Math.sin(t*9)*.14*cs;cp.rotation.x=Math.cos(t*.5)*.03;cp.position.y=Math.abs(Math.sin(t*7))*.22*cs;});
  hit('h71_chute',CX,2.0,CZ,.7,function(){cs=1.4;sfx('pick');tone(700,300,.4,'sine',.04);C.toast(['🪂 צנחן צעצוע תלוי מהתקרה. הוא חושב שזה קפיצה חופשית.','🪂 קפץ, התנדנד וחזר למעלה. הנחיתה הייתה בכלל לא מתוכננת.'][rnd(2)]);});
  reg('hall_chute','hall');}catch(e){ERR('chute',e);}

/* 2. ארכיון: חותמת "מאושר" עם כרית דיו על מעמד */
try{var SX=-6.9,SZ=7.7,sg=grp(SX,.1,SZ,0),sst=new T.Group(),ss2=0;
  bx(sg,.2,.012,.14,M(0x1b2a6a,.5),-.12,.746,.02);bx(sg,.22,.004,.16,M(0xf4efe2,.9),.1,.744,.06);
  var stm=new T.MeshBasicMaterial({map:C.canvasTex(128,64,function(c,w,h){c.clearRect(0,0,w,h);c.strokeStyle='#c0201a';c.lineWidth=5;c.strokeRect(4,6,w-8,h-12);c.fillStyle='#c0201a';c.font='bold 34px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('מאושר',w/2,h/2+2);}),transparent:true,opacity:0,depthWrite:false});
  var stp=new T.Mesh(new T.PlaneGeometry(.2,.1),stm);stp.rotation.x=-PI/2;stp.position.set(.1,.748,.06);sg.add(stp);
  sst.position.set(-.12,.75,.02);sg.add(sst);bx(sst,.07,.03,.05,M(0x222222,.5),0,.02,0);cy(sst,.018,.12,M(0x7a4a22,.6),0,.1,0);sp(sst,.035,.03,.035,M(0x7a4a22,.6),0,.17,0);
  var sT0=-99;
  A.push(function(t){if(!near(SX,SZ,7))return;var e=t-sT0;
    if(e<0||e>3){if(sst.position.y!==.75)sst.position.set(-.12,.75,.02);if(stm.opacity>0)stm.opacity=Math.max(0,stm.opacity-.03);return;}
    if(e<.5){var u=e/.5;sst.position.set(-.12+.22*u,.75+.12*Math.sin(u*PI),.02+.04*u);}
    else if(e<.8){var v=(e-.5)/.3;sst.position.set(.1,.75+.12*(1-v),.06);if(v>=1)stm.opacity=.9;}
    else if(e<1.2){var w2=(e-.8)/.4;sst.position.set(.1-.22*w2,.75+.1*Math.sin(w2*PI),.06-.04*w2);}
    else sst.position.set(-.12,.75,.02);
    if(e>1.2)stm.opacity=Math.max(0,stm.opacity-.012);});
  hit('h71_stamp',SX,1.0,SZ,.5,function(){sT0=NOW;stm.opacity=0;sfx('pick');setTimeout(function(){tone(160,90,.12,'square',.06);},650);C.toast(['📑 חותמת עם כרית דיו. "מאושר", בכל פעם מחדש, בלי לקרוא.','📑 טראח על הנייר. מישהו כאן מאשר הכול כבר שלושים שנה.'][rnd(2)]);});
  reg('archive_stamp','archive');}catch(e){ERR('stamp',e);}

/* 3. יציאה כחולה: מכונת גומי לעיסה, לחיצה מפילה כדור צבעוני */
try{var GX=9.6,GZ=0.4,gg=grp(GX,0,GZ,-PI/2),gb=null,gT0=-99,gcol=0;
  var gcols=[0xe8403a,0x3a9ae8,0xf0c030,0x4cc04c,0xe86ac0];
  cy(gg,.07,.8,M(0x777777,.4,.6),0,.4,0);cy(gg,.22,.08,M(0x333333,.5,.4),0,.04,0);
  bx(gg,.3,.2,.3,M(0xc92c2c,.5),0,.9,0);
  var glm=new T.MeshStandardMaterial({color:0xcfe8f5,roughness:.1,transparent:true,opacity:.35,depthWrite:false});
  sp(gg,.24,.24,.24,glm,0,1.22,0);
  for(var gi=0;gi<14;gi++){var ga=gi*2.4,gr=.08+.05*((gi*7)%3)/2;sp(gg,.05,.05,.05,M(gcols[gi%5],.4),Math.cos(ga)*gr,1.08+((gi*5)%7)*.032,Math.sin(ga)*gr);}
  cy(gg,.025,.03,M(0x222222,.5),0,.77,.17);bx(gg,.08,.04,.04,M(0xddd,.4,.5),0,.84,.16);
  var gball=new T.Mesh(US,new T.MeshStandardMaterial({color:0xe8403a,roughness:.3}));gball.scale.setScalar(.05);gball.visible=false;gg.add(gball);
  A.push(function(t){if(!near(GX,GZ,7))return;var e=t-gT0;if(e<0||e>2.2){gball.visible=false;return;}gball.visible=true;
    if(e<.5){var u=e/.5;gball.position.set(0,.74-.5*u*u*.7,.19+.1*u);}
    else{var f=e-.5,y=.2-Math.abs(Math.sin(f*9))*.12*Math.exp(-f*2.2);gball.position.set(0,.05+Math.max(0,y-.15),.29+f*.12*Math.exp(-f));if(e>1.9)gball.visible=false;gball.position.y=Math.max(.05,gball.position.y);}});
  hit('h71_gumball',GX,.9,GZ,.6,function(){gT0=NOW;gcol=(gcol+1)%5;gball.material.color.setHex(gcols[gcol]);sfx('pick');tone(900,500,.06,'square',.03);setTimeout(function(){tone(300,200,.08,'triangle',.05);},300);setTimeout(function(){tone(260,330,.05,'triangle',.03);},700);C.toast(['🍬 מכונת גומי לעיסה. הכדור יצא, הוא רץ לדרום ונעצר ליד הנעל.','🍬 עוד כדור מתגלגל. עלות הקפיצה ב-0 אגורות. מחיר סביר.'][rnd(2)]);});
  reg('exitb_gumball','exit_b');}catch(e){ERR('gumball',e);}

/* 4. מוסך: נורה חשופה תלויה וזבוב שמזמזם סביבה, הלחיצה מבריחה אותו */
try{var FX=6.5,FZ=8.3,fg=grp(FX,3.2,FZ,0),fsc=0,fT0=-99;
  bx(fg,.012,.9,.012,M(0x111111,.6),0,-.45,0);cy(fg,.03,.05,M(0x777777,.4,.6),0,-.93,0);
  sp(fg,.06,.08,.06,new T.MeshBasicMaterial({color:0xfff2b0}),0,-1.02,0);
  var fly=new T.Mesh(US,M(0x111111,.5));fly.scale.set(.012,.01,.016);fg.add(fly);
  var fw1=bx(fly,.7,.2,2.4,new T.MeshBasicMaterial({color:0xaaccdd,transparent:true,opacity:.5}),-.6,.7,0),fw2=bx(fly,.7,.2,2.4,new T.MeshBasicMaterial({color:0xaaccdd,transparent:true,opacity:.5}),.6,.7,0);
  A.push(function(t){if(!near(FX,FZ,7))return;var e=t-fT0,r=.2,sc=1;if(e>=0&&e<2.2){r=.2+Math.sin(Math.min(1,e/2.2)*PI)*.9;sc=1+Math.sin(Math.min(1,e/2.2)*PI)*.8;}
    var a=t*(e>=0&&e<2.2?7:3.2);fly.position.set(Math.cos(a)*r,-1.02+Math.sin(t*2.3)*.12+Math.sin(a*1.7)*.05*(r>.3?3:1),Math.sin(a)*r);fly.rotation.y=-a+PI/2;fly.scale.set(.012*sc,.01*sc,.016*sc);fw1.rotation.z=Math.sin(t*90)*.7;fw2.rotation.z=-fw1.rotation.z;});
  hit('h71_fly',FX,2.2,FZ,.8,function(){fT0=NOW;sfx('pick');for(var i=0;i<6;i++)(function(i){setTimeout(function(){tone(200+i*35,230+i*35,.09,'sawtooth',.012);},i*70);})(i);C.toast(['🪰 זבוב מסתובב סביב נורה חשופה. הוא בטוח שזה הירח.','🪰 זזזזז. הבריחו אותו, הוא חזר אחרי רגע. הוא כבר מכיר את המהלך.'][rnd(2)]);});
  reg('garage_fly','garage');}catch(e){ERR('fly',e);}

/* 5. מבוא המגדל: מובייל ציפורי נייר תלוי מהתקרה, מסתובב, מסתחרר בלחיצה */
try{var HX=0.3,HZ=-7.6,hg=grp(HX,3.2,HZ,0),hr=new T.Group(),hs=0,hbirds=[];
  bx(hg,.008,.7,.008,M(0xdddddd,.8),0,-.35,0);hr.position.set(0,-.7,0);hg.add(hr);
  sp(hr,.05,.03,.05,M(0xc9a02c,.4,.6),0,0,0);
  bx(hr,1.0,.01,.01,M(0x7a4a22,.6),0,0,0);bx(hr,.01,.01,1.0,M(0x7a4a22,.6),0,0,0);
  var hcol=[0xf08a8a,0x8ac0f0,0xf0d870,0x9ad89a];
  for(var hq=0;hq<4;hq++){var hax=hq%2?0:(hq<2?.5:-.5),haz=hq%2?(hq<2?.5:-.5):0;
    bx(hr,.004,.3,.004,M(0xdddddd,.8),hax,-.15,haz);
    var bg2=new T.Group();bg2.position.set(hax,-.32,haz);bg2.rotation.y=hq*PI/2+PI/2;hr.add(bg2);
    var hm=new T.MeshStandardMaterial({color:hcol[hq],roughness:.9,side:T.DoubleSide});
    bx(bg2,.03,.03,.11,hm,0,0,0);
    var w1=new T.Group(),w2=new T.Group();bg2.add(w1,w2);bx(w1,.11,.004,.06,hm,.055,0,0);bx(w2,.11,.004,.06,hm,-.055,0,0);
    hbirds.push([w1,w2,hq*1.7]);}
  A.push(function(t){if(!near(HX,HZ,7))return;hs=Math.max(0,hs-.008);hr.rotation.y+=.012*(.4+hs*7);
    for(var i=0;i<4;i++){var f=Math.sin(t*(2+hs*8)+hbirds[i][2])*(.25+hs*.35);hbirds[i][0].rotation.z=f;hbirds[i][1].rotation.z=-f;}
    hg.rotation.z=Math.sin(t*.6)*.015;});
  hit('h71_mobile',HX,2.4,HZ,.9,function(){hs=1.5;sfx('pick');tone(600,1100,.25,'triangle',.03);setTimeout(function(){tone(1000,1400,.18,'sine',.025);},150);C.toast(['🕊️ מובייל ציפורי נייר. הן מקפלות את עצמן מחדש בכל סיבוב.','🕊️ ארבע ציפורים מסתובבות מעל המסדרון. אף אחת לא מוצאת את היציאה.'][rnd(2)]);});
  reg('tower_mobile','tower');}catch(e){ERR('mobile',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
