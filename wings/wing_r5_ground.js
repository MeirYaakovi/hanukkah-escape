/* wing_r5_ground (ריצה 5): קומת הקרקע. 8 חפצי אווירה לחיצים + יכולת חדשה למתייוון (חריקה מזויפת) ולמארח (הכרזה מהירה).
   אין אורות חדשים ואין צללים. אנימציה אחת משותפת, רק פעולות סיבוב/קנה מידה זולות. */
addWing('r5_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],NOW=0;
function F(id){(C.feats=C.feats||[]).push('r5:ground:'+id);}
function ERR(n,e){console.error('r5_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
function once(k,pts,msg){var m=C.me;if(!m)return;m.inv=m.inv||{};if(m.inv[k])return;m.inv[k]=1;m.pts=(m.pts||0)+pts;try{C.saveMe();C.refreshAll();}catch(e){}C.toast(msg);C.sfx('ok');}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function tex(w,h,fn){return C.canvasTex(w,h,fn);}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
var R={};['hall','studio','garage','archive','tower','pool_r','pool_b','exit_r','exit_b'].forEach(function(i){R[i]=C.ridx(i);});

/* 1. סלון: חתול ישן על כרית, מעלה ומוריד בטן, ולחיצה משמיעה קרקור */
try{var hc=R.hall,cx=hc.cx+2.9,cz=hc.cz+2.6,cg=grp(cx,0,cz,0);
  cy(cg,.34,.1,M(0x8a2a3a,.9),0,.05,0);
  var cat=C.putAnimal('cat',cx,cz,-.6,.8);cat.g.position.y=.1;
  A.push(function(t){var s=1+Math.sin(t*1.8)*.03;cat.g.scale.set(.8*s,.8*(2-s),.8*s);});
  hit('r5Cat',cx,.4,cz,.55,function(){C.sfx('pick');tone(60,90,.7,'sawtooth',.05);C.toast('🐈 החתול מקרקר מתוך שינה. הוא חולם על סופגניות.');});
  F('hall-cat');}catch(e){ERR('cat',e);}

/* 2. סלון: שולחן קטן עם צלחת סופגניות וסוכר אבקה, לחיצה אוכלת סופגניה (פעם אחת, +3 נקודות) */
try{var hs=R.hall,sx=hs.cx-2.8,sz=hs.cz+2.6,sg=grp(sx,0,sz,0),dn=[];
  cy(sg,.04,.7,M(0x5a3418,.6),0,.35,0);cy(sg,.3,.04,M(0x5a3418,.6),0,.72,0);cy(sg,.18,.03,M(0x2a2a2a,.9),0,.0,0);
  cy(sg,.2,.02,M(0xf4f2ec,.4),0,.76,0);
  for(var i=0;i<3;i++){var a=i*2.09;var d=sp(sg,.07,.045,.07,M(0xc98a3a,.8),Math.cos(a)*.1,.82,Math.sin(a)*.1);sp(sg,.04,.015,.04,M(0xffffff,1),Math.cos(a)*.1,.86,Math.sin(a)*.1);dn.push(d);}
  hit('r5Donuts',sx,.8,sz,.45,function(){tone(500,300,.15,'triangle',.08);once('r5_donut',3,'🍩 מלקקים אבקת סוכר. +3 נקודות על אומץ קולינרי.');if(C.me&&C.me.inv&&C.me.inv.r5_donut)setTimeout(function(){C.toast('🍩 הסופגניות של האורחים. אחת כבר נעלמה, ואף אחד לא יודע איך.');},50);});
  F('hall-donuts');}catch(e){ERR('donuts',e);}

/* 3. הפקה: שלט "מוקלט" אדום מהבהב מעל הדלת, לחיצה מכבה/מדליקה */
try{var st=R.studio,og=grp(st.cx+3.5,0,st.cz,-PI/2),onm=new T.MeshBasicMaterial({color:0xff2a2a}),on=true;
  bx(og,.9,.3,.06,M(0x1a1a1e,.6),0,2.45,0);
  var sg2=new T.Mesh(new T.PlaneGeometry(.8,.22),new T.MeshBasicMaterial({map:tex(256,72,function(g,w,h){g.fillStyle='#2a0505';g.fillRect(0,0,w,h);g.fillStyle='#ff4a4a';g.font='bold 46px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('● מוקלט',w/2,h/2+2);})}));
  sg2.position.set(0,2.45,.04);og.add(sg2);
  A.push(function(t){sg2.material.color.setScalar(on?(.55+.45*(Math.sin(t*4)>0?1:.3)):.18);});
  hit('r5OnAir',st.cx+3.3,2.4,st.cz,.7,function(){on=!on;tone(on?800:300,on?1200:200,.12,'square',.05);C.sfx('pick');C.toast(on?'🔴 המקליטים חזרו לעבוד. "שקט!"':'⚫ השלט כבה. כולם מדברים בקול רם בבת אחת.');});
  F('studio-onair');}catch(e){ERR('onair',e);}

/* 4. מוסך: מנורת עבודה תלויה מהתקרה, מתנדנדת, לחיצה מנדנדת חזק */
try{var ga=R.garage,lg=grp(ga.cx+1.3,3.2,ga.cz-2.6,0),sw=0,swt=-9;
  var pend=new T.Group();lg.add(pend);
  cy(pend,.012,1.1,M(0x222222,.5),0,-.55,0);
  var shade=new T.Mesh(new T.ConeGeometry(.2,.18,12,1,true),new T.MeshStandardMaterial({color:0xd9b13a,roughness:.5,side:T.DoubleSide}));shade.position.y=-1.15;pend.add(shade);
  sp(pend,.06,.06,.06,MB(0xfff2b0),0,-1.2,0);
  A.push(function(t){var j=t-swt,amp=.05+(j>=0&&j<5?(1-j/5)*.45:0);pend.rotation.z=Math.sin(t*2.1)*amp;});
  hit('r5WorkLamp',ga.cx+1.3,2.1,ga.cz-2.6,.6,function(){swt=NOW;C.sfx('pick');tone(200,120,.3,'sine',.07);C.toast('💡 מנורת העבודה מתנדנדת וצללים רצים על הקיר. המכונאי: "סגרתי אותה בבוקר, אני נשבע."');});
  F('garage-worklamp');}catch(e){ERR('worklamp',e);}

/* 5. ארכיון: ינשוף על ארגז ספרים, מסובב ראש, לחיצה משמיעה הו-הו */
try{var ar=R.archive,ox=ar.cx-3.4,oz=ar.cz+.2,og2=grp(ox,0,oz,0);
  bx(og2,.55,.45,.45,M(0x6a4a2a,.8),0,.225,0);bx(og2,.5,.04,.4,M(0xe8dcc0,.9),0,.47,0);
  var ow=C.putAnimal('owl',ox,oz,.6,.9);ow.g.position.y=.48;
  A.push(function(t){ow.g.rotation.y=.6+Math.sin(t*.7)*.5;});
  hit('r5Owl',ox,.9,oz,.5,function(){C.sfx('pick');tone(380,300,.25,'sine',.09);setTimeout(function(){tone(380,280,.35,'sine',.09);},350);C.toast('🦉 הו-הו. הינשוף מציץ אל הספרים ושופט את מי שמחזיר אותם מקופלים.');});
  F('archive-owl');}catch(e){ERR('owl',e);}

/* 6. מבוא המגדל: דגל חנוכייה על הקיר המערבי, מתנופף */
try{var tw=R.tower,fg=grp(tw.cx-3.5,0,tw.cz+4.0,PI/2),fl=new T.Group();fg.add(fl);fl.position.set(0,2.9,0);
  cy(fg,.02,1.0,M(0x8a6a2a,.4,.7),0,2.9,0).rotation.z=PI/2;
  var fm=new T.Mesh(new T.PlaneGeometry(.8,1.3),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.9,map:tex(128,208,function(g,w,h){g.fillStyle='#1d3a7a';g.fillRect(0,0,w,h);g.strokeStyle='#ffd27a';g.lineWidth=5;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#ffd27a';g.fillRect(14,110,100,6);g.fillRect(60,100,8,34);for(var i=0;i<9;i++){var x=18+i*11.5;g.fillRect(x,86,4,22);g.beginPath();g.arc(x+2,80,4,0,6.3);g.fill();}g.fillRect(40,134,48,5);})}));
  fm.position.set(0,-.65,0);fl.add(fm);
  A.push(function(t){fl.rotation.x=Math.sin(t*1.3)*.05;fl.rotation.z=Math.sin(t*.9+1)*.03;});
  hit('r5Banner',tw.cx-3.3,2.2,tw.cz+4.0,.8,function(){C.sfx('pick');tone(400,600,.2,'triangle',.07);C.toast('🕎 דגל המגדל: שמונה נרות ושמש אחד. מישהו תפר בו פעם בטעות תשעה.');});
  F('tower-banner');}catch(e){ERR('banner',e);}

/* 7. בריכות: ברווזון גומי צף ומתנדנד, לחיצה מצפצפת */
try{['pool_r','pool_b'].forEach(function(id,k){var p=R[id],dx=p.cx+(k?-2.4:2.4),dz=p.cz+.7,dg=grp(dx,0,dz,k?.8:-.8),yl=M(0xffd23a,.5);
  var body=new T.Group();dg.add(body);body.position.y=.14;sp(body,.14,.1,.18,yl,0,0,0);sp(body,.08,.08,.08,yl,0,.14,.1);bx(body,.06,.02,.06,M(0xff7a1a,.6),0,.14,.19);sp(body,.012,.012,.012,MB(0x111111),.04,.17,.16);sp(body,.012,.012,.012,MB(0x111111),-.04,.17,.16);
  var sq=0;
  A.push(function(t){body.position.y=.14+Math.sin(t*1.5+k)*.025+(sq>t?Math.sin((sq-t)*20)*.04:0);body.rotation.z=Math.sin(t*1.1+k)*.07;});
  hit('r5Duck'+k,dx,.2,dz,.5,function(){sq=NOW+.5;C.sfx('pick');tone(900,1400,.1,'square',.07);setTimeout(function(){tone(900,1500,.1,'square',.07);},140);C.toast('🦆 קוואק גומי. הברווזון מסתכל עליכם כאילו אתם חייבים לו כסף.');});});
  F('pool-duck');}catch(e){ERR('duck',e);}

/* 8. יציאות: קולב עם מעיל וכובע, המעיל מתנדנד, לחיצה מזיזה */
try{[['exit_r',-1,0xa8262c],['exit_b',1,0x1f4fa8]].forEach(function(q,k){var e=R[q[0]],x=e.cx+q[1]*2.8,z=e.cz+2.5,rg=grp(x,0,z,0);
  cy(rg,.025,1.7,M(0x5a3a1a,.6),0,.85,0);cy(rg,.22,.04,M(0x3a2410,.7),0,.02,0);bx(rg,.5,.04,.04,M(0x5a3a1a,.6),0,1.72,0);
  var coat=new T.Group();coat.position.set(.18,1.68,0);rg.add(coat);bx(coat,.28,.7,.1,M(q[2],.9),0,-.35,0);bx(coat,.1,.5,.09,M(q[2],.9),-.17,-.3,0);bx(coat,.1,.5,.09,M(q[2],.9),.17,-.3,0);
  cy(rg,.1,.04,M(0xe8d8a0,.9),-.18,1.78,0);cy(rg,.06,.1,M(0xe8d8a0,.9),-.18,1.84,0);
  var sw0=-9;
  A.push(function(t){var j=t-sw0,amp=.03+(j>=0&&j<3?(1-j/3)*.3:0);coat.rotation.z=Math.sin(t*2.4)*amp;});
  hit('r5Coat'+k,x,1.2,z,.6,function(){sw0=NOW;C.sfx('pick');C.toast('🧥 קולב היציאה: מעיל נשכח מהחגיגה של שנה שעברה. בכיס: סופגניה קפואה.');});});
  F('exit-coatrack');}catch(e){ERR('coatrack',e);}

/* מנגנון זמן אחיד לנדנודים (שעון אחד) */
if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});

/* ================= כלי תפקיד חדשים ================= */
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function $(i){return document.getElementById(i);}
function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
var API=C.roles5={};
/* מתייוון: חריקת רצפה מזויפת, נשמעת רק לקבוצה השנייה עם הודעה שמישהו ב<חדר> */
API.sendCreak=function(){var t=myTeam();if(!t)return false;var r=Math.floor(Math.random()*C.nRooms());C.pub('ev/creak',{t:t,r:r,ts:C.nowT()});return r;};
C.evh.creak=function(o){var t=myTeam();if(!t||o.t===t)return;var nm=C.roomName(o.r);if(!nm)return;
  tone(110,70,.5,'sawtooth',.12);setTimeout(function(){tone(95,60,.6,'sawtooth',.1);},420);
  C.feedLine({e:'🚪',n:'יומן הטירה',m:'נשמעה חריקת רצפה מכיוון '+nm,t:''});C.toast('🚪 חריקה מוזרה מכיוון '+nm+'…');};
function renderTk5(){var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles5');
  if(!box){box=el('div','margin-top:8px;border-top:1px solid #5a4a6a;padding-top:6px',null,card);box.id='tkRoles5';}
  box.textContent='';var m=C.me;m.tk=m.tk||{};if(m.tk.creak==null)m.tk.creak=2;var n=m.tk.creak,msg=$('tkMsg');
  var b=el('button','',' 🚪 חריקת רצפה מזויפת ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
  b.addEventListener('click',function(){if(C.tkCool())return;m.tk.creak--;C.saveMe();var r=API.sendCreak();if(msg)msg.textContent='🚪 הקבוצה השנייה שמעה חריקה מכיוון '+C.roomName(r)+'.';renderTk5();});}
/* מארח: הכרזה מהירה מרשימת הודעות מוכנות, צליל פעמון ובאנר אצל כולם */
var ANN=['⏳ עוד רגע ממשיכים, סיימו את מה שאתם עושים','🍩 הפסקת סופגניות של חמש דקות','🔦 תזכורת: שמרו על שקט ותקשיבו לרמזים','🏆 כל הכבוד לכולם, ממשיכים!'];
API.sendAnnounce=function(i){i=(i|0)%ANN.length;C.pub('ev/hann',{k:i,ts:C.nowT()});C.evh.hann({k:i});return ANN[i];};
C.evh.hann=function(o){var s=ANN[(o.k|0)%ANN.length];tone(880,660,.25,'triangle',.12);setTimeout(function(){tone(880,660,.35,'triangle',.12);},300);C.showAnn('📣 '+s);C.feedLine({e:'📣',n:'המארח',m:s,t:''});};
var lastA=0;
function renderHost5(){var card=document.querySelector('#host .card');if(!card||$('hostRoles5'))return;
  var box=el('div','margin-top:10px;border-top:1px solid #8a7a5a;padding-top:8px',null,card);box.id='hostRoles5';
  var msg=el('div','min-height:18px;font-size:13px',null,null);
  var r=el('div','display:flex;gap:6px;align-items:center;margin:6px 0',null,box);
  var sel=el('select','font-size:16px;padding:6px;flex:0 0 auto;max-width:52%',null,r);ANN.forEach(function(s,i){var o=el('option',null,s.slice(0,18),sel);o.value=i;});
  var bt=el('button','',' 📣 הכרזה מהירה',r);bt.className='sm';bt.style.flex='1';
  bt.addEventListener('click',function(){if(Date.now()-lastA<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-lastA))/1000)+' שניות.';return;}lastA=Date.now();var s=API.sendAnnounce(+sel.value);msg.textContent='📣 שודר: '+s;});
  box.appendChild(msg);}
var tkb=$('tkb'),bh=$('bHost');
if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())renderTk5();});
if(bh)bh.addEventListener('click',function(){if(C.isHost())renderHost5();});
C.feat=C.feat||{};C.feat.roles_tk_creak='ui';C.feat.roles_host_announce='ui';F('roles-creak');F('roles-announce');
});
