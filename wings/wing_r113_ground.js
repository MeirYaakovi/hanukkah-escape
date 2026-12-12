/* wing_r113_ground: קומת הקרקע, ריצה 113. שני משחקי חדר (50/50 מול הקיים, CASTLE.r113force כופה, CASTLE.r113games[id]): "סודוקו הג'לים" (studio, 4x4) ו"ריבוע הפעמונים" (tower, ריבוע קסם 3x3) + 4 אביזרים: שעון קיר (garage), שלט ניאון (studio), צב (pool_b), עציץ תלוי (exit_r). בלי אורות. */

addWing('r113_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r113_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r113gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r113_'+key]=room;C.feats.push('r113:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r113force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR113=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r113games=C.r113games||{};C.r113games[id]=f;reg('game_'+key,id);
}





/* ===== משחק 1: סודוקו הג'לים (studio). רשת 4x4, ארבעה צבעי ג'ל, בכל שורה, עמודה ותא 2x2 כל צבע פעם אחת ===== */
try{variant('studio','gelsudoku',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎨 סודוקו הג׳לים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','ממלאים את הרשת בארבעה צבעי ג׳ל. בכל שורה, בכל עמודה ובכל ריבוע של 2x2 כל צבע מופיע פעם אחת בדיוק. לחיצה על תא מחליפה צבע. התאים הממוסגרים נעולים.',box);
  var COL=['rgba(255,255,255,.08)','#e53935','#43a047','#1e88e5','#fdd835'],SYM=['','א','ב','ג','ד'];
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box),cells=[],V=[],lock=[],sol=[];
  function perm(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var dg=perm([1,2,3,4]),rb=[perm([0,1]),perm([2,3])],cb=[perm([0,1]),perm([2,3])],rows=[rb[0][0],rb[0][1],rb[1][0],rb[1][1]],cols=[cb[0][0],cb[0][1],cb[1][0],cb[1][1]];
  var rr=perm([0,1]);rows=[rr[0]*2+rnd(2),0,0,0];
  rows=[];perm([0,1]).forEach(function(b){perm([0,1]).forEach(function(k){rows.push(b*2+k);});});cols=[];perm([0,1]).forEach(function(b){perm([0,1]).forEach(function(k){cols.push(b*2+k);});});
  for(var r=0;r<4;r++)for(var c=0;c<4;c++){var rr2=rows[r],cc=cols[c];sol.push(dg[(2*(rr2%2)+((rr2/2)|0)+cc)%4]);}
  var keep=perm([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,7);
  for(var i=0;i<16;i++){lock.push(keep.indexOf(i)>=0);V.push(lock[i]?sol[i]:0);}
  function ok(){for(var i=0;i<16;i++)if(!V[i])return false;var sets=[];for(var k=0;k<4;k++){var R=[],Cc=[],Bx=[];for(var m=0;m<4;m++){R.push(V[k*4+m]);Cc.push(V[m*4+k]);Bx.push(V[((k>>1)*2+(m>>1))*4+(k&1)*2+(m&1)]);}sets.push(R,Cc,Bx);}
    return sets.every(function(s){return s.slice().sort().join('')==='1234';});}
  function paint(){for(var i=0;i<16;i++){var b=cells[i];b.style.background=COL[V[i]];b.textContent=SYM[V[i]];b.style.borderColor=lock[i]?'#fff':'rgba(255,255,255,.25)';b.style.borderWidth=lock[i]?'3px':'1px';}
    var f=V.filter(function(v){return v;}).length;st.textContent=f+' מתוך 16 תאים';}
  function tap(i){if(g.won||g.dead||lock[i])return;V[i]=(V[i]+1)%5;tone(300+V[i]*80,330+V[i]*80,.07,'triangle',.05);paint();
    if(ok()){st.textContent='🎉 כל הצבעים במקומם';sfx('ok');g.later(function(){g.win('הג׳לים מסודרים.');},500);}}
  var grid=el('div','display:grid;grid-template-columns:repeat(4,60px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(var i=0;i<16;i++)(function(i){var b=el('button',BTN+'width:60px;height:60px;font-size:22px;font-weight:bold;color:#111;'+(i%4===1?'margin-right:6px;':'')+((i>>2)===1?'':''),null,grid);b.setAttribute('aria-label','תא '+(i+1));b.onclick=function(){tap(i);};cells.push(b);})(i);
  var rs=el('button',BTN+'display:block;margin:4px auto;padding:0 18px','↺ ניקוי',box);rs.onclick=function(){if(g.won)return;for(var i=0;i<16;i++)if(!lock[i])V[i]=0;paint();};
  paint();
  g.solve=function(){for(var i=0;i<16;i++)V[i]=sol[i];paint();if(ok()){sfx('ok');g.later(function(){g.win('הג׳לים מסודרים.');},300);}};
});}catch(e){ERR('gelsudoku',e);}

/* ===== משחק 2: ריבוע הפעמונים (tower). ריבוע קסם 3x3: המספרים 1 עד 9 פעם אחת, כל שורה, עמודה ואלכסון בסכום 15 ===== */
try{variant('tower','bellsquare',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔔 ריבוע הפעמונים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','על כל פעמון מספר מ-1 עד 9, כל מספר פעם אחת. סכום כל שורה, כל עמודה ושני האלכסונים הוא 15. בוחרים תא ואז מספר. התאים הממוסגרים נעולים.',box);
  var base=[2,7,6,9,5,1,4,3,8],S=[],lock=[],V=[],sel=-1,btns=[],pads=[];
  var tr=rnd(8);function idx(r,c){return r*3+c;}
  for(var r=0;r<3;r++)for(var c=0;c<3;c++){var rr=r,cc=c;if(tr&1){cc=2-cc;}if(tr&2){rr=2-rr;}if(tr&4){var t=rr;rr=cc;cc=t;}S.push(base[idx(rr,cc)]);}
  var keepN=[];while(keepN.length<3){var q=rnd(9);if(keepN.indexOf(q)<0)keepN.push(q);}
  for(var i=0;i<9;i++){lock.push(keepN.indexOf(i)>=0);V.push(lock[i]?S[i]:0);}
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  function ok(){if(V.some(function(v){return !v;}))return false;var sm=V.slice().sort().join('');if(sm!=='123456789')return false;var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];return L.every(function(l){return V[l[0]]+V[l[1]]+V[l[2]]===15;});}
  function paint(){for(var i=0;i<9;i++){var b=btns[i];b.textContent=V[i]?String(V[i]):'';b.style.background=i===sel?'rgba(255,210,90,.45)':lock[i]?'rgba(150,150,170,.35)':'rgba(255,255,255,.1)';b.style.borderColor=lock[i]?'#fff':(i===sel?'#ffd25a':'rgba(255,255,255,.3)');}
    var used={};V.forEach(function(v){if(v)used[v]=1;});pads.forEach(function(p,k){p.style.opacity=used[k+1]?'.4':'1';});
    st.textContent=sel<0?'בוחרים פעמון':'עכשיו בוחרים מספר';}
  function put(n){if(g.won||g.dead||sel<0||lock[sel])return;V[sel]=n;tone(400+n*40,430+n*40,.08,'triangle',.05);paint();
    if(ok()){st.textContent='🎉 הפעמונים מאוזנים';sfx('ok');g.later(function(){g.win('הריבוע מאוזן.');},500);}}
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:26px;font-weight:bold',null,grid);b.setAttribute('aria-label','פעמון '+(i+1));b.onclick=function(){if(lock[i]||g.won){tone(200,150,.08,'sawtooth',.04);return;}sel=i;paint();};btns.push(b);})(i);
  var pad=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:4px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  for(var n=1;n<=9;n++)(function(n){var b=el('button',BTN+'width:48px;height:48px',String(n),pad);b.onclick=function(){put(n);};pads.push(b);})(n);
  var cl=el('button',BTN+'width:48px;height:48px','⌫',pad);cl.setAttribute('aria-label','מחיקה');cl.onclick=function(){if(sel>=0&&!lock[sel]&&!g.won){V[sel]=0;paint();}};
  paint();
  g.solve=function(){for(var i=0;i<9;i++)V[i]=S[i];sel=-1;paint();if(ok()){sfx('ok');g.later(function(){g.win('הריבוע מאוזן.');},300);}};
});}catch(e){ERR('bellsquare',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,8);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}

/* 1. המוסך: שעון קיר עגול עם מחוג שניות; מתקתק רק כשהשחקן קרוב */
try{var WX=11.3,WZ=4.17,wg=grp(WX,2.2,WZ,0),wsec,wmin,whr;
  cy(wg,.26,.04,M(0x222222,.5,.3),0,0,0).rotation.x=PI/2;
  var fc=new T.Mesh(new T.CircleGeometry(.23,24),new T.MeshStandardMaterial({map:C.canvasTex(128,128,function(c,w,h){c.fillStyle='#f4efe0';c.fillRect(0,0,w,h);c.fillStyle='#222';for(var i=0;i<12;i++){var a=i*PI/6;c.save();c.translate(w/2,h/2);c.rotate(a);c.fillRect(-2,-60,4,i%3===0?14:8);c.restore();}}),roughness:.6}));fc.position.z=.025;wg.add(fc);
  function hand(l,w,col){var h=new T.Group();h.position.z=.035;wg.add(h);var b=bx(h,w,l,.006,M(col,.5),0,l/2-.02,0);return h;}
  whr=hand(.1,.016,0x111111);wmin=hand(.16,.01,0x111111);wsec=hand(.18,.004,0xc02020);
  A.push(function(t){if(!near(WX,WZ,7))return;var d=new Date(),s=d.getSeconds()+(wsec.userData.jump||0);wsec.rotation.z=-Math.floor(d.getSeconds())*PI/30;wmin.rotation.z=-(d.getMinutes()+d.getSeconds()/60)*PI/30;whr.rotation.z=-((d.getHours()%12)+d.getMinutes()/60)*PI/6;});
  hit('h113_wallclock',WX,2.2,WZ+.1,.8,function(){sfx('pick');tone(900,800,.04,'square',.03);setTimeout(function(){tone(800,700,.04,'square',.03);},500);C.toast(['🕰️ טיק טק. השעון במוסך מראה את הזמן האמיתי, אבל הוא כועס על כל מי שמאחר.','🕰️ המחוג האדום מדלג ברציפות. מכונאי הזמן הזה לא יוצא להפסקות.'][rnd(2)]);});
  reg('garage_wallclock','garage');}catch(e){ERR('wallclock',e);}

/* 2. חדר ההפקה: שלט ניאון "מצלמים" על הקיר המערבי; מהבהב קלות, לחיצה מכבה ומדליקה */
try{var NEX=-3.93,NEZ=7.0,neg=grp(NEX,2.55,NEZ,PI/2),neon=true,nmat,nT=0;
  bx(neg,.9,.34,.03,M(0x151515,.8),0,0,-.02);
  nmat=new T.MeshBasicMaterial({map:C.canvasTex(256,96,function(c,w,h){c.fillStyle='#120606';c.fillRect(0,0,w,h);c.strokeStyle='#ff5a4a';c.lineWidth=5;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#ff6a5a';c.font='bold 52px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.direction='rtl';c.shadowColor='#ff2010';c.shadowBlur=14;c.fillText('מצלמים',w/2,h/2+3);}),transparent:true});
  var np=new T.Mesh(new T.PlaneGeometry(.86,.32),nmat);np.position.z=.001;neg.add(np);
  A.push(function(t){if(!near(NEX,NEZ,7))return;var f=neon?(Math.sin(t*37)>.96?.55:1):.18;nmat.color.setScalar(f);});
  hit('h113_neon',NEX+.15,2.55,NEZ,.8,function(){neon=!neon;sfx('pick');tone(neon?1500:700,neon?1700:500,.1,'sawtooth',.03);C.toast(neon?'💡 השלט נדלק. כולם שותקים, מצלמים.':'💡 השלט כבה. אפשר לדבר בקול רגיל (אבל לא לצעוק).');});
  reg('studio_neon','studio');}catch(e){ERR('neon',e);}

/* 3. מרפסת הבריכה (כחולים): צב שמזיז ראש ורגליים; לחיצה גורמת לו להסתתר בשריון */
try{var TX=10.3,TZ=-12.9,tg=grp(TX,0,TZ,2.4),tsh=M(0x5a6b3a,.9),tsk=M(0x9a9a60,.9),thead,tT0=-99,tleg=[];
  var shell=sp(tg,.22,.1,.28,tsh,0,.14,0);bx(tg,.2,.012,.02,M(0x3a4a28,.9),0,.235,0);bx(tg,.02,.012,.22,M(0x3a4a28,.9),0,.236,0);
  thead=new T.Group();thead.position.set(0,.11,.27);tg.add(thead);sp(thead,.05,.045,.06,tsk,0,0,.05);sp(thead,.01,.01,.01,M(0x111111,.4),.03,.015,.1);sp(thead,.01,.01,.01,M(0x111111,.4),-.03,.015,.1);
  [[-.15,.16],[.15,.16],[-.15,-.16],[.15,-.16]].forEach(function(p){var l=sp(tg,.05,.04,.06,tsk,p[0],.04,p[1]);tleg.push(l);});
  A.push(function(t){if(!near(TX,TZ,8))return;var e=t-tT0,hid=e>=0&&e<4,k=hid?Math.max(0,1-Math.min(e*4,1)+(e>3?(e-3):0)):1;thead.position.z=.05+k*.22;thead.scale.setScalar(.4+.6*k);thead.rotation.x=Math.sin(t*.8)*.1*k;
    tleg.forEach(function(l,i){l.position.z=(i<2?.16:-.16)+Math.sin(t*1.3+i*PI)*.03*k;l.scale.setScalar(.5+.5*k);});});
  hit('h113_tortoise',TX,.15,TZ,.5,function(){tT0=NOW;sfx('pick');tone(160,110,.3,'sine',.04);C.toast(['🐢 הצב הסתתר בשריון. הוא לא ממהר לשום מקום, וגם לא מתכוון להתראיין.','🐢 צב לא יוצא מהשריון עד שמישהו מפסיק ללחוץ עליו. זה כבר חידה בפני עצמה.'][rnd(2)]);});
  reg('poolb_tortoise','pool_b');}catch(e){ERR('tortoise',e);}

/* 4. יציאת האדומים: עציץ תלוי בשרשראות מהתקרה בפינה; מתנדנד קלות, לחיצה מנדנדת חזק */
try{var HX=-9.9,HZ=-2.5,hg=grp(HX,3.2,HZ,0),hs=new T.Group(),hT0=-99,hlf=[];
  hg.add(hs);var pm=M(0xb5623a,.85),lm2=M(0x2f7a35,.8),lm3=M(0x3f9a45,.8);
  [[-.1,-.1],[.1,-.1],[0,.12]].forEach(function(p){var c1=cy(hs,.004,.75,M(0x777777,.5,.6),p[0]*.5,-.4,p[1]*.5);c1.rotation.z=-p[0]*.4;c1.rotation.x=p[1]*.4;});
  cy(hs,.13,.14,pm,0,-.85,0).scale.x=.16;var pot=hs.children[hs.children.length-1];pot.scale.set(.14,.14,.14);cy(hs,.1,.01,M(0x3a2a1a,.9),0,-.78,0);
  for(var i=0;i<9;i++){var a=i/9*PI*2,lf=sp(hs,.05,.012,.14,i%2?lm2:lm3,Math.cos(a)*.12,-.85-.08-(i%3)*.04,Math.sin(a)*.12);lf.rotation.y=-a;lf.rotation.x=.7;hlf.push(lf);}
  sp(hs,.1,.07,.1,lm2,0,-.76,0);
  A.push(function(t){if(!near(HX,HZ,7))return;var e=t-hT0,k=e>=0&&e<4?(1-e/4):0;hs.rotation.z=Math.sin(t*.9)*.03+Math.sin(e*5)*.14*k;hs.rotation.x=Math.sin(t*.7)*.02+Math.cos(e*4.5)*.1*k;});
  hit('h113_hangplant',HX,2.3,HZ,.5,function(){hT0=NOW;sfx('pick');tone(520,420,.15,'triangle',.03);C.toast(['🪴 העציץ התנדנד, וכמה עלים רעדו. הוא תלוי כאן מאז שאף אחד לא זוכר.','🪴 שרשראות חורקות בשקט. הצמח התלוי מצליח להיראות רגוע גם באמצע בריחה.'][rnd(2)]);});
  reg('exitr_hangplant','exit_r');}catch(e){ERR('hangplant',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
