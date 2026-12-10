/* wing_r44_attic: 2 משחקים (גלגלי השורות attic_hall, סוס הגניזה attic_genizah) + 4 עצמים (מנורת לבה, קקטוס פורח, תיבת נגינה, ירח מתחלף). */
addWing('r44_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r44_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r44=1;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r44:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r44force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR44=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r44:attic:'+key);reg(key,id);C.r44games=C.r44games||{};C.r44games[id]=fn;
}





/* משחק 1. אולם הכניסה: גלגלי השורות - הזזה מעגלית של שורות ועמודות עד שכל שורה בצבע אחד */
game('attic_hall','game_row-wheels',function(box,g){
  head(box,'🎡 גלגלי השורות','הריצפה התערבבה. לחצו על חץ ליד שורה כדי להזיז אותה צעד שמאלה, או על חץ מעל עמודה כדי להוריד אותה צעד למטה. המטרה: כל שורה בצבע אחד.');
  var COL=['#c0392b','#2e86c1','#d4ac0d'],gr,hs=[],mv=0;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var bd=el('div','display:grid;grid-template-columns:repeat(4,52px);grid-auto-rows:52px;gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var cells=[];
  function rowS(r){var a=gr[r*3];gr[r*3]=gr[r*3+1];gr[r*3+1]=gr[r*3+2];gr[r*3+2]=a;}
  function colS(c){var a=gr[6+c];gr[6+c]=gr[3+c];gr[3+c]=gr[c];gr[c]=a;}
  function ok(){for(var r=0;r<3;r++)if(gr[r*3]!==gr[r*3+1]||gr[r*3]!==gr[r*3+2])return false;return true;}
  function paint(){cells.forEach(function(c,i){c.style.background=COL[gr[i]];});st.textContent='מהלכים: '+mv;}
  el('div','',null,bd);
  for(var c=0;c<3;c++)(function(c){var b=el('button',BT+'background:#5a3a1c;font-size:20px',"▼",bd);b.onclick=function(){if(g.won)return;colS(c);hs.push([1,c]);mv++;C.sfx('pick');paint();if(ok())g.win('הלוחות התיישרו בשורות צבעוניות. הרצפה נראית כמו דגל של מדינה קטנה.');};})(c);
  for(var r=0;r<3;r++){(function(r){var b=el('button',BT+'background:#5a3a1c;font-size:20px',"◀",bd);b.onclick=function(){if(g.won)return;rowS(r);hs.push([0,r]);mv++;C.sfx('pick');paint();if(ok())g.win('הלוחות התיישרו בשורות צבעוניות. הרצפה נראית כמו דגל של מדינה קטנה.');};})(r);
    for(var c=0;c<3;c++)cells.push(el('div','border-radius:8px;border:2px solid rgba(255,255,255,.25)',null,bd));}
  function fresh(){do{gr=[0,0,0,1,1,1,2,2,2];hs=[];mv=0;for(var i=0;i<14;i++){var t=Math.floor(Math.random()*2),k=Math.floor(Math.random()*3);if(t)colS(k);else rowS(k);hs.push([t,k]);}}while(ok());hs=hs.slice();}
  fresh();paint();
  g.solve=function(){while(hs.length){var m=hs.pop();for(var j=0;j<2;j++){if(m[0])colS(m[1]);else rowS(m[1]);}}paint();if(ok())g.win('הלוחות התיישרו בשורות צבעוניות. הרצפה נראית כמו דגל של מדינה קטנה.');};
});

/* משחק 2. הגניזה: סוס הגניזה - מסע הפרש על לוח 4x3, לבקר בכל משבצת פעם אחת */
game('attic_genizah','game_scroll-knight',function(box,g){
  head(box,'♞ סוס הגניזה','הסוס זז כמו פרש בשחמט (שני צעדים וצעד לצד). עברו על כל 12 המשבצות, כל אחת פעם אחת בדיוק. הוא כבר עומד במשבצת ההתחלה. אפשר לבטל מהלך.');
  var W=4,H=3,N=12,path,start;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var bd=el('div','display:grid;grid-template-columns:repeat(4,60px);grid-auto-rows:60px;gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;margin:6px 0',null,box);
  var bu=el('button',BT+'width:110px;height:48px;font-size:15px;background:#5a3a1c','ביטול מהלך',row),br=el('button',BT+'width:110px;height:48px;font-size:15px;background:#5a3a1c','מההתחלה',row);
  var cs=[];
  function nb(i){var x=i%W,y=(i-x)/W,r=[],d=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];d.forEach(function(v){var a=x+v[0],b=y+v[1];if(a>=0&&a<W&&b>=0&&b<H)r.push(b*W+a);});return r;}
  function dfs(p){if(p.length===N)return p;var l=p[p.length-1],ns=nb(l);for(var k=0;k<ns.length;k++){if(p.indexOf(ns[k])<0){var q=dfs(p.concat([ns[k]]));if(q)return q;}}return null;}
  for(var i=0;i<N;i++)(function(i){var b=el('button',BT+'font-size:24px;background:#3a2a1a',null,bd);b.onclick=function(){if(g.won)return;var l=path[path.length-1];if(nb(l).indexOf(i)>=0&&path.indexOf(i)<0){path.push(i);C.sfx('pick');paint();if(path.length===N)g.win('הסוס עבר על כל המגילות ולא דרך על אף אחת. הוא מאוד גאה בעצמו.');}else C.sfx('bad');};cs.push(b);})(i);
  function paint(){var l=path[path.length-1],ns=nb(l);cs.forEach(function(b,i){var n=path.indexOf(i);b.textContent=n<0?'':(n===path.length-1?'♞':String(n+1));b.style.background=n===path.length-1?'#d4ac0d':n>=0?'#6b4a2a':(ns.indexOf(i)>=0?'#2e6a3a':'#3a2a1a');});
    var mvOK=ns.some(function(x){return path.indexOf(x)<0;});st.textContent=path.length===N?'':(mvOK?'ביקרתם ב-'+path.length+' מתוך 12':'הסוס תקוע. לחצו ביטול מהלך.');}
  bu.onclick=function(){if(g.won||path.length<2)return;path.pop();C.sfx('pick');paint();};
  br.onclick=function(){if(g.won)return;path=[start];paint();};
  var ss=[];for(var s=0;s<N;s++)if(dfs([s]))ss.push(s);
  start=ss[Math.floor(Math.random()*ss.length)];path=[start];paint();
  g.solve=function(){var q=dfs(path.slice())||dfs([start]);path=q;paint();g.win('הסוס עבר על כל המגילות ולא דרך על אף אחת. הוא מאוד גאה בעצמו.');};
});

/* 1. אולם החנוכה הישן: מנורת לבה עם גושים עולים */
(function(){
  var g=grp(-2.1,0,-44.8,.5);
  mesh(g,new T.CylinderGeometry(.14,.18,.12,8),M(0x333333,.5,.5),0,.06,0);
  mesh(g,new T.CylinderGeometry(.09,.13,.5,8),new T.MeshBasicMaterial({color:0x7a2a8a,transparent:true,opacity:.55,depthWrite:false}),0,.37,0);
  mesh(g,new T.CylinderGeometry(.05,.09,.1,8),M(0x333333,.5,.5),0,.67,0);
  var bs=[],bg=new T.SphereGeometry(.055,6,5),bm=B(0xff7a4a);
  for(var i=0;i<3;i++){var b=new T.Mesh(bg,bm);g.add(b);bs.push(b);}
  var k0=0;
  C.items.a44_lavalamp=function(){k0=now()+2500;C.sfx('chat');C.toast('🪔 מנורת הלבה מתחממת והגושים עולים מהר. היא נראית לא שייכת לעליית גג מלפני מאה שנה, וזה רק מוסיף לקסם.');tone(180,.3,'sine',.03);tone(240,.3,'sine',.03,.2);};
  hit('a44_lavalamp',-2.1,.4,-44.8,.4);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2500),r=q>0?.9:.3;bs.forEach(function(b,i){var u=(t*r+i/3)%1,w=Math.sin(u*PI);b.position.set(Math.sin(i*2)*.03,.17+u*.42,0);b.scale.setScalar(.6+w*.7);});});
  feat('lavalamp','attic_main');
})();

/* 2. לול היונים: קקטוס בסיר שפורח בלחיצה */
(function(){
  var g=grp(-2.1,0,-50.9,0);
  mesh(g,new T.CylinderGeometry(.16,.12,.2,8),M(0xb5603a,.9),0,.1,0);
  mesh(g,new T.CylinderGeometry(.1,.1,.4,8),M(0x2e8a4a,.8),0,.4,0);
  mesh(g,new T.SphereGeometry(.1,8,6),M(0x2e8a4a,.8),0,.6,0);
  mesh(g,new T.CylinderGeometry(.035,.035,.18,6),M(0x2e8a4a,.8),.14,.42,0,[0,0,-.8]);
  var fl=new T.Group();fl.position.set(0,.7,0);g.add(fl);
  var pg=new T.ConeGeometry(.04,.12,4),pm=B(0xff5a9a);
  for(var i=0;i<6;i++){var p=new T.Mesh(pg,pm);p.position.set(Math.cos(i*PI/3)*.04,.03,Math.sin(i*PI/3)*.04);p.rotation.set(Math.sin(i*PI/3)*1.2,0,-Math.cos(i*PI/3)*1.2);fl.add(p);}
  mesh(fl,new T.SphereGeometry(.03,5,4),B(0xffe14a),0,.03,0);
  var k0=0;
  C.items.a44_cactus=function(){k0=now()+2600;C.sfx('chat');C.toast('🌵 הקקטוס פותח פרח ורוד ענק לכמה שניות. אף אחד לא השקה אותו מאז החנוכה הקודמת, אז זו הפתעה.');tone(700,.08,'sine',.03);tone(900,.1,'sine',.03,.1);};
  hit('a44_cactus',-2.1,.5,-50.9,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),s=q>0?1:.35+Math.sin(t*.8)*.03;fl.scale.setScalar(s);fl.position.y=.7+(q>0?.04*Math.sin(t*6):0);});
  feat('cactus','attic_loft');
})();

/* 3. המחסן: תיבת נגינה עם רקדנית מסתובבת */
(function(){
  var g=grp(-5.2,0,-43.4,.4);
  mesh(g,new T.BoxGeometry(.5,.25,.35),M(0x7a3a1a,.7),0,.125,0);
  mesh(g,new T.BoxGeometry(.52,.04,.37),M(0xd4ac0d,.5,.4),0,.27,0);
  var dn=new T.Group();dn.position.set(0,.29,0);g.add(dn);
  mesh(dn,new T.ConeGeometry(.08,.14,8),M(0xff9ac0,.7),0,.07,0);
  mesh(dn,new T.SphereGeometry(.035,6,5),M(0xf0c8a0,.8),0,.17,0);
  mesh(dn,new T.BoxGeometry(.2,.015,.015),M(0xff9ac0,.7),0,.12,0);
  var k0=0;
  C.items.a44_musicbox=function(){k0=now()+3000;C.sfx('chat');C.toast('🩰 תיבת הנגינה מנגנת וקופסת הרקדנית מסתובבת. המנגינה קצת שבורה, אבל הרקדנית מתעקשת.');[523,659,784,659,523].forEach(function(f,i){tone(f,.14,'triangle',.04,i*.16);});};
  hit('a44_musicbox',-5.2,.4,-43.4,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000);dn.rotation.y=t*(q>0?5:.3);});
  feat('musicbox','attic_store');
})();

/* 4. המצפה: ירח על דוכן שמחליף שלבים */
(function(){
  var g=grp(9.8,0,-43.1,0);
  mesh(g,new T.CylinderGeometry(.03,.1,.9,6),M(0x3a2a1a,.9),0,.45,0);
  var mn=new T.Group();mn.position.set(0,1.1,0);g.add(mn);
  mesh(mn,new T.SphereGeometry(.2,12,10),B(0xf5efc8),0,0,0);
  var sh=mesh(mn,new T.SphereGeometry(.21,12,10),new T.MeshBasicMaterial({color:0x10142a}),3,0,.02);
  var ph=0,sx=3;
  C.items.a44_moon=function(){ph=(ph+1)%4;C.sfx('chat');C.toast('🌙 הירח מחליף שלב: '+['מלא','חצי','סהר דק','חדש'][ph]+'. הוא מתחיל להבין שהוא תלוי על דוכן, ובכל זאת לא מתלונן.');tone(400+ph*100,.15,'sine',.03);};
  hit('a44_moon',9.8,1.1,-43.1,.45);
  ANI.push(function(t){var tg=[3,.28,.1,0][ph];sx+=(tg-sx)*.08;sh.position.x=sx;mn.position.y=1.1+Math.sin(t*1.2)*.03;});
  feat('moon','attic_obs');
})();
}catch(e){console.warn('r44_attic',e);}
});
