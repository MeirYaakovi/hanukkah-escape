/* wing_r91_ground: קומת הקרקע, ריצה 91. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r91force כופה, CASTLE.r91games[id]):
   "מי הפיל את הזרקור" (studio, שקרנים ודוברי אמת), "הכיסא האחרון" (archive, ספירת יוספוס) + 3 אביזרים: מנוף שרשרת עם גוש מנוע (garage),
   רחפן צילום תלוי (studio), שפירית מעל המים (pool_b). בלי אורות. */

addWing('r91_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r91_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r91gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r91_'+key]=room;C.feats.push('r91:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

function variant(id,key,build){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r91force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR91=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r91games=C.r91games||{};C.r91games[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: מי הפיל את הזרקור (studio). שלושה אנשי צוות, בדיוק אחד משקר ===== */
try{variant('studio','liar',function(box,done,g){
  var NM=[['דנה',1],['אורי',0],['מיכל',1],['נועם',0],['רוני',1],['יובל',0]];
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔦 מי הפיל את הזרקור?',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','בצוות ההפקה שלושה אנשים. שניים תמיד דוברי אמת ואחד תמיד משקר, והוא זה שהפיל את הזרקור. קראו מה כל אחד אומר על האחרים וגלו מי המשקר.',box);
  var list=el('div','margin:6px 0',null,box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);
  var row=el('div','display:flex;flex-direction:column;gap:8px;align-items:center;margin:8px 0',null,box);
  var P=null,L=0,bs=[];
  function consistent(P,l){for(var i=0;i<3;i++){var s=P.s[i],tr=s.t===0?(s.j===l):(s.j!==l);if(tr!==(i!==l))return false;}return true;}
  function gen(){var n=0;while(n++<500){var p=NM.slice().sort(function(){return Math.random()-.5;}).slice(0,3),s=[];
      for(var i=0;i<3;i++){var j=(i+1+rnd(2))%3;s.push({j:j,t:rnd(2)});}
      var cand=[];for(var l=0;l<3;l++)if(consistent({s:s},l))cand.push(l);
      if(cand.length===1)return {p:p,s:s,l:cand[0]};}
    return {p:NM.slice(0,3),s:[{j:1,t:0},{j:2,t:1},{j:0,t:1}],l:1};}
  function word(f,t){return t===0?(f?'משקרת':'משקר'):(f?'דוברת אמת':'דובר אמת');}
  function build2(){P=gen();L=P.l;list.textContent='';row.textContent='';bs=[];
    for(var i=0;i<3;i++){var s=P.s[i];el('div','background:rgba(255,255,255,.08);border-radius:10px;padding:8px 10px;margin:5px 0;font-size:16px;line-height:1.4',P.p[i][0]+': "'+P.p[s.j][0]+' '+word(P.p[s.j][1],s.t)+'."',list);}
    for(var k=0;k<3;k++)(function(k){var b=el('button',BTN+'width:220px;height:52px',null,row);b.textContent='המשקר: '+P.p[k][0];b.onclick=function(){pick(k);};bs.push(b);})(k);
    st.textContent='מי המשקר?';}
  function pick(k){if(g.won||g.dead||g.busy)return;
    if(k===L){st.textContent='🎉 נכון, זו התשובה היחידה שמסתדרת.';sfx('ok');g.busy=1;g.later(function(){g.win('מצאתם מי הפיל את הזרקור.');},500);}
    else{st.textContent='לא מסתדר: אז מישהו אחר היה צריך לשקר. נסו חידה חדשה.';tone(200,150,.12,'sawtooth',.04);g.busy=1;g.later(function(){g.busy=0;build2();},1300);}}
  build2();
  g.solve=function(){if(g.busy)return;bs[L].onclick();};
});}catch(e){ERR('liar',e);}

/* ===== משחק 2: הכיסא האחרון (archive). ספירת יוספוס, בוחרים איפה לשבת ===== */
try{variant('archive','chairs',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🪑 הכיסא האחרון',box);
  var rule=el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4',null,box);
  var wrap=el('div','position:relative;width:280px;height:280px;margin:6px auto;direction:ltr',null,box);
  var mid=el('div','position:absolute;left:50px;top:105px;width:180px;text-align:center;font-size:14px;line-height:1.35',null,wrap);
  var N=0,K=0,al=[],bs=[],busy=false;
  function surv(n,k){var a=[],i;for(i=1;i<=n;i++)a.push(i);var ix=0;while(a.length>1){ix=(ix+k-1)%a.length;a.splice(ix,1);}return a[0];}
  function setup(){N=7+rnd(4);K=2+rnd(2);al=[];for(var i=1;i<=N;i++)al.push(i);busy=false;
    rule.textContent='המוזיקה נעצרת. סופרים מכיסא 1 בכיוון השעון, וכל כיסא '+(K===2?'שני':'שלישי')+' יוצא מהמשחק. ממשיכים לספור מהכיסא הבא. בחרו כיסא שישאר אחרון.';
    wrap.querySelectorAll('button').forEach(function(b){b.remove();});bs=[];
    for(var i=0;i<N;i++)(function(i){var a=i/N*PI*2,b=el('button',BTN+'position:absolute;width:48px;height:48px;border-radius:50%;left:'+(140+105*Math.sin(a)-24).toFixed(1)+'px;top:'+(140-105*Math.cos(a)-24).toFixed(1)+'px',String(i+1),wrap);b.setAttribute('aria-label','כיסא '+(i+1));b.onclick=function(){pick(i+1);};bs.push(b);})(i);
    mid.textContent='כיסאות: '+N;}
  function pick(c){if(g.won||g.dead||busy)return;busy=true;bs[c-1].style.background='rgba(120,200,255,.45)';mid.textContent='יושבים על כיסא '+c+'...';
    var ix=0,res=surv(N,K),a=al.slice();
    g.every(function(){if(a.length<=1)return;ix=(ix+K-1)%a.length;var x=a.splice(ix,1)[0];bs[x-1].textContent='✖';bs[x-1].style.opacity='.35';tone(300,200,.06,'triangle',.04);
      if(a.length===1){var r=a[0];bs[r-1].style.background='rgba(255,200,80,.5)';
        if(r===c){mid.textContent='🎉 כיסא '+r+' נשאר אחרון';sfx('ok');g.later(function(){g.win('ישבתם על הכיסא האחרון.');},600);}
        else{mid.textContent='כיסא '+r+' נשאר. נסו סידור חדש.';tone(200,150,.12,'sawtooth',.04);g.later(setup,1500);}}},330);}
  setup();
  g.solve=function(){if(busy)return;pick(surv(N,K));};
});}catch(e){ERR('chairs',e);}

/* ===== אביזרים ===== */

/* 1. מוסך: מטוס דגם עם מדחף, תלוי מהתקרה בשני חוטים. מדחף מסתובב, בלחיצה המטוס מסתחרר ומטה כנף */
try{var PX=9.2,PZ=5.7,pg=grp(PX,3.2,PZ,.6),pl=new T.Group(),ps=0,pprop=null;
  pg.add(pl);pl.position.set(0,-.75,0);
  bx(pg,.005,.55,.005,M(0xdddddd,.8),-.18,-.275,0);bx(pg,.005,.55,.005,M(0xdddddd,.8),.18,-.275,0);
  var pfm=M(0xd9d4c4,.5),pbl=M(0x2f5f9e,.5);
  cy(pl,.045,.5,pfm,0,0,0).rotation.x=PI/2;
  var pno=new T.Mesh(UC,pbl);pno.scale.set(.046,.07,.046);pno.rotation.x=PI/2;pno.position.set(0,0,-.29);pl.add(pno);
  bx(pl,.62,.012,.13,pfm,0,.03,-.05);bx(pl,.62,.013,.04,pbl,0,.03,-.1);
  bx(pl,.2,.01,.08,pfm,0,.02,.22);bx(pl,.01,.09,.08,pbl,0,.07,.22);
  sp(pl,.03,.025,.06,M(0x9ad0e8,.2),0,.06,-.1);
  pprop=new T.Group();pprop.position.set(0,0,-.34);pl.add(pprop);
  bx(pprop,.2,.02,.006,M(0x333333,.5),0,0,0);bx(pprop,.02,.2,.006,M(0x333333,.5),0,0,0);
  A.push(function(t){if(!near(PX,PZ,7))return;ps=Math.max(0,ps-.012);pprop.rotation.z=t*(8+ps*40);
    pl.rotation.z=Math.sin(t*.8)*.05+Math.sin(t*11)*.35*ps;pl.rotation.x=Math.sin(t*.6)*.03;pl.rotation.y=Math.sin(t*.4)*.1+ps*Math.sin(t*5)*.4;});
  hit('h91_plane',PX,2.5,PZ,.7,function(){ps=1.4;sfx('pick');tone(250,700,.5,'sawtooth',.025);C.toast(['✈️ מטוס דגם תלוי מהתקרה. המדחף מסתובב, ההמראה כבר שנים מתעכבת.','✈️ הטיה חדה ימינה. המטוס שוב בטוח שהוא טס מעל המוסך.'][rnd(2)]);});
  reg('garage_plane','garage');}catch(e){ERR('plane',e);}

/* 2. חדר ההפקה: רחפן צילום תלוי מהתקרה בחוט דק, הרוטורים מסתובבים, נורית מהבהבת, בלחיצה הוא מסתחרר ומתנדנד */
try{var WX=-.2,WZ=8.6,wg=grp(WX,3.2,WZ,.4),wd=new T.Group(),ws=0,wrot=[],wled=null;
  wg.add(wd);wd.position.set(0,-.7,0);
  bx(wg,.005,.7,.005,M(0xdddddd,.8),0,-.35,0);
  var wbd=M(0x2b2e33,.5,.3);
  bx(wd,.16,.05,.16,wbd,0,0,0);bx(wd,.09,.03,.09,M(0x3a3e45,.5,.3),0,.04,0);
  var wcam=new T.Mesh(US,M(0x111111,.3,.4));wcam.scale.set(.03,.03,.03);wcam.position.set(0,-.045,-.06);wd.add(wcam);
  sp(wd,.012,.012,.012,M(0x66aaff,.1,.8),0,-.045,-.09);
  for(var wq=0;wq<4;wq++){var wx=(wq%2?1:-1)*.16,wz=(wq<2?1:-1)*.16,arm=bx(wd,.2,.015,.02,wbd,wx/2,0,wz/2);arm.rotation.y=Math.atan2(-wz,wx);
    cy(wd,.014,.035,wbd,wx,.02,wz);
    var rg=new T.Group();rg.position.set(wx,.045,wz);wd.add(rg);bx(rg,.2,.004,.02,M(0x222222,.5),0,0,0);wrot.push(rg);
    var dsk=new T.Mesh(UC,new T.MeshBasicMaterial({color:0xcccccc,transparent:true,opacity:.12,depthWrite:false}));dsk.scale.set(.1,.002,.1);dsk.position.set(wx,.05,wz);wd.add(dsk);}
  wled=sp(wd,.01,.01,.01,new T.MeshBasicMaterial({color:0xff3030}),0,.0,.085);
  A.push(function(t){if(!near(WX,WZ,7))return;ws=Math.max(0,ws-.012);var sp3=30+ws*40;
    for(var i=0;i<4;i++)wrot[i].rotation.y=t*sp3*(i%2?1:-1);
    wled.visible=Math.sin(t*6)>0;
    wg.rotation.y=.4+ws*Math.sin(t*6)*.5;wd.rotation.z=Math.sin(t*.9)*.04+ws*Math.sin(t*5)*.25;wd.rotation.x=Math.sin(t*.7)*.04+ws*Math.cos(t*4)*.15;});
  hit('h91_drone',WX,2.5,WZ,.8,function(){ws=1.5;sfx('pick');tone(300,900,.35,'sawtooth',.015);setTimeout(function(){tone(900,400,.3,'sawtooth',.012);},300);C.toast(['🚁 רחפן צילום זעיר, תלוי בחוט מהתקרה. הוא מצלם את הסט מלמעלה כבר שבוע.','🚁 הרוטורים התעוררו והוא ניסה להמריא. החוט לא שיתף פעולה.'][rnd(2)]);});
  reg('studio_drone','studio');}catch(e){ERR('drone',e);}

/* 3. בריכה כחולה: שפירית מרחפת מעל המים, בלחיצה נמלטת במהירות ושבה */
try{var DX=8.4,DZ=-7.0,dg=grp(DX,1.0,DZ,0);dg.scale.setScalar(1.7),dT0=-99,dfly=new T.Group(),dw=[];
  dg.add(dfly);
  var dm=M(0x1f7fd0,.35,.2);cy(dfly,.006,.22,dm,0,0,0).rotation.x=PI/2;sp(dfly,.014,.014,.014,M(0x1a5f9e,.4),0,0,-.12);
  for(var di=0;di<4;di++){var wing=new T.Group();wing.position.set(0,.005,-.05+(di<2?0:.04));dfly.add(wing);var sd=di%2?1:-1;
    bx(wing,.11,.001,.022,new T.MeshBasicMaterial({color:0xcfe8f5,transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide}),sd*.055,0,0);dw.push([wing,sd]);}
  A.push(function(t){if(!near(DX,DZ,8))return;var e=t-dT0,r=.5,sp2=.7,h=0;
    if(e>=0&&e<2.4){var u=e/2.4;r=.5+Math.sin(u*PI)*1.3;sp2=2.8;h=Math.sin(u*PI)*.5;}
    var a=t*sp2;dfly.position.set(Math.sin(a)*r,h+Math.sin(t*1.7)*.05,Math.sin(a*2)*r*.5);dfly.rotation.y=Math.atan2(-Math.cos(a),-Math.cos(a*2));
    var f=Math.sin(t*60)*.5;for(var i=0;i<4;i++)dw[i][0].rotation.z=dw[i][1]*f;});
  hit('h91_dragonfly',DX,1.1,DZ,.8,function(){dT0=NOW;sfx('pick');tone(1200,1700,.12,'sine',.015);setTimeout(function(){tone(1500,1000,.12,'sine',.015);},140);C.toast(['🦋 שפירית כחולה מרחפת מעל המים. אי אפשר לתפוס אותה, ואף אחד לא מנסה.','🦋 היא נמלטה במהירות והסתובבה חזרה. המים נשארו לה.'][rnd(2)]);});
  reg('poolb_dragonfly','pool_b');}catch(e){ERR('dragonfly',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
