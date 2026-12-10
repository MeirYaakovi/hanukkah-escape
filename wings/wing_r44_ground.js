/* wing_r44_ground: קומת הקרקע, ריצה 40. שני משחקים (archive, exit_r; CASTLE.r44force כופה) + 4 אביזרים (hall, garage, pool_b, studio). */
addWing('r44_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r44_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r44=1;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r44_'+key]=room;C.feats.push('r44:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r44force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR44=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r44games=C.r44games||{};C.r44games[id]=f;reg('game_'+key,id);
}



/* ===== משחק 1: פירמידת הכרכים (archive). שלושה כרכים בשורה תחתונה; נתונים הסכום של כל שכנים והסכום הכולל ===== */
try{variant('archive','booksum',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','📚 פירמידת הכרכים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','שלושה כרכים על המדף, מספר על כל אחד (0 עד 9). לחצו על כרך כדי להעלות את המספר. נתונים: סכום הכרך הימני והאמצעי, סכום האמצעי והשמאלי, וסכום שלושתם. מצאו את המספרים.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var v=[rnd(10),rnd(10),rnd(10)],cur=[0,0,0],bs=[],i;
  var sL=v[0]+v[1],sR=v[1]+v[2],sT=v[0]+v[1]+v[2];
  var info=el('div','display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;direction:rtl',null,box);
  [['שמאל+אמצע',sL],['אמצע+ימין',sR],['כולם',sT]].forEach(function(p){el('div','padding:8px 12px;border-radius:10px;background:rgba(255,200,70,.2);font-size:15px;font-weight:bold',p[0]+' = '+p[1],info);});
  var row=el('div','display:flex;justify-content:center;gap:8px;direction:ltr',null,box);
  function ok(){return cur[0]+cur[1]===sL&&cur[1]+cur[2]===sR&&cur[0]+cur[1]+cur[2]===sT;}
  function paint(){for(var q=0;q<3;q++)bs[q].textContent=cur[q];}
  function chk(){if(ok()){st.textContent='🎉 המדף מאוזן';sfx('ok');g.later(function(){g.win('פתרתם את פירמידת הכרכים.');},400);}}
  for(i=0;i<3;i++)(function(k){var b=el('button',BTN+'width:76px;height:76px;font-size:30px;font-weight:bold',null,row);bs.push(b);b.setAttribute('aria-label','כרך '+(k+1));
    b.onclick=function(){if(g.won||g.dead)return;cur[k]=(cur[k]+1)%10;tone(300+cur[k]*40,320+cur[k]*40,.08,'triangle',.05);paint();chk();};})(i);
  paint();
  g.solve=function(){cur=[sT-sR,sL+sR-sT,sT-sL];paint();chk();};
});}catch(e){ERR('booksum',e);}

/* ===== משחק 2: כיוון המחוג (exit_r). מחוג נע הלוך ושוב; עוצרים אותו באזור הירוק שלוש פעמים ברצף ===== */
try{variant('exit_r','needlestop',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🧭 כיוון המחוג',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','המחוג נע הלוך ושוב. לחצו על "עצור" כשהוא בתוך האזור הירוק. שלוש עצירות מדויקות ברצף. טעות מאפסת את הרצף.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var bar=el('div','position:relative;width:100%;max-width:320px;height:48px;margin:0 auto 10px;border-radius:10px;background:rgba(255,255,255,.12);overflow:hidden;box-sizing:border-box;direction:ltr',null,box);
  var W=.16,c=.5,pos=0,hits=0,t0=Date.now(),sp0=.0007;
  var zone=el('div','position:absolute;top:0;bottom:0;background:rgba(80,200,110,.6)',null,bar);
  var nd=el('div','position:absolute;top:0;bottom:0;width:4px;background:#ffe9b0',null,bar);
  function newZone(){c=.15+Math.random()*.7;zone.style.left=((c-W/2)*100)+'%';zone.style.width=(W*100)+'%';}
  function say(){st.textContent='רצף: '+hits+' מתוך 3';}
  function upd(){var u=((Date.now()-t0)*sp0*(1+hits*.35))%2;pos=u<1?u:2-u;nd.style.left='calc('+(pos*100)+'% - '+(pos*4)+'px)';}
  newZone();say();upd();g.every(upd,40);
  function stop(){if(g.won||g.dead)return;if(Math.abs(pos-c)<=W/2){hits++;tone(500+hits*150,600+hits*150,.12,'sine',.06);if(hits>=3){st.textContent='🎉 שלוש פגיעות';sfx('ok');g.later(function(){g.win('כיוונתם את המחוג.');},400);return;}newZone();}else{hits=0;tone(200,120,.2,'sawtooth',.05);}say();}
  var bt=el('button',BTN+'display:block;margin:0 auto;width:160px;height:56px;font-size:20px;font-weight:bold','עצור',box);bt.onclick=stop;
  g.solve=function(){var k;for(k=0;k<3&&!g.won;k++){pos=c;stop();}};
});}catch(e){ERR('needlestop',e);}

/* 3. סלון: ג'ירפה צעצוע גבוהה, צוואר מתנדנד, לחיצה מרכינה את הראש */
try{var JX=2.5,JZ=-2.8,jg=grp(JX,0,JZ,-.6),jn=new T.Group(),jb=0,jy=M(0xe6b43c,.7),jd=M(0x7a4a1e,.8);
  bx(jg,.5,.35,.2,jy,0,.95,0);[[-.2,-.07],[.2,-.07],[-.2,.07],[.2,.07]].forEach(function(p){bx(jg,.06,.8,.06,jy,p[0],.4,p[1]);});
  [[-.1,1.0,.105],[.12,.9,.105],[0,1.08,-.105],[.15,1.02,-.105]].forEach(function(p){bx(jg,.08,.08,.01,jd,p[0],p[1],p[2]);});
  jn.position.set(.2,1.05,0);jg.add(jn);bx(jn,.1,.75,.1,jy,0,.38,0);sp(jn,.12,.08,.07,jy,.06,.8,0);bx(jn,.015,.08,.015,jd,0,.9,.03);bx(jn,.015,.08,.015,jd,.1,.9,.03);bx(jn,.015,.015,.02,M(0x111111,.5),.14,.83,.05);
  A.push(function(t){if(!near(JX,JZ,7))return;jb=Math.max(0,jb-.012);jn.rotation.z=Math.sin(t*1.2)*.08-jb*.7*Math.sin(jb*PI);});
  hit('h44_giraffe',JX,1.2,JZ,.6,function(){jb=1;sfx('pick');tone(260,200,.3,'triangle',.05);C.toast(['🦒 ג\'ירפה צעצוע גבוהה בסלון. היא רואה את כל החדר מלמעלה ולא מספרת כלום.','🦒 הצוואר ירד לרגע לשלום. אין לה רמז, רק נימוס.'][rnd(2)]);});
  reg('hall_giraffe','hall');}catch(e){ERR('giraffe',e);}

/* 4. מוסך: זברה נדנדה על קפיץ בפינה, מתנדנדת, לחיצה מנדנדת חזק */
try{var ZX=11.6,ZZ=5.7,zg=grp(ZX,0,ZZ,PI/2),zp=new T.Group(),zk=0,zw=M(0xf4f4f4,.7),zbk=M(0x1a1a1a,.7);
  zg.add(zp);bx(zp,.18,.04,.8,M(0x8a5a2a,.7),0,.02,0);
  cy(zp,.04,.3,M(0x888888,.4,.7),0,.2,0);bx(zp,.14,.3,.5,zw,0,.5,0);
  [-.15,-.05,.05,.15].forEach(function(z){bx(zp,.145,.31,.04,zbk,0,.5,z);});
  bx(zp,.1,.3,.1,zw,0,.7,.28).rotation.x=-.4;bx(zp,.1,.1,.18,zw,0,.82,.38);bx(zp,.02,.1,.02,zbk,0,.9,.3);bx(zp,.1,.02,.18,zbk,0,.8,.38);
  A.push(function(t){if(!near(ZX,ZZ,7))return;zk=Math.max(0,zk-.01);zp.rotation.x=Math.sin(t*2)*(.05+zk*.25);});
  hit('h44_zebra',ZX,.6,ZZ,.55,function(){zk=1;sfx('pick');tone(200,400,.2,'sine',.05);C.toast(['🦓 זברה נדנדה על קפיץ בפינת המוסך. פסים שחורים ולבנים, בלי אפור.','🦓 נדנדה חזק. הזברה לא מתלוננת, אבל גם לא מבטיחה כלום.'][rnd(2)]);});
  reg('garage_zebra','garage');}catch(e){ERR('zebra',e);}

/* 5. בריכה כחולה: פסל דולפין קופץ על בסיס, מתקמר, לחיצה מקפיצה גבוה */
try{var DX=10.6,DZ=-9.4,dg=grp(DX,0,DZ,0),dd=new T.Group(),dj=0,dm=M(0x5a8aa8,.35,.2);
  cy(dg,.3,.4,M(0xb8b0a0,.8),0,.2,0);dd.position.set(0,.75,0);dg.add(dd);
  sp(dd,.22,.1,.1,dm,0,0,0);sp(dd,.1,.07,.07,dm,.24,.02,0);bx(dd,.12,.02,.06,dm,.36,.03,0);sp(dd,.12,.07,.02,dm,-.3,.0,0);bx(dd,.02,.12,.1,dm,-.4,.04,0);bx(dd,.02,.08,.01,dm,0,.1,0);bx(dd,.16,.02,.05,dm,.06,-.04,.1);
  A.push(function(t){if(!near(DX,DZ,7))return;dj=Math.max(0,dj-.012);var s=Math.sin(t*2.4);dd.position.y=.75+.05*s+dj*.15*Math.abs(s);dd.rotation.z=.35*Math.cos(t*2.4)+dj*.3;});
  hit('h44_dolphin',DX,.9,DZ,.55,function(){dj=1;sfx('pick');tone(900,1500,.2,'sine',.04);C.toast(['🐬 פסל דולפין קופץ בפינת המרפסת הכחולה. הוא מחייך כי הוא לא צריך לפתור כלום.','🐬 קפיצה! הדולפין צוחק בשקט.'][rnd(2)]);});
  reg('pool_b_dolphin','pool_b');}catch(e){ERR('dolphin',e);}

/* 6. חדר ההפקה: זרקור על חצובה עם חרוט אור שסורק לאט, לחיצה מדליקה הבזק */
try{var VX=0.2,VZ=9.8,vg=grp(VX,0,VZ,PI),vhead=new T.Group(),vfl=0,vcone,vcm=new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.14,depthWrite:false});
  [[-.22,-.2],[.22,-.2],[0,.25]].forEach(function(p){var l=bx(vg,.03,1.3,.03,M(0x222222,.6,.4),p[0]*.5,.65,p[1]*.5);l.rotation.z=-p[0]*.5;l.rotation.x=p[1]*.5;});
  bx(vg,.05,.5,.05,M(0x333333,.5,.5),0,1.3,0);vhead.position.set(0,1.58,0);vg.add(vhead);
  bx(vhead,.3,.3,.4,M(0x222222,.5,.4),0,0,0);bx(vhead,.26,.26,.04,new T.MeshBasicMaterial({color:0xfff2b0}),0,0,.22);
  vcone=new T.Mesh(new T.ConeGeometry(1,1,12,1,true),vcm);vcone.scale.set(.9,2.4,.9);vcone.rotation.x=-PI/2;vcone.position.set(0,0,1.45);vhead.add(vcone);
  vhead.rotation.x=.45;
  A.push(function(t){if(!near(VX,VZ,7))return;vfl=Math.max(0,vfl-.02);vhead.rotation.y=Math.sin(t*.6)*.6;vcm.opacity=.14+vfl*.3;});
  hit('h44_spot',VX,1,VZ,.6,function(){vfl=1;sfx('pick');tone(300,120,.2,'square',.04);C.toast(['💡 זרקור על חצובה בחדר ההפקה. הוא סורק את החדר ומחפש כוכב שלא הגיע.','💡 הבזק! הזרקור מצא אתכם. עכשיו תגידו משהו חכם.','💡 האור מסתובב לאט. לא מצא שום רמז, רק אבק זוהר.'][rnd(3)]);});
  reg('studio_spot','studio');}catch(e){ERR('spot',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
