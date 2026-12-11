/* wing_r52_ground: קומת הקרקע, ריצה 51. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r52force כופה, CASTLE.r52games[id]):
   "מעבר הסביבונים" (exit_b), "פענוח הזרקורים" (studio) + 4 אביזרים: מצפן (tower), רולודקס (archive), מגבה (garage), קוקטייל (pool_r). בלי אורות. */

addWing('r52_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r52_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r52=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r52_'+key]=room;C.feats.push('r52:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r52force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR52=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r52games=C.r52games||{};C.r52games[id]=f;reg('game_'+key,id);
}







/* ===== משחק 1: מעבר הסביבונים (exit_b). 3 נרות מול 3 סביבונים מחליפים צדדים ===== */
try{variant('exit_b','dreidelpass',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕯️ מעבר הסביבונים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הנרות צועדים ימינה והסביבונים שמאלה. אפשר לצעוד למשבצת ריקה או לקפוץ מעל כלי של הצד השני. החליפו את הצדדים.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var wrap=el('div','display:flex;gap:3px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var s0='LLL_RRR',goal='RRR_LLL',s=s0,cells=[],mv=0;
  function moves(q){var out=[];for(var i=0;i<7;i++){var c=q[i];if(c==='_')continue;var d=c==='L'?1:-1,j=i+d;
    if(q[j]==='_')out.push([i,j]);else if(q[j]&&q[j]!==c&&q[i+2*d]==='_')out.push([i,i+2*d]);}return out;}
  function apply(q,m){var a=q.split('');a[m[1]]=a[m[0]];a[m[0]]='_';return a.join('');}
  function paint(){for(var i=0;i<7;i++){var c=s[i];cells[i].textContent=c==='L'?'🕯️':c==='R'?'🌀':'';cells[i].style.background=c==='_'?'rgba(255,255,255,.04)':'rgba(255,255,255,.14)';}}
  function tap(i){if(g.won||g.dead)return;var m=moves(s).filter(function(x){return x[0]===i;})[0];
    if(!m){tone(200,150,.08,'square',.03);return;}
    s=apply(s,m);mv++;tone(420+mv*10,480+mv*10,.06,'triangle',.04);paint();
    if(s===goal){st.textContent='🎉 הצדדים הוחלפו ב-'+mv+' מהלכים';sfx('ok');g.later(function(){g.win('החלפתם את הנרות והסביבונים במעבר היציאה הכחול.');},500);}
    else if(!moves(s).length){st.textContent='נתקעתם. לחצו "מההתחלה".';}
    else st.textContent='מהלכים: '+mv;}
  for(var i=0;i<7;i++)(function(k){var b=el('button',BTN+'width:36px;height:52px;min-width:0;padding:0;overflow:hidden;font-size:20px',null,wrap);b.setAttribute('aria-label','משבצת '+(k+1));b.onclick=function(){tap(k);};cells.push(b);})(i);
  var rs=el('button',BTN+'display:block;margin:8px auto;width:auto;padding:0 18px','↺ מההתחלה',box);
  rs.onclick=function(){if(g.won)return;s=s0;mv=0;st.textContent='';paint();};
  paint();st.textContent='לחצו על כלי כדי להזיז';
  g.solve=function(){if(s===goal)return;var prev={},q=[s],seen={};seen[s]=1;var end=null;
    while(q.length&&!end){var u=q.shift();var ms=moves(u);for(var k=0;k<ms.length;k++){var v=apply(u,ms[k]);if(seen[v])continue;seen[v]=1;prev[v]=[u,ms[k]];if(v===goal){end=v;break;}q.push(v);}}
    var path=[];while(end&&end!==s){path.unshift(prev[end][1]);end=prev[end][0];}
    path.forEach(function(m){cells[m[0]].onclick();});};
});}catch(e){ERR('dreidelpass',e);}

/* ===== משחק 2: פענוח הזרקורים (studio). מאסטרמיינד: 4 צבעים שונים מתוך 6, 8 ניסיונות ===== */
try{variant('studio','lightcode',function(box,done,g){
  var COL=['🔴','🟡','🔵','🟢','🟣','🟠'],TRIES=8;
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎬 פענוח הזרקורים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','4 זרקורים בצבעים שונים מתוך 6. לחצו על משבצת להחלפת צבע ואז "בדקו". ✔ צבע נכון במקום נכון, ○ צבע נכון במקום אחר. יש '+TRIES+' ניסיונות.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:4px',null,box);
  var logEl=el('div','direction:ltr;font-size:20px;line-height:1.5;text-align:center;min-height:30px;max-height:170px;overflow:auto',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var sec=[],pool=[0,1,2,3,4,5];while(sec.length<4)sec.push(pool.splice(rnd(pool.length),1)[0]);
  var cur=[0,1,2,3],hist=[],slots=[];
  function fb(a,b){var ex=0,mi=0;for(var i=0;i<4;i++){if(a[i]===b[i])ex++;else if(b.indexOf(a[i])>=0)mi++;}return [ex,mi];}
  function paint(){for(var i=0;i<4;i++)slots[i].textContent=COL[cur[i]];}
  for(var i=0;i<4;i++)(function(k){var b=el('button',BTN+'width:56px;height:56px;font-size:30px',null,row);b.setAttribute('aria-label','זרקור '+(k+1));b.onclick=function(){if(g.won||g.dead)return;cur[k]=(cur[k]+1)%6;tone(300+cur[k]*60,320+cur[k]*60,.04,'triangle',.03);paint();};slots.push(b);})(i);
  var go=el('button',BTN+'display:block;margin:6px auto;width:auto;padding:0 22px','בדקו',box);
  go.onclick=function(){if(g.won||g.dead)return;var r=fb(cur,sec);hist.push([cur.slice(),r]);
    el('div',null,cur.map(function(c){return COL[c];}).join('')+'  '+'✔'.repeat(r[0])+'○'.repeat(r[1]),logEl);logEl.scrollTop=1e5;
    if(r[0]===4){st.textContent='🎉 פוענח ב-'+hist.length+' ניסיונות';sfx('ok');g.later(function(){g.win('פיענחתם את צבעי הזרקורים בחדר ההפקה.');},500);return;}
    tone(240,200,.1,'sawtooth',.03);
    if(hist.length>=TRIES){st.textContent='נגמרו הניסיונות. מתחילים מחדש עם אותם זרקורים.';hist=[];logEl.textContent='';}
    else st.textContent='נותרו '+(TRIES-hist.length)+' ניסיונות';};
  paint();st.textContent='נותרו '+TRIES+' ניסיונות';
  g.solve=function(){var n=0;while(!g.won&&n++<30){var best=null;
    for(var a=0;a<6&&!best;a++)for(var b=0;b<6&&!best;b++)for(var c=0;c<6&&!best;c++)for(var d=0;d<6&&!best;d++){var cand=[a,b,c,d];
      if(new Set(cand).size<4)continue;var ok=true;for(var h=0;h<hist.length;h++){var f=fb(cand,hist[h][0]),r=hist[h][1];if(f[0]!==r[0]||f[1]!==r[1]){ok=false;break;}}
      if(ok)best=cand;}
    if(!best)best=sec.slice();cur=best.slice();paint();go.onclick();}};
});}catch(e){ERR('lightcode',e);}

/* ===== אביזרים ===== */
/* 1. מבוא המגדל: מצפן ענק על עמוד, המחט מתנדנדת וצפונה */
try{var CX=-2.2,CZ=-7.2,cg=grp(CX,0,CZ,0),cn=new T.Group(),cs=0,cA=0;
  cy(cg,.22,.06,M(0x3a2a1a,.7),0,.03,0);cy(cg,.07,.95,M(0x6b4a2a,.6),0,.5,0);
  cy(cg,.3,.06,M(0xc9a02c,.35,.7),0,1.02,0);cy(cg,.26,.02,M(0xf3ead0,.8),0,1.06,0);
  var cring=new T.Mesh(new T.TorusGeometry(.28,.018,6,24),M(0xc9a02c,.35,.7));cring.rotation.x=PI/2;cring.position.y=1.05;cg.add(cring);
  [0,1,2,3].forEach(function(i){var t=new T.Group();t.rotation.y=i*PI/2;bx(t,.012,.005,.05,M(0x222222,.8),0,1.075,-.2);cg.add(t);});
  cn.position.y=1.09;cg.add(cn);
  var nr=new T.Mesh(new T.ConeGeometry(.035,.4,4),M(0xcc2222,.5));nr.rotation.x=-PI/2;nr.position.z=-.2;cn.add(nr);
  var nw=new T.Mesh(new T.ConeGeometry(.035,.4,4),M(0xeeeeee,.5));nw.rotation.x=PI/2;nw.position.z=.2;cn.add(nw);
  sp(cn,.025,.025,.025,M(0xc9a02c,.3,.8),0,.01,0);
  A.push(function(t){if(!near(CX,CZ,7))return;if(cs>0){cA+=cs*.3;cs=Math.max(0,cs-.02);}else cA*=.96;cn.rotation.y=cA+Math.sin(t*1.3)*.12+Math.sin(t*3.1)*.03;});
  hit('h52_compass',CX,1.1,CZ,.6,function(){cs=1.6;sfx('pick');tone(600,1000,.25,'triangle',.04);C.toast(['🧭 המחט סחררה ושבה צפונה. לפחות מישהו כאן יודע לאן הוא הולך.','🧭 המצפן מצביע צפונה, אל המדרגות. כנראה גם הוא רוצה לעלות.'][rnd(2)]);});
  reg('tower_compass','tower');}catch(e){ERR('compass',e);}


/* 3. מוסך: מגבה הידראולי מרים מכונית צעצוע */
try{var JX=6.2,JZ=9.5,jg=grp(JX,0,JZ,-.3),jp,jcar=new T.Group(),jt=0,jy=0;
  bx(jg,.6,.1,.3,M(0xcc3322,.5,.3),0,.05,0);cy(jg,.09,.3,M(0xaa2a1a,.5,.4),0,.24,0);
  jp=cy(jg,.055,.4,M(0xcfd3d8,.25,.9),0,.5,0);
  bx(jg,.2,.04,.2,M(0x333a40,.5,.6),0,.2,0);
  var top=bx(jg,.3,.04,.2,M(0x333a40,.5,.6),0,.73,0);
  jcar.position.y=.78;jg.add(jcar);
  bx(jcar,.34,.07,.16,M(0x2a6ac0,.4,.3),0,.05,0);bx(jcar,.18,.06,.14,M(0x9ec8f0,.2,.2),-.02,.11,0);
  [[-.11,.07],[.11,.07],[-.11,-.07],[.11,-.07]].forEach(function(w){var wh=cy(jcar,.035,.03,M(0x111111,.8),w[0],.02,w[1]);wh.rotation.x=PI/2;});
  bx(jg,.5,.03,.03,M(0x333a40,.5,.6),.45,.12,.0);
  A.push(function(t){if(!near(JX,JZ,7))return;jt=Math.max(0,jt-.016);var target=.2+.8*(.5+.5*Math.sin(t*.5))+(jt>0?.4*Math.abs(Math.sin(jt*12)):0);
    jy+=(target-jy)*.08;var h=.12+jy*.34;jp.scale.set(.055,h,.055);jp.position.y=.3+h/2;top.position.y=.3+h+.02;jcar.position.y=.34+h;jcar.rotation.z=Math.sin(t*.8)*.02;});
  hit('h52_jack',JX,.6,JZ,.6,function(){jt=1.2;sfx('pick');for(var i=0;i<4;i++)tone(180+i*40,220+i*40,.07,'sawtooth',.03);C.toast(['🚗 המגבה פוצץ פומפה והמכונית הקטנה קפצה. היא לא התלוננה.','🚗 מכונית צעצוע על מגבה אמיתי. כבר מזמן לא היה כאן כוח עבודה כזה.'][rnd(2)]);});
  reg('garage_jack','garage');}catch(e){ERR('jack',e);}

/* 4. מרפסת בריכה אדומה: שולחן קטן עם קוקטייל, קרח צף ושמשייה מסתובבת */
try{var QX=-5.2,QZ=-5.3,qg=grp(QX,0,QZ,0),qu=new T.Group(),qi1,qi2,qs=0;
  cy(qg,.2,.04,M(0x2a2a2a,.6),0,.02,0);cy(qg,.025,.6,M(0xcfd3d8,.3,.8),0,.34,0);cy(qg,.22,.03,M(0xf0f0f0,.5),0,.66,0);
  var gl=new T.MeshStandardMaterial({color:0xcfe8f5,transparent:true,opacity:.35,roughness:.1});
  cy(qg,.08,.2,gl,0,.78,0);cy(qg,.07,.14,new T.MeshStandardMaterial({color:0xff8a1a,transparent:true,opacity:.8,roughness:.3}),0,.75,0);
  var ic=M(0xe8f6ff,.2);qi1=bx(qg,.04,.04,.04,ic,-.02,.82,.01);qi2=bx(qg,.035,.035,.035,ic,.025,.82,-.02);
  var strw=bx(qg,.012,.2,.012,M(0xdd2255,.5),.03,.9,.02);strw.rotation.z=-.25;
  qu.position.set(-.04,.92,0);qg.add(qu);
  cy(qu,.004,.2,M(0x7a5a2a,.6),0,0,0);var um=new T.Mesh(new T.ConeGeometry(.1,.07,8),M(0xe53935,.7));um.position.y=.11;qu.add(um);
  var um2=new T.Mesh(new T.ConeGeometry(.1,.02,8),M(0xffffff,.7));um2.position.y=.09;um2.scale.set(.7,1,.7);qu.add(um2);
  sp(qg,.03,.04,.03,M(0xffd23f,.6),.1,.72,.1);
  A.push(function(t){if(!near(QX,QZ,7))return;qs=Math.max(0,qs-.016);qu.rotation.y=t*.4+(qs>0?qs*qs*12:0);qi1.position.y=.82+Math.sin(t*1.8)*.012;qi1.rotation.y=t*.5;qi2.position.y=.82+Math.sin(t*2.1+1)*.012;qi2.rotation.x=t*.4;});
  hit('h52_cocktail',QX,.8,QZ,.5,function(){qs=1.5;sfx('pick');tone(1200,1500,.08,'sine',.03);tone(1500,1800,.08,'sine',.03);C.toast(['🍹 קוקטייל כתום עם שמשייה. אבל כבר מזמן אין בו מישהו שישתה.','🍹 הקרח מתנדנד בכוס. מישהו חיכה כאן לחבר ולא הגיע.'][rnd(2)]);});
  reg('poolr_cocktail','pool_r');}catch(e){ERR('cocktail',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
