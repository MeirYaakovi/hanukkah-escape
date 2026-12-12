/* wing_r97_ground: קומת הקרקע, ריצה 97. שני משחקי חדר (50/50 מול הקיים, CASTLE.r97force כופה, CASTLE.r97games[id]): משקלות הבמה (studio) ועגלת הספרים (archive) + 4 אביזרים: קרוסלה (garage), דרקון צעצוע (tower), צנצנת סוכריות (exit_r), תיבת אוצר (exit_b). בלי אורות. */

addWing('r97_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r97_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r97gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r97_'+key]=room;C.feats.push('r97:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r97force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR97=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r97games=C.r97games||{};C.r97games[id]=f;reg('game_'+key,id);
}




/* ===== משחק 1: משקלות הבמה (studio). חלוקת שבע משקולות לשתי כפות שוות ===== */
try{variant('studio','stageweights',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎚️ משקלות הבמה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','על הבמה שבע משקולות. לוחצים על משקולת כדי להעביר אותה לכף שמאל, לכף ימין או להחזיר למחסן. הקורה צריכה להתיישר, וכל המשקולות חייבות להיות על הכפות.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var beam=el('div','width:240px;height:10px;margin:26px auto 22px;background:#b8923a;border-radius:5px;transition:transform .3s;position:relative',null,box);
  var tl=el('div','position:absolute;left:-6px;top:-24px;font-size:15px;direction:ltr;white-space:nowrap',null,beam),tr=el('div','position:absolute;right:-6px;top:-24px;font-size:15px;direction:ltr;white-space:nowrap',null,beam);
  var grid=el('div','display:flex;flex-wrap:wrap;gap:6px;justify-content:center;direction:ltr;margin:14px 0 4px',null,box);
  var W=[],side=[],bs=[];
  function newRound(){var a,b,ok=false,n=0;while(!ok&&n++<500){a=[];b=[];for(var i=0;i<3;i++)a.push(1+rnd(9));for(var j=0;j<3;j++)b.push(1+rnd(9));var sa=a[0]+a[1]+a[2],sb=b[0]+b[1]+b[2],l=sa-sb;if(l>=1&&l<=9){b.push(l);ok=true;}}
    if(!ok){a=[4,7,9];b=[3,5,8,4];}
    W=a.concat(b);for(var k=W.length-1;k>0;k--){var r=rnd(k+1),t=W[k];W[k]=W[r];W[r]=t;}
    side=W.map(function(){return 0;});paint();}
  function sums(){var l=0,r=0,u=0;for(var i=0;i<W.length;i++){if(side[i]===1)l+=W[i];else if(side[i]===2)r+=W[i];else u++;}return [l,r,u];}
  function paint(){var s=sums(),d=Math.max(-12,Math.min(12,(s[1]-s[0])*1.6));beam.style.transform='rotate('+d+'deg)';tl.textContent='⬅️ '+s[0];tr.textContent=s[1]+' ➡️';
    for(var i=0;i<W.length;i++){var b=bs[i];b.textContent=(side[i]===1?'⬅️':side[i]===2?'➡️':'')+W[i];b.style.background=side[i]===1?'rgba(90,170,255,.35)':side[i]===2?'rgba(255,170,90,.35)':'rgba(255,255,255,.1)';}
    st.textContent=s[2]?'במחסן נשארו '+s[2]+' משקולות':(s[0]===s[1]?'':'הפרש: '+Math.abs(s[0]-s[1]));}
  function tap(i){if(g.won||g.dead)return;side[i]=(side[i]+1)%3;paint();tone(300+W[i]*30,320+W[i]*30,.06,'triangle',.04);var s=sums();
    if(!s[2]&&s[0]===s[1]){st.textContent='🎉 הקורה ישרה';sfx('ok');g.later(function(){g.win('איזנתם את משקלות הבמה.');},500);}}
  for(var i=0;i<7;i++)(function(i){var b=el('button',BTN+'width:68px;height:52px;font-size:20px',null,grid);bs.push(b);b.onclick=function(){tap(i);};})(i);
  newRound();
  g.solve=function(){var ok=false,n=0;
    function rec(i,l,r){if(ok)return;if(i===W.length){if(l===r)ok=true;return;}side[i]=1;rec(i+1,l+W[i],r);if(ok)return;side[i]=2;rec(i+1,l,r+W[i]);}
    rec(0,0,0);paint();var s=sums();if(!s[2]&&s[0]===s[1]){sfx('ok');g.win('איזנתם את משקלות הבמה.');}};
});}catch(e){ERR('stageweights',e);}

/* ===== משחק 2: עגלת הספרים (archive). סוקובן קטן: דוחפים ארגזי ספרים אל סימוני המדף ===== */
try{variant('archive','bookcart',function(box,done,g){
  var LV=['#######','#.  # #','# $ $ #','#  @  #','# # . #','#######'],H=LV.length,Wd=LV[0].length,walls={},goals={},boxes,pl,mv=0;
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','📚 עגלת הספרים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','דוחפים את ארגזי הספרים אל שני הסימונים 🔖 על רצפת הארכיון. אפשר רק לדחוף, לא למשוך. אם נתקעתם, לוחצים על איפוס.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat('+Wd+',40px);gap:2px;justify-content:center;direction:ltr;margin:6px 0',null,box),cells=[];
  for(var y=0;y<H;y++)for(var x=0;x<Wd;x++){var c=LV[y][x];if(c==='#')walls[y*Wd+x]=1;if(c==='.')goals[y*Wd+x]=1;cells.push(el('div','width:40px;height:40px;border-radius:6px;text-align:center;font-size:24px;line-height:40px',null,grid));}
  var DIR={L:[-1,0],R:[1,0],U:[0,-1],D:[0,1]};
  function reset(){boxes=[];for(var y=0;y<H;y++)for(var x=0;x<Wd;x++){var c=LV[y][x];if(c==='$')boxes.push(y*Wd+x);if(c==='@')pl=y*Wd+x;}mv=0;paint();}
  function paint(){var done2=0;for(var i=0;i<cells.length;i++){var e=cells[i],w=walls[i],bo=boxes.indexOf(i)>=0,go=goals[i];e.style.background=w?'#3a2a1a':bo?(go?'rgba(100,200,100,.45)':'rgba(190,140,70,.5)'):'rgba(255,255,255,.08)';e.textContent=w?'':i===pl?'🧑':bo?'📦':go?'🔖':'';if(bo&&go)done2++;}
    st.textContent='צעדים: '+mv+' · ארגזים במקום: '+done2+'/2';return done2;}
  function move(d){if(g.won||g.dead)return false;var dd=DIR[d],px=pl%Wd+dd[0],py=((pl/Wd)|0)+dd[1],n=py*Wd+px;if(walls[n])return false;var i=boxes.indexOf(n);
    if(i>=0){var m=(py+dd[1])*Wd+px+dd[0];if(walls[m]||boxes.indexOf(m)>=0)return false;boxes[i]=m;tone(200,180,.06,'square',.03);}
    pl=n;mv++;var k=paint();if(k===2){sfx('ok');g.later(function(){g.win('סידרתם את ספרי הארכיון על המדף.');},500);}return true;}
  var pad=el('div','display:grid;grid-template-columns:repeat(3,52px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var lay=[['','U',''],['L','D','R']],AR={U:'⬆️',D:'⬇️',L:'⬅️',R:'➡️'};
  lay.forEach(function(r){r.forEach(function(d){if(!d){el('div','',null,pad);return;}var b=el('button',BTN+'width:52px;height:46px',AR[d],pad);b.onclick=function(){move(d);};});});
  var rs=el('button',BTN+'width:120px;height:40px;font-size:15px;display:block;margin:4px auto 0','איפוס',box);rs.onclick=reset;
  reset();
  g.solve=function(){reset();var q=[[pl,boxes.slice(),'']],seen={},res=null;function key(p,b){return p+'|'+b.slice().sort(function(a,c){return a-c;}).join(',');}seen[key(pl,boxes)]=1;
    while(q.length&&res===null){var s=q.shift();if(s[1].every(function(b){return goals[b];})){res=s[2];break;}
      for(var d in DIR){var dd=DIR[d],px=s[0]%Wd+dd[0],py=((s[0]/Wd)|0)+dd[1],n=py*Wd+px;if(walls[n])continue;var nb=s[1],i=nb.indexOf(n);
        if(i>=0){var m=(py+dd[1])*Wd+px+dd[0];if(walls[m]||nb.indexOf(m)>=0)continue;nb=nb.slice();nb[i]=m;}
        var k=key(n,nb);if(seen[k])continue;seen[k]=1;q.push([n,nb,s[2]+d]);}}
    if(res)for(var j=0;j<res.length;j++)move(res[j]);};
});}catch(e){ERR('bookcart',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,8);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}

/* 1. המוסך: קרוסלה מוזיקלית קטנה עם ארבעה סוסונים */
try{var RX=5.05,RZ=6.6,rg=grp(RX,0,RZ,0),rspin=0,rang=0,rvel=0,rLast=0,rhorse=[],rseq=0;
  cy(rg,.3,.06,M(0x6a3a1c,.6),0,.03,0);cy(rg,.04,.8,M(0xb8923a,.3,.8),0,.45,0);cy(rg,.28,.03,M(0xc8a050,.4,.4),0,.12,0);
  var rtop=cn(rg,.34,.16,M(0xc83a3a,.6),0,.93,0);cy(rg,.3,.025,M(0xf0e0b0,.6),0,.86,0);
  var rrot=new T.Group();rg.add(rrot);var RC=[0xf0f0f0,0xe8a040,0x7a4a22,0x60a0e0];
  for(var ri=0;ri<4;ri++){var ra=ri*PI/2,hh=new T.Group();hh.position.set(Math.cos(ra)*.2,.28,Math.sin(ra)*.2);hh.rotation.y=-ra;rrot.add(hh);
    cy(hh,.01,.55,M(0xb8923a,.3,.8),0,.15,0);var hm=M(RC[ri],.7);bx(hh,.14,.07,.05,hm,0,0,0);bx(hh,.07,.14,.045,hm,.09,.07,0);rhorse.push(hh);}
  A.push(function(t){if(!near(RX,RZ,7))return;var dt=Math.min(.1,t-rLast);rLast=t;rvel+=((rspin?2:0)-rvel)*Math.min(1,dt*2.5);rang+=rvel*dt;rrot.rotation.y=rang;rtop.rotation.y=rang;for(var i=0;i<4;i++)rhorse[i].position.y=.28+Math.sin(rang*3+i*PI/2)*.04;});
  var RN=[392,494,587,494,392,587,784,587];
  hit('h97_carousel',RX,.5,RZ,.5,function(){rspin=rspin?0:1;sfx('pick');if(rspin){var my=++rseq;for(var i=0;i<8;i++)(function(i){setTimeout(function(){if(rspin&&my===rseq)tone(RN[i],RN[i]*.99,.25,'sine',.035);},i*300);})(i);setTimeout(function(){if(my===rseq)rspin=0;},2600);}else rseq++;
    C.toast(rspin?['🎠 הקרוסלה הקטנה מסתובבת ומנגנת. ארבעת הסוסונים עולים ויורדים בלי להתעייף.','🎠 קרוסלת צעצוע התחילה לדהור במקום. הסוסים מבטיחים שלא יברחו.'][rnd(2)]:'🎠 הקרוסלה נעצרה לאט, והסוסים מסתובבים עוד קצת בראש.');});
  reg('garage_carousel','garage');}catch(e){ERR('carousel',e);}

/* 2. מבוא המגדל: דרקון צעצוע ירוק שנושף להבה בלחיצה */
try{var DX=1.7,DZ=-13.8,dg=grp(DX,0,DZ,-PI/2),dT0=-99,dfl=[],dhead;
  var dm=M(0x3a8a3a,.7),dm2=M(0x6ab060,.7),dwm=M(0xb04040,.7);
  bx(dg,.5,.04,.3,M(0x5a4028,.7),0,.02,0);
  sp(dg,.2,.1,.1,dm,0,.15,0);sp(dg,.1,.07,.07,dm,-.22,.12,0);sp(dg,.06,.04,.04,dm,-.32,.1,0);cn(dg,.03,.06,dm,-.37,.1,0,0,PI/2);
  sp(dg,.08,.08,.07,dm2,.14,.24,0);dhead=new T.Group();dhead.position.set(.24,.28,0);dg.add(dhead);sp(dhead,.07,.045,.045,dm,.0,0,0);sp(dhead,.012,.012,.012,M(0xffee40,.4),.04,.03,.03);sp(dhead,.012,.012,.012,M(0xffee40,.4),.04,.03,-.03);
  cn(dhead,.012,.04,dm2,-.01,.05,.02);cn(dhead,.012,.04,dm2,-.01,.05,-.02);
  for(var di=0;di<3;di++)cn(dg,.025,.06,dm2,-.06+di*.1,.27,0,0,0);
  var dw=bx(dg,.02,.14,.16,dwm,-.02,.28,.11);dw.rotation.x=-.5;var dw2=bx(dg,.02,.14,.16,dwm,-.02,.28,-.11);dw2.rotation.x=.5;
  bx(dg,.05,.08,.05,dm,.1,.04,.08);bx(dg,.05,.08,.05,dm,.1,.04,-.08);bx(dg,.05,.08,.05,dm,-.1,.04,.08);bx(dg,.05,.08,.05,dm,-.1,.04,-.08);
  for(var fi=0;fi<4;fi++){var fm=new T.MeshBasicMaterial({color:fi%2?0xffc030:0xff5a20});var fl=cn(dhead,.045-fi*.006,.12+fi*.01,fm,.14+fi*.06,0,0,0,-PI/2);fl.visible=false;dfl.push(fl);}
  A.push(function(t){if(!near(DX,DZ,7))return;var e=t-dT0,on=e>=0&&e<2.2;for(var i=0;i<4;i++){dfl[i].visible=on;if(on){dfl[i].scale.y=.1+.03*i+Math.sin(t*28+i)*.02;dfl[i].scale.x=dfl[i].scale.z=.04+Math.abs(Math.sin(t*22+i*2))*.02;}}dhead.rotation.z=on?.25:0;dw.rotation.x=-.5+(on?Math.sin(t*14)*.25:0);dw2.rotation.x=.5-(on?Math.sin(t*14)*.25:0);});
  hit('h97_dragon',DX,.2,DZ,.45,function(){dT0=NOW;sfx('pick');tone(180,90,.7,'sawtooth',.03);C.toast(['🐉 דרקון צעצוע ירוק נשף להבה קטנה וחמה. המבוא נעשה נעים יותר למשך שניה.','🐉 הדרקון התעורר, נחר ושרף מילה אחת באוויר: "חנוכה".'][rnd(2)]);});
  reg('tower_dragon','tower');}catch(e){ERR('dragon',e);}

/* 3. יציאת האדומים: צנצנת סוכריות, המכסה קופץ בלחיצה */
try{var JX=-6.1,JZ=1.7,jg=grp(JX,0,JZ,0),jT0=-99,jlid;
  bx(jg,.4,.04,.4,M(0x6a4a2c,.7),0,.02,0);
  var gm=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.1,transparent:true,opacity:.35});cy(jg,.13,.34,gm,0,.21,0);
  var JC=[0xe84a4a,0xf0c030,0x4ab0e8,0x58c858,0xe070c0,0xf08a30];for(var ji=0;ji<10;ji++){var jc=sp(jg,.04,.04,.04,M(JC[ji%6],.4),(Math.random()-.5)*.17,.07+(ji/10)*.2,(Math.random()-.5)*.17);}
  jlid=new T.Group();jlid.position.set(0,.39,0);jg.add(jlid);cy(jlid,.14,.03,M(0xd8b04a,.3,.7),0,0,0);sp(jlid,.03,.03,.03,M(0xd8b04a,.3,.7),0,.03,0);
  A.push(function(t){if(!near(JX,JZ,7))return;var e=t-jT0,u=e>=0&&e<1.2?Math.sin(e/1.2*PI):0;jlid.position.y=.39+u*.25;jlid.rotation.z=u*.5;jlid.position.x=u*.06;});
  hit('h97_candyjar',JX,.25,JZ,.45,function(){jT0=NOW;sfx('pick');tone(600,900,.12,'triangle',.04);C.toast(['🍬 צנצנת סוכריות ענקית. המכסה קפץ וחזר, והסוכריות נשארות לשנות הצבעים בעיניים.','🍬 מישהו כבר ספר את הסוכריות. יצא מספר מתוק מאוד, ולא מדויק.'][rnd(2)]);});
  reg('exitr_candyjar','exit_r');}catch(e){ERR('candyjar',e);}

/* 4. יציאת הכחולים: תיבת אוצר קטנה, המכסה נפתח ומגלה מטבע זהב נוצץ */
try{var SX=7.3,SZ=2.5,cg=grp(SX,0,SZ,PI),cT0=-99,ctop,cpearl;
  var cwm=M(0x7a4a22,.7),cbm=M(0xb8923a,.3,.8);
  bx(cg,.36,.14,.24,cwm,0,.07,0);bx(cg,.37,.03,.03,cbm,0,.1,.115);bx(cg,.04,.15,.25,cbm,-.12,.075,0);bx(cg,.04,.15,.25,cbm,.12,.075,0);
  ctop=new T.Group();ctop.position.set(0,.14,-.12);cg.add(ctop);bx(ctop,.36,.05,.24,cwm,0,.025,.12);bx(ctop,.04,.06,.25,cbm,-.12,.03,.12);bx(ctop,.04,.06,.25,cbm,.12,.03,.12);bx(ctop,.04,.05,.02,cbm,0,.0,.25);
  cpearl=new T.Group();cpearl.position.set(0,.15,0);cg.add(cpearl);cy(cpearl,.05,.012,M(0xffd040,.2,.9),0,0,0).rotation.x=PI/2-.3;
  A.push(function(t){if(!near(SX,SZ,7))return;var e=t-cT0,o=e>=0&&e<4?Math.min(1,Math.min(e/.5,(4-e)/.6)):0;ctop.rotation.x=-o*1.7;cpearl.position.y=.15+o*.12+Math.sin(t*3)*.01*o;cpearl.rotation.y=t*3;cpearl.scale.setScalar(1+o*.2);});
  hit('h97_chest',SX,.12,SZ,.4,function(){cT0=NOW;sfx('pick');tone(300,500,.3,'triangle',.03);setTimeout(function(){tone(1200,1800,.15,'sine',.03);},350);C.toast(['🪙 תיבת אוצר קטנה נפתחה בחריקה וחשפה מטבע זהב אחד. אחר כך היא נסגרה, ושום דבר לא קרה.','🪙 מישהו הסתיר כאן מטבע שוקולד. המכסה נפל חזרה לפני שהספקתם לבדוק.'][rnd(2)]);});
  reg('exitb_chest','exit_b');}catch(e){ERR('chest',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
