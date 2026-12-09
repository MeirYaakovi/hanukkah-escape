/* wing_r7_attic: ריצה 7 - עליית הגג. 2 משחקי חדר (אולם הכניסה, לול היונים) + 5 עצמים. קבוצה אחת מוסתרת כשהשחקן לא למעלה; אנימציה רק למעלה. */
addWing('r7_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r7_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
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
function game(id,key,fn){
  var last=null;
  var f=function(box,done){if(last)last.dead=true;var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    fn(box,g);};
  f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r7:attic:'+key);reg(key,id);
}

/* 1. אולם הכניסה: "גלגלי הכספת" - שלוש טבעות סמלים; כל לחיצה מסובבת טבעת ואת שכנתה. מיישרים את הסמלים בכל הטבעות */
game('attic_hall','hall-rings',function(box,g){
  var info=head(box,'🔐 גלגלי הכספת','שלוש טבעות סמלים. לחיצה על כפתור מסובבת את הטבעת שלו וגם את הטבעת שמתחתיה. יישרו את כל הטבעות כך שבכל עמודה יופיע אותו סמל.');
  var SY=['🕎','🕯️','⭐','🕊️','🔑'],N=5,K=3,off=[0,0,0],cnt=[0,0,0],i;
  /* מצב פתור = היסט 0 בכל הטבעות; מערבבים בלחיצות קדימה אקראיות ולכן תמיד פתיר */
  function mv(k){off[k]=(off[k]+1)%N;off[(k+1)%K]=(off[(k+1)%K]+1)%N;}
  do{off=[0,0,0];cnt=[0,0,0];for(i=0;i<9;i++){var k=Math.floor(Math.random()*K);cnt[k]++;mv(k);}}while(off.every(function(x){return x===0;}));
  var wrap=el('div','background:#1e1410;padding:10px;border-radius:14px;direction:ltr;max-width:340px;margin:0 auto',null,box),rows=[],btns=[];
  for(i=0;i<K;i++)(function(k){var r=el('div','display:flex;gap:5px;align-items:center;margin:5px 0',null,wrap),cells=[];
    for(var c=0;c<N;c++)cells.push(el('div','flex:1;height:44px;border-radius:9px;background:#3a2a1c;font-size:22px;display:flex;align-items:center;justify-content:center',null,r));
    var b=el('button',BT+'width:46px;height:44px;background:#6a4a20;font-size:20px','↻',r);btns.push(b);rows.push(cells);
    b.onclick=function(){if(g.won)return;mv(k);C.sfx('pick');paint();if(off.every(function(x){return x===0;}))g.tm.push(setTimeout(function(){g.win('הטבעות מיושרות, הכספת נפתחת בחריקה ארוכה.');},300));};})(i);
  function paint(){for(var k=0;k<K;k++)for(var c=0;c<N;c++)rows[k][c].textContent=SY[(c+off[k])%N];}
  paint();
  g.solve=function(){for(var k=0;k<K;k++){var n=(N-(cnt[k]%N))%N;}
    var guard=0;while(!off.every(function(x){return x===0;})&&guard++<200){/* מחפש טבעת ראשונה שאינה במקום ומקדם אותה; חיפוש בכוח ברור כי המרחב קטן */
      var best=null;for(var a=0;a<N&&!best;a++)for(var b2=0;b2<N&&!best;b2++)for(var c2=0;c2<N&&!best;c2++){var o=off.slice();o[0]=(o[0]+a+c2)%N;o[1]=(o[1]+a+b2)%N;o[2]=(o[2]+b2+c2)%N;if(o.every(function(x){return x===0;}))best=[a,b2,c2];}
      if(!best)break;for(var q=0;q<3;q++)for(var z=0;z<best[q];z++)btns[q].click();}
  };
});

/* 2. לול היונים: "דפוס הנוצות" - נונוגרם 4x4. צובעים משבצות לפי הרמזים בצדי הרשת */
game('attic_loft','loft-nonogram',function(box,g){
  var info=head(box,'🪶 דפוס הנוצות','המספרים בצדי הרשת אומרים כמה משבצות רצופות צבועות בכל שורה ובכל עמודה. צבעו את הנוצות בהתאם.');
  var N=4,pat,i,j;
  do{pat=[];for(i=0;i<N;i++){pat.push([]);for(j=0;j<N;j++)pat[i].push(Math.random()<.55?1:0);}}while(pat.every(function(r){return r.every(function(x){return !x;});}));
  function runs(a){var o=[],c=0;a.forEach(function(x){if(x)c++;else{if(c)o.push(c);c=0;}});if(c)o.push(c);return o.length?o:[0];}
  var rc=pat.map(runs),cc=[];for(j=0;j<N;j++){cc.push(runs(pat.map(function(r){return r[j];})));}
  var cur=[];for(i=0;i<N;i++){cur.push([0,0,0,0]);}
  var wrap=el('div','display:grid;grid-template-columns:40px repeat(4,minmax(0,56px));gap:5px;justify-content:center;direction:ltr;background:#14101e;padding:10px;border-radius:14px;width:max-content;max-width:100%;box-sizing:border-box;margin:0 auto',null,box);
  el('div','',null,wrap);for(j=0;j<N;j++)el('div','text-align:center;font-size:15px;color:#ffe9b0;line-height:1.2;white-space:pre;align-self:end',cc[j].join('\n'),wrap);
  var cells=[];
  for(i=0;i<N;i++){el('div','text-align:left;font-size:15px;color:#ffe9b0;align-self:center;padding-right:6px;direction:ltr',rc[i].join(' '),wrap);
    for(j=0;j<N;j++)(function(a,b){var c=el('button',BT+'height:56px;font-size:26px;background:rgba(255,255,255,.08)','',wrap);cells.push(c);
      c.onclick=function(){if(g.won)return;cur[a][b]=cur[a][b]?0:1;c.textContent=cur[a][b]?'🪶':'';c.style.background=cur[a][b]?'#3a4a8a':'rgba(255,255,255,.08)';C.sfx('pick');check();};})(i,j);}
  function same(x,y){return x.length===y.length&&x.every(function(v,k){return v===y[k];});}
  function check(){var ok=true;for(var a=0;a<N;a++)if(!same(runs(cur[a]),rc[a]))ok=false;
    for(var b=0;b<N;b++)if(!same(runs(cur.map(function(r){return r[b];})),cc[b]))ok=false;
    if(ok)g.tm.push(setTimeout(function(){g.win('הנוצות מסודרות בדיוק לפי הרמזים. היונים מנהמות בהנאה.');},300));}
  g.solve=function(){for(var a=0;a<N;a++)for(var b=0;b<N;b++)if(pat[a][b]!==cur[a][b])cells[a*N+b].click();};
});

/* 3. המחסן: עפיפון נייר תלוי על הקיר עם זנב סרטים; לחיצה מנפנפת אותו */
(function(){
  var g=grp(-11.55,2.0,-40.5,Math.PI/2),cs=[0xe85a5a,0xf0c040,0x3a78d8,0x40b070];
  var kt=new T.Group();g.add(kt);
  cs.forEach(function(c,i){var q=mesh(kt,new T.PlaneGeometry(.3,.3),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}),(i%2?.075:-.075)*2,(i<2?.075:-.075)*2+.0,0);q.scale.set(.5,.5,1);q.position.set((i%2?.075:-.075),(i<2?.075:-.075),0);});
  kt.rotation.z=Math.PI/4;
  var tail=[];for(var i=0;i<5;i++){var r=mesh(g,new T.PlaneGeometry(.1,.05),new T.MeshBasicMaterial({color:cs[i%4],side:T.DoubleSide}),0,-.3-i*.12,0);tail.push(r);}
  var k0=0;
  C.items.a7_kite=function(){k0=now()+3000;C.sfx('chat');C.toast('🪁 עפיפון הנייר רועד כמו בגשם של פעם. מישהו הבטיח להעיף אותו בחג, וכנראה שכח.');tone(700,.2,'triangle',.04);tone(900,.2,'triangle',.04,.15);};
  hit('a7_kite',-11.3,1.7,-40.5,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000);kt.rotation.z=Math.PI/4+Math.sin(t*(1.5+q*8))*(.05+q*.3);for(var i=0;i<5;i++)tail[i].position.x=Math.sin(t*(2+q*8)+i)*(.04+q*.1);});
  reg('kite','attic_store');
})();

/* 4. הגניזה: מאזני פליז על שולחן; לחיצה מטה את הכפות */
(function(){
  var g=grp(6.0,0,-41.4,0),br=M(0xb8903a,.3),dk=M(0x4a2c14,.8);
  mesh(g,new T.BoxGeometry(.7,.05,.4),dk,0,.72,0);mesh(g,new T.BoxGeometry(.7,.7,.04),dk,0,.35,0);
  mesh(g,new T.CylinderGeometry(.03,.05,.5,8),br,0,1.0,0);
  var beam=new T.Group();beam.position.y=1.28;g.add(beam);
  mesh(beam,new T.BoxGeometry(.8,.025,.025),br,0,0,0);
  var pans=[];
  [-.4,.4].forEach(function(x){var p=new T.Group();p.position.x=x;beam.add(p);mesh(p,new T.CylinderGeometry(.002,.002,.38,3),br,-.1,-.19,0,[0,0,.2]);mesh(p,new T.CylinderGeometry(.002,.002,.38,3),br,.1,-.19,0,[0,0,-.2]);mesh(p,new T.CylinderGeometry(.14,.1,.03,10),br,0,-.4,0);pans.push(p);});
  mesh(pans[0],new T.SphereGeometry(.07,7,6),M(0xe8c030,.4),0,-.34,0);
  var k0=0;
  C.items.a7_scales=function(){k0=now()+3200;C.sfx('chat');C.toast('⚖️ המאזניים מתנדנדים ומתיישרים לאט. על כף אחת מונח גוש זהב, ועל השנייה עוד לא הונח דבר.');tone(1046,.4,'sine',.04);tone(1318,.5,'sine',.03,.1);};
  hit('a7_scales',6.0,1.1,-41.4,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3200),a=.18+Math.sin(t*3)*q*.12;if(q<=0)a=.1;beam.rotation.z=a*(q>0?q:1)*.6;pans.forEach(function(p){p.rotation.z=-beam.rotation.z;});});
  reg('scales','attic_genizah');
})();

/* 5. המצפה: מנסרת זכוכית על אדן; לחיצה פוזרת קשת צבעים */
(function(){
  var g=grp(8.0,0,-45.55,0),br=M(0x4a2c14,.8);
  mesh(g,new T.BoxGeometry(.5,.04,.2),br,0,1.0,0);mesh(g,new T.BoxGeometry(.4,1.0,.02),br,0,.5,-.09);
  var pr=mesh(g,new T.CylinderGeometry(.09,.09,.22,3),new T.MeshBasicMaterial({color:0xcfeeff,transparent:true,opacity:.6}),0,1.14,0,[0,0,0]);
  var bm=[0xff4040,0xffa030,0xffe040,0x40d060,0x4090ff,0x9060e0].map(function(c,i){var m=mesh(g,new T.PlaneGeometry(.5,.025),new T.MeshBasicMaterial({color:c,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}),.25,1.15+(i-2.5)*.03,0);m.rotation.z=(i-2.5)*.07;return m;});
  var k0=0;
  C.items.a7_prism=function(){k0=now()+3500;C.sfx('chat');C.toast('🌈 המנסרה פורשת קשת קטנה על הקיר. שבעה צבעים, אבל רק חמישה מהם עושים רושם.');tone(659,.3,'sine',.04);tone(784,.3,'sine',.04,.15);tone(988,.4,'sine',.04,.3);};
  hit('a7_prism',8.0,1.2,-45.45,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3500);pr.rotation.y=t*.3+q*5;bm.forEach(function(m){m.material.opacity=q>0?Math.min(1,q*2)*.8:0;});});
  reg('prism','attic_obs');
})();

/* 6. הגג: איש שלג קטן על המעקה; לחיצה מזיזה את הכובע והאף */
(function(){
  var g=grp(10.4,3,-48.2,Math.PI*1.1),sn=M(0xf2f6fa,.9);
  mesh(g,new T.SphereGeometry(.28,10,8),sn,0,.28,0);mesh(g,new T.SphereGeometry(.2,10,8),sn,0,.68,0);var hd=new T.Group();hd.position.y=1.0;g.add(hd);
  mesh(hd,new T.SphereGeometry(.14,10,8),sn,0,0,0);
  mesh(hd,new T.CylinderGeometry(.1,.1,.14,8),M(0x222222,.7),0,.2,0);mesh(hd,new T.CylinderGeometry(.16,.16,.02,8),M(0x222222,.7),0,.13,0);
  var nz=mesh(hd,new T.ConeGeometry(.025,.16,5),M(0xe87020,.7),0,0,.18,[Math.PI/2,0,0]);
  [-.05,.05].forEach(function(x){mesh(hd,new T.SphereGeometry(.014,5,4),B(0x111111),x,.04,.125);});
  [.55,.72,.86].forEach(function(y){mesh(g,new T.SphereGeometry(.018,5,4),B(0x111111),0,y-.1,.25-(y-.55)*.2);});
  mesh(g,new T.CylinderGeometry(.008,.008,.5,3),M(0x5a3a1c),-.3,.7,0,[0,0,1.0]);mesh(g,new T.CylinderGeometry(.008,.008,.5,3),M(0x5a3a1c),.3,.7,0,[0,0,-1.0]);
  mesh(g,new T.BoxGeometry(.42,.06,.12),M(0xc03030,.8),0,.86,.02);
  var k0=0;
  C.items.a7_snowman=function(){k0=now()+2600;C.sfx('chat');C.toast('⛄ איש שלג קטן מחזיק מעמד על הגג. הוא שאל אם אפשר סופגנייה במקום גזר, ואז נבהל מהשאלה.');tone(1319,.15,'triangle',.04);tone(1047,.2,'triangle',.04,.15);tone(1319,.15,'triangle',.04,.4);};
  hit('a7_snowman',10.4,3.7,-48.2,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);hd.rotation.y=Math.sin(t*3)*q*.9;hd.rotation.z=Math.sin(t*5)*q*.12;nz.scale.z=1+q*.4;});
  reg('snowman','attic_roof');
})();

/* 7. החדר הסודי: דלי מטפטף מהתקרה; מים נופלים, טבעות מתפשטות וצליל טיפה; לחיצה משמיעה טיפות */
(function(){
  var g=grp(-9.4,0,-49.6,0),dk=M(0x3a3a40,.5);
  mesh(g,new T.CylinderGeometry(.2,.15,.3,10,1,true),dk,0,.15,0);mesh(g,new T.CylinderGeometry(.15,.15,.02,10),dk,0,.01,0);
  var wt=new T.MeshBasicMaterial({color:0x6a9acc,transparent:true,opacity:.7,side:T.DoubleSide}),surf=mesh(g,new T.CircleGeometry(.185,10),wt,0,.22,0,[-Math.PI/2,0,0]);
  var drop=mesh(g,new T.SphereGeometry(.03,6,5),new T.MeshBasicMaterial({color:0x8ab4e0}),0,2.6,0);
  var rg=new T.RingGeometry(.9,1,14),rm=new T.MeshBasicMaterial({color:0xcfe4ff,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false});
  var ring=mesh(g,rg,rm,0,.225,0,[-Math.PI/2,0,0]);ring.scale.setScalar(.01);
  var ph=0,fast=0,hitT=-1;
  C.items.a7_bucket=function(){fast=now()+4000;C.sfx('chat');C.toast('🪣 טיפ... טיפ... הגג כאן דולף, והדלי מחזיק מעמד. עדיף לא לשכוח לרוקן אותו אחרי הגשם.');tone(1400,.1,'sine',.05);tone(1200,.1,'sine',.04,.35);tone(1400,.1,'sine',.05,.7);};
  hit('a7_bucket',-9.4,.5,-49.6,.6);
  ANI.push(function(t){var sp=now()<fast?1.8:.6;ph=(t*sp)%1;var y=2.6-ph*ph*2.38;drop.position.y=Math.max(.22,y);drop.visible=ph<.98;
    var rp=Math.max(0,(ph-.98)/.02);if(ph>=.98&&hitT<0){hitT=t;tone(1500+Math.random()*200,.08,'sine',.015);}
    if(ph<.5&&hitT>=0)hitT=-1;
    var rq=hitT>=0?Math.min(1,(t-hitT)/.6):(ph<.5?ph*2:1);
    /* טבעת מתפשטת ממשטח המים אחרי הנפילה */
    var s=ph<.6?(ph/.6)*.18:.18;ring.scale.setScalar(Math.max(.01,s));rm.opacity=ph<.6?(1-ph/.6)*.5:0;});
  reg('bucket','attic_secret');
})();
}catch(e){console.warn('r7_attic',e);}
});
