/* wing_r50_garden: ריצה 50 - הגן. 2 משחקי חדר (g_rose טבעות הפריחה, g_stable העמסת החציר; 50/50 מול הקיים, CASTLE.r50force כופה) + 4 עצמים (מדורה, השתקפות ירח, חרדון, אוהל). */
addWing('r50_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r50=1;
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
function F50(key,room){C.feat=C.feat||{};C.feat['garden_r50_'+key]=room;C.feats=C.feats||[];C.feats.push('r50:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r50force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR50=true;C.r50games=C.r50games||{};C.r50games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F50('game_'+key,id);
}

/* משחק 1. g_rose: "טבעות הפריחה" - שלושה גלגלי פרחים; סיבוב גלגל מסובב גם את השכן שלו לכיוון ההפוך */
variant('g_rose','bloom-rings',function(box,g){
  var SY=['🌹','🌷','🌼','🌻','🪻','🌸'],o=[0,0,0],mv=0;
  var sc=[1,4,2,5,3,2,1,0,4,3];sc.forEach(function(i){var k=i%3;o[k]=(o[k]+1)%6;o[(k+1)%3]=(o[(k+1)%3]+5)%6;});
  if(o.every(function(v){return v===0;}))o=[1,5,0];
  head(box,'🌺 טבעות הפריחה','סדרו את שלושת הגלגלים כך שבכל שלוש השורות הפרחים יושבים באותו סדר (🌹 בצד שמאל). לחיצה על ▶ מסובבת את הגלגל צעד אחד, ובמקביל מסובבת את הגלגל שמתחתיו צעד לכיוון ההפוך.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var wrap=el('div','margin:8px 0',null,box),cells=[];
  function done(){return o.every(function(v){return v===0;});}
  function paint(){for(var r=0;r<3;r++)for(var c=0;c<6;c++)cells[r][c].textContent=SY[(c+o[r])%6];}
  function turn(k,sync){if(g.won)return;o[k]=(o[k]+1)%6;o[(k+1)%3]=(o[(k+1)%3]+5)%6;mv++;paint();C.sfx('chat');
    if(done()){var m='כל הגלגלים מיושרים ב-'+mv+' מהלכים! הגן פורח בהתאם.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},500));}else st.textContent='מהלכים: '+mv;}
  for(var r=0;r<3;r++)(function(r){var rw=el('div','display:flex;justify-content:center;align-items:center;gap:3px;direction:ltr;margin:5px 0',null,wrap),cs=[];
    for(var c=0;c<6;c++)cs.push(el('div','width:36px;height:40px;line-height:40px;text-align:center;font-size:24px;border-radius:10px;background:#2a5a3a;border:1px solid rgba(255,255,255,.2)',null,rw));
    cells.push(cs);var b=el('button',BT+'width:44px;height:44px;font-size:20px;background:#7a3a5a','▶',rw);b.onclick=function(){turn(r);};})(r);
  var rs=el('button',BT+'display:block;margin:8px auto;min-height:44px;padding:6px 22px;font-size:16px;background:#555','↺ ערבוב מחדש',box);
  rs.onclick=function(){if(g.won)return;o=[1,5,0];mv=0;paint();st.textContent='';};
  paint();
  g.solve=function(){var q=[[o.join(''),[]]],seen={};seen[q[0][0]]=1;var path=[];
    while(q.length){var c=q.shift(),s=c[0].split('').map(Number);if(s.every(function(v){return !v;})){path=c[1];break;}
      for(var k=0;k<3;k++){var t=s.slice();t[k]=(t[k]+1)%6;t[(k+1)%3]=(t[(k+1)%3]+5)%6;var key=t.join('');if(!seen[key]){seen[key]=1;q.push([key,c[1].concat([k])]);}}}
    path.forEach(function(k){turn(k,true);});if(!g.won)g.win('הגלגלים מיושרים.');};
});

/* משחק 2. g_stable: "העמסת החציר" - סוקובן קטן: דוחפים חבילות חציר אל המקומות המסומנים */
variant('g_stable','hay-load',function(box,g){
  var LV=['#######','#. .  #','#  $$ #','# #@  #','#######'],W=7,H=5,wall=[],tg=[],bx,pl,hist=[],mv=0;
  function init(){wall=[];tg=[];bx=[];for(var y=0;y<H;y++)for(var x=0;x<W;x++){var ch=LV[y][x];if(ch==='#')wall.push(x+','+y);if(ch==='.')tg.push(x+','+y);if(ch==='$')bx.push([x,y]);if(ch==='@')pl=[x,y];}hist=[];mv=0;}
  init();
  head(box,'🚜 העמסת החציר','אתם החקלאי (🧑‍🌾). דחפו כל חבילת חציר (🌾) אל אחד המקומות המסומנים (⭕). אפשר לדחוף חבילה אחת בלבד בכל פעם, ואי אפשר למשוך. טעיתם? יש "בטל".');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat('+W+',38px);gap:2px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[];
  for(var i=0;i<W*H;i++)cs.push(el('div','width:38px;height:38px;line-height:38px;text-align:center;font-size:22px;border-radius:6px',null,gr));
  function hasB(x,y){for(var i=0;i<bx.length;i++)if(bx[i][0]===x&&bx[i][1]===y)return i;return -1;}
  function paint(){for(var y=0;y<H;y++)for(var x=0;x<W;x++){var k=x+','+y,c=cs[y*W+x],w=wall.indexOf(k)>=0,t=tg.indexOf(k)>=0,b=hasB(x,y)>=0,p=pl[0]===x&&pl[1]===y;
    c.textContent=p?'🧑‍🌾':b?(t?'✅':'🌾'):w?'🧱':t?'⭕':'';c.style.background=w?'#6a4a3a':'#3a5a2a';}}
  function solved(){return bx.every(function(b){return tg.indexOf(b[0]+','+b[1])>=0;});}
  function move(dx,dy,sync){if(g.won)return false;var nx=pl[0]+dx,ny=pl[1]+dy;if(wall.indexOf(nx+','+ny)>=0){C.sfx('bad');return false;}
    var bi=hasB(nx,ny),pushed=-1;if(bi>=0){var bx2=nx+dx,by2=ny+dy;if(wall.indexOf(bx2+','+by2)>=0||hasB(bx2,by2)>=0){C.sfx('bad');st.textContent='החבילה לא זזה לשם.';return false;}pushed=bi;}
    hist.push({p:pl.slice(),b:bx.map(function(b){return b.slice();})});if(pushed>=0){bx[pushed][0]+=dx;bx[pushed][1]+=dy;}pl=[nx,ny];mv++;paint();C.sfx('chat');st.textContent='צעדים: '+mv;
    if(solved()){var m='כל החציר על העגלה ב-'+mv+' צעדים! הסוסים מרוצים.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},500));}return true;}
  var pad=el('div','display:grid;grid-template-columns:repeat(3,50px);gap:4px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  [[null],['▲',0,-1],[null],['◀',-1,0],['▼',0,1],['▶',1,0]].forEach(function(a){if(!a[1]&&a[1]!==0){el('div','',null,pad);return;}var b=el('button',BT+'width:50px;height:44px;font-size:20px;background:#3a6a8a',a[0],pad);b.onclick=function(){move(a[1],a[2]);};});
  var ro=el('div','display:flex;justify-content:center;gap:8px;margin:6px 0',null,box);
  var ub=el('button',BT+'min-height:44px;padding:6px 18px;font-size:16px;background:#555','↶ בטל',ro);ub.onclick=function(){if(g.won||!hist.length)return;var h=hist.pop();pl=h.p;bx=h.b;mv=Math.max(0,mv-1);paint();st.textContent='צעדים: '+mv;};
  var rb=el('button',BT+'min-height:44px;padding:6px 18px;font-size:16px;background:#555','↺ מההתחלה',ro);rb.onclick=function(){if(g.won)return;init();paint();st.textContent='';};
  paint();
  g.solve=function(){var D=[[0,-1],[-1,0],[1,0],[0,1]];function key(p,b){return p.join(',')+'|'+b.map(function(q){return q.join(',');}).sort().join(';');}
    var q=[{p:pl.slice(),b:bx.map(function(b){return b.slice();}),m:[]}],seen={};seen[key(q[0].p,q[0].b)]=1;var path=null;
    while(q.length){var c=q.shift();if(c.b.every(function(b){return tg.indexOf(b[0]+','+b[1])>=0;})){path=c.m;break;}
      for(var d=0;d<4;d++){var nx=c.p[0]+D[d][0],ny=c.p[1]+D[d][1];if(wall.indexOf(nx+','+ny)>=0)continue;var nb=c.b.map(function(b){return b.slice();}),bi=-1;
        for(var i=0;i<nb.length;i++)if(nb[i][0]===nx&&nb[i][1]===ny)bi=i;
        if(bi>=0){var X=nx+D[d][0],Y=ny+D[d][1];if(wall.indexOf(X+','+Y)>=0)continue;var oc=false;nb.forEach(function(b){if(b[0]===X&&b[1]===Y)oc=true;});if(oc)continue;nb[bi]=[X,Y];}
        var k=key([nx,ny],nb);if(!seen[k]){seen[k]=1;q.push({p:[nx,ny],b:nb,m:c.m.concat([d])});}}}
    if(!path){init();paint();return g.solve();}
    path.forEach(function(d){if(!g.won)move(D[d][0],D[d][1],true);});};
});

/* 3. g_orchard: מדורה קטנה בטבעת אבנים עם להבות מרצדות וניצוצות עולים */
(function(){
  var X=41.2,Z=12.6,g=G(X,0,Z,0),st=M(0x6a665e,.95),ch=M(0x1a1410,1),fa=new T.MeshBasicMaterial({color:0xff8a1a,transparent:true,opacity:.85,depthWrite:false}),fb=new T.MeshBasicMaterial({color:0xffd23a,transparent:true,opacity:.9,depthWrite:false}),sp=new T.MeshBasicMaterial({color:0xffb040});
  for(var i=0;i<8;i++){var a=i*PI/4;El(g,.07,.045,.07,st,Math.cos(a)*.26,.035,Math.sin(a)*.26);}
  Cy(g,.2,.02,ch,0,.02,0);var lg=Cy(g,.025,.3,M(0x5a3a1e,.9),0,.07,0);lg.rotation.z=1.2;var lg2=Cy(g,.025,.3,M(0x5a3a1e,.9),0,.08,0);lg2.rotation.z=-1.2;lg2.rotation.x=.8;
  var f1=Cn(g,.13,.4,fa,0,.25,0),f2=Cn(g,.07,.26,fb,0,.2,0);f1.material=fa;f2.material=fb;
  var ss=[];for(var j=0;j<6;j++){var s=mesh(g,GS,sp,0,.3,0);s.scale.setScalar(.012);ss.push(s);}
  var k0=0;
  C.items.g50_campfire=function(){k0=gt+3;C.sfx('chat');C.toast('🔥 המדורה פצפצה ושלחה ניצוצות לשמיים. מישהו הציע להקריב עליה מרשמלו, ומישהו אחר הזכיר שהחג הזה מדליקים רק נרות.');tone(180,.08,'sawtooth',.02);tone(260,.06,'sawtooth',.02,.1);tone(140,.1,'sawtooth',.02,.2);};
  hit('g50_campfire',X,.3,Z,.55);
  anim(function(t){var q=Math.max(0,(k0-t)/3),fl=1+Math.sin(t*14)*.08+Math.sin(t*23)*.06+q*.4;f1.scale.set(.13*(1+Math.sin(t*17)*.08),.4*fl,.13);f2.scale.set(.07,.26*(1+Math.sin(t*19+1)*.12+q*.3),.07);
    ss.forEach(function(s,i){var u=((t*(.6+q*.8)+i*.17)%1);s.position.set(Math.sin(t*2+i*2)*.08*u,.3+u*(.7+q*.5),Math.cos(t*1.7+i)*.08*u);s.scale.setScalar(.014*(1-u));});});
  F50('campfire','g_orchard');
})();

/* 4. g_pond: השתקפות ירח מתנדנדת על המים, עם שלושה טבעות אור */
(function(){
  var X=40.9,Z=-4.9,g=G(X,.02,Z,0),ms=[],mt=new T.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:.35,depthWrite:false,side:T.DoubleSide});
  var core=new T.Mesh(new T.CircleGeometry(.22,16),new T.MeshBasicMaterial({color:0xfff6d0,transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide}));core.rotation.x=-PI/2;g.add(core);
  for(var i=0;i<3;i++){var r=new T.Mesh(new T.RingGeometry(.9,1,20),mt.clone());r.rotation.x=-PI/2;g.add(r);ms.push(r);}
  var k0=0;
  C.items.g50_moon=function(){k0=gt+3;C.sfx('chat');C.toast('🌙 ירח שלם נח על פני האגם, ומתנפץ לטבעות אור כשנוגעים. הברווזים מעמידים פנים שכך זה תמיד נראה.');tone(880,.15,'sine',.025);tone(1100,.2,'sine',.02,.12);};
  hit('g50_moon',X,.1,Z,.7);
  anim(function(t){var q=Math.max(0,(k0-t)/3);core.scale.set(1+Math.sin(t*1.3)*.08+q*.3,1+Math.sin(t*1.7)*.12,1);core.material.opacity=.4+Math.sin(t*2.1)*.1+q*.2;
    ms.forEach(function(r,i){var u=(t*(.35+q*.5)+i/3)%1;r.scale.setScalar(.15+u*(.5+q*.3));r.material.opacity=.35*(1-u);});});
  F50('moon','g_pond');
})();

/* 5. g_rose: חרדון על אבן שמתחמם בשמש ומנענע ראש ובלחיצה עושה שכיבות סמיכה */
(function(){
  var X=21.2,Z=-3.9,g=G(X,0,Z,-.6),rk=M(0x7a766e,.95),lz=M(0x6a8a3a,.7),lb=M(0xc8c86a,.7),bk=M(0x111111,.5);
  El(g,.28,.1,.2,rk,0,.05,0);El(g,.16,.07,.14,rk,-.1,.1,.03);
  var L=new T.Group();L.position.set(0,.14,0);g.add(L);El(L,.11,.03,.045,lz,0,0,0);El(L,.04,.03,.035,lz,.14,.01,0);El(L,.006,.006,.006,bk,.17,.03,.02);El(L,.006,.006,.006,bk,.17,.03,-.02);El(L,.03,.02,.03,lb,.12,-.015,0);
  var tl=new T.Group();tl.position.set(-.1,0,0);L.add(tl);El(tl,.1,.012,.012,lz,-.08,0,0);
  [[.06,.04],[.06,-.04],[-.06,.04],[-.06,-.04]].forEach(function(p){var l=El(L,.03,.008,.012,lz,p[0],-.02,p[1]*1.5);l.rotation.y=p[1]>0?.6:-.6;});
  var k0=0;
  C.items.g50_lizard=function(){k0=gt+3;C.sfx('chat');C.toast('🦎 החרדון עושה עשר שכיבות סמיכה כדי להרשים אתכם. מרשים. הוא נשכב מיד אחרי חמש.');for(var i=0;i<4;i++)tone(700+(i%2)*120,.05,'square',.012,i*.1);};
  hit('g50_lizard',X,.2,Z,.45);
  anim(function(t){var q=Math.max(0,(k0-t)/3);L.position.y=.14+(q>0?Math.abs(Math.sin(t*6))*.05:0);L.rotation.z=q>0?Math.sin(t*6)*.05:0;L.rotation.y=Math.sin(t*.7)*.1+(Math.sin(t*.4)>.9?Math.sin(t*9)*.15:0);tl.rotation.y=Math.sin(t*1.3)*.15;});
  F50('lizard','g_rose');
})();

/* 6. g_orchard: אוהל קטן של ילדים עם פנס זוהר בפנים ודגלון מתנופף */
(function(){
  var X=36.8,Z=9.5,g=G(X,0,Z,.4);g.scale.setScalar(.8),cv=M(0xc8a85a,.9),st=M(0x8a5a2a,.9),rd=M(0xc82a2a,.8),gl=new T.MeshBasicMaterial({color:0xffc860,transparent:true,opacity:.75,depthWrite:false});
  var tn=Cn(g,.5,.65,cv,0,.33,0);tn.scale.set(.5,.65,.5);tn.geometry=new T.ConeGeometry(1,1,4);tn.rotation.y=PI/4;
  var dr=Bx(g,.22,.34,.02,M(0x20140a,1),0,.17,.31);dr.rotation.x=-.05;
  var lamp=El(g,.05,.05,.05,gl,0,.12,.1);var halo=new T.Mesh(new T.CircleGeometry(.22,12),new T.MeshBasicMaterial({color:0xffb040,transparent:true,opacity:.3,depthWrite:false,side:T.DoubleSide}));halo.position.set(0,.17,.325);g.add(halo);
  Cy(g,.008,.3,st,0,.8,0);var fg=Bx(g,.14,.08,.005,rd,.07,.9,0);
  var k0=0;
  C.items.g50_tent=function(){k0=gt+3;C.sfx('chat');C.toast('⛺ מתוך האוהל נשמע לחש: "סיסמה?". אף אחד לא ענה, ואז נשמע גם: "טוב, בואו בכל זאת, יש כאן עוגיות".');tone(500,.1,'triangle',.02);tone(420,.12,'triangle',.02,.15);};
  hit('g50_tent',X,.35,Z,.6);
  anim(function(t){var q=Math.max(0,(k0-t)/3),f=.7+Math.sin(t*9)*.08+Math.sin(t*13)*.05;lamp.scale.setScalar(.05*(1+q*.4+Math.sin(t*9)*.1));halo.material.opacity=.3*f+q*.2;fg.rotation.y=Math.sin(t*3)*.35;g.rotation.z=q>0?Math.sin(t*14)*.02:0;});
  F50('tent','g_orchard');
})();
}catch(e){console.warn('r50_garden',e);}
});
