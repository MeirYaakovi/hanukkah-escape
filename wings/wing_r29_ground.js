/* wing_r29_ground (ריצה 29): קומת הקרקע. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r29force כופה): "נונוגרם הנרות" (tower) ו"הסעת המוסך" (garage)
   + מכונת פופקורן (studio), בלונים (exit_r), חמסה (tower), בית קלפים (hall), צמיג מתגלגל (garage), סרטן (pool_r). בלי אורות, גאומטריות משותפות. */
addWing('r29_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r29_ground '+n+': '+(e&&e.stack?e.stack:e));}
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
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r29_'+key]=room;C.feats.push('r29:ground-'+key);}
var R={};['hall','studio','garage','tower','pool_r','exit_r'].forEach(function(i){try{R[i]=C.ridx(i);}catch(e){}});
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r29force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR29=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: נונוגרם הנרות (מבוא המגדל). רשת 5x5, המספרים מראים כמה נרות רצופים בכל שורה ועמודה. לוחצים כדי להדליק/לכבות ===== */
try{variant('tower','nonogram',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕯️ נונוגרם הנרות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','המספרים ליד כל שורה ועמודה אומרים כמה נרות דולקים ברצף, לפי הסדר. הדליקו את הנרות הנכונים בלוח (לחיצה מדליקה ומכבה).',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var N=5,sec=[],on=[],i,j;
  for(i=0;i<N;i++){sec[i]=[];on[i]=[];for(j=0;j<N;j++){sec[i][j]=Math.random()<.55?1:0;on[i][j]=0;}}
  function runs(a){var r=[],c=0;a.forEach(function(v){if(v)c++;else if(c){r.push(c);c=0;}});if(c)r.push(c);return r.length?r:[0];}
  function col(m,j2){return m.map(function(r){return r[j2];});}
  var wrap=el('div','display:grid;grid-template-columns:70px repeat(5,48px);gap:4px;justify-content:center;direction:ltr;align-items:center',null,box),cells=[];
  el('div','',null,wrap);
  for(j=0;j<N;j++)el('div','text-align:center;font-size:14px;line-height:1.1;color:#ffd966;white-space:pre',runs(col(sec,j)).join('\n'),wrap);
  for(i=0;i<N;i++){el('div','text-align:right;font-size:14px;color:#ffd966;padding-right:4px',runs(sec[i]).join(' '),wrap);cells[i]=[];
    for(j=0;j<N;j++)(function(a,b){var c=el('button',BTN+'font-size:22px',null,wrap);cells[a][b]=c;c.setAttribute('aria-label','נר '+(a+1)+','+(b+1));
      c.onclick=function(){if(g.won||g.dead)return;on[a][b]=on[a][b]?0:1;sfx('pick');paint();check();};})(i,j);}
  function paint(){for(var a=0;a<N;a++)for(var b=0;b<N;b++){cells[a][b].textContent=on[a][b]?'🕯️':'';cells[a][b].style.background=on[a][b]?'rgba(255,200,80,.35)':'rgba(255,255,255,.1)';}}
  function ok(){for(var a=0;a<N;a++){if(runs(on[a]).join()!==runs(sec[a]).join())return false;if(runs(col(on,a)).join()!==runs(col(sec,a)).join())return false;}return true;}
  function check(){if(!ok()){st.textContent='';return;}g.won=true;st.textContent='🎉 כל הנרות במקומם!';sfx('ok');g.later(function(){g.dead=true;done('הדלקתם את הנרות הנכונים בנונוגרם של המגדל.');},350);}
  paint();st.textContent='מדליקים לפי המספרים';
  g.solve=function(){for(var a=0;a<N;a++)for(var b=0;b<N;b++)on[a][b]=sec[a][b];paint();check();};
});}catch(e){ERR('nonogram',e);}

/* ===== משחק 2: הסעת המוסך (מוסך). גרר מושך ברכב אחד בכל פעם מעבר לגשר. החתול אוכל את העכבר והעכבר אוכל את הגבינה כשנשארים לבד ===== */
try{variant('garage','crossing',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🚛 הסעת המוסך',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הגרר מוביל רק דבר אחד בכל פעם מהגדה השמאלית לימנית. אם נשארים לבד בגדה: החתול ועכבר, או העכבר והגבינה, זה נגמר רע. לחצו על פריט בצד של הגרר כדי להעמיס, ואז "סעו".',box);
  var st=el('div','text-align:center;font-size:16px;min-height:44px;margin-bottom:6px;line-height:1.4',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box);
  var banks=[el('div','flex:1;min-height:150px;border-radius:12px;background:rgba(80,140,255,.15);border:2px solid rgba(255,255,255,.2);padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center',null,row),
             el('div','flex:1;min-height:150px;border-radius:12px;background:rgba(80,220,120,.15);border:2px solid rgba(255,255,255,.2);padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center',null,row)];
  var go=el('button',BTN+'display:block;margin:10px auto 0;padding:0 26px;font-size:18px','🚛 סעו',box);
  var NM=['🐈 חתול','🐭 עכבר','🧀 גבינה'],side,truck,load,moves;
  function reset(){side=[0,0,0];truck=0;load=-1;moves=0;paint();}
  function paint(){banks.forEach(function(b){b.textContent='';});
    el('div','font-size:13px;opacity:.8',truck?'':'🚛 הגרר כאן',banks[0]);el('div','font-size:13px;opacity:.8',truck?'🚛 הגרר כאן':'',banks[1]);
    for(var i=0;i<3;i++)if(load!==i)mk(i);
    if(load>=0){var l=el('button',BTN+'padding:0 10px;font-size:14px;width:100%;border-color:#ffd966','🚛 על הגרר: '+NM[load]+' (להורדה)',banks[truck]);l.onclick=function(){if(g.won||g.dead)return;load=-1;sfx('pick');paint();};}}
  function mk(i){var b=el('button',BTN+'padding:0 10px;font-size:16px;width:100%',NM[i],banks[side[i]]);b.setAttribute('aria-label',NM[i]);
    b.onclick=function(){if(g.won||g.dead||side[i]!==truck)return;load=i;sfx('pick');paint();};}
  function bad(){var s=[[],[]];for(var i=0;i<3;i++)s[side[i]].push(i);var o=s[truck?0:1];
    return (o.indexOf(0)>=0&&o.indexOf(1)>=0)||(o.indexOf(1)>=0&&o.indexOf(2)>=0);}
  function drive(){if(g.won||g.dead)return;
    if(load>=0)side[load]=truck?0:1;truck=truck?0:1;load=-1;moves++;tone(150,250,.2,'sawtooth',.04);
    if(bad()){sfx('bad');st.textContent='😱 נשאר לבד בגדה ונגמר רע. מתחילים מחדש';g.later(function(){reset();st.textContent='';},1300);paint();return;}
    paint();if(side[0]===1&&side[1]===1&&side[2]===1){g.won=true;st.textContent='🎉 כולם עברו בשלום ב-'+moves+' נסיעות!';sfx('ok');g.later(function(){g.dead=true;done('הסעתם את כולם בשלום מעל הגשר.');},350);}
    else st.textContent='נסיעות: '+moves;}
  go.onclick=drive;reset();st.textContent='טוענים פריט אחד ונוסעים';
  g.solve=function(){function tk(i){if(i>=0){load=i;side[i]=truck;}drive();}reset();tk(1);tk(-1);tk(0);tk(1);tk(2);tk(-1);tk(1);};
});}catch(e){ERR('crossing',e);}

/* 1. חדר ההפקה: מכונת פופקורן, לחיצה = גרעינים קופצים בתוך הזכוכית ויוצאים פירורים */
try{var pg=grp(-3.0,0,8.6,PI/2),pop=0,kn=[],cm=M(0xfff2c8,.9),pkc=M(0xd8a020,.9);
  bx(pg,.6,.9,.5,M(0xb02a2a,.5,.1),0,.45,0);bx(pg,.64,.06,.54,M(0xd8b030,.4,.5),0,.93,0);
  bx(pg,.5,.45,.42,new T.MeshStandardMaterial({color:0xcfeaf5,roughness:.1,transparent:true,opacity:.3}),0,1.2,0);
  bx(pg,.56,.06,.46,M(0xd8b030,.4,.5),0,1.45,0);bx(pg,.4,.12,.03,M(0xfff0b0,.6),0,.7,.26);
  for(var q=0;q<7;q++){var kk=sp(pg,.05,.05,.05,q%3?cm:pkc,-.15+(q%4)*.1,1.03,-.1+(q%2)*.15);kk.userData.p=q*1.3;kn.push(kk);}
  A.push(function(t){for(var i=0;i<kn.length;i++){var k=kn[i],ph=k.userData.p;
    if(pop>0)k.position.y=1.03+Math.abs(Math.sin(t*9+ph))*.3;else k.position.y=1.03+Math.sin(t*1.2+ph)*.004;}
    if(pop>0)pop-=.016;});
  hit('r29_popcorn',-3.0,.9,8.6,.7,function(){pop=2;sfx('pick');for(var i=0;i<4;i++)(function(n){setTimeout(function(){tone(900+n*120,500,.05,'square',.05);},n*160);})(i);C.toast(['🍿 פופ פופ פופ! ההפקה מפעילה מכונת פופקורן. הבמאי כבר אוכל את התקציב.','🍿 גרעין אחד נשאר בלי להתפוצץ. הוא מחכה לתפקיד גדול יותר.'][rnd(2)]);});
  reg('studio_popcorn','studio');}catch(e){ERR('popcorn',e);}

/* 2. יציאה אדומה: צרור בלונים צפים, לחיצה = אחד מהם מתפוצץ ובלון חדש מתנפח */
try{var bg=grp(-5.2,0,2.8,PI/2),bls=[],bcol=[0xe53935,0xfdd835,0x1e88e5,0x43a047,0xab47bc];
  cy(bg,.12,.06,M(0x555555,.6,.4),0,.03,0);
  for(var b2=0;b2<5;b2++){(function(n){var o=new T.Group();o.position.set((n-2)*.12,.06,0);bg.add(o);
    var s=bx(o,.006,.55+n*.05,.006,M(0xeeeeee,.8),0,(.55+n*.05)/2,0);var bl=sp(o,.14,.18,.14,M(bcol[n],.3),0,.72+n*.05,0);o.userData={bl:bl,s:s,n:n,pop:0};bls.push(o);})(b2);}
  A.push(function(t){for(var i=0;i<5;i++){var o=bls[i];o.rotation.z=Math.sin(t*.9+i)*.09*(1+i*.1);o.rotation.x=Math.cos(t*.7+i*2)*.06;
    if(o.userData.pop>0){o.userData.pop-=.016;o.userData.bl.visible=o.userData.pop<=0?true:false;if(o.userData.pop<=0){o.userData.bl.scale.set(.14,.18,.14);}}}});
  hit('r29_balloons',-5.2,.9,2.8,.55,function(){var o=bls[rnd(5)];if(o.userData.pop>0)return;o.userData.pop=1.2;o.userData.bl.visible=false;sfx('pick');tone(1200,200,.08,'square',.1);C.toast(['🎈 פופ! בלון התפוצץ והשאר צוחקים. מי הביא סיכה לחדר היציאה?','🎈 צרור הבלונים מנסה להוציא את המשקולת מהחדר. בינתיים היא מנצחת.'][rnd(2)]);});
  reg('exit_r_balloons','exit_r');}catch(e){ERR('balloons',e);}

/* 3. מבוא המגדל: חמסה על הקיר עם עין שמצמצת מדי פעם, לחיצה = קריצה */
try{var hg=grp(-2.4,0,-4.9,PI),lid,wink=0,blue=M(0x2a7fc8,.4,.2);
  bx(hg,.5,.55,.04,M(0xc9a227,.4,.6),0,1.7,0);
  [-.18,-.06,.06,.18].forEach(function(x,i){bx(hg,.1,.32+(i%3===1?.06:0),.04,M(0xc9a227,.4,.6),x,2.1+(i%3===1?.03:0),0);});
  bx(hg,.12,.28,.04,M(0xc9a227,.4,.6),-.3,1.72,0).rotation.z=.4;bx(hg,.12,.28,.04,M(0xc9a227,.4,.6),.3,1.72,0).rotation.z=-.4;
  sp(hg,.17,.1,.02,M(0xffffff,.5),0,1.75,.03);sp(hg,.06,.06,.02,blue,0,1.75,.05);sp(hg,.025,.025,.02,M(0x000000,.5),0,1.75,.06);
  lid=bx(hg,.36,.2,.02,M(0xc9a227,.4,.6),0,1.85,.07);lid.scale.y=.001;
  A.push(function(t){var ph=t%4,w=0;if(wink>0){wink-=.02;w=Math.sin(Math.min(1,wink)*PI);}else if(ph<.15)w=Math.sin(ph/.15*PI);lid.scale.y=Math.max(.001,w*.2);lid.position.y=1.85-w*.1;});
  hit('r29_hamsa',-2.4,1.8,-4.95,.7,function(){wink=1.2;sfx('pick');tone(600,900,.1,'sine',.05);C.toast(['🧿 החמסה קרצה לכם. "לא להיבהל, העין הרעה הלכה לארכיון".','🧿 עין החמסה עוקבת אחריכם. היא בטוח חושדת במתייוון.'][rnd(2)]);});
  reg('tower_hamsa','tower');}catch(e){ERR('hamsa',e);}

/* 4. סלון: שולחן קטן עם בית קלפים, לחיצה = הבית קורס ונבנה מחדש */
try{var dg=grp(-1.4,0,2.2,0),dj=0;dg.scale.set(.75,.75,.75);var dj0=0,cds=[],cm2=M(0xf5f0e0,.6),cr2=M(0xb52a2a,.6),wd2=M(0x5a3a22,.8);
  cy(dg,.05,.55,wd2,0,.275,0);cy(dg,.3,.04,wd2,0,.02,0);cy(dg,.26,.04,wd2,0,.57,0);
  var spec=[[-.1,-.04,-.28],[-.1,.04,.28],[.1,-.04,-.28],[.1,.04,.28],[0,-.04,-.28],[0,.04,.28]];
  spec.forEach(function(c,i){var lv=i>3?1:0,k=bx(dg,.09,.13,.004,i%2?cr2:cm2,c[0]+c[1],.595+.065+lv*.125,0);k.rotation.z=c[2];
    k.userData={bx:c[0]+c[1],by:k.position.y,rz:c[2],fx:(Math.random()-.5)*.5,fz:(Math.random()-.5)*.4,fr:Math.random()*3};cds.push(k);});
  var tp=bx(dg,.2,.004,.09,cm2,0,.595+.13+.125*.5+.07,0);cds.push(tp);tp.userData={bx:0,by:tp.position.y,rz:0,fx:.1,fz:.1,fr:1,flat:1};
  A.push(function(t){if(dj>0){dj-=.01;var f=dj>2.5?(3-dj)/.5:dj>.8?1:dj/.8;f=Math.max(0,Math.min(1,f));
    for(var i=0;i<cds.length;i++){var k=cds[i],u=k.userData;k.position.x=u.bx+(u.fx-u.bx)*f;k.position.y=u.by+(.6-u.by)*f;k.position.z=u.fz*f;
      k.rotation.x=f*PI/2;k.rotation.z=u.rz*(1-f)+u.fr*f*.5;}
    if(dj<=0){for(var j=0;j<cds.length;j++){var q=cds[j],w=q.userData;q.position.set(w.bx,w.by,0);q.rotation.set(0,0,w.rz);}}}});
  hit('r29_cardhouse',-1.4,.55,2.2,.4,function(){if(dj>0)return;dj=3;sfx('pick');tone(400,120,.5,'triangle',.05);C.toast(['🃏 בית הקלפים קרס בפיל אחד. מישהו נשף, מישהו אחר חייך בתמימות.','🃏 קומה שלישית כמעט הושלמה. ואז הגיע הסלון עם הנשימות שלו.'][rnd(2)]);});
  reg('hall_cardhouse','hall');}catch(e){ERR('cardhouse',e);}

/* 5. מוסך: ערימת צמיגים וצמיג שמתגלגל במעגל לאחר לחיצה */
try{var tr=grp(10.2,0,7.2,0),rt,rl=0,TG=new T.TorusGeometry(.28,.11,8,16),tm=M(0x1a1a1a,.9);
  [.11,.33].forEach(function(y){var o=new T.Mesh(TG,tm);o.rotation.x=PI/2;o.position.set(0,y,0);tr.add(o);});
  rt=new T.Group();rt.position.set(0,.39,-.0);tr.add(rt);var tw=new T.Mesh(TG,tm);tw.rotation.y=0;rt.add(tw);var hubm=cy(rt,.1,.02,M(0xaaaaaa,.4,.7),0,0,.0);hubm.rotation.x=PI/2;
  rt.visible=false;
  A.push(function(t){if(rl>0){rl-=.008;var p=1-rl,a=p*PI*2;rt.visible=true;rt.position.set(Math.sin(a)*.7,.39,.7-Math.cos(a)*.7-.7+.7);rt.rotation.y=-a;tw.rotation.z=-a*2.5;if(rl<=0){rt.visible=false;}}});
  hit('r29_tire',10.2,.4,7.2,.7,function(){if(rl>0)return;rl=1;sfx('pick');tone(150,100,.4,'sawtooth',.04);C.toast(['🛞 הצמיג העליון התגלגל לסיבוב ניסיון ונחת בחזרה. אף אחד לא זז.','🛞 במוסך אומרים: "הצמיג הזה ברח כבר שלוש פעמים".'][rnd(2)]);});
  reg('garage_tire','garage');}catch(e){ERR('tire',e);}

/* 6. מרפסת בריכה אדומה: סרטן קטן שהולך הצידה על שפת הבריכה, לחיצה = מרים טפרים */
try{var cg=grp(-8.6,.0,-8.7,0),cb=new T.Group(),cl1,cl2,legs=[],snap=0,cr=M(0xe0503a,.6);
  cg.add(cb);sp(cb,.14,.06,.1,cr,0,.08,0);sp(cb,.02,.02,.02,M(0x111111,.4),-.05,.15,.08);sp(cb,.02,.02,.02,M(0x111111,.4),.05,.15,.08);
  cl1=new T.Group();cl1.position.set(-.16,.1,.08);cb.add(cl1);sp(cl1,.06,.04,.04,cr,0,.04,0);
  cl2=new T.Group();cl2.position.set(.16,.1,.08);cb.add(cl2);sp(cl2,.06,.04,.04,cr,0,.04,0);
  for(var s=0;s<6;s++){var lg=bx(cb,.14,.012,.012,cr,(s<3?-1:1)*.17,.05,-.05+(s%3)*.05);lg.rotation.z=(s<3?1:-1)*.5;legs.push(lg);}
  A.push(function(t){var w=Math.sin(t*.4),dx=Math.cos(t*.4);if(snap>0){snap-=.02;cl1.rotation.z=.8+Math.sin(t*20)*.3;cl2.rotation.z=-.8-Math.sin(t*20)*.3;}else{cl1.rotation.z=.2;cl2.rotation.z=-.2;cb.position.x=w*.6;
    for(var i=0;i<6;i++)legs[i].rotation.y=Math.sin(t*10*(dx>0?1:-1)+i)*.3;}});
  hit('r29_crab',-8.6,.2,-8.7,.8,function(){snap=1.3;sfx('pick');tone(1500,1500,.03,'square',.08);setTimeout(function(){tone(1500,1500,.03,'square',.08);},120);C.toast(['🦀 סרטן מצווה: "נא להתרחק מהשפה!" ואז הולך הצידה בביישנות.','🦀 קליק קליק! הסרטן טוען שהוא בדק את הבריכה ומצא שהמים רטובים.'][rnd(2)]);});
  reg('pool_r_crab','pool_r');}catch(e){ERR('crab',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
