/* wing_r68_ground (ריצה 68): קומת הקרקע. 2 משחקי חדר (exit_r "חשבון האותיות" קריפטריתמטיקה, pool_b "ערימת הלביבות" מיון הפיכות; מתחלפים 50/50 עם הקיים, CASTLE.r68force כופה) + 4 חפצים h68_ (שנורקל בבריכה האדומה, פחיות צבע במוסך, תרמוס בסלון, קלידוסקופ במבוא המגדל). גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r68_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},anim={},NOW=0;
function F(id){(C.feats=C.feats||[]).push('r68:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r68_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12),UCN=new T.CylinderGeometry(.15,1,1,10);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r68=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r68_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r68force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR68=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r68games=C.r68games||{})[id]=f;reg(key,id);
}

/* יציאת האדומים: חשבון האותיות. תרגיל כפל "אבב × ג = דדה" שבו כל אות היא ספרה שונה. התבנית נבחרת אקראית ונבדקת שיש לה פתרון יחיד */
try{variant('exit_r','exit_r_cryptarith',function(box,g){
  head(box,'🔤 חשבון האותיות','כל אות מייצגת ספרה אחת (0 עד 9), ואותיות שונות הן ספרות שונות. כוונו את הספרות כך שהכפל יהיה נכון, ואז לחצו "בדקו". ספרה ראשונה בכל מספר אינה אפס.');
  var LET=['א','ב','ג','ד','ה','ו','ז','ח','ט','כ'];
  function val(p,a,o,l){var x=0,j;for(j=0;j<l;j++)x=x*10+a[p[o+j]];return x;}
  function okEq(p,a){if(a[p[0]]===0||a[p[3]]===0||a[p[4]]===0)return false;return val(p,a,0,3)*a[p[3]]===val(p,a,4,3);}
  function solveAll(p,stopAt){var used=[],cur=[],sols=[];(function r(i){if(sols.length>=stopAt)return;if(i===5){if(okEq(p,cur))sols.push(cur.slice());return;}for(var d=0;d<10;d++)if(!used[d]){used[d]=1;cur[i]=d;r(i+1);used[d]=0;}})(0);return sols;}
  var pat,sol,t,k;
  for(t=0;t<500&&!sol;t++){var p=[];for(k=0;k<7;k++)p.push(rnd(5));if(p.indexOf(0)<0||p.indexOf(1)<0||p.indexOf(2)<0||p.indexOf(3)<0||p.indexOf(4)<0)continue;var s=solveAll(p,2);if(s.length===1){pat=p;sol=s[0];}}
  if(!sol){pat=[3,0,0,2,4,4,1];sol=solveAll(pat,1)[0];}
  var lp=LET.slice(),lab=[];for(k=0;k<5;k++)lab.push(lp.splice(rnd(lp.length),1)[0]);
  function word(o,l){var s2='';for(var j=0;j<l;j++)s2+=lab[pat[o+j]];return s2;}
  var eq=el('div','text-align:center;font-size:28px;font-weight:bold;letter-spacing:2px;margin:8px 0;color:#ffe9b0;direction:rtl',word(0,3)+' × '+word(3,1)+' = '+word(4,3),box);
  var row=el('div','display:flex;gap:3px;justify-content:center;margin:6px 0;direction:rtl',null,box);
  var cur=[0,0,0,0,0],cells=[];
  function paint(){for(var i=0;i<5;i++)cells[i].textContent=cur[i];}
  for(k=0;k<5;k++)(function(i){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:3px',null,row);
    el('div','font-size:20px;font-weight:bold;color:#ffe9b0',lab[i],col);
    var up=el('button',BTN+'min-width:0;width:42px','▲',col),c=el('div','width:42px;box-sizing:border-box;height:40px;line-height:40px;text-align:center;font-size:24px;font-weight:bold;border-radius:8px;background:rgba(255,255,255,.14);border:2px solid #9ad',null,col),dn=el('button',BTN+'min-width:0;width:42px','▼',col);
    up.setAttribute('aria-label','הגדילו');dn.setAttribute('aria-label','הקטינו');
    up.onclick=function(){if(g.won)return;cur[i]=(cur[i]+1)%10;paint();sfx('pick');};dn.onclick=function(){if(g.won)return;cur[i]=(cur[i]+9)%10;paint();sfx('pick');};cells[i]=c;})(k);
  var msg=el('div','text-align:center;font-size:15px;min-height:22px;margin:8px 0',null,box);
  var ok=el('button',BTN+'display:block;margin:0 auto;padding:0 22px;font-size:17px','בדקו',box);
  ok.onclick=function(){if(g.won)return;var i,j,dup=false;for(i=0;i<5;i++)for(j=i+1;j<5;j++)if(cur[i]===cur[j])dup=true;
    if(dup){msg.textContent='אותיות שונות חייבות להיות ספרות שונות.';sfx('bad');return;}
    if(okEq(pat,cur)){msg.textContent='🎉 החשבון מסתדר!';sfx('ok');tone(500,760,.25,'sine',.06);g.later(function(){g.win('חשבון האותיות נפתר.');},500);}
    else{msg.textContent='התוצאה עדיין לא נכונה. נסו להגיע לספרה אחרונה מתאימה.';sfx('bad');}};
  paint();
  g.solve=function(){cur=sol.slice();paint();ok.onclick();};
});}catch(e){ERR('game exit_r',e);}

/* מרפסת כחולה: ערימת הלביבות. לחיצה על לביבה הופכת אותה ואת כל מה שמעליה. יש למיין, הקטנה למעלה והגדולה למטה */
try{variant('pool_b','pool_b_pancakes',function(box,g){
  head(box,'🥞 ערימת הלביבות','מרית אחת מכניסים מתחת ללביבה שבחרתם והופכים אותה ואת כל מה שמעליה. סדרו את הערימה: הקטנה למעלה והגדולה למטה.');
  var N=5,st=[],i,sorted=function(a){for(var q=0;q<N;q++)if(a[q]!==q+1)return false;return true;};
  function shuffle(){do{st=[];var pl=[1,2,3,4,5];while(pl.length)st.push(pl.splice(rnd(pl.length),1)[0]);}while(sorted(st));}
  shuffle();
  var CL=['#e8b25c','#d99a3e','#c98a30','#b97a26','#a96a1e'],flips=0;
  var wrap=el('div','display:flex;flex-direction:column;align-items:center;gap:4px;margin:8px 0',null,box),btns=[];
  var cnt=el('div','text-align:center;font-size:15px;margin:4px 0','הפיכות: 0',box);
  var msg=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  function paint(){for(var k=0;k<N;k++){var s=st[k],b=btns[k];b.style.width=(60+s*36)+'px';b.style.background=CL[s-1];b.textContent=String(s);}cnt.textContent='הפיכות: '+flips;}
  function flip(k){var a=st.slice(0,k+1).reverse();for(var q=0;q<=k;q++)st[q]=a[q];flips++;paint();}
  for(i=0;i<N;i++)(function(k){var b=el('button',BTN+'height:48px;border-radius:24px;font-size:20px;font-weight:bold;color:#3a2000;border:2px solid #7a4a12',null,wrap);b.setAttribute('aria-label','הפכו מכאן ולמעלה');
    b.onclick=function(){if(g.won)return;flip(k);sfx('pick');if(sorted(st)){msg.textContent='🎉 הערימה מסודרת!';sfx('ok');tone(480,720,.25,'sine',.06);g.later(function(){g.win('ערימת הלביבות סודרה.');},500);}};btns.push(b);})(i);
  var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px;font-size:15px','ערימה חדשה',box);rs.onclick=function(){if(g.won)return;shuffle();flips=0;msg.textContent='';paint();};
  paint();
  g.solve=function(){for(var s=N-1;s>0;s--){var m=0,q;for(q=1;q<=s;q++)if(st[q]>st[m])m=q;if(m===s)continue;if(m>0)flip(m);flip(s);}if(sorted(st)){sfx('ok');g.later(function(){g.win('ערימת הלביבות סודרה.');},100);}};
});}catch(e){ERR('game pool_b',e);}

/* ===== חפצים ===== */
/* 1. מרפסת בריכה אדומה: מתקן שנורקל. מסכה, שנורקל וסנפירים, לחיצה משחררת בועות */
try{var sg=grp(-4.5,0,-11.6,.5),sT=-9,BUB=[],bm=new T.MeshBasicMaterial({color:0xcfefff,transparent:true,opacity:.5,depthWrite:false});
  cy(sg,.22,.05,M(0x4a3a2a,.7),0,.025,0);cy(sg,.04,1.4,M(0x6a4a2a,.7),0,.75,0);bx(sg,.5,.04,.04,M(0x6a4a2a,.7),.2,1.42,0);
  var mk=new T.Group();mk.position.set(.38,1.28,0);sg.add(mk);
  bx(mk,.26,.14,.04,M(0x1c2530,.5),0,0,0);bx(mk,.2,.1,.03,new T.MeshStandardMaterial({color:0x6cc6e8,roughness:.1,metalness:.3,transparent:true,opacity:.65}),0,0,.02);bx(mk,.3,.03,.02,M(0xff8f1f,.6),0,.07,-.02);
  var sn=new T.Group();sn.position.set(.42,1.4,0);sg.add(sn);cy(sn,.015,.4,M(0xffd21f,.5),0,-.2,0);bx(sn,.05,.03,.03,M(0xff5a2a,.5),0,-.4,0);bx(sn,.06,.015,.05,M(0xffd21f,.5),0,0,0);
  var fn=M(0x1fb5a0,.6);
  var f1=bx(sg,.18,.55,.03,fn,-.15,.3,.14);f1.rotation.x=-.28;f1.rotation.z=.12;var f2=bx(sg,.18,.55,.03,fn,.1,.3,.17);f2.rotation.x=-.3;f2.rotation.z=-.1;
  for(var u=0;u<4;u++){var bb=new T.Mesh(US,bm);bb.visible=false;sg.add(bb);BUB.push(bb);}
  anim.sg=function(t){if(!inRoom('pool_r'))return;var p=(t-sT)/2.6;if(p<0||p>1){if(BUB[0].visible){for(var i=0;i<4;i++)BUB[i].visible=false;mk.rotation.z=0;sn.rotation.z=0;}return;}
    mk.rotation.z=Math.sin(p*18)*.25*(1-p);sn.rotation.z=Math.sin(p*14)*.2*(1-p);
    for(var i=0;i<4;i++){var q=p*1.6-i*.2;if(q<0||q>1){BUB[i].visible=false;continue;}BUB[i].visible=true;var s=.025+i*.008;BUB[i].scale.set(s,s,s);BUB[i].position.set(.4+Math.sin(q*9+i)*.05,1.2+q*.9,.06);}};
  hit('h68_snorkel',-4.5,.9,-11.6,.7,function(){sT=NOW;sfx('pick');tone(500,900,.5,'sine',.04);say(['🤿 מסכה, שנורקל וסנפירים. הבריכה רדודה, אבל הציוד מלא ביטחון.','🤿 בלוּפ בלוּפ. מישהו רוצה לראות את הדגים של הסופגניות.','🤿 שנורקל צהוב. הוא עובד גם על כיסא נוח.']);});
  reg('pool_r_snorkel','pool_r');}catch(e){ERR('snorkel',e);}

/* 2. מוסך: ערימת פחיות צבע עם מכחול, הפחית העליונה פותחת מכסה ומטפטפת */
try{var pg=grp(8.7,0,5.5,0),pT=-9,pl=new T.Group();
  var cc=[0xd32f2f,0x1e88e5,0xfdd835];
  cy(pg,.2,.3,M(0x9aa0a8,.4,.7),-.2,.15,0);cy(pg,.2,.3,M(0x9aa0a8,.4,.7),.22,.15,.02);cy(pg,.2,.3,M(0x9aa0a8,.4,.7),.01,.45,0);
  cy(pg,.205,.1,M(cc[0],.6),-.2,.15,0);cy(pg,.205,.1,M(cc[1],.6),.22,.15,.02);cy(pg,.205,.1,M(cc[2],.6),.01,.45,0);
  pl.position.set(.01,.61,0);pg.add(pl);cy(pl,.21,.025,M(0x9aa0a8,.4,.7),0,0,0);
  var dp=sp(pg,.03,.12,.03,M(cc[2],.5),.17,.45,.19);dp.visible=false;var drip=sp(pg,.04,.025,.04,M(cc[2],.5),.17,.003,.19);drip.visible=false;
  var br=new T.Group();br.position.set(-.1,.55,.1);br.rotation.set(0,.5,1.05);pg.add(br);cy(br,.015,.3,M(0xb98a52,.7),0,0,0);cy(br,.028,.08,M(0xaaaaaa,.4,.6),0,.18,0);cy(br,.03,.07,M(cc[2],.6),0,.25,0);
  anim.pg=function(t){if(!inRoom('garage'))return;var p=(t-pT)/3;if(p<0||p>1){if(pl.position.y!==.61||dp.visible){pl.position.set(.01,.61,0);pl.rotation.set(0,0,0);dp.visible=false;drip.visible=false;}return;}
    var o=p<.15?p/.15:(p>.75?Math.max(0,(1-p)/.25):1);pl.position.y=.61+o*.28;pl.rotation.z=o*.6;pl.rotation.x=o*.3;
    dp.visible=p>.2&&p<.85;if(dp.visible){var q=(p-.2)/.65;dp.position.y=.4-q*.4;var s=.025+q*.01;dp.scale.set(s,.1,s);drip.visible=q>.9;drip.scale.setScalar(.04+(q-.9)*.8);}};
  hit('h68_paintcans',8.7,.5,5.5,.6,function(){pT=NOW;sfx('pick');tone(180,260,.2,'square',.03);say(['🎨 פחיות צבע. המכסה קופץ והצהוב מטפטף על הרצפה, כרגיל.','🎨 אדום, כחול וצהוב. אפשר להכין מהם כל צבע חוץ מסדר.','🎨 על הפחית כתוב "מנערים לפני שימוש". אף אחד לא ניער.']);});
  reg('garage_paintcans','garage');}catch(e){ERR('paintcans',e);}

/* 3. סלון: שולחן קטן עם תרמוס וכוסות, לחיצה פותחת מכסה ועולה אדים */
try{var tg=grp(3.5,0,-3.45,0),tT=-9,STM=[],sm=new T.MeshBasicMaterial({color:0xf2f2f2,transparent:true,opacity:.35,depthWrite:false});
  cy(tg,.26,.05,M(0x5a3d22,.6),0,.55,0);cy(tg,.04,.5,M(0x5a3d22,.6),0,.27,0);cy(tg,.2,.04,M(0x5a3d22,.6),0,.02,0);
  cy(tg,.07,.34,M(0xb0242a,.4,.2),-.06,.74,.02);cy(tg,.075,.03,M(0xc8ccd2,.3,.8),-.06,.57,.02);
  var cap=new T.Group();cap.position.set(-.06,.92,.02);tg.add(cap);cy(cap,.065,.07,M(0xc8ccd2,.3,.8),0,.03,0);
  cy(tg,.04,.07,M(0xf3ead0,.5),.13,.61,.08);cy(tg,.04,.07,M(0x3a7ac0,.5),.15,.61,-.08);
  for(var u=0;u<3;u++){var sx=new T.Mesh(US,sm);sx.visible=false;tg.add(sx);STM.push(sx);}
  anim.tg=function(t){if(!inRoom('hall'))return;var p=(t-tT)/3.5;if(p<0||p>1){if(STM[0].visible||cap.position.y>.93){for(var i=0;i<3;i++)STM[i].visible=false;cap.position.y=.92;cap.rotation.z=0;}return;}
    var o=p<.1?p/.1:(p>.85?(1-p)/.15:1);cap.position.y=.92+o*.1;cap.rotation.z=o*.5;
    for(var i=0;i<3;i++){var q=p*1.5-i*.18;if(q<0||q>1){STM[i].visible=false;continue;}STM[i].visible=true;var s=.04+q*.1;STM[i].scale.set(s,s*1.3,s);STM[i].position.set(-.06+Math.sin(q*7+i*2)*.05,1.0+q*.5,.02);}};
  hit('h68_thermos',3.5,.8,-3.45,.5,function(){tT=NOW;sfx('pick');tone(300,200,.3,'sine',.03);say(['☕ תרמוס חם. הוא שומר על חום כבר מאז החנוכה הקודמת.','☕ אדים עולים. בפנים תה, או לפחות משהו שמתיימר להיות תה.','☕ שתי כוסות ותרמוס אחד. כנראה מישהו יצטרך לחכות.']);});
  reg('hall_thermos','hall');}catch(e){ERR('thermos',e);}

/* 4. מבוא המגדל: קלידוסקופ פליז על חצובה, לחיצה מסובבת את הדוגמה הצבעונית */
try{var kg=grp(1.9,0,-7.3,.6),kT=-9,kd=new T.Group(),ks=0;
  for(var u2=0;u2<3;u2++){var lg=bx(kg,.03,.9,.03,M(0x4a3320,.7),Math.sin(u2*2.094)*.18,.45,Math.cos(u2*2.094)*.18);lg.rotation.set(Math.cos(u2*2.094)*.2,0,-Math.sin(u2*2.094)*.2);}
  var tube=new T.Group();tube.position.set(0,.95,0);tube.rotation.y=-.35;kg.add(tube);
  var tb=cy(tube,.06,.55,M(0xc9a24b,.35,.7),0,0,0);tb.rotation.x=PI/2;
  var ey=cy(tube,.04,.06,M(0x2a2a2a,.5),0,0,.3);ey.rotation.x=PI/2;
  kd.position.set(0,0,-.29);tube.add(kd);var disc=cy(kd,.055,.01,M(0x15151a,.5),0,0,0);disc.rotation.x=PI/2;
  var kc=[0xe53935,0xfdd835,0x43a047,0x1e88e5,0x8e24aa,0xfb8c00];
  for(var u3=0;u3<6;u3++){var kb=bx(kd,.03,.03,.01,MB(kc[u3]),Math.cos(u3*1.047)*.032,Math.sin(u3*1.047)*.032,-.008);kb.rotation.z=u3*1.047;}
  anim.kg=function(t){if(!inRoom('tower'))return;var a=kT>t-3?Math.max(0,1-(t-kT)/3):0;ks+=(.15+a*7)*.016;kd.rotation.z=ks;};
  hit('h68_kaleido',1.9,.9,-7.3,.55,function(){kT=NOW;sfx('pick');tone(700,1000,.25,'triangle',.04);say(['🔭 קלידוסקופ. בפנים אותה חנוכייה, רק בשש וחצי גרסאות.','🔭 מסתכלים ורואים כוכב צבעוני. מסובבים ורואים כוכב אחר.','🔭 הצבעים מתערבבים לפי מצב הרוח של הצינור.']);});
  reg('tower_kaleido','tower');}catch(e){ERR('kaleido',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
