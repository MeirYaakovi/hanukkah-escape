/* wing_r108_ground: קומת הקרקע, ריצה 108. שני משחקי חדר (CASTLE.r108force, CASTLE.r108games[id]): ערימות הברגים (garage), חילוף הכוסות (pool_b) + מיקרופון בום (studio), קטלוג כרטיסיות (archive), שעון חול (tower), פעמון נחושת (exit_b), לוח כלים (garage). בלי אורות. */

addWing('r108_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r108_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r108gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r108_'+key]=room;C.feats.push('r108:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r108force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR108=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r108games=C.r108games||{};C.r108games[id]=f;reg('game_'+key,id);
}


/* ===== משחק 1: ערימות הברגים (garage). נים: שלוש ערימות, לוקחים כמה ברגים מערימה אחת, מי שלוקח את האחרון מנצח ===== */
try{variant('garage','screwnim',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔩 ערימות הברגים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','שלוש ערימות ברגים על הספסל. בתור שלכם לוחצים על בורג, והוא וכל מה שמימינו באותה ערימה נלקחים. אחר כך המכונאי לוקח בתורו. מי שלוקח את הבורג האחרון מנצח.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:22px;margin:2px 0;font-weight:bold',null,box);
  var wrap=el('div','display:flex;flex-direction:column;gap:6px;align-items:center;margin:8px 0;direction:ltr',null,box);
  var s,lock=0,rows=[];
  function xr(){return s[0]^s[1]^s[2];}
  function tot(){return s[0]+s[1]+s[2];}
  function opt(){var x=xr(),i;if(x){for(i=0;i<3;i++)if((s[i]^x)<s[i])return [i,s[i]-(s[i]^x)];}var m=0;for(i=1;i<3;i++)if(s[i]>s[m])m=i;return [m,1];}
  function paint(){for(var p=0;p<3;p++){var r=rows[p];for(var k=0;k<7;k++){r[k].style.visibility=k<s[p]?'visible':'hidden';}}}
  function fresh(){do{s=[2+rnd(5),2+rnd(5),2+rnd(5)];}while(!xr());lock=0;st.textContent='תורכם: לחצו על בורג';paint();}
  function mech(){if(g.won||g.dead)return;var m=opt();s[m[0]]-=m[1];paint();tone(180,120,.15,'sawtooth',.04);
    if(!tot()){st.textContent='המכונאי לקח את הבורג האחרון. מתחילים מחדש.';lock=1;g.later(fresh,1100);return;}
    lock=0;st.textContent='תורכם: לחצו על בורג';}
  function mine(p,k){if(lock||g.won||g.dead||k>=s[p])return;s[p]=k;paint();tone(500,700,.07,'triangle',.04);
    if(!tot()){st.textContent='🎉 לקחתם את הבורג האחרון!';sfx('ok');lock=1;g.later(function(){g.win('ניצחתם את המכונאי בערימות הברגים.');},500);return;}
    lock=1;st.textContent='המכונאי חושב...';g.later(mech,650);}
  for(var p=0;p<3;p++){var r=el('div','display:flex;gap:3px;direction:ltr;flex-wrap:nowrap',null,wrap);rows.push([]);
    for(var k=0;k<7;k++)(function(p,k){var b=el('button',BTN+'width:34px;min-width:0;height:48px;font-size:19px;overflow:hidden',"🔩",r);b.setAttribute('aria-label','ערימה '+(p+1)+' בורג '+(k+1));b.onclick=function(){mine(p,k);};rows[p].push(b);})(p,k);}
  var rb=el('button',BTN+'width:130px;height:48px;display:block;margin:6px auto 0','מחדש',box);rb.onclick=function(){if(!g.won)fresh();};
  fresh();
  g.solve=function(){var n=0;while(!g.won&&n++<40){lock=0;if(!xr()){for(var i=0;i<3;i++)if(s[i]){mine(i,s[i]-1);break;}}else{var m=opt();mine(m[0],s[m[0]]-m[1]);}
    if(g.won)break;if(tot()){var q=opt();s[q[0]]-=q[1];if(!tot()){fresh();}lock=0;}}};
});}catch(e){ERR('screwnim',e);}

/* ===== משחק 2: חילוף הכוסות (pool_b). שלוש כחולות ושלוש אדומות, מחליפים צדדים; זזים צעד או קופצים מעל כוס ===== */
try{variant('pool_b','cupswap',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🥤 חילוף הכוסות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','על הדלפק שבע עמדות. הכחולות זזות רק ימינה, האדומות רק שמאלה. כוס זזה צעד אחד לעמדה פנויה, או קופצת מעל כוס אחת. צריך להחליף בין הצדדים. אם נתקעתם, לוחצים "מחדש".',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var row=el('div','display:flex;gap:4px;justify-content:center;direction:ltr;margin:10px 0',null,box);
  var START='BBB.RRR',GOAL='RRR.BBB',s,moves=0,bs=[];
  function nxt(t){var out=[];for(var i=0;i<7;i++){var c=t[i];if(c==='.')continue;var d=c==='B'?1:-1;[1,2].forEach(function(k){var j=i+d*k;if(j<0||j>6||t[j]!=='.')return;if(k===2&&t[i+d]==='.')return;var a=t.split('');a[j]=c;a[i]='.';out.push([i,a.join('')]);});}return out;}
  function paint(){for(var i=0;i<7;i++){var c=s[i];bs[i].textContent=c==='B'?'🔵':c==='R'?'🔴':'';bs[i].style.background=c==='.'?'rgba(255,255,255,.04)':'rgba(255,255,255,.12)';}
    var mv=nxt(s).length;st.textContent=mv?'מהלכים: '+moves:'נתקעתם, אין מהלך. לחצו על "מחדש".';}
  function press(i){if(g.won||g.dead)return;var m=nxt(s).filter(function(a){return a[0]===i;})[0];if(!m){tone(200,150,.08,'sawtooth',.03);return;}s=m[1];moves++;tone(400+i*40,420+i*40,.07,'triangle',.04);paint();
    if(s===GOAL){st.textContent='🎉 הצדדים הוחלפו ב-'+moves+' מהלכים';sfx('ok');g.later(function(){g.win('החלפתם את הכוסות.');},500);}}
  for(var i=0;i<7;i++)(function(i){var b=el('button',BTN+'width:40px;min-width:0;height:56px;font-size:22px;overflow:hidden',null,row);bs.push(b);b.setAttribute('aria-label','עמדה '+(i+1));b.onclick=function(){press(i);};})(i);
  var rb=el('button',BTN+'width:130px;height:48px;display:block;margin:6px auto 0','מחדש',box);rb.onclick=function(){if(g.won)return;s=START;moves=0;paint();};
  s=START;paint();
  g.solve=function(){s=START;moves=0;var prev={},q=[START],seen={};seen[START]=1;while(q.length){var c=q.shift();if(c===GOAL)break;nxt(c).forEach(function(a){if(!seen[a[1]]){seen[a[1]]=1;prev[a[1]]=[c,a[0]];q.push(a[1]);}});}
    var path=[],c2=GOAL;while(c2!==START){path.unshift(prev[c2][1]);c2=prev[c2][0];}path.forEach(function(i){press(i);});};
});}catch(e){ERR('cupswap',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,10);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}
function clamp(v,a,b){return v<a?a:v>b?b:v;}

/* 1. חדר ההפקה: מיקרופון בום על חצובה, מתנדנד בלחיצה */
try{var MX=2.15,MZ=8.2,mg=grp(MX,0,MZ,0),marm,mT0=-99;
  for(var mi=0;mi<3;mi++){var ma=mi*PI*2/3+.5,leg=bx(mg,.025,.9,.025,M(0x1a1a1a,.5,.5),Math.sin(ma)*.14,.42,Math.cos(ma)*.14);leg.rotation.z=-Math.sin(ma)*.3;leg.rotation.x=Math.cos(ma)*.3;}
  cy(mg,.018,1.5,M(0x222222,.4,.6),0,1.2,0);bx(mg,.08,.06,.08,M(0x111111,.5),0,1.95,0);
  marm=new T.Group();marm.position.set(0,1.98,0);mg.add(marm);
  bx(marm,.025,.025,1.5,M(0x303030,.4,.6),0,0,-.35);
  var mic=sp(marm,.045,.045,.15,M(0x6a6a6a,1),0,0,-1.12);var mw=sp(marm,.055,.055,.18,M(0x4a4a4a,1),0,0,-1.12);mw.visible=false;mic.scale.set(.06,.06,.2);
  bx(marm,.06,.06,.12,M(0x111111,.5),0,0,.42);
  A.push(function(t){if(!near(MX,MZ,6))return;var e=t-mT0,a=.05*Math.sin(t*.5)+(e>=0&&e<3?Math.sin(e*5)*.45*Math.exp(-e*1.2):0);marm.rotation.y=-.7+a;marm.rotation.x=-.1+(e>=0&&e<3?Math.sin(e*3.5)*.06*Math.exp(-e):0);});
  hit('h108_boommic',MX,1.9,MZ,.7,function(){mT0=NOW;sfx('pick');tone(100,60,.3,'sine',.05);C.toast(['🎙️ מיקרופון בום מעל הראש. הסאונדמן אומר שהוא שומע בדיוק את מה שהוא לא רוצה לשמוע: אתכם נושמים.','🎙️ הבום התנדנד. "קאט!" צעק מישהו, ואף אחד לא ענה.'][rnd(2)]);});
  reg('studio_boommic','studio');}catch(e){ERR('boommic',e);}

/* 2. הארכיון: ארון כרטיסיות עם מגירה שנשלפת */
try{var CX=-6.8,CZ=10.25,cg=grp(CX,0,CZ,PI),cdr=[],cT0=-99,cK=0;
  bx(cg,1.0,1.05,.4,M(0x6a4422,.7),0,.525,0);bx(cg,1.06,.05,.44,M(0x7a5230,.6),0,1.07,0);
  for(var cr=0;cr<4;cr++)for(var cc=0;cc<3;cc++){var dr=new T.Group();dr.position.set(-.31+cc*.31,.15+cr*.25,.2);cg.add(dr);bx(dr,.28,.21,.03,M(0x8a5e34,.6),0,0,0);bx(dr,.07,.025,.02,M(0xb8923a,.3,.8),0,.02,.025);bx(dr,.1,.045,.01,M(0xefe4c8,.9),0,-.03,.018);cdr.push(dr);}
  A.push(function(t){if(!near(CX,CZ,6))return;var e=t-cT0;for(var i=0;i<12;i++){var o=0;if(i===cK&&e>=0&&e<2.4)o=.17*Math.sin(clamp(e/2.4,0,1)*PI)**.5;cdr[i].position.z=.2+o;}});
  hit('h108_cardcat',CX,.7,CZ-.2,.6,function(){cK=rnd(12);cT0=NOW;sfx('pick');tone(150,220,.25,'sawtooth',.02);C.toast(['🗂️ ארון כרטיסיות ישן. המגירה שנפתחה מלאה כרטיסים בכתב יד, ואף אחד מהם לא מכיל את התשובה. ניסיתם.','🗂️ המגירה חרקה החוצה והפנימה. כרטיס אחד נפל: "ספר שלא הוחזר מ-1987".'][rnd(2)]);});
  reg('archive_cardcat','archive');}catch(e){ERR('cardcat',e);}

/* 3. המוסך: לוח כלים עם כלים מתנדנדים */
try{var PX=4.85,PZ=9.55,pg=grp(PX,1.7,PZ,PI/2),ptools=[],pT0=-99;
  var ptex=C.canvasTex(256,128,function(c,w,h){c.fillStyle='#7a6a4a';c.fillRect(0,0,w,h);c.fillStyle='#4a3e28';for(var x=8;x<w;x+=16)for(var y=8;y<h;y+=16){c.beginPath();c.arc(x,y,2,0,7);c.fill();}});
  var pb=new T.Mesh(new T.PlaneGeometry(1.2,.6),new T.MeshStandardMaterial({map:ptex,roughness:.9}));pb.position.set(0,0,.02);pg.add(pb);bx(pg,1.24,.04,.04,M(0x4a3a20,.8),0,.32,.03);bx(pg,1.24,.04,.04,M(0x4a3a20,.8),0,-.32,.03);
  var tl=[[-.42,0,'wrench'],[-.12,0,'hammer'],[.18,0,'saw'],[.46,0,'pliers']];
  tl.forEach(function(d,i){var tg=new T.Group();tg.position.set(d[0],.26,.06);pg.add(tg);var st2=M(0x8a8f96,.35,.8),rd=M(0xb02a20,.6);
    if(d[2]==='wrench'){bx(tg,.045,.38,.015,st2,0,-.19,0);cy(tg,.05,.015,st2,0,-.4,0).rotation.x=PI/2;}
    else if(d[2]==='hammer'){bx(tg,.03,.34,.03,M(0x8a5a2a,.7),0,-.17,0);bx(tg,.17,.06,.04,st2,0,-.04,0);}
    else if(d[2]==='saw'){bx(tg,.12,.38,.01,st2,0,-.2,0);bx(tg,.04,.1,.03,M(0x6a3a1a,.7),0,-.04,0);}
    else {bx(tg,.025,.3,.02,rd,-.02,-.15,0);bx(tg,.025,.3,.02,rd,.02,-.15,0);}
    ptools.push(tg);});
  A.push(function(t){if(!near(PX,PZ,6))return;var e=t-pT0;for(var i=0;i<ptools.length;i++){ptools[i].rotation.z=(e>=0&&e<3.5)?Math.sin(e*(5+i*.7)+i)*.5*Math.exp(-e*1.1):0;}});
  hit('h108_pegboard',PX+.1,1.7,PZ,.7,function(){pT0=NOW;sfx('pick');tone(900,500,.15,'square',.03);C.toast(['🔧 לוח כלים עם צללית לכל כלי. כל הכלים במקום, חוץ מהמפתח האנגלי שמישהו שאל ב-2019.','🔧 נגעתם בלוח וכל הכלים התנדנדו ביחד. נשמע כמו תזמורת שלא הצליחה להסכים על קצב.'][rnd(2)]);});
  reg('garage_pegboard','garage');}catch(e){ERR('pegboard',e);}

/* 4. מבוא המגדל: שעון חול ענק על כן, מתהפך בלחיצה */
try{var HX=-3.45,HZ=-9.0,hg=grp(HX,1.12,HZ,0),hin,hT0=-99,hflips=0,hsandT,hsandB,hstream;
  hg.scale.set(.6,.6,.6);bx(hg,.6,.05,.5,M(0x3a2814,.7),.1,.025,0);
  hin=new T.Group();hin.position.set(.1,.5,0);hg.add(hin);
  cy(hin,.19,.04,M(0x5a3a1a,.6),0,-.4,0);cy(hin,.19,.04,M(0x5a3a1a,.6),0,.4,0);
  for(var hp=0;hp<3;hp++){var ha=hp*PI*2/3;cy(hin,.012,.8,M(0x5a3a1a,.6),Math.sin(ha)*.15,0,Math.cos(ha)*.15);}
  var gm2=new T.MeshStandardMaterial({color:0xcfe8f0,transparent:true,opacity:.28,roughness:.1});
  var gt=new T.Mesh(UCONE,gm2);gt.scale.set(.14,.36,.14);gt.position.set(0,.2,0);hin.add(gt);var gb=new T.Mesh(UCONE,gm2);gb.scale.set(.14,.36,.14);gb.position.set(0,-.2,0);gb.rotation.x=PI;hin.add(gb);
  var sm=M(0xe0b860,1);hsandT=cn(hin,.12,.3,sm,0,.22,0);hsandB=cn(hin,.125,.01,sm,0,-.38,0);hstream=cy(hin,.006,.36,sm,0,0,0);
  var hlast=0;
  A.push(function(t){if(!near(HX,HZ,6))return;var e=t-hT0,rot=hflips*PI;if(e>=0&&e<.9)rot=(hflips-1)*PI+(1-Math.pow(1-e/.9,3))*PI;hin.rotation.z=rot;
    var lv=1;if(hT0>-90&&e>=.9)lv=clamp(1-(e-.9)/9,0,1);hsandT.scale.set(.12*Math.max(.05,lv),.3*Math.max(.02,lv),.12*Math.max(.05,lv));hsandT.position.y=.07+.15*lv+.0;hsandT.visible=lv>.02;
    var fl=1-lv;hsandB.scale.set(.125,.02+.2*fl,.125);hsandB.position.y=-.38+(.02+.2*fl)*.5;hstream.visible=lv>.02&&lv<1;});
  hit('h108_hourglass',HX+.1,1.45,HZ,.45,function(){hflips++;hT0=NOW;sfx('pick');tone(700,300,.4,'sine',.03);C.toast(['⏳ שעון חול ענק. התהפך, וכל החול התחיל מחדש. הזמן הוא בכלל לא הבעיה שלכם, החידות כן.','⏳ הפכתם את השעון. הגרגרים נופלים לאט, והם לא ממהרים בשבילכם.'][rnd(2)]);});
  reg('tower_hourglass','tower');}catch(e){ERR('hourglass',e);}

/* 5. יציאת הכחולים: פעמון נחושת על זרוע קיר, מצלצל בחבל */
try{var LX=6.2,LZ=3.05,lg=grp(LX,0,LZ,PI),lb,lT0=-99;
  bx(lg,.14,.3,.03,M(0x2a2a2a,.5,.6),0,2.1,.02);bx(lg,.05,.05,.55,M(0x2a2a2a,.5,.6),0,2.12,.3);
  lb=new T.Group();lb.position.set(0,2.1,.52);lg.add(lb);
  var cu=M(0xb87333,.35,.85);cn(lb,.15,.28,cu,0,-.15,0);cy(lb,.16,.03,cu,0,-.3,0);sp(lb,.03,.03,.03,M(0x5a3a1a,.5,.5),0,-.32,0);
  cy(lb,.008,.7,M(0xd8c8a0,.9),0,-.65,0);sp(lb,.03,.03,.03,M(0xb02a20,.7),0,-1.0,0);
  A.push(function(t){if(!near(LX,LZ,6))return;var e=t-lT0;lb.rotation.z=(e>=0&&e<4)?Math.sin(e*7)*.5*Math.exp(-e*1.1):0;});
  hit('h108_bell',LX,1.6,LZ-.5,.6,function(){lT0=NOW;sfx('pick');tone(880,860,1.2,'sine',.07);tone(1320,1300,.8,'sine',.03);C.toast(['🔔 פעמון נחושת על זרוע בקיר. מי ששומע אותו יודע שמישהו כבר בדרך החוצה, בדרך כלל זה מישהו אחר.','🔔 דינג דונג! הפעמון נשמע עד הגינה, ואיש לא הגיע. זה בטח נורמלי.'][rnd(2)]);});
  reg('exitb_bell','exit_b');}catch(e){ERR('bell',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
