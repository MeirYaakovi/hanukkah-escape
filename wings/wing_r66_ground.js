/* wing_r66_ground (ריצה 66): קומת הקרקע. משחקי חדר חדשים: "שעוני החול" (hall) ו"ריצוף המרפסת" (pool_r), מתחלפים 50/50 מול הקיים (CASTLE.r66force כופה), ועוד חפצים h66_: פסנתר בסלון, משאבת דלק במוסך, רמקול בס בהפקה, קוף צלצלים במבוא המגדל, ורעם רחוק בארכיון. בלי אורות חדשים, אנימציות רק בחדר הנוכחי. */
addWing('r66_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={};
function F(id,room){(C.feats=C.feats||[]).push('r66:ground:'+id);C.feat=C.feat||{};C.feat['ground_r66_'+id]=room;}
function ERR(n,e){console.error('r66_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12),PG=new T.PlaneGeometry(1,1),UT=new T.TorusGeometry(1,.08,6,16);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r66=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol,dl){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(dl||0);o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
function reg(key,room){F(key,room);}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

var PIANO=[2.85,-0.1,-PI/2],FUEL=[8.8,5.05,0],SPK=[1.2,4.95,0],MONK=[-3.05,-8.75,PI/2,0];

/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!old.isR66&&!C.r66force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR66=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r66games=C.r66games||{})[id]=f;reg(key,id);
}

/* סלון: שעוני החול. שני שעוני חול, מודדים זמן מדויק בעזרת היפוכים */
function hgPlan(a,b,T){
  var s0=[0,a,b],seen={},q=[[s0,[]]],h;seen['0|'+a+'|'+b]=1;
  for(h=0;h<q.length;h++){var s=q[h][0],p=q[h][1],t=s[0];
    if(t===T)return p;
    var nx=[['A',[t,a-s[1],s[2]]],['B',[t,s[1],b-s[2]]]];
    var pos=[s[1],s[2]].filter(function(v){return v>0;});
    if(pos.length){var dt=Math.min.apply(null,pos);if(t+dt<=T)nx.push(['W',[t+dt,s[1]>0?s[1]-dt:0,s[2]>0?s[2]-dt:0]]);}
    for(var i=0;i<nx.length;i++){var n=nx[i][1],k=n.join('|');if(seen[k])continue;seen[k]=1;q.push([n,p.concat([nx[i][0]])]);}}
  return null;}
try{variant('hall','hall_hourglass',function(box,g){
  var CAND=[[4,7,9],[3,5,4],[5,8,11],[4,9,13],[3,7,5],[5,7,8]].filter(function(c){var p=hgPlan(c[0],c[1],c[2]);return p&&p.length>=4;});
  if(!CAND.length)CAND=[[4,7,9]];
  var cf=CAND[rnd(CAND.length)],CA=cf[0],CB=cf[1],TG=cf[2],t,ta,tb,mv;
  head(box,'⏳ שעוני החול','אין שעון רגיל בסלון, רק שני שעוני חול: אחד של '+CA+' דקות ואחד של '+CB+' דקות. שניהם מתחילים לזרום עכשיו. אפשר להפוך שעון בכל רגע, וללחוץ "המתן" עד שאחד מהם נגמר. לחצו "עכשיו!" ברגע שעברו בדיוק '+TG+' דקות.');
  var res=el('div','text-align:center;font-size:17px;min-height:24px;margin-bottom:6px;color:#ffd9a0',null,box);
  var row=el('div','display:flex;justify-content:center;gap:34px;margin:4px 0 10px;direction:rtl',null,box),gl=[];
  [[CA,'#e8c35a'],[CB,'#ff9a6a']].forEach(function(c){var w=el('div','text-align:center;color:#fff;font-size:14px',null,row);
    el('div','',c[0]+' דקות',w);var fr=el('div','width:46px;height:104px;margin:4px auto;border:2px solid rgba(255,255,255,.55);border-radius:10px;display:flex;flex-direction:column;overflow:hidden;background:rgba(255,255,255,.06)',null,w);
    var up=el('div','height:50%;display:flex;align-items:flex-end;border-bottom:2px solid rgba(255,255,255,.3)',null,fr),us=el('div','width:100%;background:'+c[1],null,up);
    var dn=el('div','height:50%;display:flex;align-items:flex-end',null,fr),ds=el('div','width:100%;background:'+c[1],null,dn);
    var tx=el('div','font-size:13px;opacity:.85',null,w);gl.push({us:us,ds:ds,tx:tx,cap:c[0]});});
  function paint(){var tp=[ta,tb],i;for(i=0;i<2;i++){var G=gl[i];G.us.style.height=(tp[i]/G.cap*100)+'%';G.ds.style.height=((G.cap-tp[i])/G.cap*100)+'%';G.tx.textContent=tp[i]>0?'נשארו '+tp[i]:'נגמר';}
    res.textContent='⏱️ עברו '+t+' דקות';}
  function reset(){t=0;ta=CA;tb=CB;mv=0;paint();}
  function flip(i){if(g.won)return;if(i===0)ta=CA-ta;else tb=CB-tb;mv++;sfx('pick');tone(260,420,.12,'triangle',.04);paint();}
  function wait(){if(g.won)return false;var pos=[ta,tb].filter(function(v){return v>0;});if(!pos.length){sfx('bad');C.toast('שני השעונים ריקים. הפכו אחד מהם.');return false;}
    var dt=Math.min.apply(null,pos);if(t+dt>TG+12){sfx('bad');return false;}t+=dt;ta=ta>0?ta-dt:0;tb=tb>0?tb-dt:0;sfx('pick');tone(520,300,.1,'sine',.03);paint();return true;}
  function mark(){if(g.won)return;if(t===TG){res.textContent='🎉 בדיוק '+TG+' דקות!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('הזמן נמדד במדויק, והמנעול נפתח.');},500);}
    else{sfx('bad');C.toast('עברו '+t+' דקות, לא '+TG+'.');}}
  var bb=el('div','display:flex;flex-wrap:wrap;gap:8px;justify-content:center',null,box);
  [['🔄 הפוך '+CA,function(){flip(0);}],['🔄 הפוך '+CB,function(){flip(1);}],['⏩ המתן',wait],['✔ עכשיו!',mark],['↺ מהתחלה',function(){if(!g.won)reset();}]].forEach(function(b){var e=el('button',BTN+'font-size:15px;padding:0 14px',b[0],bb);e.onclick=b[1];});
  reset();
  g.solve=function(){reset();var p=hgPlan(CA,CB,TG)||[];p.forEach(function(a){if(a==='A')flip(0);else if(a==='B')flip(1);else wait();});mark();};
});}catch(e){ERR('game hall',e);}

/* מרפסת הבריכה האדומה: ריצוף. מניחים דומינו על הלוח סביב עציצים */
try{variant('pool_r','pool_r_domino',function(box,g){
  var W=5,H=4,N=W*H;
  head(box,'🧱 ריצוף המרפסת','צריך לרצף את כל הרצפה באריחים ארוכים. כל אריח מכסה שתי משבצות סמוכות, ועציצים כבדים כבר עומדים במקומם. לחצו על שתי משבצות סמוכות כדי להניח אריח, ולחצו על אריח כדי להרים אותו.');
  function adj(i){var r=[],x=i%W,y=Math.floor(i/W);if(x>0)r.push(i-1);if(x<W-1)r.push(i+1);if(y>0)r.push(i-W);if(y<H-1)r.push(i+W);return r;}
  function tile(blk){var cov=blk.slice(),out=[];function go(){var i=cov.indexOf(false);if(i<0)return true;var o=adj(i).filter(function(j){return j>i&&!cov[j];}),k;
    for(k=0;k<o.length;k++){cov[i]=cov[o[k]]=true;out.push([i,o[k]]);if(go())return true;out.pop();cov[i]=cov[o[k]]=false;}return false;}
    return go()?out.slice():null;}
  var blk,sol=null,tries=0;
  while(!sol&&tries++<200){blk=[];for(var i=0;i<N;i++)blk.push(false);var a=rnd(N),b=rnd(N);if(a===b||((a%W+Math.floor(a/W))%2)===((b%W+Math.floor(b/W))%2))continue;blk[a]=blk[b]=true;sol=tile(blk);}
  if(!sol){blk=[];for(i=0;i<N;i++)blk.push(i===0||i===N-1);sol=tile(blk);}
  var pl=[],own=[],sel=-1,cnt=0,PAL=['#c9563a','#3a8bc9','#d9a52e','#4aa36a','#a35ab8','#d9703a','#4ab3b3','#b34a6a','#7a8a3a'];
  for(i=0;i<N;i++)own.push(-1);
  var res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px;color:#ffd9a0',null,box);
  var bd=el('div','display:grid;grid-template-columns:repeat('+W+',56px);gap:4px;justify-content:center;direction:ltr;margin:0 auto 8px',null,box),bt=[];
  function free(){var c=0;for(var j=0;j<N;j++)if(!blk[j]&&own[j]<0)c++;return c;}
  function paint(){for(var j=0;j<N;j++){var b=bt[j];b.textContent=blk[j]?'🪴':'';b.style.background=blk[j]?'rgba(70,50,30,.9)':own[j]>=0?PAL[own[j]%PAL.length]:j===sel?'rgba(255,233,176,.4)':'rgba(255,255,255,.14)';
    b.style.outline=j===sel?'3px solid #ffe9b0':'none';b.setAttribute('aria-label',blk[j]?'עציץ':own[j]>=0?'אריח מונח':'משבצת ריקה');}
    res.textContent='משבצות ריקות: '+free();}
  function reset(){pl=[];for(var j=0;j<N;j++)own[j]=-1;sel=-1;cnt=0;paint();}
  function put(a,b){pl.push([a,b]);own[a]=own[b]=cnt++;}
  function tap(j){if(g.won||blk[j])return;
    if(own[j]>=0){var k=own[j];pl.forEach(function(p){if(own[p[0]]===k){own[p[0]]=own[p[1]]=-1;}});pl=pl.filter(function(p){return own[p[0]]>=0;});sel=-1;sfx('pick');paint();return;}
    if(sel<0){sel=j;sfx('pick');paint();return;}
    if(sel===j){sel=-1;paint();return;}
    if(adj(sel).indexOf(j)<0){sel=j;sfx('pick');paint();return;}
    put(sel,j);sel=-1;sfx('pick');tone(200,260,.07,'square',.03);paint();
    if(free()===0){res.textContent='🎉 הרצפה מרוצפת!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('הרצפה רוצפה והמנעול נפתח.');},500);}}
  for(i=0;i<N;i++)(function(i){var b=el('button',BTN+'width:56px;height:56px;padding:0;font-size:26px',null,bd);b.onclick=function(){tap(i);};bt.push(b);})(i);
  var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ מההתחלה',box);rs.onclick=function(){if(!g.won)reset();};
  reset();
  g.solve=function(){reset();sol.forEach(function(p){put(p[0],p[1]);});sel=-1;paint();g.win('הרצפה רוצפה והמנעול נפתח.');};
});}catch(e){ERR('game pool_r',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function lookTarget(){try{return window.camera||C.camera||null;}catch(e){return null;}}
/* 1. סלון: פסנתר צעצוע, המקשים שוקעים והפטישים מקפצים בלחיצה */
try{var pg=grp(PIANO[0],0,PIANO[1],PIANO[2]),keys=[],pk=0,pn=0,pwh=M(0xf4f0e6,.5),pbl=M(0x16120f,.4),pwd=M(0x4a2a18,.45,.1);
  bx(pg,1.0,.95,.3,pwd,0,.85,-.2);bx(pg,1.04,.05,.34,pwd,0,1.34,-.2);bx(pg,1.04,.08,.4,pwd,0,.7,-.02);bx(pg,.96,.28,.04,M(0x2b190d,.6),0,1.0,-.04);
  [-.48,.48].forEach(function(x){bx(pg,.06,.4,.3,pwd,x,.2,-.2);});bx(pg,1.0,.06,.28,pwd,0,.1,-.2);
  cy(pg,.17,.05,M(0x5a1a22,.8),0,.5,.55);[-.1,.1].forEach(function(x){[-.1,.1].forEach(function(z){bx(pg,.03,.3,.03,pwd,x,.3,.55+z);});});
  for(var i=0;i<9;i++){var k=bx(pg,.095,.03,.3,pwh,-.4+i*.1,.75,.05);k.userData.y0=.75;keys.push(k);}
  for(i=0;i<8;i++){if(i===2||i===6)continue;bx(pg,.055,.04,.18,pbl,-.35+i*.1,.78,-.0);}
  var ptx=C.canvasTex(256,64,function(c,w,h){c.fillStyle='#3a2212';c.fillRect(0,0,w,h);c.fillStyle='#e8c35a';c.font='bold 34px sans-serif';c.textAlign='center';c.fillText('פסנתר',w/2,44);});
  var ppl=new T.Mesh(PG,new T.MeshBasicMaterial({map:ptx}));ppl.scale.set(.4,.1,1);ppl.position.set(0,1.18,-.045);pg.add(ppl);
  anim.piano=function(t){if(!inRoom('hall'))return;var on=pk>t;for(var j=0;j<9;j++){var d=on&&((Math.floor((pk-t)*9)%9)===j)?-.02:0;keys[j].position.y=keys[j].userData.y0+d;}};
  hit('h66_piano',PIANO[0],.7,PIANO[1],.8,function(){pk=NOW+1.6;var sc=[262,294,330,349,392,440,494,523],n=pn;pn=(pn+1)%2;
    sc.forEach(function(f,i){tone(f,f*.995,.22,'triangle',.05,i*.13);});sfx('pick');say(['🎹 פסנתר צעצוע קטן. הוא מנגן סולם שלם ומתעקש שזו סימפוניה.','🎹 "דו רה מי פה סול…" הצלילים עולים ויורדים כמו מדרגות.']);});
  reg('hall_piano','hall');}catch(e){ERR('piano',e);}
/* 2. מוסך: משאבת דלק עם מונה מתגלגל */
try{var fg=grp(FUEL[0],0,FUEL[1],FUEL[2]),fv=0,ft=-9,fcv,fcx;
  bx(fg,.5,.12,.4,M(0x666a70,.6),0,.06,0);bx(fg,.38,1.5,.3,M(0xc4262e,.45,.2),0,.87,0);bx(fg,.4,.12,.32,M(0x222222,.5),0,1.65,0);
  bx(fg,.3,.38,.02,M(0xdddddd,.3),0,1.3,.16);
  fcv=document.createElement('canvas');fcv.width=128;fcv.height=48;fcx=fcv.getContext('2d');
  var ftx=new T.CanvasTexture(fcv);var fpl=new T.Mesh(PG,new T.MeshBasicMaterial({map:ftx}));fpl.scale.set(.28,.1,1);fpl.position.set(0,1.3,.172);fg.add(fpl);
  function fdraw(v){fcx.fillStyle='#0a1a0a';fcx.fillRect(0,0,128,48);fcx.fillStyle='#4aff7a';fcx.font='bold 34px monospace';fcx.textAlign='center';fcx.fillText(v.toFixed(2),64,38);ftx.needsUpdate=true;}
  fdraw(0);
  var hz=new T.Mesh(UT,M(0x111111,.8));hz.scale.set(.2,.2,.2);hz.position.set(.2,.7,.0);hz.rotation.y=PI/2;fg.add(hz);
  bx(fg,.08,.28,.06,M(0x222222,.6),.28,1.0,.0);cy(fg,.02,.3,M(0x222222,.6),.28,.78,.0).rotation.x=0;
  bx(fg,.2,.05,.02,MB(0xffe14a),0,1.5,.16);
  anim.fuel=function(t){if(!inRoom('garage')||ft<0)return;var e=t-ft;if(e<2.4){var nv=Math.round(e*e*3.1*100)/100;if(nv!==fv){fv=nv;fdraw(fv);}}else ft=-9;};
  hit('h66_fuelpump',FUEL[0],1.0,FUEL[1],.8,function(){ft=NOW;fv=0;sfx('pick');for(var i=0;i<12;i++)tone(900,700,.03,'square',.025,i*.2);tone(1200,1200,.3,'sine',.05,2.4);say(['⛽ משאבת דלק ישנה. המונה רץ, אבל במוסך הזה אין מכוניות שצריכות בנזין.','⛽ המונה מגלגל ספרות. המכונאי אומר שהוא רק בודק שהמשאבה עובדת.']);});
  reg('garage_fuelpump','garage');}catch(e){ERR('fuel',e);}
/* 3. הפקה: רמקול בס עם קונוסים פועמים */
try{var sg=grp(SPK[0],0,SPK[1],SPK[2]),sl=0,cones=[];
  bx(sg,.55,1.1,.45,M(0x161618,.7),0,.55,0);
  [[.3,.26],[.7,.15]].forEach(function(c){var r=c[1],y=c[0]+.15;var rim=new T.Mesh(UT,M(0x888c92,.4,.6));rim.scale.set(r,r,r);rim.position.set(0,y+.15,.225);sg.add(rim);var co=cy(sg,r*.9,.04,M(0x2a2a2e,.9),0,y+.15,.23);co.rotation.x=PI/2;co.userData.r=r*.9;cones.push(co);});
  cy(sg,.04,.03,M(0x333338,.6),0,.775+.15,.25).rotation.x=PI/2;
  bx(sg,.5,.03,.01,MB(0xff3a3a),0,1.02,.226);
  anim.spk=function(t){if(!inRoom('studio'))return;var b=sl>t,p=Math.pow(Math.max(0,Math.sin(t*(b?10:3.2))),4)*(b?1:.3);for(var i=0;i<2;i++){var c=cones[i];c.scale.x=c.scale.z=c.userData.r*(1+.1*p);c.position.z=.23+.015*p;}sg.position.x=SPK[0]+(b?Math.sin(t*60)*.002:0);};
  hit('h66_speaker',SPK[0],.6,SPK[1],.8,function(){sl=NOW+2.5;sfx('pick');for(var i=0;i<8;i++)tone(90,50,.18,'sine',.12,i*.3);say(['🔊 רמקול בס ענק. הקונוס קופץ עם כל תופית.','🔊 "בדיקה, בדיקה, אחת שתיים." מישהו שכח אותו על הפסקה.']);});
  reg('studio_bassspeaker','studio');}catch(e){ERR('speaker',e);}
/* 4. מבוא המגדל: קוף צעצוע עם צלצלים */
try{var mg=grp(MONK[0],MONK[3]||0,MONK[1],MONK[2]),ml=0,arms=[],br=M(0x8a5a2e,.9),bg2=M(0xd9b080,.9);
  cy(mg,.2,.05,M(0x4a2a18,.5),0,.38,0);for(var q=0;q<4;q++){var lx=(q%2?1:-1)*.14,lz=(q<2?1:-1)*.14;bx(mg,.03,.38,.03,M(0x4a2a18,.5),lx,.19,lz);}
  sp(mg,.12,.15,.1,br,0,.58,0);sp(mg,.1,.1,.09,br,0,.78,0);sp(mg,.07,.06,.03,bg2,0,.77,.075);
  sp(mg,.04,.04,.03,br,-.1,.82,0);sp(mg,.04,.04,.03,br,.1,.82,0);sp(mg,.015,.015,.01,MB(0x111111),-.03,.8,.1);sp(mg,.015,.015,.01,MB(0x111111),.03,.8,.1);
  bx(mg,.12,.02,.02,M(0xc4262e,.5),0,.7,.08);
  [-1,1].forEach(function(s){var a=new T.Group();a.position.set(s*.12,.64,.04);mg.add(a);bx(a,.04,.04,.18,br,0,0,.08);var cym=cy(a,.07,.008,M(0xd4af37,.25,.9),0,0,.2);cym.rotation.x=PI/2;a.userData.s=s;arms.push(a);});
  anim.monk=function(t){if(!inRoom('tower'))return;var on=ml>t;for(var i=0;i<2;i++){var a=arms[i],s=a.userData.s,c=on?Math.abs(Math.sin(t*12)):0;a.rotation.y=-s*(.15+c*.55);}mg.rotation.z=on?Math.sin(t*12)*.03:0;};
  hit('h66_monkey',MONK[0],(MONK[3]||0)+.6,MONK[1],.7,function(){ml=NOW+2.2;sfx('pick');for(var i=0;i<9;i++){tone(3200,2400,.09,'square',.025,i*.26);tone(2600,2000,.06,'square',.02,i*.26+.01);}say(['🐒 קוף צעצוע עם צלצלים. הסוללות שלו נגמרות, אבל הגאווה לא.','🐒 טשטש טשטש! הוא חושב שהוא מתופף בלהקה.']);});
  reg('tower_monkey','tower');}catch(e){ERR('monkey',e);}
/* 5. ארכיון: רעם רחוק מדי פעם */
try{var tn=26;
  anim.thunder=function(t){if(!inRoom('archive'))return;if(t<tn)return;tn=t+40+Math.random()*40;tone(70,32,1.6,'sawtooth',.045);tone(55,28,2.2,'sine',.08,.1);tone(90,40,1.2,'triangle',.03,.5);};
  reg('archive_thunder','archive');}catch(e){ERR('thunder',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
