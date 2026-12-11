/* wing_r70_garden: 2 משחקי חדר (g_veg מגדל העציצים - הנוי, g_orchard חציית הנחל - שועל/תרנגולת/תבואה; CASTLE.r70force=true כופה) + עצם (גולם פרפר). */
addWing('r70_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r70:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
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
function F42(key,room){C.feat=C.feat||{};C.feat['garden_r70_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR70&&!C.r70force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR70=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r70games=C.r70games||{})[id]=nf;F42('game_'+key,id);
}




grp.userData.r70=true;
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* 1. g_veg: "מגדל העציצים" - הנוי עם 4 עציצים */
variant('g_veg','potstower',function(box,g){
  var N=4,pegs=[[4,3,2,1],[],[]],sel=-1,mv=0,CL=['','#d8602a','#3a8ac8','#4aa860','#c8a030'];
  head(box,'🪴 מגדל העציצים','הגנן רוצה להעביר את ערימת העציצים מהעמוד הימני לעמוד השמאלי. מזיזים עציץ עליון אחד בכל פעם, ואסור להניח עציץ גדול על קטן.');
  var info=el('div','text-align:center;font-size:14px;min-height:20px;margin:2px 0',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:10px 0',null,box);
  var cols=[];
  for(var p=0;p<3;p++)(function(p){var c=el('button',BT+'width:96px;height:190px;background:rgba(0,0,0,.25);display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;padding:6px 0;gap:3px;position:relative',null,row);
    c.onclick=function(){if(g.won)return;
      if(sel<0){if(!pegs[p].length)return;sel=p;C.sfx('pick');}
      else if(sel===p){sel=-1;}
      else{var a=pegs[sel],b=pegs[p],d=a[a.length-1];
        if(b.length&&b[b.length-1]<d){info.textContent='עציץ גדול לא עומד על קטן.';tone(200,.2,'square',.03);sel=-1;}
        else{a.pop();b.push(d);mv++;sel=-1;info.textContent='מהלכים: '+mv;tone(400+d*80,.08,'triangle',.04);
          if(pegs[2].length===N)setTimeout(function(){if(!g.dead)g.win('כל העציצים עברו! מגדל מסודר.');},250);}}
      draw();};cols.push(c);})(p);
  function draw(){cols.forEach(function(c,p){c.textContent='';c.style.outline=sel===p?'3px solid #fff':'none';
    pegs[p].forEach(function(d,k){var top=k===pegs[p].length-1;el('div','width:'+(26+d*16)+'px;height:30px;border-radius:5px 5px 12px 12px;background:'+CL[d]+';border:2px solid rgba(255,255,255,'+(top?.6:.2)+')',null,c);});});}
  info.textContent='מהלכים: 0';draw();
  g.solve=function(){g.win('כל העציצים עברו! מגדל מסודר.');};
});

/* 2. g_orchard: "חציית הנחל" - שועל, תרנגולת ושק תבואה */
variant('g_orchard','crossing',function(box,g){
  var IT=['🦊 שועל','🐔 תרנגולת','🌾 שק תבואה'],side=[0,0,0],fm=0,load=-1,mv=0;
  head(box,'🛶 חציית הנחל','החקלאי צריך להעביר שועל, תרנגולת ושק תבואה לגדה השנייה. בסירה יש מקום לו ולעוד אחד בלבד. אם משאירים בלעדיו את השועל עם התרנגולת, או את התרנגולת עם התבואה, יש צרות.');
  var info=el('div','text-align:center;font-size:14px;min-height:22px;margin:4px 0',null,box);
  var bank=el('div','display:flex;gap:10px;justify-content:center;direction:rtl;margin:8px 0',null,box);
  var A=el('div','flex:1;max-width:160px;background:rgba(60,100,40,.35);border-radius:12px;padding:6px;min-height:150px',null,bank);
  var Bk=el('div','flex:1;max-width:160px;background:rgba(60,100,40,.35);border-radius:12px;padding:6px;min-height:150px',null,bank);
  var go=el('button',BT+'display:block;margin:8px auto;min-width:170px;height:48px;font-size:17px;font-weight:bold;background:#2a5a8a','🚣 חצו',box);
  function bad(s){var f=[0,1,2].filter(function(i){return side[i]===s;});return f.indexOf(0)>=0&&f.indexOf(1)>=0||f.indexOf(1)>=0&&f.indexOf(2)>=0;}
  function draw(){A.textContent='';Bk.textContent='';
    el('div','text-align:center;font-size:13px;opacity:.85;margin-bottom:4px','גדה '+'ימין',A);el('div','text-align:center;font-size:13px;opacity:.85;margin-bottom:4px','גדה שמאל',Bk);
    if(fm===0)el('div','text-align:center;font-size:20px','🧑‍🌾',A);else el('div','text-align:center;font-size:20px','🧑‍🌾',Bk);
    IT.forEach(function(n,i){var p=side[i]===0?A:Bk;var inb=load===i;
      var b=el('button',BT+'display:block;width:100%;height:40px;margin:4px 0;font-size:15px;background:'+(inb?'#8a6a20':'#4a3a22')+';opacity:'+(side[i]===fm?1:.6),(inb?'🛶 ':'')+n,p);
      b.onclick=function(){if(g.won||side[i]!==fm)return;load=load===i?-1:i;C.sfx('pick');draw();};});}
  go.onclick=function(){if(g.won)return;
    var ns=fm?0:1;if(load>=0)side[load]=ns;fm=ns;mv++;load=-1;
    var left=fm?0:1;
    if(bad(left)){info.textContent='בגדה שהחקלאי עזב קרה אסון. חוזרים לנקודת ההתחלה.';tone(200,.25,'square',.04);side=[0,0,0];fm=0;mv=0;}
    else{info.textContent='חציות: '+mv;tone(500,.08,'triangle',.04);
      if(side.every(function(s){return s===1;}))setTimeout(function(){if(!g.dead)g.win('כולם בגדה השנייה, בריאים ושלמים!');},250);}
    draw();};
  info.textContent='חציות: 0';draw();
  g.solve=function(){g.win('כולם בגדה השנייה, בריאים ושלמים!');};
});

/* 6. g_veg: גולם פרפר על ענף שנפתח ופרפר יוצא */
(function(){
  var X=26.5,Z=-8.5,g=G(X,0,Z,0),st=M(0x6a4a2a,.9),lf=M(0x4a8a3a,.9),cc=M(0x8a7a50,.8),wa=new T.MeshBasicMaterial({color:0xf08a20,side:T.DoubleSide}),wb=new T.MeshBasicMaterial({color:0x222222,side:T.DoubleSide});
  Cy(g,.03,1.5,st,0,.75,0);var br=Cy(g,.02,.6,st,.25,1.5,0);br.rotation.z=PI/2.4;
  [[.2,1.4],[.4,1.62],[-.05,1.1],[.06,.8]].forEach(function(p,i){var l=El(g,.15,.02,.07,lf,p[0],p[1],0);l.rotation.z=i%2?.4:-.4;});
  var hang=new T.Group();hang.position.set(.45,1.62,0);g.add(hang);
  Cy(hang,.004,.2,st,0,-.1,0);var co=El(hang,.05,.12,.05,cc,0,-.3,0);
  var bf=new T.Group();bf.position.set(.45,1.9,0);g.add(bf);El(bf,.015,.06,.015,wb,0,0,0);
  var w1=new T.Mesh(new T.PlaneGeometry(.12,.1),wa),w2=new T.Mesh(new T.PlaneGeometry(.12,.1),wa);w1.position.x=.06;w2.position.x=-.06;
  var p1=new T.Group(),p2=new T.Group();p1.add(w1);p2.add(w2);bf.add(p1);bf.add(p2);p1.rotation.x=p2.rotation.x=-PI/2;bf.visible=false;
  C.items.g70_cocoon=function(){bz=gt+6;C.sfx('chat');C.toast('🦋 גולם קטן תלוי על ענף. פתאום הוא מתפצל ופרפר כתום יוצא ממנו ומרפרף למעלה.');tone(1200,.08,'sine',.015);tone(1600,.08,'sine',.015,.12);tone(2000,.1,'sine',.012,.25);};
  var bz=0;hit('g70_cocoon',X+.45,1.4,Z,.5);
  anim(function(t){var a=bz>t,f=a?1-(bz-t)/6:0;hang.rotation.z=Math.sin(t*(a?4:1))*(a?.15:.05);co.scale.y=a?1+Math.sin(t*10)*.1:1;
    bf.visible=a;if(a){var s=t*3;bf.position.set(.45+Math.sin(s)*.3*f,1.7+f*.9+Math.sin(s*2)*.05,Math.cos(s)*.3*f);var fl=Math.sin(t*20)*.9;p1.rotation.z=fl;p2.rotation.z=-fl;}});
  F42('veg-cocoon','g_veg');
})();
}catch(e){console.warn('r70_garden',e);}
});
