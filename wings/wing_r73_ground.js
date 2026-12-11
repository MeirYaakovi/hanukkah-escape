/* wing_r73_ground: קומת הקרקע, ריצה 73. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r73force כופה, CASTLE.r73games[id]):
   "שורת השחיינים" (pool_b, סידור לשורה סימטרית), "ריצוף הבמה" (studio, אריחי L על לוח 4x4) + 5 אביזרים: חוות נמלים (archive), מאוורר תקרה (garage), מקרר מים (pool_b), פנס כוכב תלוי (tower), לוח המראות (exit_r). בלי אורות. */

addWing('r73_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r73_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r73gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r73_'+key]=room;C.feats.push('r73:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r73force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR73=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r73games=C.r73games||{};C.r73games[id]=f;reg('game_'+key,id);
}


/* ===== משחק 1: שורת השחיינים (pool_b). 8 שחיינים בשורה, מחליפים שכנים עד שהשורה סימטרית (נקראת אותו דבר משני הצדדים) ===== */
try{variant('pool_b','palin',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🏊 שורת השחיינים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','שמונה שחיינים עומדים בשורה על שפת הבריכה. המציל רוצה שורה סימטרית: הסדר משמאל לימין זהה לסדר מימין לשמאל. מחליפים בין שני שכנים בכל מהלך (לוחצים על אחד ואז על השכן שלו). יש מספר מהלכים מוגבל, ואם הוא נגמר השורה חוזרת להתחלה.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  var row=el('div','display:flex;gap:3px;justify-content:center;margin:10px 0;direction:ltr;flex-wrap:wrap',null,box);
  var KINDS=['🐟','🐙','🐢','🦀'];
  function isPal(s){for(var i=0;i<4;i++)if(s[i]!==s[7-i])return false;return true;}
  function swp(s,i){var a=s.slice();var t=a[i];a[i]=a[i+1];a[i+1]=t;return a;}
  function bfs(s0){var seen={},q=[[s0,[]]];seen[s0.join('')]=1;while(q.length){var c=q.shift();if(isPal(c[0]))return c[1];for(var i=0;i<7;i++){if(c[0][i]===c[0][i+1])continue;var n=swp(c[0],i),k=n.join('');if(seen[k])continue;seen[k]=1;q.push([n,c[1].concat([i])]);}}return null;}
  var S0,S,limit,mv=0,sel=-1,bs=[];
  function newRound(){var a;do{a=[];for(var k=0;k<4;k++){a.push(k,k);}for(var i=7;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}var p=bfs(a);if(p&&p.length>=3&&p.length<=6){S0=a;limit=p.length+1;break;}}while(true);S=S0.slice();mv=0;sel=-1;paint();info();}
  function info(){st.textContent='מהלכים: '+mv+' מתוך '+limit;}
  function paint(){for(var i=0;i<8;i++){bs[i].textContent=KINDS[S[i]];bs[i].style.background=i===sel?'rgba(255,200,80,.35)':'rgba(255,255,255,.1)';bs[i].setAttribute('aria-label','שחיין '+(i+1));}}
  function swapAt(i){if(g.won||g.dead)return;S=swp(S,i);mv++;sel=-1;tone(300+mv*30,380+mv*30,.06,'triangle',.04);paint();
    if(isPal(S)){st.textContent='🎉 השורה סימטרית אחרי '+mv+' מהלכים';sfx('ok');g.later(function(){g.win('השחיינים עומדים בשורה סימטרית.');},500);return;}
    if(mv>=limit){st.textContent='נגמרו המהלכים. השחיינים חוזרים למקום.';g.later(function(){S=S0.slice();mv=0;sel=-1;paint();info();},900);return;}
    info();}
  function tap(i){if(g.won||g.dead)return;if(sel<0){sel=i;paint();return;}if(Math.abs(sel-i)===1){swapAt(Math.min(sel,i));return;}sel=i;paint();}
  for(var i=0;i<8;i++)(function(i){var b=el('button',BTN+'width:34px;min-width:34px;height:52px;font-size:22px',null,row);bs.push(b);b.onclick=function(){tap(i);};})(i);
  var rs=el('button',BTN+'width:130px;height:44px;display:block;margin:8px auto 0','התחילו מחדש',box);rs.onclick=function(){if(g.won)return;S=S0.slice();mv=0;sel=-1;paint();info();};
  newRound();
  g.solve=function(){S=S0.slice();mv=0;sel=-1;paint();info();var p=bfs(S)||[];p.forEach(function(i){swapAt(i);});};
});}catch(e){ERR('palin',e);}

/* ===== משחק 2: ריצוף הבמה (studio). לוח 4x4 בלי משבצת אחת. מכסים את כולו ב-5 אריחי L של שלוש משבצות ===== */
try{variant('studio','tromino',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎬 ריצוף הבמה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','רצפת הבמה היא לוח 4 על 4, ומשבצת אחת מוסתרת תחת קופסת ציוד. מכסים את כל שאר המשבצות בחמישה אריחים בצורת L, כל אחד בן שלוש משבצות. בוחרים שלוש משבצות שיוצרות L, והאריח נדבק. אפשר לבטל את האחרון.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var COL=['#e8605a','#4aa0e8','#f0c040','#58c058','#c070e0'];
  var hole,own,sel=[],tiles=[],cells=[];
  function isL(c){var xs=c.map(function(v){return v%4;}),ys=c.map(function(v){return (v/4)|0;});return Math.max.apply(0,xs)-Math.min.apply(0,xs)===1&&Math.max.apply(0,ys)-Math.min.apply(0,ys)===1;}
  function paint(){for(var i=0;i<16;i++){var c=cells[i];c.style.background='rgba(255,255,255,.07)';c.textContent='';
    if(i===hole){c.style.background='#4a3a2a';c.textContent='📦';}
    else if(own[i]>=0){c.style.background=COL[own[i]];}
    else if(sel.indexOf(i)>=0)c.style.background='rgba(120,200,255,.5)';}}
  function info(){st.textContent='אריחים: '+tiles.length+' מתוך 5';}
  function tap(i){if(g.won||g.dead||i===hole||own[i]>=0)return;var k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else sel.push(i);
    if(sel.length===3){if(isL(sel)){var id=tiles.length;sel.forEach(function(v){own[v]=id;});tiles.push(sel.slice());sel=[];tone(500,700,.08,'triangle',.05);paint();info();
        if(tiles.length===5){st.textContent='🎉 כל הרצפה מכוסה';sfx('ok');g.later(function(){g.win('כיסיתם את רצפת הבמה בחמישה אריחי L.');},500);}return;}
      st.textContent='שלוש משבצות שלא יוצרות L. נסו שוב.';tone(200,150,.12,'sawtooth',.04);sel=[];paint();return;}
    paint();if(sel.length)st.textContent='נבחרו '+sel.length+' משבצות';else info();}
  for(var i=0;i<16;i++)(function(i){var c=el('button',BTN+'width:56px;height:56px;font-size:22px',null,grid);cells.push(c);c.onclick=function(){tap(i);};})(i);
  var row=el('div','display:flex;gap:8px;justify-content:center;margin-top:6px',null,box);
  var un=el('button',BTN+'width:110px;height:44px;font-size:15px','בטלו אריח',row),rs=el('button',BTN+'width:110px;height:44px;font-size:15px','מחדש',row);
  function reset(){own=[];for(var i=0;i<16;i++)own.push(-1);tiles=[];sel=[];paint();info();}
  un.onclick=function(){if(g.won)return;var t=tiles.pop();if(t)t.forEach(function(v){own[v]=-1;});sel=[];paint();info();};
  rs.onclick=function(){if(g.won)return;reset();};
  hole=rnd(16);reset();
  function tile(own2,cnt){/* חיפוש מלא */
    var f=-1;for(var i=0;i<16;i++)if(i!==hole&&own2[i]<0){f=i;break;}
    if(f<0)return [];
    var x=f%4,y=(f/4)|0,opts=[];
    [[0,0],[-1,0],[0,-1],[-1,-1]].forEach(function(o){var bx0=x+o[0],by0=y+o[1];if(bx0<0||by0<0||bx0>2||by0>2)return;var q=[by0*4+bx0,by0*4+bx0+1,(by0+1)*4+bx0,(by0+1)*4+bx0+1];
      for(var m=0;m<4;m++){var t=q.filter(function(_,k){return k!==m;});if(t.indexOf(f)<0)continue;if(t.some(function(v){return v===hole||own2[v]>=0;}))continue;opts.push(t);}});
    for(var k=0;k<opts.length;k++){var t=opts[k];t.forEach(function(v){own2[v]=cnt;});var r=tile(own2,cnt+1);if(r){return [t].concat(r);}t.forEach(function(v){own2[v]=-1;});}
    return null;}
  g.solve=function(){reset();var o=[];for(var i=0;i<16;i++)o.push(-1);var plan=tile(o,0)||[];plan.forEach(function(t){sel=[];t.forEach(function(v){tap(v);});});};
});}catch(e){ERR('tromino',e);}

/* ===== אביזרים ===== */

/* 1. ארכיון: חוות נמלים על הקיר הדרומי, הנמלים חופרות מנהרות; לחיצה מפזרת אותן */
try{var AX=-10.1,AZ=10.45,ag=grp(AX,1.35,AZ,PI),as=0,ants=[];
  bx(ag,.62,.8,.06,M(0x4a2f18,.7),0,0,0);
  bx(ag,.52,.7,.03,M(0xb8884e,.95),0,0,.03);
  var tun=M(0x3a2410,1);
  [[0,.3,.4,.04],[-.1,.15,.04,.28],[.1,0,.3,.04],[.2,-.1,.04,.3],[-.1,-.15,.36,.04],[-.25,-.25,.04,.22],[.05,-.28,.26,.04]].forEach(function(s){bx(ag,s[2],s[3],.01,tun,s[0],s[1],.05);});
  bx(ag,.54,.72,.01,new T.MeshStandardMaterial({color:0xcfe8f5,roughness:.1,transparent:true,opacity:.18,depthWrite:false}),0,0,.07);
  var am=M(0x120a06,.6);
  for(var ai=0;ai<6;ai++){var an=new T.Group();sp(an,.011,.008,.011,am,0,0,0);sp(an,.008,.007,.008,am,.014,0,0);sp(an,.01,.008,.01,am,-.016,0,0);an.position.z=.062;ag.add(an);ants.push({m:an,p:ai*1.1,s:.6+ai*.13});}
  var anPath=[[0,.3,.18],[-.1,.15,.14],[.1,0,.14],[.2,-.1,.14],[-.1,-.15,.17],[.05,-.28,.12]];
  A.push(function(t){if(!near(AX,AZ,6))return;as=Math.max(0,as-.012);for(var i=0;i<ants.length;i++){var a=ants[i],pt=anPath[i],ph=t*a.s*(1+as*5)+a.p,u=Math.sin(ph);
      if(i%2===0){a.m.position.x=pt[0]+u*pt[2];a.m.position.y=pt[1]+(as>0?Math.sin(ph*2)*.05*as:0);a.m.rotation.z=u>0?0:PI;}
      else{a.m.position.y=pt[1]+u*pt[2];a.m.position.x=pt[0];a.m.rotation.z=u>0?PI/2:-PI/2;}}});
  hit('h73_antfarm',AX,1.35,AZ-.1,.55,function(){as=1.6;sfx('pick');for(var i=0;i<5;i++)(function(i){setTimeout(function(){tone(900+i*60,1000+i*60,.03,'square',.012);},i*60);})(i);C.toast(['🐜 חוות נמלים בין שני לוחות זכוכית. הן חופרות בלי הפסקה, ואף אחת לא שואלת לאן.','🐜 טפחתם בעדינות על הזכוכית. הנמלים התפזרו, ואחרי רגע חזרו לעבוד כאילו כלום.'][rnd(2)]);});
  reg('archive_antfarm','archive');}catch(e){ERR('antfarm',e);}

/* 2. מוסך: מאוורר תקרה עם שלוש להבים, הלחיצה מחליפה מהירות (כבוי, איטי, מהיר) */
try{var PX=10.4,PZ=9.3,pg=grp(PX,3.2,PZ,0),prot=new T.Group(),pspd=1,pang=0,pLast=0;
  cy(pg,.02,.5,M(0x333333,.5,.4),0,-.25,0);cy(pg,.08,.1,M(0x222222,.4,.5),0,-.55,0);prot.position.set(0,-.62,0);pg.add(prot);
  cy(prot,.09,.08,M(0x333333,.5,.4),0,0,0);
  for(var pb=0;pb<4;pb++){var pbl=new T.Group();pbl.rotation.y=pb*PI/2;prot.add(pbl);bx(pbl,.5,.012,.12,M(pb%2?0x8a5a2a:0x7a4a22,.7),.34,0,0);bx(pbl,.06,.014,.05,M(0x222,.5,.5),.07,0,0);}
  sp(pg,.07,.05,.07,new T.MeshBasicMaterial({color:0xfff0c0}),0,-.7,0);
  A.push(function(t){if(!near(PX,PZ,8))return;var dt=Math.min(.1,t-pLast);pLast=t;pang+=dt*[0,3,12][pspd];prot.rotation.y=pang;pg.rotation.z=pspd===2?Math.sin(t*9)*.012:0;});
  hit('h73_fan',PX,2.4,PZ,.9,function(){pspd=(pspd+1)%3;sfx('pick');tone(240+pspd*160,300+pspd*220,.2,'sawtooth',.03);C.toast([['🌀 מאוורר התקרה כבה. הלהבים מסתובבים עוד קצת מכוח האינרציה, ואז נרגעים.','🌀 מאוורר תקרה במוסך, במהירות איטית. כמעט לא זז, אבל מרגיש שהוא עובד קשה.','🌀 מהירות מקסימלית. הכול במוסך מתנדנד וניירות עפים. מישהו יצטער על זה.'][pspd]][0]);});
  reg('garage_fan','garage');}catch(e){ERR('fan',e);}

/* 3. מרפסת בריכה כחולה: מקרר מים עם בקבוק ענק, לחיצה מעלה בועה גדולה */
try{var WX=11.0,WZ=-8.0,wg=grp(WX,0,WZ,-PI/2),wT0=-99,wbub=[];
  bx(wg,.34,1.0,.34,M(0xe8ecee,.5),0,.5,0);bx(wg,.3,.05,.3,M(0x335577,.5),0,1.02,0);
  var wbottle=new T.Mesh(UC,new T.MeshStandardMaterial({color:0x6ab8e8,roughness:.1,transparent:true,opacity:.45,depthWrite:false}));wbottle.scale.set(.15,.42,.15);wbottle.position.set(0,1.26,0);wg.add(wbottle);
  var wneck=new T.Mesh(UC,wbottle.material);wneck.scale.set(.06,.08,.06);wneck.position.set(0,1.51,0);wg.add(wneck);
  bx(wg,.1,.04,.05,M(0x2f7fd0,.4),-.07,.78,.18);bx(wg,.1,.04,.05,M(0xd03030,.4),.07,.78,.18);
  bx(wg,.26,.04,.12,M(0x444,.6),0,.62,.2);
  for(var wi=0;wi<3;wi++){var wb=new T.Mesh(US,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));wb.scale.setScalar(.02);wg.add(wb);wbub.push(wb);}
  A.push(function(t){if(!near(WX,WZ,7))return;var e=t-wT0,act=e>=0&&e<2.4;
    for(var i=0;i<3;i++){var u=((t*(act?.9:.12)+i*.37)%1),b=wbub[i];b.position.set(Math.sin(u*9+i)*.04,1.1+u*.38,Math.cos(u*7+i)*.03);b.scale.setScalar(act?.03+u*.03:.015);b.visible=act||i===0&&u<.9;}});
  hit('h73_cooler',WX,1.0,WZ,.55,function(){wT0=NOW;sfx('pick');tone(160,300,.35,'sine',.05);setTimeout(function(){tone(320,200,.12,'sine',.04);},380);C.toast(['🚰 מקרר מים עם בקבוק ענק. בועה גדולה עלתה, בלופ. המציל שתה כוס מלאה.','🚰 מים קרים ליד הבריכה. אירוניה שאף אחד לא מעיר עליה.'][rnd(2)]);});
  reg('poolb_cooler','pool_b');}catch(e){ERR('cooler',e);}

/* 4. מבוא המגדל: פנס כוכב מגן דוד תלוי מהתקרה, מסתובב לאט ומסתחרר בלחיצה */
try{var TX=-2.0,TZ=-10.3,tg=grp(TX,3.2,TZ,0),tst=new T.Group(),tsp=0,tang=0,tLast=0;
  bx(tg,.006,.55,.006,M(0xcccccc,.8),0,-.27,0);tst.position.set(0,-.85,0);tg.add(tst);
  var tmat=new T.MeshStandardMaterial({color:0xf6d77a,roughness:.5,metalness:.3,emissive:0xb07a10,emissiveIntensity:.55});
  for(var tq=0;tq<2;tq++){var tri=new T.Mesh(UC,tmat);tri.geometry=TRI||(TRI=new T.CylinderGeometry(1,1,1,3));tri.scale.set(.24,.03,.24);tri.rotation.y=tq*PI/3;tst.add(tri);}
  sp(tst,.035,.035,.035,M(0xffffff,.3),0,0,0);
  tst.rotation.x=PI/2;
  A.push(function(t){if(!near(TX,TZ,8))return;var dt=Math.min(.1,t-tLast);tLast=t;tsp=Math.max(0,tsp-dt*.9);tang+=dt*(.5+tsp*9);tg.rotation.y=tang;tg.rotation.z=Math.sin(t*.7)*.04;});
  hit('h73_star',TX,2.4,TZ,.9,function(){tsp=2.5;sfx('pick');tone(700,1500,.35,'triangle',.03);setTimeout(function(){tone(1100,1800,.2,'sine',.02);},180);C.toast(['✡️ פנס כוכב תלוי מהתקרה. הוא מסתובב לאט, וכל פעם מראה צד אחר של אותה שש פינות.','✡️ סחררתם את הכוכב. הוא מרצד, מאט וחוזר לקצב שלו. הוא יודע שאין לאן למהר.'][rnd(2)]);});
  reg('tower_star','tower');}catch(e){ERR('star',e);}

/* 5. יציאת האדומים: לוח המראות ישן שמתהפך בלחיצה, יעדים בעברית */
try{var BX=-10.6,BZ=-2.35,bg=grp(BX,2.2,BZ,PI/2),bi=0,bT0=-99,bm;
  var DEST=['חיפה  ‏ 09:15','אילת  ‏ 10:40','רומא  ‏ 12:05','אתונה  ‏ 13:30','פראג  ‏ 15:55','פריז  ‏ 18:20'];
  function bdraw(a,b,f){return C.canvasTex(256,128,function(c,w,h){c.fillStyle='#101418';c.fillRect(0,0,w,h);c.fillStyle='#e8d890';c.font='bold 20px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('לוח המראות',w/2,16);
    for(var r=0;r<3;r++){var idx=(a+r*2)%DEST.length,tx=DEST[idx];c.fillStyle='#262c34';c.fillRect(8,34+r*30,w-16,26);c.fillStyle='#f4efe2';c.font='bold 17px sans-serif';c.fillText(tx,w/2,47+r*30);c.fillStyle='#000';c.fillRect(8,46+r*30,w-16,1);}});}
  bx(bg,.9,.5,.06,M(0x1a1a1a,.6),0,0,0);
  bm=new T.MeshBasicMaterial({map:bdraw(0)});var bpl=new T.Mesh(new T.PlaneGeometry(.84,.42),bm);bpl.position.set(0,0,.032);bg.add(bpl);
  A.push(function(t){if(!near(BX,BZ,6))return;var e=t-bT0;if(e>=0&&e<.6){bpl.scale.y=Math.max(.05,Math.abs(Math.cos(e/.6*PI*3)));}else{if(bpl.scale.y!==1)bpl.scale.y=1;}});
  hit('h73_board',BX+.25,2.2,BZ,.7,function(){bT0=NOW;bi=(bi+1)%DEST.length;bm.map.dispose&&bm.map.dispose();bm.map=bdraw(bi);bm.needsUpdate=true;sfx('pick');for(var i=0;i<9;i++)(function(i){setTimeout(function(){tone(900+i*20,500,.025,'square',.02);},i*60);})(i);C.toast(['🛫 לוח המראות ישן, האותיות מתהפכות בקליק. כל הטיסות מאחרות, וזה חלק מהקסם.','🛫 הלוח התהפך ועכשיו הוא מבטיח יעד אחר. תמיד אפשר לבחור מחדש.'][rnd(2)]);});
  reg('exitr_board','exit_r');}catch(e){ERR('board',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
