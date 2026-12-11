/* wing_r67_attic: ריצה 67 - עליית הגג. 2 משחקי חדר (attic_loft "קערות האגוזים" מנקלה מול סנאי, attic_secret "קפיצת הנרות" יתדות במשולש) + 3 עצמים (a67_*). */
addWing('r67_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r67_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry,par){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(par||G).add(g);return g;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,10,8),GC=new T.CylinderGeometry(1,1,1,10);
function bx(g,w,h,d,m,x,y,z,p){var o=mesh(g,GB,m,x,y,z,p);o.scale.set(w,h,d);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=mesh(g,GS,m,x,y,z);o.scale.set(rx,ry,rz);return o;}
function cy(g,rt,h,m,x,y,z,p){var o=mesh(g,GC,m,x,y,z,p);o.scale.set(rt,h,rt);return o;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function inRoom(b){return !!CAM&&CAM.position.x>b[0]-.3&&CAM.position.x<b[1]+.3&&CAM.position.z>b[2]-.3&&CAM.position.z<b[3]+.3;}
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r67force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR67=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r67games=C.r67games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r67:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r67:attic:'+k);reg(k,room);}
var RB={main:[-2.65,2.65,-45.65,-40.35],genizah:[3.35,11.65,-41.65,-36.35],store:[-11.65,-3.35,-45.65,-36.35],roof:[6,11.65,-51.65,-46.35]};

/* 1. הלול: "קערות האגוזים" - מנקלה (קלה) מול סנאי */
game('attic_loft','nuts',function(box,g){
  head(box,'🐿️ קערות האגוזים','לחצו על קערה בשורה התחתונה: האגוזים מתחלקים נגד כיוון השעון, אחד בכל קערה. נחתם במחסן שלכם (ימין) - תור נוסף. נחתם בקערה ריקה שלכם - לוקחים גם את מול. מי שיש לו יותר אגוזים בסוף מנצח את הסנאי.');
  var stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;margin-bottom:4px',null,box);
  var b,over=false,lock=false,pits=[];
  var grid=el('div','direction:ltr;display:grid;grid-template-columns:minmax(0,1.1fr) repeat(6,minmax(0,1fr)) minmax(0,1.1fr);grid-template-rows:44px 44px;gap:4px;margin:6px auto;width:100%;max-width:380px;box-sizing:border-box;padding:8px;border-radius:14px;background:#4a3018',null,box);
  function cell(i,col,row,span,bgc){var c=el('button',BT+'font-size:14px;line-height:1.1;background:'+bgc+';grid-column:'+col+';grid-row:'+row+(span?'/span 2':'')+';',null,grid);pits[i]=c;return c;}
  cell(13,1,1,true,'#3a2a5a');
  var k;
  for(k=0;k<6;k++){cell(12-k,2+k,1,false,'#6a4a28').disabled=true;}
  for(k=0;k<6;k++){(function(i){var c=cell(i,2+i,2,false,'#8a6a30');c.onclick=function(){play(i);};})(k);}
  cell(6,8,1,true,'#2a5a3a');
  pits[13].disabled=true;pits[6].disabled=true;
  function paint(){for(var i=0;i<14;i++){var c=pits[i];c.textContent='';el('div','',(i===13?'🐿️':i===6?'🧺':'🌰'),c);el('div','font-size:15px;font-weight:bold',String(b[i]),c);c.style.opacity=(i<6&&!b[i])?'.45':'1';}
    stat.textContent=over?'':(lock?'הסנאי חושב...':'תורכם');}
  function reset(){b=[3,3,3,3,3,3,0,3,3,3,3,3,3,0];over=false;lock=false;paint();}
  function sow(bd,i,isP){var n=bd[i],p=i,skip=isP?13:6;bd[i]=0;while(n>0){p=(p+1)%14;if(p===skip)continue;bd[p]++;n--;}
    var mine=isP?p<=5:(p>=7&&p<=12);
    if(mine&&bd[p]===1&&bd[12-p]>0){var st=isP?6:13;bd[st]+=bd[12-p]+1;bd[p]=0;bd[12-p]=0;}
    return p===(isP?6:13);}
  function sideEmpty(bd,lo){for(var i=lo;i<lo+6;i++)if(bd[i])return false;return true;}
  function finish(){if(!sideEmpty(b,0)&&!sideEmpty(b,7))return false;var i;for(i=0;i<6;i++){b[6]+=b[i];b[i]=0;}for(i=7;i<13;i++){b[13]+=b[i];b[i]=0;}
    over=true;paint();
    if(b[6]>b[13]){C.sfx('ok');g.win('ניצחתם את הסנאי '+b[6]+' לעומת '+b[13]+'. הדלת נפתחת.');}
    else{C.sfx('bad');stat.textContent=(b[6]===b[13]?'תיקו':'הסנאי ניצח')+' ('+b[6]+':'+b[13]+'). מתחילים מחדש...';g.tm.push(setTimeout(function(){if(!g.dead)reset();},1800));}
    return true;}
  function play(i){if(g.won||over||lock||!b[i])return;var extra=sow(b,i,true);tone(300+b[6]*18,.08,'triangle',.04);paint();
    if(finish())return;
    if(extra){stat.textContent='תור נוסף!';return;}
    lock=true;paint();g.tm.push(setTimeout(opp,700));}
  function opp(){if(g.dead||over)return;var best=-1,bs=-99,leg=[],i;
    for(i=7;i<13;i++)if(b[i]){leg.push(i);var t=b.slice(),ex=sow(t,i,false),s=t[13]-b[13]+(ex?2.5:0)-(t[6]-b[6])*.5;if(s>bs){bs=s;best=i;}}
    if(!leg.length){finish();return;}
    if(Math.random()<.3)best=leg[Math.floor(Math.random()*leg.length)];
    var ex2=sow(b,best,false);tone(220,.1,'sawtooth',.03);paint();
    if(finish())return;
    if(ex2){lock=true;g.tm.push(setTimeout(opp,700));return;}
    lock=false;paint();}
  var rs=el('button',BT+'display:block;margin:6px auto;padding:8px 22px;font-size:15px;background:#6a3a2a','מחדש',box);rs.onclick=reset;
  reset();
  g.solve=function(){g.win('ניצחתם את הסנאי. הדלת נפתחת.');};
});

/* 2. החדר הסודי: "קפיצת הנרות" - יתדות במשולש, נשארים עם שני נרות לכל היותר */
game('attic_secret','pegs',function(box,g){
  head(box,'🕯️ קפיצת הנרות','חמישה שורות, 14 נרות וחור אחד. לחצו על נר ואז על חור ריק מעבר לנר שכן: הנר קופץ ומסיר את זה שקפץ מעליו. השאירו שני נרות לכל היותר.');
  var stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;margin-bottom:4px',null,box);
  var N=15,rc=[],id={},r,c,i;
  for(r=0;r<5;r++)for(c=0;c<=r;c++){id[r+','+c]=rc.length;rc.push([r,c]);}
  var DIR=[[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,-1]];
  var b,sel=-1,hist=[],btn=[];
  var tri=el('div','direction:ltr;margin:6px auto;width:fit-content',null,box);
  for(r=0;r<5;r++){var row=el('div','display:flex;justify-content:center;gap:6px;margin-bottom:6px',null,tri);for(c=0;c<=r;c++){(function(k){var bt=el('button',BT+'width:46px;height:46px;border-radius:50%;font-size:24px;background:#2a2a4a',null,row);bt.onclick=function(){tap(k);};btn.push(bt);})(id[r+','+c]);}}
  function tgt(a,d){var p=rc[a],m=id[(p[0]+d[0])+','+(p[1]+d[1])],t=id[(p[0]+2*d[0])+','+(p[1]+2*d[1])];return (m!=null&&t!=null)?[m,t]:null;}
  function moves(a){var o=[];if(!b[a])return o;DIR.forEach(function(d){var x=tgt(a,d);if(x&&b[x[0]]&&!b[x[1]])o.push(x);});return o;}
  function count(){var n=0;for(var i=0;i<N;i++)n+=b[i];return n;}
  function anyMove(){for(var i=0;i<N;i++)if(moves(i).length)return true;return false;}
  function paint(){var n=count();for(var i=0;i<N;i++){var e=btn[i];e.textContent=b[i]?'🕯️':'';e.style.background=i===sel?'#8a6a10':b[i]?'#5a4a2a':'#16162e';}
    stat.textContent=n>2&&!anyMove()?'נתקעתם ('+n+' נרות). בטלו מהלך או התחילו מחדש.':'נרות על הלוח: '+n;}
  function reset(){b=[];for(var i=0;i<N;i++)b.push(i===0?0:1);sel=-1;hist=[];paint();}
  function tap(k){if(g.won)return;
    if(sel>=0&&!b[k]){var m=moves(sel).filter(function(x){return x[1]===k;})[0];
      if(m){hist.push(b.slice());b[sel]=0;b[m[0]]=0;b[k]=1;sel=-1;tone(380+count()*20,.07,'triangle',.04);paint();
        if(count()<=2){C.sfx('ok');g.win('הנרות כמעט כבו, אבל נשארו שניים. הדלת נפתחת.');}
        return;}}
    if(b[k]&&moves(k).length){sel=(sel===k?-1:k);paint();return;}
    sel=-1;C.sfx('bad');paint();}
  var bar=el('div','display:flex;justify-content:center;gap:10px;margin:6px 0',null,box);
  var un=el('button',BT+'padding:8px 18px;font-size:15px;background:#2a3f7a','בטל מהלך',bar);un.onclick=function(){if(g.won||!hist.length)return;b=hist.pop();sel=-1;paint();};
  var rs=el('button',BT+'padding:8px 18px;font-size:15px;background:#6a3a2a','מחדש',bar);rs.onclick=reset;
  reset();
  g.solve=function(){b=[];for(var i=0;i<N;i++)b.push(i===7?1:i===12?1:0);sel=-1;paint();if(!g.won)g.win('הנרות כמעט כבו, אבל נשארו שניים. הדלת נפתחת.');};
});

/* 3. גג הטירה: טלסקופ פליז על חצובה */
(function(){
  var g=grp(9.0,3,-47.7,.5),br=M(0xb08a30,.35,.6),wd=M(0x5a3a1e,.8),dk=M(0x222226,.5,.3);
  var i,th=Math.atan(.35/1.05),LL=Math.sqrt(.35*.35+1.05*1.05);
  for(i=0;i<3;i++){var lg=grp(0,0,0,i*PI*2/3,g);cy(lg,.018,LL,wd,.175,.525,0,[0,0,th]);}
  cy(g,.05,.08,br,0,1.05,0);
  var pv=grp(0,1.12,0,0,g),tl=grp(0,0,0,0,pv);tl.rotation.x=-1.0;
  cy(tl,.05,.9,br,0,.2,0);cy(tl,.065,.12,dk,0,.66,0);cy(tl,.035,.24,dk,0,-.34,0);cy(tl,.056,.04,br,0,.05,0);cy(tl,.056,.04,br,0,.4,0);
  var gl=M(0x88b8ff,.1,.2);cy(tl,.06,.01,gl,0,.725,0);
  var spin=0,v=0,k0=0,lt=0;
  var sm=new T.MeshBasicMaterial({color:0xfff4c0,transparent:true,opacity:0,depthWrite:false});
  var star=mesh(g,GS,sm,0,0,0);star.scale.set(.03,.03,.14);star.visible=false;
  C.items.a67_telescope=function(){v=6;k0=now();C.sfx('chat');C.toast('🔭 טלסקופ פליז על חצובה. דרכו רואים כוכב נופל, ובעיקר את הינשוף של הקומה למטה שמסתכל חזרה.');tone(900,.3,'sine',.03);tone(1400,.4,'sine',.02,.15);};
  hit('a67_telescope',9.0,3.75,-47.7,.5);
  ANI.push(function(t){if(!inRoom(RB.roof))return;var dt=Math.min(.1,Math.abs(t-lt));lt=t;
    spin+=(.25+v)*dt;pv.rotation.y=spin;v*=Math.pow(.3,dt);
    var e=(now()-k0)/1100;if(e>=0&&e<1){star.visible=true;sm.opacity=Math.sin(e*PI);star.position.set(-1.4+e*2.8,2.6-e*1.0,-.9);star.rotation.set(0,0,-.35);}else if(star.visible){star.visible=false;}});
  feat('telescope','attic_roof');
})();

/* 4. המחסן: בובת תפירה של חייט */
(function(){
  var g=grp(-7.3,0,-37.7,.4),wd=M(0x5a3a1e,.8),cl=M(0x8a2a3a,.9),tp=M(0xe0c040,.6);
  cy(g,.2,.03,wd,0,.015,0);cy(g,.025,1.0,wd,0,.53,0);
  var bd=grp(0,1.0,0,0,g);
  sp(bd,.17,.27,.11,cl,0,.12,0);sp(bd,.13,.1,.09,cl,0,-.07,0);cy(bd,.04,.1,cl,0,.37,0);sp(bd,.045,.05,.045,wd,0,.46,0);
  var tr=new T.TorusGeometry(1,.012,5,14),ta=mesh(bd,tr,tp,0,.34,0,[PI/2,0,0]);ta.scale.set(.09,.09,.09);
  sp(bd,.011,.011,.011,M(0xd02020,.5),.09,.2,.1);sp(bd,.011,.011,.011,M(0x2060d0,.5),-.07,.08,.11);
  var sv=0,sa=0,lt=0;
  C.items.a67_dressform=function(){sv=9;C.sfx('chat');C.toast('🧵 בובת חייט. הוא מדד אותה אלף פעם, והיא עדיין מסרבת להתכווץ לפני החג.');tone(520,.12,'triangle',.04);tone(660,.12,'triangle',.04,.12);};
  hit('a67_dressform',-7.3,1.2,-37.7,.5);
  ANI.push(function(t){if(sv<.02||!inRoom(RB.store)){if(sv<.02)sv=0;return;}var dt=Math.min(.1,Math.abs(t-lt));lt=t;sa+=sv*dt;bd.rotation.y=sa;sv*=Math.pow(.4,dt);});
  feat('dressform','attic_store');
})();

/* 5. אולם החנוכה: כדור שלג עם חנוכייה */
(function(){
  var g=grp(.85,0,-44.85,0),wd=M(0x6a4a2a,.8),bs=M(0x3a2a1a,.7);
  cy(g,.2,.42,wd,0,.21,0);cy(g,.17,.05,bs,0,.445,0);
  var gm=new T.MeshStandardMaterial({color:0xcfe8ff,roughness:.05,transparent:true,opacity:.22,depthWrite:false});
  sp(g,.17,.17,.17,gm,0,.64,0);
  var gold=M(0xd8a830,.35,.6),fl=new T.MeshBasicMaterial({color:0xffc040});
  bx(g,.16,.012,.03,gold,0,.485,0);for(var i=0;i<5;i++){cy(g,.004,.04,gold,-.07+i*.035,.51,0);sp(g,.007,.012,.007,fl,-.07+i*.035,.545,0);}
  var FG=new T.SphereGeometry(1,5,4),FM=new T.MeshBasicMaterial({color:0xffffff}),fk=[],ph=[],N=14;
  for(i=0;i<N;i++){var f=new T.Mesh(FG,FM);f.scale.set(.008,.008,.008);g.add(f);fk.push(f);ph.push(i*1.7);}
  var k0=0,lt=0,tm=0;
  C.items.a67_snowglobe=function(){k0=now();C.sfx('chat');C.toast('❄️ כדור שלג עם חנוכייה קטנה. מי שמנער אותו מקבל שלג, ומי שמחכה מקבל סופגנייה.');tone(1200,.2,'sine',.03);tone(1500,.3,'sine',.02,.1);};
  hit('a67_snowglobe',.85,.6,-44.85,.45);
  ANI.push(function(t){if(!inRoom(RB.main))return;var dt=Math.min(.1,Math.abs(t-lt));lt=t;var en=Math.max(0,1-(now()-k0)/3500);tm+=dt*(.25+en*3);
    for(var j=0;j<N;j++){var a=tm*(.7+j*.05)+ph[j],fy=.64+.15*Math.sin(tm*.6*(.5+(j%4)*.2)+ph[j])*(.4+en*.6),rr=.02+.1*(.35+.65*((j*37)%10)/10)*(.3+en*.7);
      fk[j].position.set(Math.cos(a)*rr,Math.max(.5,Math.min(.78,fy-(1-en)*(j%5)*.025)),Math.sin(a)*rr);}});
  feat('snowglobe','attic_main');
})();

}catch(e){console.warn('r67_attic',e);}
});
