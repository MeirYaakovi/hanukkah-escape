/* wing_r112_ground: קומת הקרקע, ריצה 112. שני משחקי חדר (50/50 מול הקיים, CASTLE.r112force כופה, CASTLE.r112games[id]): "בונה המגדל" (tower, ערימת בלוקים בתזמון) ו"חלונות ההקרנה" (studio, סוג'יקו 3x3) + 4 אביזרים: ראש אייל (hall), קסילופון (pool_b), שועל (exit_r), ממטרה (pool_r). בלי אורות. */

addWing('r112_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r112_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r112gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r112_'+key]=room;C.feats.push('r112:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r112force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR112=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r112games=C.r112games||{};C.r112games[id]=f;reg('game_'+key,id);
}






/* ===== משחק 1: בונה המגדל (tower). בלוק חולף מצד לצד, לוחצים כדי להניח; רק החפיפה נשארת. 7 בלוקים ===== */
try{variant('tower','stacker',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🧱 בונה המגדל',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','בלוק חולף מצד לצד. לוחצים על הכפתור כדי להניח אותו על הבלוק שלמטה. רק החלק שחופף נשאר, ולכן כל פספוס מצמצם את המגדל. בונים שבע קומות. אם הבלוק לא נוגע בכלל, המגדל מתמוטט ומתחילים מחדש.',box);
  var W=276,H=230,BH=26,NEED=7,blocks,cur,dir,speed,lvl,dead=false;
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var area=el('div','position:relative;width:'+W+'px;height:'+H+'px;margin:4px auto;background:rgba(0,0,0,.35);border:2px solid rgba(255,255,255,.25);border-radius:10px;overflow:hidden;direction:ltr',null,box);
  var divs=[];for(var i=0;i<NEED+1;i++){var d=el('div','position:absolute;height:'+(BH-2)+'px;border-radius:4px;display:none;background:hsl('+(30+i*28)+',65%,55%)',null,area);divs.push(d);}
  function place(i,x,w){var d=divs[i];d.style.display='block';d.style.left=Math.round(x)+'px';d.style.width=Math.max(1,Math.round(w))+'px';d.style.bottom=(i*BH+2)+'px';}
  function reset(){blocks=[{x:(W-130)/2,w:130}];lvl=1;cur={x:0,w:130};dir=1;speed=2.4;for(var i=0;i<divs.length;i++)divs[i].style.display='none';place(0,blocks[0].x,130);place(1,cur.x,cur.w);st.textContent='קומה 1 מתוך '+NEED;}
  function drop(){if(g.won||g.dead||dead)return;var p=blocks[blocks.length-1],l=Math.max(cur.x,p.x),r=Math.min(cur.x+cur.w,p.x+p.w),ov=r-l;
    if(ov<6){tone(200,70,.4,'sawtooth',.06);st.textContent='💥 המגדל התמוטט, מתחילים מחדש';reset();return;}
    if(Math.abs(cur.x-p.x)<5){l=p.x;ov=p.w;st.textContent='✨ מושלם';}else st.textContent='קומה '+Math.min(lvl+1,NEED)+' מתוך '+NEED;
    blocks.push({x:l,w:ov});place(lvl,l,ov);tone(300+lvl*60,320+lvl*60,.1,'triangle',.06);lvl++;
    if(lvl>NEED){dead=true;divs[NEED].style.display='none';st.textContent='🎉 המגדל עומד על שבע קומות';sfx('ok');g.later(function(){g.win('המגדל נבנה.');},500);return;}
    cur={x:cur.x,w:ov};speed=Math.min(4.6,2.4+lvl*.35);place(lvl,cur.x,cur.w);}
  reset();
  g.every(function(){if(dead)return;cur.x+=dir*speed;if(cur.x<=0){cur.x=0;dir=1;}if(cur.x+cur.w>=W){cur.x=W-cur.w;dir=-1;}place(lvl,cur.x,cur.w);},22);
  var bt=el('button',BTN+'display:block;margin:6px auto;padding:0 40px;min-height:56px;font-size:20px','⬇ הנח',box);bt.onclick=drop;
  g.solve=function(){var n=0;(function s(){if(g.won||g.dead||dead||n++>12)return;var p=blocks[blocks.length-1];cur.x=p.x;drop();setTimeout(s,80);})();};
});}catch(e){ERR('stacker',e);}

/* ===== משחק 2: חלונות ההקרנה (studio). סוג'יקו: ספרות 1 עד 9 בלוח 3x3, כל עיגול הוא סכום ארבע המשבצות סביבו ===== */
try{variant('studio','sujiko',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎞️ חלונות ההקרנה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','בכל משבצת ספרה אחרת מ-1 עד 9. מספר בעיגול הוא סכום ארבע המשבצות שסביבו. בוחרים משבצת ולוחצים על ספרה. משבצות זהובות כבר נעולות.',box);
  var sol=[1,2,3,4,5,6,7,8,9].sort(function(){return Math.random()-.5;}),WIN=[[0,1,3,4],[1,2,4,5],[3,4,6,7],[4,5,7,8]],sums=WIN.map(function(w){return w.reduce(function(s,c){return s+sol[c];},0);}),giv={},val=[],sel=-1,cells=[];
  function count(){var n=0,used={},a=[],gv={};Object.keys(giv).forEach(function(q){gv[sol[q]]=1;});(function rec(i){if(n>1)return;if(i===9){n++;return;}
    for(var d=1;d<=9;d++){if(used[d])continue;if(giv[i]&&sol[i]!==d)continue;if(!giv[i]&&gv[d])continue;used[d]=1;a[i]=d;
      var bad=false;for(var k=0;k<4;k++){var w=WIN[k];if(Math.max.apply(null,w)===i){var s2=0;w.forEach(function(c){s2+=a[c];});if(s2!==sums[k])bad=true;}}
      if(!bad)rec(i+1);used[d]=0;}})(0);return n;}
  var order=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;});giv[order[0]]=1;giv[order[1]]=1;var gi=2;while(count()>1&&gi<8){giv[order[gi++]]=1;}
  for(var i=0;i<9;i++)val.push(giv[i]?sol[i]:0);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var wrap=el('div','position:relative;width:204px;height:204px;margin:8px auto;direction:ltr',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:4px;direction:ltr',null,wrap);
  var sc=[];
  function paint(){for(var i=0;i<9;i++){var b=cells[i];b.textContent=val[i]?String(val[i]):'';b.style.background=giv[i]?'rgba(255,200,80,.35)':(i===sel?'rgba(90,170,255,.45)':'rgba(255,255,255,.1)');}
    var ok=0;WIN.forEach(function(w,k){var s=0,f=true;w.forEach(function(c){s+=val[c];if(!val[c])f=false;});sc[k].style.background=f?(s===sums[k]?'#3a9a4a':'#b04040'):'#6a4a9a';if(f&&s===sums[k])ok++;});
    var full=val.every(function(v){return v;});st.textContent=full?(ok===4?'🎉 כל החלונות מכוונים':'יש חלון שהסכום שלו שגוי'):'בחרו משבצת ואז ספרה';
    if(full&&ok===4&&!g.won&&!g.dead){g.later(function(){sfx('ok');g.win('החלונות מכוונים.');},500);}}
  for(var i2=0;i2<9;i2++)(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:26px',null,grid);b.setAttribute('aria-label','משבצת '+(i+1));b.onclick=function(){if(g.won||giv[i])return;sel=i;paint();};cells.push(b);})(i2);
  sc=WIN.map(function(w,k){return el('div','position:absolute;width:30px;height:30px;border-radius:50%;border:2px solid #fff;color:#fff;font-size:15px;font-weight:bold;display:flex;align-items:center;justify-content:center;pointer-events:none;left:'+(((k%2)+1)*68-2-15)+'px;top:'+(((k>>1)+1)*68-2-15)+'px',String(sums[k]),wrap);});
  var pad=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:4px;justify-content:center;direction:ltr;margin:4px 0',null,box);
  function setv(d){if(g.won||g.dead||sel<0||giv[sel])return;if(d&&val.indexOf(d)>=0){tone(200,150,.08,'sawtooth',.04);st.textContent='הספרה '+d+' כבר בשימוש';return;}val[sel]=d;tone(400+d*30,420+d*30,.07,'triangle',.05);paint();}
  for(var d=1;d<=9;d++)(function(d){var b=el('button',BTN+'width:48px;height:48px',String(d),pad);b.onclick=function(){setv(d);};})(d);
  var cb=el('button',BTN+'width:48px;height:48px','⌫',pad);cb.setAttribute('aria-label','מחיקה');cb.onclick=function(){setv(0);};
  paint();
  g.solve=function(){for(var i=0;i<9;i++)val[i]=sol[i];paint();};
});}catch(e){ERR('sujiko',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,8);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}
function lim(g,len,r,m,x,y,z,rx,ry,rz){var o=cy(g,r,len,m,x,y,z);o.rotation.set(rx||0,ry||0,rz||0);return o;}

/* 1. הסלון: ראש אייל על לוחית עץ בקיר המזרחי; לחיצה מעוררת תנועת אוזניים ומצמוץ */
try{var DX=3.88,DZ=-2.2,dg=grp(DX+.07,2.55,DZ,-PI/2),dEars=[],dT0=-99,dLid=[];
  var wd=M(0x4a2f18,.7),fr=M(0x9a6a3a,.9),dk=M(0x3a2a20,.9),an=M(0xe8dcc0,.8);
  bx(dg,.5,.62,.05,wd,0,0,0);sp(dg,.12,.15,.14,fr,0,.0,.14);sp(dg,.07,.07,.14,fr,0,-.09,.3);sp(dg,.025,.02,.02,dk,0,-.1,.43);
  [-1,1].forEach(function(s){var e=cn(dg,.045,.15,fr,s*.12,.13,.14,0,-s*1.1);dEars.push([e,s]);
    var ey=sp(dg,.02,.02,.012,dk,s*.065,.03,.27);dLid.push(ey);
    lim(dg,.28,.012,an,s*.07,.3,.12,0,0,-s*.3);lim(dg,.2,.01,an,s*.17,.41,.12,0,0,-s*.8);lim(dg,.12,.008,an,s*.1,.43,.12,0,0,s*.1);lim(dg,.12,.008,an,s*.22,.34,.12,0,0,-s*.2);});
  A.push(function(t){if(!near(DX,DZ,6))return;var e=t-dT0,on=e>=0&&e<1.6;dEars.forEach(function(x){x[0].rotation.z=-x[1]*1.1+(on?Math.sin(e*18)*.25*x[1]:0);});
    var bl=(on&&Math.sin(e*8)>.8)||(t%5<.12);dLid.forEach(function(x){x.scale.y=bl?.2:1;});});
  hit("h11_deer",DX-.2,2.55,DZ,.7,function(){dT0=NOW;sfx('pick');tone(500,380,.12,'triangle',.04);setTimeout(function(){tone(520,400,.12,'triangle',.04);},180);C.toast(['🦌 האייל המפוחלץ זע באוזניים ומצמץ. הוא מקווה שאף אחד לא מציע לו גזר.','🦌 ראש אייל על הקיר. הוא ראה כאן הרבה חנוכות ועדיין אוהב סופגניות.'][rnd(2)]);});
  reg('hall_deer','hall');}catch(e){ERR('deer',e);}

/* 2. מרפסת הבריכה הכחולה: קסילופון על רגליים; לחיצה מנגנת סולם והלוחות קופצים */
try{var XX=9.4,XZ=-9.5,xg=grp(XX,0,XZ,-PI/2),xb=[],xT0=-99,xc=[0xd03030,0xe07a20,0xe8c040,0x40a050,0x3070d0,0x6040b0,0xb040a0];
  var xm=M(0x4a2f18,.7);[-1,1].forEach(function(s){bx(xg,.04,.04,.7,xm,s*.2,.5,0);bx(xg,.04,.5,.04,xm,s*.2,.25,-.3);bx(xg,.04,.5,.04,xm,s*.2,.25,.3);});
  for(var xi=0;xi<7;xi++){var bg=new T.Group();bg.position.set(0,.54,-.3+xi*.1);xg.add(bg);bx(bg,.34-xi*.025,.025,.08,M(xc[xi],.4),0,0,0);xb.push(bg);}
  lim(xg,.3,.008,xm,.27,.2,.2,.9,0,.4);sp(xg,.025,.025,.025,M(0xaa2020,.6),.28,.1,.3);
  A.push(function(t){if(!near(XX,XZ,7))return;var e=t-xT0;for(var i=0;i<7;i++){var k=e-i*.18;xb[i].position.y=.54+(k>=0&&k<.25?Math.sin(k/.25*PI)*.04:0);}});
  hit('h11_xylo',XX,.6,XZ,.55,function(){xT0=NOW;sfx('pick');[523,587,659,698,784,880,988].forEach(function(f,i){setTimeout(function(){tone(f,f*.99,.35,'sine',.07);},i*180);});C.toast(['🎶 דו רה מי פה סול לה סי. הקסילופון מנגן סולם ואף אחד לא מחא כפיים.','🎶 סולם עולה ליד הבריכה. הדגים מסתכלים מהמים בכבוד.'][rnd(2)]);});
  reg('poolb_xylophone','pool_b');}catch(e){ERR('xylo',e);}

/* 3. יציאת האדומים: שועל יושב על כרית עם זנב גדול; לחיצה מפעילה ציוץ ונפנוף זנב */
try{var FX=-9.3,FZ=-1.9,fg=grp(FX,0,FZ,PI/2+.5),ft,fe=[],fT0=-99,fb=new T.Group();fg.add(fb);
  var fo=M(0xd2691e,.9),fw=M(0xf4efe4,.9),fk=M(0x201810,.8);cy(fg,.26,.06,M(0x8a2a2a,.9),0,.03,0);
  sp(fb,.14,.17,.12,fo,0,.22,0);sp(fb,.08,.12,.05,fw,0,.2,.1);sp(fb,.09,.09,.09,fo,0,.46,.03);sp(fb,.04,.04,.07,fw,0,.43,.12);sp(fb,.015,.015,.015,fk,0,.44,.18);
  [-1,1].forEach(function(s){var e=cn(fb,.035,.1,fo,s*.055,.56,.02,0,-s*.2);fe.push([e,s]);cn(fb,.022,.05,fk,s*.055,.6,.02,0,-s*.2);sp(fb,.01,.01,.01,fk,s*.035,.48,.1);bx(fb,.04,.1,.05,fo,s*.08,.06,.06);});
  ft=new T.Group();ft.position.set(0,.12,-.1);fb.add(ft);var tb=sp(ft,.07,.07,.24,fo,0,.04,-.2);tb.rotation.x=-.5;sp(ft,.05,.05,.07,fw,0,.2,-.4);
  A.push(function(t){if(!near(FX,FZ,7))return;var e=t-fT0,on=e>=0&&e<2;ft.rotation.y=Math.sin(t*(on?9:1.4))*(on?.7:.15);fe.forEach(function(x){x[0].rotation.x=on?Math.sin(e*16)*.3:0;});fb.position.y=on?Math.abs(Math.sin(e*8))*.02:0;});
  hit('h11_fox',FX,.3,FZ,.5,function(){fT0=NOW;sfx('pick');[900,650,950,600].forEach(function(f,i){setTimeout(function(){tone(f,f*.6,.1,'square',.03);},i*130);});C.toast(['🦊 השועל צרח "יפ יפ" וכיכב בזנב. אצלו זו שיחה מכובדת.','🦊 מה אומר השועל? אף אחד לא בטוח, אבל הוא מאוד בטוח בעצמו.'][rnd(2)]);});
  reg('exitr_fox','exit_r');}catch(e){ERR('fox',e);}

/* 4. מרפסת הבריכה האדומה: ממטרה מסתובבת; לחיצה מפעילה שמונה שניות של קשתות מים */
try{var SX=-9.0,SZ=-8.6,sg=grp(SX,0,SZ,0),sT0=-99,sd=[],sh=new T.Group(),hM=new T.MeshStandardMaterial({color:0x9ad8ff,transparent:true,opacity:.8,roughness:.2});
  cy(sg,.05,.05,M(0x2a6a2a,.6),0,.025,0);cy(sg,.015,.14,M(0x808890,.4,.6),0,.1,0);sg.add(sh);sh.position.y=.18;bx(sh,.02,.02,.12,M(0x808890,.4,.6),0,0,.05);
  for(var si=0;si<12;si++){var dr=sp(sh,.03,.03,.03,hM,0,0,0);dr.visible=false;sd.push(dr);}
  A.push(function(t){if(!near(SX,SZ,7))return;var e=t-sT0,on=e>=0&&e<8;if(on)sh.rotation.y=t*2.2;
    for(var i=0;i<12;i++){var d=sd[i];d.visible=on;if(!on)continue;var p=((t*.9+i/12)%1),a=(i%3)*2.094;d.position.set(Math.sin(a)*p*1.4,Math.max(0,1.6*p*(1-p)),Math.cos(a)*p*1.4);}});
  hit('h11_sprinkler',SX,.2,SZ,.5,function(){sT0=NOW;sfx('pick');for(var i=0;i<8;i++)(function(i){setTimeout(function(){tone(1800+rnd(300),1400,.08,'sawtooth',.012);},i*90);})(i);C.toast(['💦 הממטרה סובבה קשתות מים. מישהו כבר רטוב, ואף אחד לא מודה.','💦 צ\'יק צ\'יק צ\'יק. הדשא של הבריכה קיבל שתייה, והשחקן קיבל טיפות.'][rnd(2)]);});
  reg('poolr_sprinkler','pool_r');}catch(e){ERR('sprinkler',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
