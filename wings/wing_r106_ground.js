/* wing_r106_ground: קומת הקרקע, ריצה 106. שני משחקי חדר (CASTLE.r106force, CASTLE.r106games[id]): שדה הסביבונים, שדה מוקשים (exit_b) + העומק הסודי, ניחוש גבוה/נמוך (pool_b); שלט ניאון (studio), מנורת בנקאים (archive), צפרדע על עלה (pool_r). בלי אורות. */

addWing('r106_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r106_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r106gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r106_'+key]=room;C.feats.push('r106:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r106force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR106=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r106games=C.r106games||{};C.r106games[id]=f;reg('game_'+key,id);
}




/* ===== משחק 1: שדה הסביבונים (exit_b). שדה מוקשים 5x5 עם ארבעה סביבונים חבויים ===== */
try{variant('exit_b','dreidelfield',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔎 שדה הסביבונים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','בין המזוודות מפוזרים ארבעה סביבונים חבויים. כל מספר מראה כמה סביבונים נמצאים בשמונת המשבצות שסביבו. פותחים את כל המשבצות הריקות בלי לדרוך על סביבון. הלחיצה הראשונה תמיד בטוחה.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(5,54px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var mode=el('button',BTN+'width:150px;height:44px;display:block;margin:4px auto;font-size:15px','מצב: פתיחה',box);
  var N=5,K=4,mine,open,flag,bs=[],placed,flagMode=0,opened;
  function nb(i){var r=(i/N)|0,c=i%N,a=[];for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;var rr=r+dr,cc=c+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N)a.push(rr*N+cc);}return a;}
  function cnt(i){return nb(i).filter(function(j){return mine[j];}).length;}
  function reset(msg){mine=[];open=[];flag=[];placed=false;opened=0;for(var i=0;i<N*N;i++){mine.push(0);open.push(0);flag.push(0);}st.textContent=msg||'לחצו על משבצת כלשהי כדי להתחיל';paint();}
  function place(safe){var c=0;while(c<K){var i=rnd(N*N);if(i===safe||mine[i])continue;mine[i]=1;c++;}placed=true;}
  function paint(lose){for(var i=0;i<N*N;i++){var b=bs[i],t='',bg='rgba(255,255,255,.12)';
    if(open[i]){bg='rgba(255,255,255,.03)';var n=cnt(i);t=n?String(n):'';}else if(flag[i]){t='🚩';}else if(lose&&mine[i]){t='🪀';bg='rgba(255,80,60,.35)';}
    b.textContent=t;b.style.background=bg;b.style.color=['#fff','#7cc4ff','#8ee08e','#ffb070','#f08aff'][cnt(i)]||'#fff';}}
  function reveal(i){if(open[i]||flag[i])return;open[i]=1;opened++;if(cnt(i)===0)nb(i).forEach(function(j){if(!mine[j])reveal(j);});}
  function press(i){if(g.won||g.dead)return;
    if(flagMode){if(!open[i]){flag[i]^=1;tone(400,420,.05,'triangle',.03);paint();}return;}
    if(flag[i]||open[i])return;
    if(!placed)place(i);
    if(mine[i]){tone(200,90,.3,'sawtooth',.06);paint(true);st.textContent='💥 דרכתם על סביבון. מתחילים מחדש.';g.later(function(){reset();},900);return;}
    reveal(i);tone(500+opened*15,520+opened*15,.06,'triangle',.04);paint();
    if(opened>=N*N-K){st.textContent='🎉 כל השדה נקי!';sfx('ok');g.later(function(){g.win('פיניתם את שדה הסביבונים.');},500);}}
  for(var i=0;i<N*N;i++)(function(i){var b=el('button',BTN+'width:54px;height:54px;font-size:20px;font-weight:bold',null,grid);bs.push(b);b.setAttribute('aria-label','משבצת '+(i+1));b.onclick=function(){press(i);};})(i);
  mode.onclick=function(){flagMode^=1;mode.textContent=flagMode?'מצב: דגל':'מצב: פתיחה';};
  reset();
  g.solve=function(){flagMode=0;if(!placed)place(0);for(var i=0;i<N*N&&!g.won;i++)if(!mine[i]&&!open[i])press(i);};
});}catch(e){ERR('dreidelfield',e);}

/* ===== משחק 2: העומק הסודי (pool_b). ניחוש עומק בין 1 ל-100 מטר עם רמזי "רדוד" ו"עמוק", שבעה ניסיונות, פעמיים ===== */
try{variant('pool_b','secretdepth',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🤿 העומק הסודי',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','הצוללן הגיע לעומק סודי בין 1 ל-100 מטרים. מנחשים עומק והמד אומר אם הצוללן עמוק יותר או רדוד יותר. יש שבעה ניסיונות לכל צלילה, ונדרשות שתי צלילות מוצלחות.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin:2px 0;font-weight:bold',null,box);
  var lg=el('div','text-align:center;font-size:14px;min-height:40px;margin:4px 0;line-height:1.5;opacity:.9',null,box);
  var inp=el('input','display:block;margin:6px auto;width:120px;height:48px;font-size:22px;text-align:center;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;box-sizing:border-box',null,box);inp.type='number';inp.min=1;inp.max=100;inp.inputMode='numeric';inp.setAttribute('aria-label','עומק במטרים');
  var go=el('button',BTN+'width:130px;height:48px;display:block;margin:6px auto 0','צללו',box);
  var secret,tries,dives=0,lo,hi,log;
  function newDive(){secret=1+rnd(100);tries=0;lo=0;hi=101;log=[];inp.value='';lg.textContent='';st.textContent='צלילה '+(dives+1)+' מתוך 2 · נותרו 7 ניסיונות';}
  function guess(n){if(g.won||g.dead)return;n=Math.round(+n);if(!(n>=1&&n<=100)){st.textContent='הקלידו מספר בין 1 ל-100.';return;}
    tries++;
    if(n===secret){dives++;tone(520,780,.15,'triangle',.05);if(dives>=2){st.textContent='🎉 מצאתם את העומק בשתי צלילות!';sfx('ok');g.later(function(){g.win('מצאתם את העומק הסודי.');},500);}else{sfx('ok');st.textContent='נכון! '+secret+' מטרים. עוד צלילה אחת.';g.later(newDive,900);}return;}
    if(n<secret){lo=Math.max(lo,n);log.push(n+' רדוד מדי ⬇️');}else{hi=Math.min(hi,n);log.push(n+' עמוק מדי ⬆️');}
    tone(n<secret?300:200,n<secret?340:160,.12,'sine',.04);
    lg.textContent=log.join(' · ');
    if(tries>=7){st.textContent='נגמרו הניסיונות. הצוללן עלה לאוויר, מתחילים צלילה חדשה.';g.later(newDive,1200);return;}
    st.textContent='הצוללן בין '+(lo+1)+' ל-'+(hi-1)+' · נותרו '+(7-tries)+' ניסיונות';inp.value='';}
  go.onclick=function(){guess(inp.value);};inp.onkeydown=function(e){if(e.key==='Enter')guess(inp.value);};
  newDive();
  g.solve=function(){for(var d=0;d<2&&!g.won;d++){var a=1,b=100,dd=dives;while(!g.won&&dives===dd){var m=(a+b)>>1;if(m===secret){guess(m);break;}if(m<secret)a=m+1;else b=m-1;guess(m);}}};
});}catch(e){ERR('secretdepth',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,6);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}

/* 1. חדר ההפקה: שלט ניאון "שקט! מצלמים" על הקיר המזרחי, מהבהב, לחיצה מכבה ומדליקה */
try{var NX=3.5,NZ=7.6,ng=grp(NX,2.05,NZ,-PI/2),nOn=1,nMat,nT0=-99;
  bx(ng,.9,.34,.04,M(0x151515,.6),0,0,-.02);
  var ntex=C.canvasTex(256,96,function(c,w,h){c.fillStyle='#000';c.fillRect(0,0,w,h);c.strokeStyle='#ff3a3a';c.lineWidth=5;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#ff5a4a';c.font='bold 38px sans-serif';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#ff2020';c.shadowBlur=12;c.fillText('שקט! מצלמים',w/2,h/2+2);});
  nMat=new T.MeshBasicMaterial({map:ntex,color:0xffffff});var np=new T.Mesh(new T.PlaneGeometry(.84,.3),nMat);np.position.set(0,0,.002);ng.add(np);
  cy(ng,.012,.4,M(0x333333,.5),-.35,.3,-.02);cy(ng,.012,.4,M(0x333333,.5),.35,.3,-.02);
  A.push(function(t){if(!near(NX,NZ,7))return;var b=0;if(nOn){b=.85+.15*Math.sin(t*3);var q=Math.sin(t*1.7)*Math.sin(t*23);if(q>.93)b=.25;if(t-nT0<.6&&((t*18)|0)%2)b=.2;}else b=.12;nMat.color.setScalar(b);});
  hit('h106_neon',NX-.1,2.05,NZ,.45,function(){nOn^=1;nT0=NOW;sfx('pick');tone(nOn?900:300,nOn?1200:150,.08,'square',.03);C.toast(nOn?['💡 השלט נדלק מחדש: "שקט! מצלמים". כולם שותקים חוץ מהשלט, שזמזם.','💡 הבהב והחזיק. עכשיו רשמית אסור לדבר.'][rnd(2)]:'💡 השלט כבה. אפשר לדבר, אבל רק בלחש, כי הבמאי עדיין שומע.');});
  reg('studio_neon','studio');}catch(e){ERR('neon',e);}

/* 2. הארכיון: מנורת בנקאים ירוקה על שולחן קטן, לחיצה מושכת שרשרת ומדליקה (בלי אור אמיתי) */
try{var LX=-11.9,LZ=8.6,lg2=grp(LX,0,LZ,PI/2),lOn=0,lGlow=0,lChain,lBulb,lShade,lT0=-99,lPool;
  bx(lg2,.6,.04,.9,M(0x4a2f18,.7),0,.74,0);for(var li=0;li<4;li++)bx(lg2,.05,.72,.05,M(0x3a2410,.7),(li%2?.26:-.26),.36,(li<2?.4:-.4));
  cy(lg2,.1,.03,M(0xb8923a,.3,.8),0,.78,0);cy(lg2,.012,.3,M(0xb8923a,.3,.8),0,.94,0);
  lShade=new T.Mesh(UC,new T.MeshStandardMaterial({color:0x1d7a45,roughness:.3,metalness:.1,emissive:0x000000}));lShade.scale.set(.13,.07,.2);lShade.rotation.z=PI/2;lShade.position.set(0,1.12,0);lg2.add(lShade);
  lBulb=sp(lg2,.03,.03,.03,new T.MeshBasicMaterial({color:0x554422}),0,1.08,0);
  lChain=cy(lg2,.004,.12,M(0xb8923a,.3,.8),.06,1.04,0);
  lPool=new T.Mesh(new T.CircleGeometry(.38,20),new T.MeshBasicMaterial({color:0xffd37a,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));lPool.rotation.x=-PI/2;lPool.position.set(0,.8,0);lg2.add(lPool);
  A.push(function(t){if(!near(LX,LZ,6))return;var tg=lOn?1:0;lGlow+=(tg-lGlow)*.12;var f=lOn?(1+Math.sin(t*40)*.02):1;lShade.material.emissive.setRGB(0.1*lGlow*f,0.55*lGlow*f,0.25*lGlow*f);lBulb.material.color.setRGB(.33+.67*lGlow,.27+.6*lGlow,.13+.4*lGlow);lPool.material.opacity=.35*lGlow;var e=t-lT0;lChain.scale.y=.12*(e>=0&&e<.3?1+.9*Math.sin(e/.3*PI):1);lChain.position.y=1.04-(lChain.scale.y-.12)/2;});
  hit('h106_banker',LX+.2,1.0,LZ,.5,function(){lOn^=1;lT0=NOW;sfx('pick');tone(lOn?700:400,lOn?900:300,.06,'square',.03);C.toast(lOn?['🪔 קליק. המנורה הירוקה נדלקת על ערימת תיקים. נראה שהם מחכים לך כבר שנים.','🪔 האור הירוק יושב על השולחן כמו חוב ישן.'][rnd(2)]:'🪔 קליק. המנורה כבתה והתיקים חזרו להסתתר.');});
  reg('archive_banker','archive');}catch(e){ERR('banker',e);}


if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
