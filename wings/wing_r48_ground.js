/* wing_r48_ground: קומת הקרקע. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r48force כופה, CASTLE.r48games[id] לבדיקות):
   "מסדר המזוודות" (exit_b), "מדחום הבריכה" (pool_b) + ציץ (hall), מנורת טבעת (studio), מדוזה (pool_b), מגפון (exit_b). */
addWing('r48_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r48_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.r48=1;scene.add(o);return o;}

/* מציאת מקום פנוי: מודדים פעם אחת תיבות של חפצים קיימים ובוחרים את הנקודה הפנויה הקרובה ביותר למועדפת */
var BOXES=null;
function collect(){BOXES=[];try{scene.updateMatrixWorld(true);scene.traverse(function(o){if(!o.isMesh||o.userData.r48)return;var b=new T.Box3().setFromObject(o),sx=b.max.x-b.min.x,sz=b.max.z-b.min.z;
  if(sx>7||sz>7||b.max.y<.12||b.min.y>3.2||(b.max.y-b.min.y)<.06&&b.max.y<.4)return;BOXES.push(b);});}catch(e){ERR('collect',e);}}
function roomOf(id){var rs=C.ROOMS||window.ROOMS||[],i;for(i=0;i<rs.length;i++)if(rs[i].id===id)return rs[i];return null;}
function place(id,px,pz,r,h){try{if(!BOXES)collect();var rm=roomOf(id),b=rm&&rm.b,best=null,bd=1e9,x,z;if(!b)return [px,pz];
  for(x=b[0]+.7;x<=b[1]-.7;x+=.25)for(z=b[2]+.7;z<=b[3]-.7;z+=.25){
    var sp=rm.spawn;if(Math.abs(x-sp[0])<1.8&&Math.abs(z-sp[1])<1.8)continue;
    var ok=true,i;for(i=0;i<BOXES.length;i++){var q=BOXES[i];if(x+r>q.min.x-.15&&x-r<q.max.x+.15&&z+r>q.min.z-.15&&z-r<q.max.z+.15&&q.max.y>.15&&q.min.y<h){ok=false;break;}}
    if(!ok)continue;var d=(x-px)*(x-px)+(z-pz)*(z-pz);if(d<bd){bd=d;best=[x,z];}}
  return best||[px,pz];}catch(e){ERR('place',e);return [px,pz];}}
var PH=place('hall',3.0,-3.0,.4,1.8),PS=place('studio',-3.0,9.9,.4,1.6),PD=place('pool_b',10.3,-12.9,.4,.8),PG=place('exit_b',9.9,-2.4,.4,1.6);
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r48_'+key]=room;C.feats.push('r48:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r48force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR33=true;f.isR36=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r48games=C.r48games||{};C.r48games[id]=f;reg('game_'+key,id);
}



/* ===== משחק 1: מסדר המזוודות (יציאת כחולים). החלפת שכנות עד שהמשקלים עולים משמאל לימין ===== */
try{variant('exit_b','suitcases',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🧳 מסדר המזוודות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','סדרו את המזוודות לפי משקל, מהקלה בצד שמאל לכבדה בצד ימין. לחצו על מזוודה ואז על מזוודה סמוכה כדי להחליף ביניהן.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr',null,box),W=[1,2,3,4,5],bs=[],sel=-1,moves=0,i;
  do{W.sort(function(){return Math.random()-.5;});}while(W.every(function(v,k){return v===k+1;}));
  function draw(){bs.forEach(function(b,k){b.textContent='🧳'+W[k]+'ק"ג';b.style.background=k===sel?'rgba(255,210,90,.4)':'rgba(255,255,255,.1)';});st.textContent='החלפות: '+moves;}
  function swap(a,b){var t=W[a];W[a]=W[b];W[b]=t;moves++;}
  function sorted(){return W.every(function(v,k){return v===k+1;});}
  function tap(k){if(g.won||g.dead)return;
    if(sel<0){sel=k;tone(400,400,.05,'triangle',.04);}
    else if(sel===k){sel=-1;}
    else if(Math.abs(sel-k)===1){swap(sel,k);sel=-1;tone(500,600,.08,'triangle',.05);}
    else{sel=k;sfx('bad');}
    draw();
    if(sorted()){g.won=true;st.textContent='🎉 המזוודות מסודרות אחרי '+moves+' החלפות';sfx('ok');g.later(function(){g.dead=true;done('סידרתם את המזוודות לפי משקל.');},500);}}
  for(i=0;i<5;i++)(function(k){var b=el('button',BTN+'width:58px;height:78px;font-size:15px;line-height:1.2;padding:2px',null,row);bs.push(b);b.setAttribute('aria-label','מזוודה '+(k+1));b.onclick=function(){tap(k);};})(i);
  draw();
  g.solve=function(){var k,j;for(k=0;k<5;k++)for(j=0;j<4;j++)if(W[j]>W[j+1]){sel=-1;tap(j);tap(j+1);}};
});}catch(e){ERR('suitcases',e);}

/* ===== משחק 2: מדחום הבריכה (יציאה מ-pool_b). שלושה כפתורי חימום וקירור, להגיע בדיוק לטמפרטורת היעד ===== */
try{variant('pool_b','thermo',function(box,done,g){
  var OPS=[5,3,-4],cur=0,tgt=0,moves=0,k,p;
  p=0;for(k=0;k<4+rnd(3);k++){var o=OPS[rnd(3)];if(p+o>=0&&p+o<=20)p+=o;}
  tgt=p;if(tgt===0)tgt=8;
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🌡️ מדחום הבריכה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','המים קרים, מתחילים מ-0 מעלות. הגיעו בדיוק לטמפרטורת היעד בעזרת שלושת הכפתורים. אי אפשר לרדת מתחת ל-0 או לעלות מעל 20.',box);
  var st=el('div','text-align:center;font-size:20px;min-height:30px;margin-bottom:8px;line-height:1.4',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box);
  function draw(){st.textContent='🌡️ '+cur+'°  |  יעד: '+tgt+'°  |  לחיצות: '+moves;}
  function press(o){if(g.won||g.dead)return;if(cur+o<0||cur+o>20){sfx('bad');return;}cur+=o;moves++;tone(300+cur*20,300+cur*20,.07,'triangle',.05);draw();
    if(cur===tgt){g.won=true;st.textContent='🎉 '+cur+' מעלות, המים מושלמים';sfx('ok');g.later(function(){g.dead=true;done('חיממתם את הבריכה בדיוק לטמפרטורה הנכונה.');},500);}}
  OPS.forEach(function(o){var b=el('button',BTN+'width:76px;height:60px;font-size:18px',(o>0?'+':'')+o+'°',row);b.setAttribute('aria-label','שינוי '+o);b.onclick=function(){press(o);};});
  draw();
  g.solve=function(){var q=[[cur,[]]],seen={},r,s,j;seen[cur]=1;
    while(q.length){r=q.shift();if(r[0]===tgt){r[1].forEach(press);return;}
      for(j=0;j<3;j++){s=r[0]+OPS[j];if(s>=0&&s<=20&&!seen[s]){seen[s]=1;q.push([s,r[1].concat([OPS[j]])]);}}}};
});}catch(e){ERR('thermo',e);}

/* 1. סלון: ציץ בעציץ גדול, עלים מתנדנדים */
try{var fi=grp(PH[0],0,PH[1],0),fil=[],fit=0,gl=M(0x2f8a3a,.8),gl2=M(0x3fa84a,.8);
  cy(fi,.22,.36,M(0xb4673a,.8),0,.18,0);cy(fi,.2,.03,M(0x4a3020,.9),0,.37,0);cy(fi,.025,.9,M(0x6a4a2a,.9),0,.8,0);
  for(var a=0;a<6;a++){var lf=new T.Group();lf.position.set(0,1.0+(a%3)*.15,0);lf.rotation.y=a*PI/3;fi.add(lf);var s1=sp(lf,.17,.03,.08,a%2?gl:gl2,.18,.05,0);s1.rotation.z=.25;fil.push(lf);}
  A.push(function(t){if(!near(PH[0],PH[1],9))return;fit=Math.max(0,fit-.012);for(var i=0;i<6;i++)fil[i].rotation.z=Math.sin(t*1.1+i)*(.04+fit*.12);});
  hit('h48_ficus',PH[0],1.0,PH[1],.7,function(){fit=1;sfx('pick');tone(260,330,.15,'sine',.04);C.toast(['🪴 ציץ ענק בסלון. מישהו משקה אותו בסתר, ואף אחד לא מודה.','🪴 העלים התנדנדו. נראה שהציץ שמע משהו מעניין.'][rnd(2)]);});
  reg('hall_ficus','hall');}catch(e){ERR('ficus',e);}

/* 2. חדר ההפקה: שלט "מוקלט" אדום על עמוד, מהבהב ונדלק בלחיצה */
try{var rl=grp(PS[0],0,PS[1],0),rlm=new T.MeshStandardMaterial({color:0xaa1111,emissive:0xff2020,emissiveIntensity:.6,roughness:.4}),rlt=0,rlg;
  var cv=document.createElement('canvas');cv.width=128;cv.height=48;var cx=cv.getContext('2d');cx.fillStyle='#220000';cx.fillRect(0,0,128,48);cx.fillStyle='#ffe0e0';cx.font='bold 30px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('מוקלט',64,26);
  var ctex=new T.CanvasTexture(cv),cm=new T.MeshBasicMaterial({map:ctex});
  cy(rl,.02,1.5,M(0x55555d,.5,.5),0,.75,0);bx(rl,.4,.05,.3,M(0x333338,.6),0,.03,0);
  rlg=new T.Group();rlg.position.set(0,1.6,0);rl.add(rlg);bx(rlg,.6,.26,.06,rlm,0,0,0);var fc=new T.Mesh(new T.PlaneGeometry(.54,.2),cm);fc.position.set(0,0,.035);rlg.add(fc);var fc2=fc.clone();fc2.position.z=-.035;fc2.rotation.y=PI;rlg.add(fc2);
  sp(rlg,.04,.04,.04,rlm,-.24,.19,0);
  A.push(function(t){if(!near(PS[0],PS[1],9))return;rlt=Math.max(0,rlt-.02);rlm.emissiveIntensity=rlt>0?(Math.sin(rlt*PI*8)>0?1.6:.2):(Math.sin(t*2.2)>0?.9:.35);rlg.rotation.y=Math.sin(t*.4)*.2;});
  hit('h48_onair',PS[0],1.5,PS[1],.6,function(){rlt=1;sfx('pick');tone(700,500,.1,'square',.04);C.toast(['🔴 שלט "מוקלט" נדלק. כולם מדברים בלחש, חוץ מהחידות.','🔴 האור האדום הבהב. הבמאי אומר ששקט על הסט.'][rnd(2)]);});
  reg('studio_onair','studio');}catch(e){ERR('onair',e);}

/* 3. מרפסת כחולים: מדוזה מתנפחת צפה, הפעמון פועם והזרועות מתנדנדות */
try{var jf=grp(PD[0],0,PD[1],0),jfb,jft=0,jfa=[],jm=M(0xd86ad8,.5),jm2=M(0xf2a8f2,.5);
  jfb=new T.Group();jfb.position.set(0,.3,0);jf.add(jfb);var jbl=sp(jfb,.3,.2,.3,jm,0,.2,0);
  for(var q=0;q<5;q++){var ta=new T.Group();ta.position.set(Math.cos(q*1.256)*.16,.1,Math.sin(q*1.256)*.16);jfb.add(ta);bx(ta,.04,.35,.04,q%2?jm:jm2,0,-.17,0);jfa.push(ta);}
  sp(jfb,.02,.02,.02,M(0x111111,.5),.14,.3,.22);sp(jfb,.02,.02,.02,M(0x111111,.5),-.14,.3,.22);
  A.push(function(t){if(!near(PD[0],PD[1],9))return;jft=Math.max(0,jft-.012);var p=Math.sin(t*(1.6+jft*3));jbl.scale.set(.3+p*.03,.2-p*.02,.3+p*.03);jfb.position.y=.3+Math.sin(t*.8)*.04+jft*Math.abs(Math.sin(t*5))*.1;for(var i=0;i<5;i++)jfa[i].rotation.z=Math.sin(t*2+i)*.15;});
  hit('h48_jellyfish',PD[0],.5,PD[1],.6,function(){jft=1;sfx('pick');tone(250,500,.2,'sine',.05);C.toast(['🪼 מדוזה מתנפחת צפה במים. היא לא עוקצת, היא רק מעוצבנת על הבריכה.','🪼 המדוזה קפצה למעלה. נראה שגילית נקודה רגישה.'][rnd(2)]);});
  reg('pool_b_jellyfish','pool_b');}catch(e){ERR('jellyfish',e);}

/* 4. יציאת כחולים: מגפון על חצובה, גלי קול פועמים כשלוחצים */
try{var mg=grp(PG[0],0,PG[1],-PI/2),mgh,mgt=0,mgw=[],mgm=new T.MeshStandardMaterial({color:0xffcc48,emissive:0xffaa00,emissiveIntensity:.5,transparent:true,opacity:.6,roughness:.5});
  cy(mg,.03,1.2,M(0x55555d,.5,.5),0,.6,0);cy(mg,.18,.04,M(0x333338,.6),0,.02,0);
  mgh=new T.Group();mgh.position.set(0,1.3,0);mg.add(mgh);bx(mgh,.2,.14,.14,M(0xd63a2a,.6),0,0,0);
  var cone=new T.Mesh(new T.CylinderGeometry(.2,.07,.35,12,1,true),M(0xe8e8e8,.5));cone.rotation.z=-PI/2;cone.position.set(.26,0,0);mgh.add(cone);
  for(var w=0;w<3;w++){var wv=new T.Mesh(new T.TorusGeometry(.1,.012,4,12),mgm);wv.rotation.y=PI/2;wv.position.set(.5+w*.12,0,0);mgh.add(wv);mgw.push(wv);}
  A.push(function(t){if(!near(PG[0],PG[1],9))return;mgt=Math.max(0,mgt-.015);mgh.rotation.y=Math.sin(t*.5)*.3;for(var i=0;i<3;i++){var s=mgt>0?.6+((t*3+i*.33)%1)*1.2:.01;mgw[i].scale.set(s,s,s);mgw[i].visible=mgt>0;}});
  hit('h48_megaphone',PG[0],1.3,PG[1],.7,function(){mgt=1;sfx('pick');tone(600,300,.2,'sawtooth',.04);C.toast(['📢 מגפון על חצובה. "תשומת לב! היציאה נמצאת בצד השני של החידה."','📢 המגפון צפצף. הוא מבקש מכולם לא להתפרץ לחדר בלי להתכונן.'][rnd(2)]);});
  reg('exit_b_megaphone','exit_b');}catch(e){ERR('megaphone',e);}
C.r48grp={ficus:fi,onair:rl,jellyfish:jf,megaphone:mg};C.r48pos={ficus:PH,onair:PS,jellyfish:PD,megaphone:PG};C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
