/* wing_r6_ground (ריצה 6): קומת הקרקע. 2 משחקי חדר חדשים (הפקה, יציאות), 3 חפצים לחיצים, כלי מתייוון וכלי מארח.
   אין אורות חדשים ואין צללים. אנימציה אחת משותפת, רק פעולות סיבוב/קנה מידה זולות. */
addWing('r6_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],NOW=0;
function F(id){(C.feats=C.feats||[]).push('r6:ground:'+id);}
function ERR(n,e){console.error('r6_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function tex(w,h,fn){return C.canvasTex(w,h,fn);}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
var R={};['hall','studio','garage','archive','tower','pool_r','pool_b','exit_r','exit_b'].forEach(function(i){R[i]=C.ridx(i);});

/* ===== משחקי חדר ===== */
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var last={};
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
var BT='min-height:56px;min-width:56px;border-radius:12px;border:2px solid rgba(255,255,255,.3);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
function def(id,key,fn){
  var f=function(box,done){var g={dead:false,won:false};last[id]&&(last[id].dead=true);last[id]=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g,id);};
  f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};
  if(!C.roomGames[id]){C.roomGames[id]=f;F(key);C.feat=C.feat||{};C.feat['ground_r6_'+key]=id;}
}
/* הפקה: סימון אורות (זיכרון רצף) */
def('exit_b','exit_b_lights',function(box,g){
  head(box,'💡 רצף האורות','האורות ליד היציאה נדלקים ברצף. צפו וחזרו על אותו הרצף. בכל סבב הרצף מתארך. טעות מחזירה לצפייה מחדש, באותו רצף.');
  var N=4,L=5,seq=[],i,pos=0,busy=true,btns=[],COL=['#e5484d','#3fa34d','#3a6fd8','#e8c93a'],SY=['🔴','🟢','🔵','🟡'];
  for(i=0;i<L;i++)seq.push(rnd(N));
  var st=el('div','text-align:center;font-size:17px;margin-bottom:8px',null,box);
  var row=el('div','display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:240px;margin:0 auto;direction:ltr',null,box);
  for(i=0;i<N;i++)(function(k){var b=el('button',BT+'background:'+COL[k]+';opacity:.45;height:84px',SY[k],row);btns.push(b);
    b.onclick=function(){if(busy||g.won)return;flash(k,200);tone(300+k*150,300+k*150,.18,'sine',.1);
      if(seq[pos]===k){pos++;if(pos>=cur){if(cur>=L){busy=true;st.textContent='🎉 כל הרצף הושלם';setTimeout(function(){g.win('הרצף הושלם והדלת נפתחת בכל האורות.');},300);}else{cur++;pos=0;setTimeout(play,500);}}else st.textContent='הקש '+(pos+1)+' מתוך '+cur;}
      else{sfx('bad');pos=0;st.textContent='❌ טעות, צופים שוב';setTimeout(play,700);}};})(i);
  var cur=2;
  function flash(k,ms){btns[k].style.opacity=1;btns[k].style.transform='scale(1.06)';setTimeout(function(){btns[k].style.opacity=.45;btns[k].style.transform='';},ms);}
  function play(){if(!box.isConnected||g.dead)return;busy=true;st.textContent='👀 צופים ברצף ('+cur+')';var j=0;(function nx(){if(!box.isConnected||g.dead)return;if(j>=cur){busy=false;pos=0;st.textContent='🎯 עכשיו אתם. הקש '+1+' מתוך '+cur;return;}var k=seq[j++];flash(k,380);tone(300+k*150,300+k*150,.25,'sine',.1);setTimeout(nx,650);})();}
  setTimeout(play,500);
  g.solve=function(){busy=false;cur=L;pos=0;seq.forEach(function(k){btns[k].click();});};
});
/* יציאות: שקילת מזוודות (מיון לפי משקל במאזניים) */
function bags(id,key,n,icon){def(id,key,function(box,g){
  head(box,'🧳 שקילת מזוודות','לכל מזוודה משקל נסתר. בחרו שתי מזוודות והמאזניים יראו איזו כבדה יותר. מיינו את כולן מהקלה לכבדה בלחיצות ברצף.');
  var w=[],i,order,st=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px',null,box),pick=[],cnt=0,bt=[];
  while(w.length<n){var v=1+rnd(40);if(w.indexOf(v)<0)w.push(v);}
  order=w.map(function(_,k){return k;}).sort(function(a,b){return w[a]-w[b];});
  var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;direction:ltr',null,box);
  var mode=el('button','display:block;margin:10px auto;padding:10px 16px;border-radius:10px;border:2px solid #999;background:#333;color:#fff;font-size:16px','⚖️ מצב: שקילה',box),weigh=true;
  mode.onclick=function(){weigh=!weigh;pick=[];cnt=0;mode.textContent=weigh?'⚖️ מצב: שקילה':'📋 מצב: סידור (מהקל לכבד)';bt.forEach(function(b){b.style.background='#555';b.style.outline='none';b.textContent=icon;});st.textContent=weigh?'בחרו שתי מזוודות':'לחצו מהקלה לכבדה';};
  for(i=0;i<n;i++)(function(k){var b=el('button',BT+'background:#555;width:56px;height:70px',icon,row);bt.push(b);
    b.onclick=function(){if(g.won)return;
      if(weigh){if(pick.indexOf(k)>=0)return;pick.push(k);b.style.outline='3px solid #fff';if(pick.length===2){var a=pick[0],c=pick[1];st.textContent='⚖️ '+String.fromCharCode(1488+a)+(w[a]>w[c]?' כבדה מ-':' קלה מ-')+String.fromCharCode(1488+c);sfx('pick');pick=[];setTimeout(function(){bt.forEach(function(x){x.style.outline='none';});},700);}else st.textContent='בחרו עוד מזוודה';}
      else{if(order[cnt]===k){cnt++;b.style.background='#3fa34d';b.disabled=true;b.textContent=String.fromCharCode(1488+k);sfx('pick');if(cnt>=n)setTimeout(function(){g.win('המזוודות מסודרות לפי משקל והדלת נפתחת.');},250);}
        else{cnt=0;bt.forEach(function(x,j){x.style.background='#555';x.disabled=false;x.textContent=icon;});sfx('bad');st.textContent='❌ הסדר שגוי, מתחילים שוב';}}};})(i);
  var lab=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;font-size:14px;opacity:.75',null,box);
  for(i=0;i<n;i++)el('div','width:56px;text-align:center',String.fromCharCode(1488+i),lab);
  st.textContent='בחרו שתי מזוודות לשקילה';
  g.solve=function(){if(weigh)mode.click();order.forEach(function(k){bt[k].click();});};
});}
bags('exit_r','exit_r_bags',5,'🧳');

/* ===== חפצים ===== */
/* 1. סלון: חלון ויטראז' עם סביבון, צבעים מנצנצים */
try{var h=R.hall,wg=grp(h.cx-3.3,0,h.cz-1.2,PI/2),panes=[],PC=[0xe5484d,0x3a6fd8,0xe8c93a,0x3fa34d,0xb04ad8,0xf08a2a];
  bx(wg,.9,1.6,.08,M(0x3a2a1a,.8),0,1.9,0);
  for(var i=0;i<6;i++){var pm=new T.MeshBasicMaterial({color:PC[i]});var pn=new T.Mesh(new T.PlaneGeometry(.34,.34),pm);pn.position.set((i%2?.2:-.2),1.45+Math.floor(i/2)*.37,.05);wg.add(pn);panes.push(pm);}
  A.push(function(t){for(var j=0;j<panes.length;j++)panes[j].color.setHex(PC[j]).multiplyScalar(.7+.3*Math.sin(t*1.5+j));});
  hit('r6Stained',h.cx-3.1,1.9,h.cz-1.2,.7,function(){C.sfx('pick');tone(700,900,.2,'sine',.07);C.toast('🪟 חלון ויטראז\' בצבעי החג. כשהשמש עוברת, הרצפה כולה מתמלאת בצבעים.');});
  F('hall-stained');}catch(e){ERR('stained',e);}

/* 2. מוסך: אופניים עם גלגל מסתובב בלחיצה */
try{var ga=R.garage,bg=grp(ga.cx-3.2,0,ga.cz+1.0,PI/2),spin=0,wh=[];
  var fm=M(0x2a6ad0,.4,.3),bk=M(0x1a1a1a,.8);
  [-.5,.5].forEach(function(z){var w=new T.Mesh(new T.TorusGeometry(.3,.025,6,16),bk);w.position.set(0,.32,z);w.rotation.y=PI/2;bg.add(w);bx(w,.01,.5,.01,bk,0,0,0);wh.push(w);});
  bx(bg,.04,.04,1.0,fm,0,.55,0);bx(bg,.04,.3,.04,fm,0,.7,.1);bx(bg,.04,.04,.18,bk,0,.86,.1);bx(bg,.3,.03,.03,bk,0,.8,-.45);
  A.push(function(t){if(spin>0){spin-=.016;for(var k=0;k<2;k++)wh[k].rotation.z+=spin*.6;}});
  hit('r6Bike',ga.cx-3.2,.5,ga.cz+1.0,.7,function(){spin=1.5;C.sfx('pick');tone(500,1500,.5,'triangle',.06);C.toast('🚲 גלגל האופניים מסתובב. הצלצול עדיין עובד, אבל המכונאי אוסר.');});
  F('garage-bike');}catch(e){ERR('bike',e);}

/* 3. בריכות: כדור חוף צף על המים */
try{['pool_r','pool_b'].forEach(function(id,k){var p=R[id],x=p.cx+(k?1.4:-1.4),z=p.cz+1.6,bg=grp(x,0,z,0),ball=new T.Group();bg.add(ball);
  var cs=[0xe5484d,0xffffff,0x3a6fd8];cs.forEach(function(c,q){sp(ball,.2-q*.004,.2-q*.004,.2-q*.004,M(c,.5),0,0,0);});
  var b0=sp(ball,.21,.21,.21,M(0xf5f0e0,.5),0,0,0);ball.position.y=.22;var bump=-9;
  A.push(function(t){var j=t-bump;ball.position.y=.2+Math.sin(t*1.3+k*2)*.03+(j>=0&&j<1?Math.sin(j*PI)*.35:0);ball.rotation.y=t*.4+(j>=0&&j<1?j*6:0);});
  hit('r6Ball'+k,x,.3,z,.5,function(){bump=NOW;C.sfx('pick');tone(250,500,.2,'sine',.08);C.toast('🏐 כדור החוף קופץ מהמים ונוחת בפליפ. מישהו צועק "שלי!"');});});
  F('pool-beachball');}catch(e){ERR('ball',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});

/* ===== כלי תפקיד ===== */
function $(i){return document.getElementById(i);}
function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
var API=C.roles6=C.roles6||{};
/* מתייוון: נר כבה בחדר אקראי, ההתראה מגיעה רק לקבוצה השנייה */
API.sendCandle=function(){var t=myTeam();if(!t)return false;var r=Math.floor(Math.random()*C.nRooms());C.pub('ev/candle6',{t:t,r:r,ts:C.nowT()});return r;};
C.evh.candle6=function(o){var t=myTeam();if(!t||o.t===t)return;var nm=C.roomName(o.r);if(!nm)return;
  tone(900,200,.6,'sine',.08);C.feedLine({e:'🕯️',n:'יומן הטירה',m:'נר כבה לפתע ב'+nm,t:''});C.toast('🕯️ נר כבה לפתע ב'+nm+'…');};
function renderTk6(){var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles6');
  if(!box){box=el('div','margin-top:8px;border-top:1px solid #5a4a6a;padding-top:6px',null,card);box.id='tkRoles6';}
  box.textContent='';var m=C.me;m.tk=m.tk||{};if(m.tk.candle6==null)m.tk.candle6=2;var n=m.tk.candle6,msg=$('tkMsg');
  var b=el('button','',' 🕯️ נר כבה בחדר ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
  b.addEventListener('click',function(){if(C.tkCool())return;m.tk.candle6--;C.saveMe();var r=API.sendCandle();if(msg)msg.textContent='🕯️ הקבוצה השנייה חושבת שנר כבה ב'+C.roomName(r)+'.';renderTk6();});}
/* מארח: ניגון מנגינת חג לכולם */
var TUNE=[[392,.25],[392,.25],[440,.25],[392,.25],[523,.25],[494,.5],[392,.25],[392,.25],[440,.25],[392,.25],[587,.25],[523,.5]];
function playTune(){var d=0;TUNE.forEach(function(n){setTimeout(function(){tone(n[0],n[0],n[1]*.9,'triangle',.1);},d*1000);d+=n[1];});}
API.sendMusic=function(){C.pub('ev/hmusic6',{ts:C.nowT()});C.evh.hmusic6({});};
C.evh.hmusic6=function(){playTune();C.showAnn('🎵 המארח מנגן מנגינת חג לכולם');C.feedLine({e:'🎵',n:'המארח',m:'מנגינת חג מנוגנת בטירה',t:''});};
var lastM=0;
function renderHost6(){var card=document.querySelector('#host .card');if(!card||$('hostRoles6'))return;
  var box=el('div','margin-top:10px;border-top:1px solid #8a7a5a;padding-top:8px',null,card);box.id='hostRoles6';
  var msg=el('div','min-height:18px;font-size:13px',null,null);
  var bt=el('button','',' 🎵 מנגינת חג לכולם',box);bt.className='sm';bt.style.cssText='display:block;width:100%;margin:6px 0';
  bt.addEventListener('click',function(){if(Date.now()-lastM<10000){msg.textContent='חכו '+Math.ceil((10000-(Date.now()-lastM))/1000)+' שניות.';return;}lastM=Date.now();API.sendMusic();msg.textContent='🎵 המנגינה שודרה.';});
  box.appendChild(msg);}
var tkb=$('tkb'),bh=$('bHost');
if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())renderTk6();});
if(bh)bh.addEventListener('click',function(){if(C.isHost())renderHost6();});
C.feat=C.feat||{};C.feat.roles_tk_candle6='ui';C.feat.roles_host_music6='ui';F('roles-candle');F('roles-music');
});
