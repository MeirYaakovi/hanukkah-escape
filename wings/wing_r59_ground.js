/* wing_r59_ground: קומת הקרקע, ריצה 59. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r59force כופה, CASTLE.r59games[id]):
   "ניים הנרות" (hall), "ערימת הספרים" (archive) + 3 אביזרים: ספינה בבקבוק (pool_b), כדור שלג (pool_r), לפיד קיר (tower). בלי אורות. */

addWing('r59_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r59_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r59gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r59_'+key]=room;C.feats.push('r59:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r59force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR59=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r59games=C.r59games||{};C.r59games[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: ניים הנרות (hall). לוקחים 1-3 נרות, מי שלוקח את האחרון מנצח ===== */
try{variant('hall','nimcandles',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕯️ ניים הנרות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','לוקחים בתורות 1, 2 או 3 נרות מהשורה. מי שמכבה את הנר האחרון מנצח. אתם פותחים.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var row=el('div','text-align:center;font-size:26px;line-height:1.3;min-height:70px;direction:ltr;word-break:break-all',null,box);
  var bar=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box);
  var n=0,bs=[];
  function fresh(){var opts=[9,10,11,13,14,15];n=opts[rnd(opts.length)];paint();st.textContent='התור שלכם';}
  function paint(){row.textContent='🕯️'.repeat(n);for(var i=0;i<3;i++)bs[i].style.opacity=(i+1)<=n?'1':'.35';}
  function take(k){if(g.won||g.dead||k>n)return;n-=k;tone(500,420,.06,'triangle',.04);paint();
    if(n===0){st.textContent='🎉 כיביתם את הנר האחרון';sfx('ok');g.later(function(){g.win('ניצחתם את משחק הנרות בסלון.');},500);return;}
    var c=n%4||1;n-=c;paint();
    if(n===0){st.textContent='הסלון כיבה את הנר האחרון. מתחילים שוב.';tone(240,180,.15,'sawtooth',.04);g.later(fresh,900);}
    else st.textContent='הסלון לקח '+c+'. התור שלכם';}
  for(var i=1;i<=3;i++)(function(k){var b=el('button',BTN+'width:80px;height:56px;font-size:20px','לוקחים '+k,bar);b.onclick=function(){take(k);};bs.push(b);})(i);
  fresh();
  g.solve=function(){var z=0;while(!g.won&&z++<20){var m=n%4||1;bs[m-1].onclick();}};
});}catch(e){ERR('nimcandles',e);}

/* ===== משחק 2: ערימת הספרים (archive). הפיכת ערימה מהחלק העליון עד הספר שנבחר, הקטן למעלה ===== */
try{variant('archive','bookflip',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','📚 ערימת הספרים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','לחיצה על ספר הופכת את כל הערימה מלמעלה עד אליו. סדרו מהדק למעלה ועד העבה למטה.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:4px',null,box);
  var col=el('div','display:flex;flex-direction:column;gap:4px;align-items:center;margin:6px 0',null,box);
  var N=5,s=[],bs=[],mv=0,CL=['#8b3a3a','#3a6b8b','#5b8b3a','#8b6b3a','#6b3a8b'];
  function sorted(){for(var i=0;i<N;i++)if(s[i]!==i+1)return false;return true;}
  do{s=[1,2,3,4,5];for(var i=N-1;i>0;i--){var j=rnd(i+1),t=s[i];s[i]=s[j];s[j]=t;}}while(sorted()||s[0]===1&&s[1]===2);
  function paint(){for(var i=0;i<N;i++){var v=s[i];bs[i].style.width=(70+v*34)+'px';bs[i].style.background=CL[v-1];bs[i].textContent=v;}}
  function flip(k){if(g.won||g.dead)return;var a=s.slice(0,k+1).reverse();for(var i=0;i<=k;i++)s[i]=a[i];mv++;tone(300+k*50,360+k*50,.07,'triangle',.04);paint();
    if(sorted()){st.textContent='🎉 סודר ב-'+mv+' הפיכות';sfx('ok');g.later(function(){g.win('סידרתם את ערימת הספרים בארכיון.');},500);}else st.textContent='הפיכות: '+mv;}
  for(var i=0;i<N;i++)(function(k){var b=el('button',BTN+'height:48px;min-width:0;color:#fff;font-weight:bold;border-radius:6px',null,col);b.setAttribute('aria-label','ספר '+(k+1));b.onclick=function(){flip(k);};bs.push(b);})(i);
  paint();st.textContent='לחצו על ספר';
  g.solve=function(){var z=0;while(!g.won&&z++<30){var mx=N;while(mx>1&&s[mx-1]===mx)mx--;if(mx<=1)break;var p=s.indexOf(mx);if(p===mx-1)continue;if(p>0)bs[p].onclick();bs[mx-1].onclick();}};
});}catch(e){ERR('bookflip',e);}

/* ===== אביזרים ===== */

/* 1. מרפסת כחולה: ספינה בבקבוק על מעמד, מתנדנדת */
try{var SX=7.0,SZ=-5.7,sg=grp(SX,0,SZ,.2),sb=new T.Group();
  bx(sg,.5,.05,.28,M(0x5a3a1e,.6),0,.62,0);bx(sg,.62,.03,.2,M(0x3a2410,.7),0,.65,0);
  [[-.18,-.07],[.18,.07],[-.18,.07],[.18,-.07]].forEach(function(p){bx(sg,.04,.6,.04,M(0x5a3a1e,.6),p[0],.3,p[1]);});
  sb.position.set(0,.78,0);sg.add(sb);
  var gm=new T.MeshStandardMaterial({color:0xbfe3ea,transparent:true,opacity:.28,roughness:.08});
  var bt=cy(sb,.1,.4,gm,0,0,0);bt.rotation.z=PI/2;var bn=cy(sb,.035,.16,gm,.28,0,0);bn.rotation.z=PI/2;
  var ck=cy(sb,.04,.04,M(0x8a5a2a,.7),.37,0,0);ck.rotation.z=PI/2;
  var sh=new T.Group();sh.position.set(0,-.06,0);sb.add(sh);
  bx(sh,.2,.04,.06,M(0x7a4a22,.6),0,0,0);bx(sh,.012,.14,.012,M(0x5a3a1e,.6),0,.09,0);bx(sh,.1,.09,.006,M(0xf5f0e0,.8),0,.1,0);
  bx(sb,.34,.04,.14,M(0x3a7ab0,.4),0,-.075,0);
  A.push(function(t){if(!near(SX,SZ,7))return;ss=Math.max(0,ss-.016);sb.rotation.x=Math.sin(t*1.1)*.03+Math.sin(t*14)*.04*ss*ss;sh.rotation.z=Math.sin(t*1.1+1)*.08+ss*Math.sin(t*9)*.15;sh.position.y=-.06+Math.sin(t*1.1)*.006;});
  var ss=0;
  hit('h59_shipbottle',SX,.85,SZ,.5,function(){ss=1.4;sfx('pick');tone(500,380,.2,'sine',.04);C.toast(['⛵ הספינה בבקבוק התנדנדה. איכשהו הצליחו להכניס אותה בלי לשבור את הצוואר.','⛵ ספינה קטנה בתוך בקבוק. כל היום בים ועדיין לא הגיעה לשום מקום.'][rnd(2)]);});
  reg('poolb_shipbottle','pool_b');}catch(e){ERR('shipbottle',e);}

/* 2. מרפסת אדומה: כדור שלג על שולחנון עם חנוכיה, פתיתים מסתחררים */
try{var GX=-6.4,GZ=-5.75,gg=grp(GX,0,GZ,.5),gs=0,fl=[],gin=new T.Group();
  cy(gg,.3,.05,M(0x4a2e1a,.6),0,.025,0);cy(gg,.05,.8,M(0x5a3a1e,.6),0,.45,0);cy(gg,.25,.04,M(0x4a2e1a,.6),0,.87,0);
  cy(gg,.17,.07,M(0x2a2a2a,.5,.4),0,.92,0);
  var gl2=new T.MeshStandardMaterial({color:0xcfe8f5,transparent:true,opacity:.22,roughness:.05});
  sp(gg,.2,.2,.2,gl2,0,1.1,0);gin.position.set(0,.95,0);gg.add(gin);
  bx(gin,.14,.015,.03,M(0xc9a02c,.35,.7),0,.02,0);cy(gin,.01,.06,M(0xc9a02c,.35,.7),0,.05,0);
  var fm=new T.MeshStandardMaterial({color:0xffd23f,emissive:0xff9a1a,emissiveIntensity:.8});
  [-.06,-.04,-.02,0,.02,.04,.06].forEach(function(x){cy(gin,.004,.03,M(0xf5f0e0,.7),x,.09,0);sp(gin,.005,.008,.005,fm,x,.115,0);});
  var sm=new T.MeshBasicMaterial({color:0xffffff}),sg2=new T.BoxGeometry(1,1,1);
  for(var q=0;q<22;q++){var f=new T.Mesh(sg2,sm);f.scale.set(.008,.008,.008);gin.add(f);fl.push({m:f,a:Math.random()*6.28,r:.02+Math.random()*.13,y:Math.random(),sp:.15+Math.random()*.2});}
  A.push(function(t){if(!near(GX,GZ,7))return;gs=Math.max(0,gs-.016);var k=gs>0?1+gs*6:1;
    for(var i=0;i<fl.length;i++){var f=fl[i];f.y-=f.sp*.016*(gs>0?2.5:1);if(f.y<0)f.y+=1;f.a+=.016*(.6+gs*5)*(i%2?1:-1);var h=f.y*.28+.02,rr=f.r*Math.min(1,(.3-f.y*.28)*4);f.m.position.set(Math.cos(f.a)*rr,h+.03,Math.sin(f.a)*rr);}});
  hit('h59_snowglobe',GX,1.05,GZ,.5,function(){gs=2;sfx('pick');tone(1400,900,.3,'sine',.03);tone(1800,1200,.3,'sine',.02);C.toast(['❄️ כדור שלג עם חנוכיה. בחוץ לא יורד שלג, אז הוא מאלתר.','❄️ ניערתם, והשלג ירד על שמונה הנרות. הם לא נבהלו.'][rnd(2)]);});
  reg('poolr_snowglobe','pool_r');}catch(e){ERR('snowglobe',e);}

if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
