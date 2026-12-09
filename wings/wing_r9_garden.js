addWing('r9_garden', function(C){
try{
/* ריצה 9: גן. שני משחקי חדר חדשים (גדר חיה בגן הוורדים, הזזת אריחים באורווה) וחמישה חפצים. הכל גלוי ופעיל רק כשהשחקן בגן. */
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
C.roomGames=C.roomGames||{};C.feats=C.feats||[];
function F(s){C.feats.push('r9:garden:'+s);}
var MC={};function M(c,r,o){var k=c+'_'+r+'_'+(o||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,emissive:o||0}));}
var gB=new T.BoxGeometry(1,1,1),gS=new T.SphereGeometry(1,8,6),gC=new T.CylinderGeometry(1,1,1,8);
function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.05,t0);n.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};hit(key,x,y,z,r);}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    if(old&&!C.r9force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  nf.isR9=true;C.roomGames[id]=nf;F('game-'+slug);}

/* ===== משחקים ===== */
/* אורווה: חידת הזזת אריחים (8) עם סמלי חנוכה */
variant('g_stable','slide',function(box,g){
  head(box,'🧩 תחבושת הסוסים','תשעה אריחים ומקום ריק אחד. לחצו על אריח ליד המקום הריק כדי להזיז אותו. סדרו את הסמלים לפי הסדר 1 עד 8.');
  var S=['','1️⃣','2️⃣','3️⃣','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣'],t=[1,2,3,4,5,6,7,8,0],e=8,i,btn=[];
  function nbr(k){var r=[],x=k%3,y=(k/3)|0;if(x>0)r.push(k-1);if(x<2)r.push(k+1);if(y>0)r.push(k-3);if(y<2)r.push(k+3);return r;}
  var last=-1;for(i=0;i<60;i++){var o=nbr(e).filter(function(v){return v!==last;}),n=o[Math.floor(Math.random()*o.length)];t[e]=t[n];t[n]=0;last=e;e=n;}
  function solved(){for(var k=0;k<8;k++)if(t[k]!==k+1)return false;return true;}
  if(solved()){t[e]=t[e===8?7:8];t[e===8?7:8]=0;e=e===8?7:8;}
  var grid=el('div','display:grid;grid-template-columns:repeat(3,70px);gap:6px;justify-content:center;direction:ltr;background:#3a2a18;padding:8px;border-radius:12px;width:max-content;margin:0 auto',null,box);
  function draw(){t.forEach(function(v,k){btn[k].textContent=S[v];btn[k].style.visibility=v?'visible':'hidden';});}
  for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:70px;height:70px;font-size:30px',null,grid);btn.push(b);
    b.onclick=function(){if(g.dead)return;if(nbr(k).indexOf(e)<0){C.sfx('bad');return;}t[e]=t[k];t[k]=0;e=k;C.sfx('pick');draw();if(solved())setTimeout(function(){g.win('כל האריחים במקומם והסוס צוהל בשמחה.');},250);};})(i);
  draw();
  g.solve=function(){t=[1,2,3,4,5,6,7,8,0];e=8;draw();g.win('כל האריחים במקומם.');};
});

/* ===== חפצים ===== */
/* חצר הכניסה: דגל חנוכה מתנופף על התורן */
try{var a1=gp(19.7,0,2.2,0),flag=new T.Group();
  ad(a1,gC,M(0x6a6a70,.5),.025,2.6,.025,0,1.3,0);ad(a1,gS,M(0xe8c040,.4),.05,.05,.05,0,2.62,0);
  flag.position.set(0,2.3,0);a1.add(flag);var fp=[];
  for(var q=0;q<4;q++){fp.push(ad(flag,gB,M(q%2?0xf4f4f8:0x2a60c0,.8),.14,.3,.01,.07+q*.14,0,0));}
  var fs=ad(flag,gB,M(0xffd040,.5,0x604800),.05,.05,.012,.2,0,.01);
  var fwv=1;
  anim(function(t){fwv=Math.max(1,fwv-.01);for(var i=0;i<4;i++){fp[i].position.z=Math.sin(t*3*fwv-i*.9)*.04*(i+1)*(.5+fwv*.5)*.5;fp[i].rotation.y=Math.cos(t*3*fwv-i*.9)*.2*fwv*.6;}fs.position.z=fp[1].position.z+.01;});
  item('r9flag',19.7,2.2,2.2,.7,['דגל חנוכה 🏳️ תכלת ולבן מתנופף על התורן.','הרוח התגברה והדגל מתנופף בהתלהבות.','הדגל מנופף לשלום לכל מי שנכנס לחצר.'],function(){fwv=3;tone(520,.1,'triangle',.04);tone(780,.15,'triangle',.04,.1);});
  F('flag');}catch(e){}
/* האגם: דג קופץ מהמים */
try{var a2=gp(41.6,.05,-6.2,0),fish=new T.Group(),fk=0;a2.add(fish);
  ad(fish,gS,M(0xe8802a,.5),.12,.05,.04,0,0,0);ad(fish,gB,M(0xe8802a,.5),.01,.07,.04,-.13,0,0).rotation.z=.4;ad(fish,gS,M(0x101010,.5),.012,.012,.012,.08,.015,.035);
  var rg=new T.Mesh(new T.RingGeometry(.1,.14,16),new T.MeshBasicMaterial({color:0xcfeaff,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}));rg.rotation.x=-PI/2;rg.position.y=.01;a2.add(rg);
  fish.position.y=-.3;
  anim(function(t){if(fk>0){fk=Math.max(0,fk-.016);var u=1-fk/1.1;fish.position.set(-.5+u,Math.sin(u*PI)*.7-.1,0);fish.rotation.z=(.5-u)*2.2;rg.material.opacity=u>.85?(1-u)*5:(u<.15?u*5:0);rg.scale.setScalar(.5+u*2);rg.position.x=u>.5?.5:-.5;}else{fish.position.y=-.3;rg.material.opacity=0;}});
  item('r9fish',41.6,.4,-6.2,.7,['דג כתום קפץ מהמים 🐟 ועשה סלטה באוויר.','פלופ! הוא נעלם בטבעת גלים.','הדג מתעקש להראות שהוא יודע לעוף.'],function(){fk=1.1;tone(300,.1,'sine',.05);tone(700,.18,'sine',.04,.5);});
  F('fish');}catch(e){}
/* גינת הירק: דלעת מחייכת עם עיניים זוהרות */
try{var a4=gp(31,0,-2.4,0),pk=new T.Group(),mood=0,eyeM=new T.MeshBasicMaterial({color:0xffc040});
  a4.add(pk);pk.position.y=.28;
  ad(pk,gS,M(0xe8741a,.7),.3,.26,.3,0,0,0);ad(pk,gS,M(0xe8741a,.7),.2,.26,.28,.15,0,0);ad(pk,gS,M(0xe8741a,.7),.2,.26,.28,-.15,0,0);
  ad(pk,gC,M(0x4a6a20,.8),.04,.1,.04,0,.27,0);
  var e1=ad(pk,gB,eyeM,.06,.07,.01,-.1,.05,.29),e2=ad(pk,gB,eyeM,.06,.07,.01,.1,.05,.29),mo=ad(pk,gB,eyeM,.2,.04,.01,0,-.1,.29);
  anim(function(t){var fl=.85+.15*Math.sin(t*9)*Math.sin(t*3.3);eyeM.color.setRGB(1*fl,.75*fl,.25*fl);mood=Math.max(0,mood-.012);mo.scale.y=.04+(mood>0?.1*Math.abs(Math.sin(t*10)):0);pk.rotation.y=mood>0?Math.sin(mood*10)*.3:0;});
  item('r9pumpkin',31,.35,-2.4,.6,['דלעת מחייכת 🎃 עם עיניים זוהרות. היא מנצנצת קצת.','היא פתחה פה רחב ומתלוננת שאין כאן סופגניות.','אל תצחקו על הדלעת. היא רגישה.'],function(){mood=1.2;tone(200,.15,'square',.03);tone(260,.2,'square',.03,.12);});
  F('pumpkin');}catch(e){}
/* החממה: תליון זכוכית צבעוני שמסתובב ומפזר ניצנוצים */
try{var a5=gp(20.9,0,19.4,0),sc=new T.Group(),sp=0;
  ad(a5,gC,M(0x6a6a70,.5),.02,2.3,.02,0,1.15,0);ad(a5,gB,M(0x6a6a70,.5),.4,.02,.02,.2,2.3,0);
  sc.position.set(.38,2.1,0);a5.add(sc);
  ad(sc,gC,M(0xddddcc,.5),.006,.2,.006,0,.12,0);
  var cm=[0xe03a3a,0x3a8ae0,0xe8c030,0x40c060];
  cm.forEach(function(c,i){var gm=new T.MeshBasicMaterial({color:c,transparent:true,opacity:.7,depthWrite:false});var o=ad(sc,gB,gm,.12,.17,.008,Math.sin(i*PI/2)*.1,-.1,Math.cos(i*PI/2)*.1);o.rotation.y=i*PI/2;});
  anim(function(t){sp=Math.max(0,sp-.01);sc.rotation.y=t*.5+sp*sp*14;});
  item('r9suncatcher',21.2,2.0,19.4,.6,['תליון זכוכית צבעוני 🌈 מסתובב ומשליך כתמי צבע.','הוא סובב מהר ופיזר קשת קטנה על הקיר.','אדום, כחול, צהוב וירוק. חמישה צבעים אם סופרים את הצל.'],function(){sp=1;tone(1200,.1,'sine',.03);tone(1500,.12,'sine',.03,.08);tone(1800,.15,'sine',.03,.16);});
  F('suncatcher');}catch(e){}
/* גינת הירק: דחליל עם כובע קש, הידיים מתנדנדות */
try{var a6=gp(34.3,0,-2.6,PI),sc2=new T.Group(),scw=0;a6.add(sc2);
  ad(sc2,gC,M(0x6a4a2a,.9),.03,.9,.03,0,.45,0);ad(sc2,gB,M(0x6a4a2a,.9),.7,.03,.03,0,.75,0);
  ad(sc2,gB,M(0x3a5a8a,.9),.2,.3,.08,0,.7,0);ad(sc2,gS,M(0xe8c88a,.9),.09,.09,.09,0,.98,0);
  ad(sc2,gC,M(0xd8b858,.95),.16,.02,.16,0,1.05,0);ad(sc2,gC,M(0xd8b858,.95),.08,.07,.08,0,1.1,0);
  ad(sc2,gS,M(0x101010,.6),.012,.012,.01,-.03,.99,.08);ad(sc2,gS,M(0x101010,.6),.012,.012,.01,.03,.99,.08);
  anim(function(t){scw=Math.max(0,scw-.012);sc2.rotation.z=Math.sin(t*1.3)*.03+(scw>0?Math.sin(t*14)*.1*scw:0);});
  item('r9scarecrow',34.3,.8,-2.6,.6,['דחליל בכובע קש 🧑‍🌾. הוא שומר על הירקות ברצינות גמורה.','הוא נענע בידיים. הציפורים לא התרשמו.','הדחליל מבקש להודיע שהוא לא פוחד משום דבר חוץ מארנבים.'],function(){scw=1;tone(240,.12,'triangle',.04);});
  F('scarecrow');}catch(e){}
/* גינת הירק: עורב שחור על זרוע הדחליל, מקרקר ומנפנף */
try{var a7=gp(34.3,0,-2.6,PI),cr=new T.Group(),ck=0;a7.add(cr);cr.position.set(.28,.8,0);
  ad(cr,gS,M(0x15151a,.5),.06,.05,.09,0,.05,0);ad(cr,gS,M(0x15151a,.5),.04,.04,.04,0,.1,.07);ad(cr,gB,M(0x40382a,.6),.01,.01,.04,0,.095,.13);
  ad(cr,gB,M(0x15151a,.5),.02,.01,.08,0,.05,-.1);
  anim(function(t){ck=Math.max(0,ck-.012);cr.rotation.x=ck>0?Math.sin(t*22)*.15:0;cr.position.y=.8+(ck>0?Math.abs(Math.sin(t*12))*.03:0);});
  item('r9crow',34.6,.9,-2.6,.5,['עורב שחור 🐦‍⬛ יושב על זרוע הדחליל ולא מפחד ממנו בכלל.','קרר! הוא דורש חלק מהדלעת.','העורב והדחליל סגרו ביניהם עסקה, ואף אחד לא מספר מה בה.'],function(){ck=1;tone(300,.1,'sawtooth',.03);tone(260,.12,'sawtooth',.03,.15);});
  F('crow');}catch(e){}
}catch(e){try{console.error('r9_garden',e);}catch(_){}}
});
