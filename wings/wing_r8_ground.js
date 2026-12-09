/* wing_r8_ground (ריצה 6): קומת הקרקע. 3 חפצים לחיצים (חלון ויטראז' במבוא המגדל, רדיו ישן במוסך, ארונית כרטיסיות בארכיון),
   משחק חדר "גלגל הצופן" (מבוא המגדל, משתלב עם המשחק הקיים לסירוגין), יכולת מתייוון "רוח מכבה נר" (ev/dimlight) ויכולת מארח "מנגינת חג" (ev/hsong).
   בלי אורות חדשים, בלי צללים. אנימציה אחת משותפת רק כשיש פעילות. */
addWing('r8_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],NOW=0;
function F(id){(C.feats=C.feats||[]).push('r8:ground:'+id);}
function ERR(n,e){console.error('r8_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol,at){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(at||0);o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function tex(w,h,fn){return C.canvasTex(w,h,fn);}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
var R={};['hall','studio','garage','archive','tower','pool_r','pool_b','exit_r','exit_b'].forEach(function(i){R[i]=C.ridx(i);});

/* 1. מבוא המגדל: חלון ויטראז' על הקיר הצפוני, לחיצה מעוררת ברק צבעים וצלצול */
try{var tw=R.tower,wg=grp(tw.cx+1.2,.25,tw.cz-4.72,0),panes=[],glow=0,PC=[0xd93a3a,0x2f6fd6,0xe8c23a,0x2f9a5a,0x8a3ab8,0xe8803a];
  bx(wg,1.0,1.7,.06,M(0x3a2a1a,.7),0,1.75,0);
  for(var r=0;r<4;r++)for(var c=0;c<3;c++){var pm=new T.MeshBasicMaterial({color:PC[(r*3+c*2+(r%2))%6]});pm.userData={b:pm.color.getHex()};var p=new T.Mesh(UB,pm);p.scale.set(.27,.36,.02);p.position.set((c-1)*.3,1.2+r*.4,.04);wg.add(p);panes.push(p);}
  bx(wg,.04,1.56,.03,M(0x1a1a1a,.5),-.15,1.75,.055);bx(wg,.04,1.56,.03,M(0x1a1a1a,.5),.15,1.75,.055);
  sp(wg,.24,.2,.02,M(0x3a2a1a,.7),0,2.62,.02);
  A.push(function(t){if(glow>0){glow-=.016;var k=Math.max(0,glow);for(var i=0;i<panes.length;i++){var m=panes[i].material;m.color.setHex(m.userData.b).multiplyScalar(1+k*.8*(.5+.5*Math.sin(t*9+i)));}if(glow<=0)panes.forEach(function(q){q.material.color.setHex(q.material.userData.b);});}});
  hit('r8r_vitraj',tw.cx+1.2,2.1,tw.cz-4.5,.9,function(){glow=1.4;C.sfx('pick');tone(1320,1760,.5,'sine',.06);tone(1760,1320,.7,'sine',.05,.18);C.toast('🪟 חלון ויטראז\' במגדל: שמונה צבעים ועוד שניים בשביל המזל. כל קרן שמש עושה שם הדלקת נרות.');});
  F('tower-vitraj');}catch(e){ERR('vitraj',e);}

/* 3. ארכיון: ארונית כרטיסיות עם מגירות, לחיצה פותחת מגירה עם כרטיס */
try{var ar=R.archive,kx=ar.cx+2.9,kz=ar.cz+2.7,kg=grp(kx,0,kz,PI),dr=[],open=-1,tgt=0,cur=0;
  bx(kg,1.2,1.0,.5,M(0x6a4a24,.75),0,.5,0);
  for(var i=0;i<3;i++)for(var j=0;j<4;j++){var d=new T.Group();d.position.set((j-1.5)*.28,.15+i*.3,.25);kg.add(d);bx(d,.25,.25,.02,M(0x8a6a38,.65),0,0,0);bx(d,.08,.02,.02,M(0xd8b04a,.3,.8),0,.03,.02);bx(d,.12,.05,.005,M(0xf2ead0,.9),0,-.05,.015);dr.push(d);}
  var card=bx(kg,.2,.003,.14,M(0xf5efd8,.9),0,.0,.0);card.visible=false;
  A.push(function(t){if(Math.abs(cur-tgt)>.001){cur+=(tgt-cur)*.12;if(open>=0){dr[open].position.z=.25+cur;}}else if(open>=0&&tgt===0){dr[open].position.z=.25;card.visible=false;open=-1;}});
  var MS=['🗂️ כרטיסייה: "נס, ראו גם: שמן, ראו גם: כד". ואף כרטיס לא מפנה אל המפתח.','🗂️ כרטיסייה: "מכבים, 165 לפנה"ס, מדף 3 (שייך לדוד)". מישהו תיקן ב-1.','🗂️ כרטיסייה: "סביבון, ראו גם: משחקי ילדים, ראו גם: אסטרטגיה".','🗂️ כרטיסייה: "סופגניות — ספרות מקצועית, 14 כרכים, כולם מדי שמנים".'],n=0;
  hit('r8r_cardcat',kx,.6,kz,.6,function(){if(open>=0){dr[open].position.z=.25;}open=(n*5+2)%12;card.visible=true;card.position.set(dr[open].position.x,dr[open].position.y+.13,.25+.2);cur=0;tgt=.2;dr[open].position.z=.25;C.sfx('pick');tone(200,140,.18,'square',.05);C.toast(MS[n%MS.length]);n++;setTimeout(function(){tgt=0;},2200);});
  F('archive-cardcat');}catch(e){ERR('cardcat',e);}

/* 4. משחק חדר: "גלגל הצופן" (מבוא המגדל). חולקים תור עם המשחק הקיים: פעם זה ופעם זה. הצופן מוזז בכמה אותיות, צריך להסיק מהדוגמה ולפענח. */
try{(function(){
  var AB='אבגדהוזחטיכלמנסעפצקרשת',WORDS=['חנוכה','נרות','שמש','גבורה','סופגניה','לביבה','חשמל','מזל'],lastG=null;
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function sh(w,k){return w.split('').map(function(ch){var i=AB.indexOf(ch);return AB[(i+k)%22];}).join('');}
  var BT='min-height:48px;min-width:56px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.12);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
  function cipher(box,done){var g={dead:false,won:false};lastG&&(lastG.dead=true);lastG=g;
    box.textContent='';box.style.direction='rtl';
    el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔐 גלגל הצופן',box);
    el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','מילה מחגיגת חנוכה הוצפנה: כל אות הוזזה אותו מספר צעדים באלף-בית. הדוגמה למטה מראה איך אות אחת הוצפנה. סובבו את הגלגל עד שהמילה קריאה ואשרו.',box);
    var k=1+Math.floor(Math.random()*20),w=WORDS[Math.floor(Math.random()*WORDS.length)],enc=sh(w,k),ex=AB[Math.floor(Math.random()*22)],pos=0;
    el('div','text-align:center;font-size:16px;margin:4px 0;color:#ffd27a','דוגמה: האות '+sh(ex,0)+' הפכה ל-'+sh(ex,k),box);
    el('div','text-align:center;font-size:30px;letter-spacing:6px;margin:6px 0;color:#9fd0ff;background:#101828;border-radius:10px;padding:4px','המוצפן: '+enc,box);
    var out=el('div','text-align:center;font-size:34px;letter-spacing:6px;margin:6px 0;color:#ffe9b0;background:#241a14;border-radius:10px;padding:6px',null,box);
    var st=el('div','text-align:center;font-size:16px;min-height:22px;margin:4px 0',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;align-items:center;direction:ltr',null,box);
    var bm=el('button',BT,'−',row),lb=el('div','font-size:20px;min-width:90px;text-align:center',null,row),bp=el('button',BT,'+',row);
    var ok=el('button',BT+'display:block;margin:10px auto 0;padding:0 20px','✔ אשרו',box);
    function dec(p){return sh(enc,(22-p%22)%22);}
    function draw(){out.textContent=dec(pos);lb.textContent='הזזה: '+pos;}
    bm.onclick=function(){if(g.won)return;pos=(pos+21)%22;draw();C.sfx('pick');};bp.onclick=function(){if(g.won)return;pos=(pos+1)%22;draw();C.sfx('pick');};
    ok.onclick=function(){if(g.won)return;if(dec(pos)===w){g.won=true;C.sfx('ok');setTimeout(function(){done('הצופן נפתר: המילה "'+w+'" התגלתה.');},200);}else{st.textContent='❌ זה עוד לא מילה. סובבו עוד.';C.sfx('bad');}};
    draw();
    g.solve=function(){pos=k;draw();ok.click();};
  }
  var old=C.roomGames.tower,flip=0;
  var f=function(box,done){flip++;if(old&&flip%2===1){f.cur=old;return old(box,done);}f.cur=cipher;return cipher(box,done);};
  f.roomId='tower';f.solveForTest=function(box){if(f.cur===cipher){if(lastG&&lastG.solve)lastG.solve(box);}else if(old&&old.solveForTest)old.solveForTest(box);};
  f.r8=1;C.roomGames.tower=f;C.roomGames.tower_cipher=function(box,done){return cipher(box,done);};C.roomGames.tower_cipher.solveForTest=function(box){if(lastG&&lastG.solve)lastG.solve(box);};
  F('game:tower_cipher');})();}catch(e){ERR('cipher',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});

/* ================= כלי תפקיד חדשים ================= */
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function $(i){return document.getElementById(i);}
function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
var API=C.roles8={};
/* מתייוון: רוח מכבה נר. החשכה קצרה אצל הקבוצה השנייה (שכבה בלבד), 2 שימושים והמתנה משלה */
var dimEl=null,dimT=0,lastDim=0;
API.sendDim=function(){var t=myTeam();if(!t)return false;C.pub('ev/dimlight',{t:t,ts:C.nowT()});return true;};
C.evh.dimlight=function(o){var t=myTeam();if(!t||o.t===t)return;
  if(!dimEl){dimEl=el('div','position:fixed;inset:0;z-index:44;pointer-events:none;opacity:0;transition:opacity .35s;background:radial-gradient(circle at 50% 60%,rgba(0,0,0,.35),rgba(0,0,0,.86))',null,document.body);}
  dimEl.style.opacity='1';clearTimeout(dimT);dimT=setTimeout(function(){dimEl.style.opacity='0';},3500);
  tone(300,120,.6,'sawtooth',.05);C.feedLine({e:'🕯️',n:'יומן הטירה',m:'רוח חזקה כיבתה נר באחד החדרים',t:''});C.toast('🕯️ רוח חזקה! נר כבה והכול חשוך לרגע…');};
function renderTk6(){var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles8');
  if(!box){box=el('div','margin-top:8px;border-top:1px solid #5a4a6a;padding-top:6px',null,card);box.id='tkRoles8';}
  box.textContent='';var m=C.me;m.tk=m.tk||{};if(m.tk.dimlight==null)m.tk.dimlight=2;var n=m.tk.dimlight,msg=$('tkMsg');
  var b=el('button','',' 🕯️ רוח מכבה נר ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
  b.addEventListener('click',function(){if(C.tkCool())return;if(Date.now()-lastDim<25000){if(msg)msg.textContent='חכו '+Math.ceil((25000-(Date.now()-lastDim))/1000)+' שניות.';return;}lastDim=Date.now();m.tk.dimlight--;C.saveMe();API.sendDim();if(msg)msg.textContent='🕯️ הקבוצה השנייה חשוכה לכמה שניות.';renderTk6();});}
/* מארח: זיקוקי חג לכולם (3 שימושים, המתנה 20 שניות) */
var SNAMES=['זיקוקים קטנים','זיקוקים גדולים','גשם זהב'],FWN=[12,26,40],FWE=['🎆','🎇','✨','🎉','🪔'];
function playSong(i){var ov=document.createElement('div');ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:9998;overflow:hidden';
  var n=FWN[i%FWN.length],k;for(k=0;k<n;k++){(function(k){var e=document.createElement('span');e.textContent=i===2?'✨':FWE[k%FWE.length];e.style.cssText='position:absolute;font-size:'+(22+Math.random()*26)+'px;left:'+(Math.random()*92)+'%;top:'+(i===2?'-8%':(8+Math.random()*60)+'%')+';opacity:0;transition:opacity .5s,transform 2.6s ease-out';ov.appendChild(e);
    setTimeout(function(){e.style.opacity='1';e.style.transform=i===2?'translateY(95vh)':'scale(1.6) translateY(-30px)';},60+k*60);setTimeout(function(){e.style.opacity='0';},2400+k*30);})(k);}
  document.body.appendChild(ov);for(k=0;k<4;k++)tone(200+Math.random()*500,60,.35,'sawtooth',.05,k*.35);setTimeout(function(){if(ov.parentNode)ov.parentNode.removeChild(ov);},4600);}
API.sendSong=function(i){i=(i|0)%SNAMES.length;C.pub('ev/hsong',{k:i,ts:C.nowT()});C.evh.hsong({k:i});return SNAMES[i];};
C.evh.hsong=function(o){var i=(o.k|0)%SNAMES.length;playSong(i);C.showAnn('🎆 המארח משגר: '+SNAMES[i]);C.feedLine({e:'🎆',n:'המארח',m:'מארח שיגר '+SNAMES[i],t:''});};
var songUses=3,lastS=0;
function renderHost6(){var card=document.querySelector('#host .card');if(!card||$('hostRoles8'))return;
  var box=el('div','margin-top:10px;border-top:1px solid #8a7a5a;padding-top:8px',null,card);box.id='hostRoles8';
  var msg=el('div','min-height:18px;font-size:13px',null,null);
  var r=el('div','display:flex;gap:6px;align-items:center;margin:6px 0',null,box);
  var sel=el('select','font-size:16px;padding:6px;flex:0 0 auto;max-width:46%',null,r);SNAMES.forEach(function(s,i){var o=el('option',null,s,sel);o.value=i;});
  var bt=el('button','',' 🎆 זיקוקי חג ('+songUses+')',r);bt.className='sm';bt.style.flex='1';
  bt.addEventListener('click',function(){if(songUses<=0){msg.textContent='נגמרו השימושים.';return;}if(Date.now()-lastS<20000){msg.textContent='חכו '+Math.ceil((20000-(Date.now()-lastS))/1000)+' שניות.';return;}lastS=Date.now();songUses--;var s=API.sendSong(+sel.value);bt.textContent=' 🎆 זיקוקי חג ('+songUses+')';msg.textContent='🎆 שוגרו: '+s;});
  box.appendChild(msg);}
var tkb=$('tkb'),bh=$('bHost');
if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())renderTk6();});
if(bh)bh.addEventListener('click',function(){if(C.isHost())renderHost6();});
C.feat=C.feat||{};C.feat.roles_tk_dimlight='ui';C.feat.roles_host_song='ui';F('roles-dimlight');F('roles-song');
});
