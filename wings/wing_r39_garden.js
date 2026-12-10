/* wing_r39_garden: ריצה 39 - הגן. 2 משחקי חדר (g_veg סודוקו הירקות, g_pond קוד הקוי; 50/50 מול הקיים, CASTLE.r39force כופה) + 4 עצמים (גמד גינה, סירת נייר, משפך מטפטף, תרנגול). */
addWing('r39_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r39=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F33(key,room){C.feat=C.feat||{};C.feat['garden_r39_'+key]=room;C.feats=C.feats||[];C.feats.push('r39:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r39force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR39=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F33('game_'+key,id);
}

/* משחק 1. g_veg: "סודוקו הירקות" - לוח 4x4, כל ירק פעם אחת בכל שורה, עמודה ותיבה */
variant('g_veg','veg-sudoku',function(box,g){
  var VG=['🥕','🍅','🥦','🌽'],sol,giv,cur;
  function cnt(b,lim){var p=b.indexOf(0);if(p<0)return 1;var r=Math.floor(p/4),c=p%4,n=0;
    for(var v=1;v<=4&&n<lim;v++){var ok=true;for(var k=0;k<4;k++){if(b[r*4+k]===v||b[k*4+c]===v)ok=false;}
      var br=r-r%2,bc=c-c%2;for(var a=0;a<2;a++)for(var d=0;d<2;d++)if(b[(br+a)*4+bc+d]===v)ok=false;
      if(ok){b[p]=v;n+=cnt(b,lim-n);b[p]=0;}}return n;}
  function gen(){var base=[1,2,3,4,3,4,1,2,2,1,4,3,4,3,2,1],pm=[1,2,3,4].sort(function(){return Math.random()-.5;});
    var rb=Math.random()<.5?[0,1,2,3]:[1,0,3,2],cb=Math.random()<.5?[0,1,2,3]:[1,0,3,2];if(Math.random()<.5){rb=[2,3,0,1].map(function(x,i){return rb[x];});}
    var s=[];for(var r=0;r<4;r++)for(var c=0;c<4;c++)s.push(pm[base[rb[r]*4+cb[c]]-1]);
    var gv=s.slice(),ord=[];for(var i=0;i<16;i++)ord.push(i);ord.sort(function(){return Math.random()-.5;});
    ord.forEach(function(p){var o=gv[p];if(gv.filter(Boolean).length<=7)return;gv[p]=0;if(cnt(gv.slice(),2)!==1)gv[p]=o;});
    return {s:s,g:gv};}
  var r=gen();sol=r.s;giv=r.g;cur=giv.slice();
  head(box,'🥕 סודוקו הירקות','בערוגה 4x4 כל ירק צריך להופיע פעם אחת בכל שורה, בכל עמודה ובכל ריבוע של 2x2. לחצו על משבצת ריקה כדי להחליף ירק.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(4,62px);gap:4px;justify-content:center;direction:ltr;margin:10px 0',null,box),cs=[];
  function paint(){cur.forEach(function(v,i){var b=cs[i];b.textContent=v?VG[v-1]:'';});}
  for(var i=0;i<16;i++)(function(i){var rr=Math.floor(i/4),cc=i%4,b=el('button',BT+'width:62px;height:62px;font-size:30px;background:'+(giv[i]?'#5a4a2a':'#2f5a2a')+';'+(rr===1?'margin-bottom:6px;':'')+(cc===1?'margin-left:6px;':''),null,grid);cs.push(b);
    b.onclick=function(){if(giv[i]||g.won)return;cur[i]=(cur[i]+1)%5;paint();chk();};})(i);
  paint();
  function chk(sync){if(cur.indexOf(0)>=0){st.textContent='';return;}
    for(var i=0;i<16;i++)if(cur[i]!==sol[i]){C.sfx('bad');st.textContent='עוד לא. יש ירק כפול בשורה, בעמודה או בריבוע.';return;}
    var m='הערוגה מסודרת! כל ירק במקומו והדחליל מוחא כפיים.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},300));}
  g.solve=function(){cur=sol.slice();paint();chk(true);};
});

/* משחק 2. g_pond: "קוד הקוי" - ארבעה דגי קוי בצבעים שונים מתוך חמישה, ניחוש עם רמזים */
variant('g_pond','koi-code',function(box,g){
  var CL=['#e8602a','#f0f0f0','#222','#e8c020','#4a90e0'],NMS=['כתום','לבן','שחור','זהוב','כחול'],sec=[0,1,2,3,4].sort(function(){return Math.random()-.5;}).slice(0,4),gs=[0,1,2,3],tries=0,MX=8;
  head(box,'🐟 קוד הקוי','ארבעה דגי קוי שוחים בסדר סודי, כל אחד בצבע אחר מחמישה צבעים. לחצו על דג כדי להחליף את צבעו, ואז על "בדיקה". 🎯 צבע נכון במקום נכון, 🔄 צבע נכון במקום שגוי. יש '+MX+' ניסיונות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:8px 0',null,box),bs=[];
  function paint(){bs.forEach(function(b,i){b.style.background=CL[gs[i]];b.title=NMS[gs[i]];});}
  for(var i=0;i<4;i++)(function(i){var b=el('button',BT+'width:64px;height:64px;font-size:30px;','🐟',row);bs.push(b);b.onclick=function(){if(g.won)return;gs[i]=(gs[i]+1)%5;paint();};})(i);
  paint();
  var go=el('button',BT+'display:block;margin:6px auto;padding:8px 22px;font-size:16px;background:#2a6a8a','בדיקה',box);
  var log=el('div','direction:rtl;font-size:14px;margin-top:6px;line-height:1.5',null,box);
  function check(sync){if(g.won)return;var ex=0,mv=0;for(var i=0;i<4;i++){if(gs[i]===sec[i])ex++;else if(sec.indexOf(gs[i])>=0)mv++;}
    tries++;el('div','background:#1f3a4a;border-radius:8px;padding:3px 8px;margin:2px 0',gs.map(function(x){return NMS[x];}).join(' ')+'   🎯 '+ex+'   🔄 '+mv,log);
    if(ex===4){var m='הקוד נשבר! הדגים מסתדרים בשורה ושוחים בגאווה.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},300));return;}
    C.sfx('bad');if(tries>=MX){tries=0;sec=[0,1,2,3,4].sort(function(){return Math.random()-.5;}).slice(0,4);log.textContent='';st.textContent='נגמרו הניסיונות. הדגים התערבבו, מתחילים מחדש.';}else st.textContent='ניסיון '+tries+' מתוך '+MX;}
  go.onclick=function(){check();};
  g.solve=function(){gs=sec.slice();paint();check(true);};
});

/* 3. g_court: גמד גינה עם כובע שמזיז זרוע; לחיצה: מנופף ומחליף צבע כובע */
(function(){
  var X=22.6,Z=12.6,g=G(X,0,Z,-2.4),sk=M(0xf0c8a0,.8),bl=M(0x2a5ac8,.8),rd=M(0xd82a2a,.7),wh=M(0xf4f4f0,.8),br=M(0x6a4a2a,.8),st=M(0x8a8a82,.9);
  Cy(g,.2,.1,st,0,.05,0);Cy(g,.14,.28,bl,0,.24,0);El(g,.1,.12,.1,sk,0,.5,0);El(g,.08,.1,.05,wh,0,.4,.07);
  var hat=new T.Group();hat.position.set(0,.58,0);g.add(hat);Cn(hat,.1,.32,rd,0,.16,0);
  var ar=new T.Group();ar.position.set(.14,.36,0);g.add(ar);Cy(ar,.03,.14,bl,.04,-.04,0).rotation.z=-.6;El(ar,.035,.035,.035,sk,.08,-.1,0);
  var cap=[rd,bl,M(0x2aa84a,.7),M(0xe8c020,.7)],k0=0,ci=0;
  C.items.g39_gnome=function(){k0=gt+3;ci=(ci+1)%4;hat.children[0].material=cap[ci];C.sfx('chat');C.toast('🧙 הגמד מנופף בכובע ומחליף אותו בכובע בצבע אחר. הוא טוען שזה כובע חנוכה רשמי, אף אחד לא התווכח.');tone(700,.08,'triangle',.03);tone(900,.1,'triangle',.03,.1);};
  hit('g39_gnome',X,.4,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3);ar.rotation.z=q>0?.9+Math.sin(t*10)*.6:Math.sin(t*1.2)*.08;hat.rotation.z=Math.sin(t*1.6)*.04+(q>0?Math.sin(t*12)*.15*q:0);});
  F33('gnome','g_court');
})();

/* 4. g_pond: סירת נייר שמשייטת במעגל על המים; לחיצה: מתנדנדת ומשנה כיוון */
(function(){
  var CX=40.8,CZ=-4.4,g=G(CX,0,CZ,0),pp=M(0xf4f0e0,.9),rb=M(0xd83a2a,.8),bt=new T.Group();g.add(bt);
  var hull=Bx(bt,.34,.07,.14,pp,0,0,0);var sl=Cn(bt,.09,.2,pp,0,.12,0);sl.scale.z=.02*5;sl.scale.x=.2;Bx(bt,.02,.12,.01,rb,0,.2,0);
  var k0=0,dir=1,ang=0,lt=0;
  C.items.g39_paperboat=function(){k0=gt+3;dir=-dir;C.sfx('chat');C.toast('⛵ סירת הנייר מתנדנדת ומחליפה כיוון. על המפרש כתוב באותיות קטנות: "לא לשאול לאן".');tone(400,.2,'sine',.03);tone(520,.2,'sine',.03,.2);};
  var h=hit('g39_paperboat',CX+1.4,.2,CZ,.5);
  anim(function(t){var dt=Math.min(.1,t-lt);lt=t;ang+=dir*dt*.35;var q=Math.max(0,(k0-t)/3),x=Math.cos(ang)*1.7,z=Math.sin(ang)*1.3;bt.position.set(x,.1,z);bt.rotation.y=-ang*dir*1+(dir>0?0:PI)+PI/2;bt.rotation.z=Math.sin(t*2)*.06+(q>0?Math.sin(t*9)*.25*q:0);h.position.set(CX+x,.2,CZ+z);});
  F33('paperboat','g_pond');
})();

/* 5. g_green: משפך מתכת עם טיפות שנופלות; לחיצה: מרעיף גשם קטן */
(function(){
  var X=15.0,Z=32.4,g=G(X,0,Z,.6),mt=M(0x5a8a9a,.4,.5),dk=M(0x3a5a6a,.5,.5),wt=M(0x7ac0f0,.2);
  Cy(g,.16,.3,mt,0,.15,0);Cy(g,.14,.03,dk,0,.31,0);var sp=Cy(g,.025,.35,dk,.26,.3,0);sp.rotation.z=-.9;Cy(g,.05,.02,dk,.42,.43,0).rotation.z=-.9;
  var h2=Bx(g,.03,.2,.03,dk,-.16,.3,0);h2.rotation.z=.4;var ds=[];
  for(var i=0;i<4;i++){var d=El(g,.025,.035,.025,wt,.46,.4,0);ds.push(d);}
  var k0=0;
  C.items.g39_wcan=function(){k0=gt+3;C.sfx('chat');C.toast('🚿 המשפך מרעיף גשם מקומי על העשבים. הם מודים בשקט, והשכנים לא מתלוננים.');for(var i=0;i<4;i++)tone(1200+i*150,.05,'sine',.02,i*.08);};
  hit('g39_wcan',X,.35,Z,.5);
  anim(function(t){var q=k0>t?1:0;ds.forEach(function(d,i){var u=((t*(q?1.8:.6)+i*.25)%1);d.position.y=.4-u*.4;d.position.x=.46+u*.06;d.scale.y=.035;d.visible=q?true:(i<2);});});
  F33('watercan','g_green');
})();

/* 6. g_stable: תרנגול על עמוד גדר; מסובב ראש, ובלחיצה מקרקר */
(function(){
  var X=42.4,Z=29.6,g=G(X,0,Z,-1.2),wd=M(0x8a5a30,.85),br=M(0xb8561e,.8),rd=M(0xd82a2a,.7),yl=M(0xf0b020,.6),bk=M(0x1a1a1a,.6),gn=M(0x2a6a3a,.7);
  Cy(g,.07,1,wd,0,.5,0);Cy(g,.1,.04,wd,0,1.02,0);var rs=new T.Group();rs.position.set(0,1.2,0);g.add(rs);
  El(rs,.16,.14,.12,br,0,0,0);El(rs,.07,.07,.07,br,.12,.12,0);El(rs,.025,.05,.02,rd,.12,.2,0);Cn(rs,.025,.08,yl,.2,.12,0).rotation.z=-PI/2;El(rs,.02,.03,.02,rd,.19,.07,0);El(rs,.01,.01,.01,bk,.15,.14,.05);
  var tl=El(rs,.04,.14,.02,gn,-.17,.08,0);tl.rotation.z=.5;
  var k0=0;
  C.items.g39_rooster=function(){k0=gt+3;C.sfx('chat');C.toast('🐓 התרנגול מותח את הצוואר ומקרקר את הקול-קול-קוקו שלו, ואיכשהו הוא מצליח להישמע כמו שעון מעורר עם דעה.');tone(600,.12,'sawtooth',.03);tone(800,.15,'sawtooth',.03,.15);tone(500,.3,'sawtooth',.03,.35);};
  hit('g39_rooster',X,1.25,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3);rs.rotation.y=Math.sin(t*.7)*.5;rs.rotation.z=q>0?-.35+Math.sin(t*14)*.06:Math.sin(t*1.3)*.03;rs.position.y=1.2+(q>0?.04:0);});
  F33('rooster','g_stable');
})();
}catch(e){console.warn('r39_garden',e);}
});
