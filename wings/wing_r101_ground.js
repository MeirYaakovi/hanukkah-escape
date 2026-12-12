/* wing_r101_ground: קומת הקרקע, ריצה 74. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r101force כופה, CASTLE.r101games[id]):
   "עשרים וארבע הסופגניות" (hall, חשבון עם ארבעה מספרים) ו"קפיצות הנרות" (exit_b, סוליטר יתדות בשורה) + 4 אביזרים:
   לוח שנה לחנוכה (hall), עטלף תלוי (tower), גלגל הצלה (pool_r), כיסא במאי (studio). בלי אורות. */

addWing('r101_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r101_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12),UH=new T.CylinderGeometry(1,.16,1,14,1,true);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r101gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r101_'+key]=room;C.feats.push('r101:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

function variant(id,key,build){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r101force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR101=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r101games=C.r101games||{};C.r101games[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: עשרים וארבע הסופגניות (hall). ארבעה מספרים, מחברים שניים בפעולה עד שנשאר 24 ===== */
try{variant('hall','make24',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🍩 עשרים וארבע הסופגניות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','על השולחן ארבע ערימות סופגניות. בוחרים ערימה, פעולה וערימה שנייה, והן מתאחדות לערימה אחת עם התוצאה. המטרה: להישאר עם ערימה אחת של 24 סופגניות. חילוק מותר רק כשיוצא מספר שלם, ואין מספרים שליליים.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;margin:8px 0;direction:ltr;flex-wrap:wrap',null,box);
  var orow=el('div','display:flex;gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box);
  var OPS=['+','−','×','÷'],S0,S,hist=[],a=-1,op=-1,nb=[],ob=[];
  function app(x,y,o){if(o===0)return x+y;if(o===1)return x-y>=0?x-y:null;if(o===2)return x*y;return y!==0&&x%y===0?x/y:null;}
  function find(arr){if(arr.length===1)return arr[0]===24?[]:null;for(var i=0;i<arr.length;i++)for(var j=0;j<arr.length;j++){if(i===j)continue;for(var o=0;o<4;o++){var r=app(arr[i],arr[j],o);if(r===null)continue;var rest=[];for(var k=0;k<arr.length;k++)if(k!==i&&k!==j)rest.push(arr[k]);rest.push(r);var p=find(rest);if(p)return [[i,o,j]].concat(p);}}return null;}
  function paint(){row.textContent='';nb=[];for(var i=0;i<S.length;i++)(function(i){var b=el('button',BTN+'width:70px;height:62px;font-size:24px;font-weight:bold',String(S[i]),row);b.style.background=i===a?'rgba(255,200,80,.4)':'rgba(255,255,255,.1)';b.setAttribute('aria-label','ערימה של '+S[i]);b.onclick=function(){tap(i);};nb.push(b);})(i);
    for(var o=0;o<4;o++)ob[o].style.background=o===op?'rgba(120,200,255,.45)':'rgba(255,255,255,.1)';}
  function info(){st.textContent='ערימות: '+S.length+(S.length===1?'':' (צריך להגיע לערימה אחת של 24)');}
  function doOp(i,o,j){var r=app(S[i],S[j],o);if(r===null)return false;hist.push(S.slice());var n=[];for(var k=0;k<S.length;k++)if(k!==i&&k!==j)n.push(S[k]);n.push(r);S=n;a=-1;op=-1;tone(380+r*8,460+r*8,.07,'triangle',.04);paint();
    if(S.length===1){if(S[0]===24){st.textContent='🎉 24 סופגניות בדיוק';sfx('ok');g.later(function(){g.win('יצאו 24 סופגניות בדיוק.');},500);}else{st.textContent='יצא '+S[0]+', לא 24. חוזרים להתחלה.';g.later(function(){reset();},1100);}}else info();return true;}
  function tap(i){if(g.won||g.dead)return;if(a<0||op<0){a=(a===i)?-1:i;paint();return;}if(i===a){a=-1;paint();return;}if(!doOp(a,op,i)){st.textContent='הפעולה הזאת לא נותנת מספר שלם וחיובי.';tone(200,150,.1,'sawtooth',.04);a=-1;op=-1;paint();}}
  for(var o=0;o<4;o++)(function(o){var b=el('button',BTN+'width:56px;height:56px;font-size:26px',OPS[o],orow);ob.push(b);b.setAttribute('aria-label','פעולה '+OPS[o]);b.onclick=function(){if(g.won||g.dead)return;op=(op===o)?-1:o;paint();};})(o);
  var r2=el('div','display:flex;gap:8px;justify-content:center;margin-top:6px',null,box);
  var un=el('button',BTN+'width:110px;height:44px;font-size:15px','בטלו צעד',r2),rs=el('button',BTN+'width:110px;height:44px;font-size:15px','מחדש',r2);
  function reset(){S=S0.slice();hist=[];a=-1;op=-1;paint();info();}
  un.onclick=function(){if(g.won)return;var h=hist.pop();if(h){S=h;a=-1;op=-1;paint();info();}};
  rs.onclick=function(){if(g.won)return;reset();};
  (function(){var s;do{s=[];for(var i=0;i<4;i++)s.push(1+rnd(9));var p=find(s);var hard=p&&p.length===3;if(hard&&Math.max.apply(0,s)>=3)break;}while(true);S0=s;})();
  reset();
  g.solve=function(){reset();var p=find(S.slice())||[],cur=S.slice();p.forEach(function(st2){var x=cur[st2[0]],y=cur[st2[2]],n=[];for(var k=0;k<cur.length;k++)if(k!==st2[0]&&k!==st2[2])n.push(cur[k]);n.push(app(x,y,st2[1]));doOp(st2[0],st2[1],st2[2]);cur=n;});};
});}catch(e){ERR('make24',e);}

/* ===== משחק 2: קפיצות הנרות (exit_b). שורה של 10 חורים, יתד קופץ מעל שכן ותופס אותו. נשאר יתד אחד ===== */
try{variant('exit_b','peg',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕯️ קפיצות הנרות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','נרות עומדים בשורה של עשרה חורים. נר יכול לקפוץ מעל שכן ישיר אל חור ריק שמעבר לו, והנר שקפצו מעליו כבה ויוצא מהשורה. מטרה: שיישאר נר אחד בלבד. אם נתקעים, אפשר לבטל צעד או להתחיל מחדש.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  var row=el('div','display:flex;gap:2px;justify-content:center;margin:12px 0;direction:ltr;width:100%',null,box);
  var N=10,S0,S,hist=[],sel=-1,bs=[];
  function moves(s){var m=[];for(var i=0;i<N;i++){if(!s[i])continue;if(i+2<N&&s[i+1]&&!s[i+2])m.push([i,i+2]);if(i-2>=0&&s[i-1]&&!s[i-2])m.push([i,i-2]);}return m;}
  function cnt(s){var c=0;for(var i=0;i<N;i++)if(s[i])c++;return c;}
  function mv(s,m){var n=s.slice();n[m[0]]=0;n[(m[0]+m[1])/2]=0;n[m[1]]=1;return n;}
  function dfs(s,seen){if(cnt(s)===1)return [];var k=s.join('');if(seen[k])return null;seen[k]=1;var ms=moves(s);for(var i=0;i<ms.length;i++){var p=dfs(mv(s,ms[i]),seen);if(p)return [ms[i]].concat(p);}return null;}
  function gen(){var s,i;do{s=[];for(i=0;i<N;i++)s.push(0);s[rnd(N)]=1;
    for(var step=0;step<5;step++){var opt=[];for(var c=0;c<N;c++){if(!s[c])continue;if(c-2>=0&&!s[c-1]&&!s[c-2])opt.push([c,c-1,c-2]);if(c+2<N&&!s[c+1]&&!s[c+2])opt.push([c,c+1,c+2]);}
      if(!opt.length)break;var o=opt[rnd(opt.length)];s[o[0]]=0;s[o[1]]=1;s[o[2]]=1;}
  }while(cnt(s)<5||moves(s).length<2);return s;}
  function paint(){for(var i=0;i<N;i++){var b=bs[i];b.textContent=S[i]?'🕯️':'';b.style.background=i===sel?'rgba(255,200,80,.4)':(S[i]?'rgba(255,255,255,.12)':'rgba(0,0,0,.35)');}}
  function info(){st.textContent='נרות דולקים: '+cnt(S);}
  function reset(){S=S0.slice();hist=[];sel=-1;paint();info();}
  function jump(i,j){hist.push(S.slice());S=mv(S,[i,j]);sel=-1;tone(500,700,.08,'triangle',.05);paint();
    if(cnt(S)===1){st.textContent='🎉 נשאר נר אחד';sfx('ok');g.later(function(){g.win('נשאר נר אחד בשורה.');},500);}
    else if(!moves(S).length){st.textContent='אין עוד קפיצות. מבטלים צעד או מתחילים מחדש.';tone(200,150,.15,'sawtooth',.04);}else info();}
  function tap(i){if(g.won||g.dead)return;if(sel>=0&&!S[i]&&Math.abs(sel-i)===2&&S[(sel+i)/2]){jump(sel,i);return;}sel=(S[i]&&sel!==i)?i:-1;paint();}
  for(var i=0;i<N;i++)(function(i){var b=el('button',BTN+'flex:1 1 0;width:auto;max-width:34px;min-width:0;box-sizing:border-box;height:52px;font-size:20px;padding:0',null,row);b.setAttribute('aria-label','חור '+(i+1));b.onclick=function(){tap(i);};bs.push(b);})(i);
  var r2=el('div','display:flex;gap:8px;justify-content:center;margin-top:6px',null,box);
  var un=el('button',BTN+'width:110px;height:44px;font-size:15px','בטלו צעד',r2),rs=el('button',BTN+'width:110px;height:44px;font-size:15px','מחדש',r2);
  un.onclick=function(){if(g.won)return;var h=hist.pop();if(h){S=h;sel=-1;paint();info();}};
  rs.onclick=function(){if(g.won)return;reset();};
  S0=gen();reset();
  g.solve=function(){reset();var p=dfs(S.slice(),{})||[];p.forEach(function(m){jump(m[0],m[1]);});};
});}catch(e){ERR('peg',e);}

/* ===== אביזרים ===== */

/* 1. סלון: לוח שנה לחנוכה על הקיר הצפוני, בלחיצה נתלש הדף ומתגלה הלילה הבא */
try{var GX=-0.9,GZ=-3.38,gg=grp(GX,1.7,GZ,0),gi=0,gT0=-99,gpage,gm;
  var NIGHT=['נר ראשון','נר שני','נר שלישי','נר רביעי','נר חמישי','נר שישי','נר שביעי','נר שמיני'];
  function gdraw(i){return C.canvasTex(128,176,function(c,w,h){c.fillStyle='#f6f0e0';c.fillRect(0,0,w,h);c.fillStyle='#8a1f1a';c.fillRect(0,0,w,34);c.fillStyle='#f6f0e0';c.font='bold 20px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('חנוכה',w/2,18);
    c.fillStyle='#222';c.font='bold 74px serif';c.fillText(String(i+1),w/2,98);c.font='bold 20px sans-serif';c.fillText(NIGHT[i],w/2,148);c.fillStyle='#bbb';for(var k=0;k<5;k++){c.beginPath();c.arc(14+k*25,170,3,0,6.3);c.fill();}});}
  bx(gg,.36,.5,.02,M(0x5a3a1c,.7),0,0,0);
  gm=new T.MeshBasicMaterial({map:gdraw(0)});gpage=new T.Mesh(new T.PlaneGeometry(.3,.41),gm);gpage.position.set(0,-.02,.012);gg.add(gpage);
  cy(gg,.012,.04,M(0xaaaaaa,.4,.7),0,.27,.012).rotation.x=PI/2;
  A.push(function(t){if(!near(GX,GZ,7))return;var e=t-gT0;if(e>=0&&e<.5){gpage.rotation.x=-e/.5*.6;gpage.position.y=-.02-e*.2;gpage.scale.setScalar(1-e*.4);}else if(e>=.5&&e<.52){gpage.rotation.x=0;gpage.position.y=-.02;gpage.scale.setScalar(1);}});
  hit('h101_calendar',GX,1.7,GZ+.2,.55,function(){gT0=NOW;gi=(gi+1)%8;sfx('pick');tone(700,300,.12,'sawtooth',.03);setTimeout(function(){gm.map.dispose&&gm.map.dispose();gm.map=gdraw(gi);gm.needsUpdate=true;},450);C.toast(['📅 לוח שנה לחנוכה. תלשתם את הדף, והלילה הבא כבר מחכה מתחתיו.','📅 הדף נתלש ברשרוש. מתחתיו ממתין יום חדש, כמו תמיד.'][rnd(2)]);});
  reg('hall_calendar','hall');}catch(e){ERR('calendar',e);}

/* 2. מבוא המגדל: עטלף תלוי הפוך מהתקרה, הלחיצה פותחת כנפיים ומנדנדת אותו */
try{var BX=2.5,BZ=-8.6,bg=grp(BX,3.2,BZ,PI/5),bT0=-99,bod=new T.Group(),wl,wr;
  bg.add(bod);bod.position.y=-.01;
  bx(bg,.04,.012,.04,M(0x222222,.6),0,-.006,0);
  var bm=M(0x5a4a3e,.95);bg.scale.setScalar(1.5);
  sp(bod,.045,.075,.04,bm,0,-.11,0);sp(bod,.035,.035,.032,bm,0,-.2,0);
  sp(bod,.012,.03,.006,bm,-.02,-.235,0);sp(bod,.012,.03,.006,bm,.02,-.235,0);
  wl=new T.Group();wl.position.set(-.035,-.1,0);bod.add(wl);wr=new T.Group();wr.position.set(.035,-.1,0);bod.add(wr);
  var wm=new T.MeshStandardMaterial({color:0x40342c,roughness:.95,side:T.DoubleSide});
  var wing=new T.Mesh(UB,wm);wing.scale.set(.12,.13,.004);wing.position.set(-.06,-.02,0);wl.add(wing);
  var wing2=new T.Mesh(UB,wm);wing2.scale.set(.12,.13,.004);wing2.position.set(.06,-.02,0);wr.add(wing2);
  wl.rotation.y=-1.45;wr.rotation.y=1.45;
  A.push(function(t){if(!near(BX,BZ,7))return;var e=t-bT0;if(e>=0&&e<3){var k=Math.max(0,1-e/3),o=1.45*(1-Math.min(1,k*1.4))*0+Math.max(0,Math.sin(e*14))*.0;
      var open=e<2.2?Math.abs(Math.sin(e*7))*1.3:Math.max(0,1.45-(e-2.2)*1.7);wl.rotation.y=-1.45+open;wr.rotation.y=1.45-open;if(e>2.2&&open<=0){wl.rotation.y=-1.45;wr.rotation.y=1.45;}
      bg.rotation.z=Math.sin(e*5)*.12*k;}else if(bg.rotation.z!==0){bg.rotation.z=0;wl.rotation.y=-1.45;wr.rotation.y=1.45;}});
  hit('h101_bat',BX,2.95,BZ,.7,function(){bT0=NOW;sfx('pick');tone(3200,2400,.08,'square',.012);setTimeout(function(){tone(3600,2800,.07,'square',.01);},140);C.toast(['🦇 עטלף קטן תלוי הפוך מהקורה. פתח כנפיים, בהה בכם והתקפל חזרה.','🦇 העטלף התנדנד, צפצף ונרדם שוב. בטירה הזאת הוא מתפקד בשעות הלילה בלבד.'][rnd(2)]);});
  reg('tower_bat','tower');}catch(e){ERR('bat',e);}

/* 4. הפקה: כיסא במאי מעץ ובד, מסתובב על צירו בלחיצה */
try{var MX=-3.0,MZ=5.4,mg=grp(MX,0,MZ,PI/6),mspin=new T.Group(),mT0=-99,mbase=PI/6;
  mg.add(mspin);var mw=M(0x7a5230,.6);
  var mcan=M(0x1c3a5c,.95);
  [[-.22,-.2],[.22,-.2],[-.22,.2],[.22,.2]].forEach(function(p){bx(mspin,.035,.46,.035,mw,p[0],.23,p[1]);});
  bx(mspin,.035,.035,.44,mw,-.22,.42,0);bx(mspin,.035,.035,.44,mw,.22,.42,0);
  bx(mspin,.46,.03,.4,mcan,0,.45,0);
  bx(mspin,.035,.035,.46,mw,-.22,.43,0);
  bx(mspin,.035,.4,.035,mw,-.22,.65,-.2);bx(mspin,.035,.4,.035,mw,.22,.65,-.2);
  bx(mspin,.035,.035,.4,mw,-.22,.67,-.02);bx(mspin,.035,.035,.4,mw,.22,.67,-.02);
  var mtex=C.canvasTex(256,64,function(c,w,h){c.fillStyle='#1c3a5c';c.fillRect(0,0,w,h);c.fillStyle='#f4efe2';c.font='bold 34px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('במאי',w/2,h/2+2);});
  bx(mspin,.44,.12,.01,mcan,0,.8,-.2);
  var mpl2=new T.Mesh(new T.PlaneGeometry(.44,.12),new T.MeshBasicMaterial({map:mtex}));mpl2.position.set(0,.8,-.194);mspin.add(mpl2);
  bx(mspin,.44,.18,.01,mcan,0,.62,-.2);
  A.push(function(t){if(!near(MX,MZ,8))return;var e=t-mT0;if(e>=0&&e<1.8){var u=e/1.8;mg.rotation.y=mbase+(1-Math.pow(1-u,3))*PI*4;}else if(e>=1.8&&mg.rotation.y!==mbase+PI*4){mg.rotation.y=mbase;}});
  hit('h101_dirchair',MX,.7,MZ,.7,function(){mT0=NOW;sfx('pick');tone(500,900,.5,'sawtooth',.012);setTimeout(function(){tone(900,400,.4,'sawtooth',.01);},500);C.toast(['🎬 כיסא במאי מעץ וקנבס, כמו שצריך. הוא הסתובב בחריקה, ואף אחד לא התיישב.','🎬 הכיסא של הבמאי עוד חם. הוא סובב על צירו ויצא לרגע לצלם משהו.'][rnd(2)]);});
  reg('studio_dirchair','studio');}catch(e){ERR('dirchair',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
