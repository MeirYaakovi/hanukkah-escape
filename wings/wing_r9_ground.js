addWing('r9_ground',function(C){
/* ריצה 9: קומת הקרקע. משחק חדר חדש בסלון, חמישה חפצים, שני כלי מתייוון וכלי מארח אחד. כל החומרים והגאומטריות משותפים, בלי אורות ובלי צללים. */
var T=C.THREE,scene=C.scene,PI=Math.PI;
C.roomGames=C.roomGames||{};C.feats=C.feats||[];
function F(s){C.feats.push('r9:ground:'+s);}
function ERR(n,e){console.error('r9_ground '+n+': '+(e&&e.stack?e.stack:e));}
var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,10,8);
function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;scene.add(g);return g;}
var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};C.mkHit(key,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var R={};['hall','studio','garage','archive','tower','pool_r','pool_b','exit_r','exit_b'].forEach(function(i){R[i]=C.ridx(i);});
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
var anims=[],NOW=0;C.winAnim.push(function(t){NOW=t;for(var i=0;i<anims.length;i++)anims[i](t);});

/* ===== משחק חדר: הסלון (ריבוע קסם 3x3, אקראי בכל פעם) ===== */
try{(function(){var id='hall',old=C.roomGames[id],last=null,cur=null;
  var BASE=[[2,7,6],[9,5,1],[4,3,8]];
  function mk(box,g){
    head(box,'🔢 ריבוע הסופגניות','סדרו את המספרים 1 עד 9 בריבוע, כל אחד פעם אחת, כך שכל שורה, כל עמודה ושני האלכסונים יסתכמו ל־15. משבצות זהובות קבועות. לחיצה על משבצת מחליפה מספר.');
    var m=BASE.map(function(r){return r.slice();}),k,i,j;
    var rot=Math.floor(Math.random()*4);for(k=0;k<rot;k++){var n=[[0,0,0],[0,0,0],[0,0,0]];for(i=0;i<3;i++)for(j=0;j<3;j++)n[j][2-i]=m[i][j];m=n;}
    if(Math.random()<.5){var q=[[0,0,0],[0,0,0],[0,0,0]];for(i=0;i<3;i++)for(j=0;j<3;j++)q[j][i]=m[i][j];m=q;}
    var fixed=shuf([0,1,2,3,4,5,6,7,8]).slice(0,3),cur2=[],btn=[];
    for(i=0;i<9;i++)cur2.push(fixed.indexOf(i)>=0?m[i/3|0][i%3]:0);
    var info=el('div','text-align:center;font-size:15px;min-height:20px;margin-bottom:6px;color:#ffd9a0',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr',null,box);
    function sums(){var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];return L.map(function(l){return cur2[l[0]]+cur2[l[1]]+cur2[l[2]];});}
    function ok(){var s={},z;for(z=0;z<9;z++){if(!cur2[z]||s[cur2[z]])return false;s[cur2[z]]=1;}return sums().every(function(v){return v===15;});}
    function draw(){var bad=0;cur2.forEach(function(v,z){btn[z].textContent=v?v:'';});sums().forEach(function(v){if(v!==15&&cur2.indexOf(0)<0)bad++;});info.textContent=cur2.indexOf(0)<0&&bad?'יש '+bad+' שורות שלא מסתכמות ל־15':'';}
    for(i=0;i<9;i++)(function(z){var fx=fixed.indexOf(z)>=0;var b=el('button',BTN+'width:64px;height:64px;font-size:28px;'+(fx?'background:rgba(255,200,60,.3)':''),null,grid);btn.push(b);
      b.onclick=function(){if(g.dead||fx)return;cur2[z]=cur2[z]>=9?0:cur2[z]+1;C.sfx('pick');draw();if(ok())setTimeout(function(){g.win('הריבוע מסתדר, כל הקווים 15. הסלון נפתח.');},250);};})(i);
    draw();
    g.solve=function(){for(var z=0;z<9;z++)cur2[z]=m[z/3|0][z%3];draw();setTimeout(function(){if(!g.won&&ok())g.win('הריבוע מסתדר.');},0);};
  }
  var nf=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    if(old&&!C.r9force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;mk(box,g);};
  nf.roomId=id;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  nf.isR9=true;C.roomGames[id]=nf;F('game-hall');})();}catch(e){ERR('game',e);}

/* ===== חפצים ===== */
/* 2. מבוא המגדל: פמוט קיר עם להבה מהבהבת על הקיר המערבי */
try{var t2=R.tower,sg=gp(t2.cx-3.45,0,t2.cz-2.2,PI/2);
  ad(sg,gB,sm(0x3a2a18,.6,.6),.12,.28,.04,0,2.0,0);ad(sg,gC,sm(0xb08a30,.4,.8),.08,.04,.08,0,2.2,.1);ad(sg,gC,sm(0xefe3c0,.8),.035,.12,.035,0,2.3,.1);
  var fm=new T.MeshBasicMaterial({color:0xffa83a,transparent:true,opacity:.95});var fl=ad(sg,gS,fm,.035,.07,.035,0,2.42,.1);
  anims.push(function(t){var s=1+Math.sin(t*13)*.18+Math.sin(t*7.3)*.12;fl.scale.set(.035*s,.07*(2-s*.9),.035*s);fl.position.x=Math.sin(t*5)*.006;});
  item('r9Sconce',t2.cx-3.3,2.3,t2.cz-2.2,.5,['🕯️ פמוט קיר. הלהבה רוקדת, גם כשאין שום רוח.','הנר מטפטף אל הפליז. יש כאן שמש קטנה משלו.','מישהו חרט מתחת לפמוט: "אור קטן דוחה הרבה חושך".'],function(){blip(700,1000,.12);});
  F('sconce');}catch(e){ERR('sconce',e);}
/* 4. יציאות: מפת טירה ממוסגרת עם נקודת "אתם כאן" פועמת (חדר אדום וכחול) */
try{[['exit_r',-1,'#e5484d'],['exit_b',1,'#3a6fd8']].forEach(function(q,k){var e=R[q[0]],mg=gp(e.cx+q[1]*3.0,0,e.cz-1.3,q[1]>0?-PI/2:PI/2);
  var tx=C.canvasTex(256,160,function(x,w,h){x.fillStyle='#e8dcb4';x.fillRect(0,0,w,h);x.strokeStyle='#6a4a22';x.lineWidth=5;x.strokeRect(4,4,w-8,h-8);x.fillStyle='#b89a60';x.fillRect(40,34,176,92);x.fillStyle='#e8dcb4';x.fillRect(110,34,36,92);x.fillRect(40,70,176,12);x.fillStyle=q[2];x.font='bold 20px Arial';x.textAlign='center';x.fillText('מפת הטירה',w/2,24);x.fillStyle='#4a3a1a';x.font='13px Arial';x.fillText('אתם כאן',q[1]>0?190:66,142);});
  ad(mg,gB,sm(0x4a2e14,.7),.7,.46,.03,0,1.7,0);var pl=new T.Mesh(new T.PlaneGeometry(.64,.4),new T.MeshBasicMaterial({map:tx}));pl.position.set(0,1.7,.02);mg.add(pl);
  var pm=new T.MeshBasicMaterial({color:new T.Color(q[2]),transparent:true,opacity:.9});var pin=ad(mg,gS,pm,.025,.025,.012,q[1]>0?.17:-.17,1.55,.03);
  anims.push(function(t){var s=1+Math.sin(t*4+k)*.35;pin.scale.set(.025*s,.025*s,.012);pm.opacity=.65+.3*Math.sin(t*4+k);});
  item('r9Map'+k,e.cx+q[1]*2.8,1.7,e.cz-1.3,.6,['🗺️ מפת הטירה. הנקודה מהבהבת ואומרת "אתם כאן". תודה, זה כבר ידענו.','על המפה מסומנים חמישה חדרים. מישהו הוסיף בעט: "ושם גם יש סופגניות".'],function(){blip(500,750,.1);});});
  F('exit-map');}catch(e){ERR('map',e);}
/* 5. הפקה: מנורת לבה עם גושים עולים ויורדים, לחיצה מחליפה צבע */
try{var s5=R.studio,lg=gp(s5.cx-3.2,0,s5.cz-.4,0),lc=0,blobs=[];
  ad(lg,gC,sm(0x2a2a30,.5,.6),.12,.06,.12,0,.03,0);ad(lg,gC,sm(0x2a2a30,.5,.6),.07,.04,.07,0,.52,0);
  var glass=new T.MeshBasicMaterial({color:0x66a8ff,transparent:true,opacity:.28,depthWrite:false});ad(lg,gC,glass,.07,.42,.07,0,.28,0);
  var bm=new T.MeshBasicMaterial({color:0xff5a2a,transparent:true,opacity:.9});
  for(var bi=0;bi<3;bi++)blobs.push(ad(lg,gS,bm,.04,.05,.04,0,.2,0));
  var CL=[[0x66a8ff,0xff5a2a],[0x66ffb0,0xff4ad0],[0xffe066,0x7a5aff]];
  anims.push(function(t){for(var i=0;i<3;i++){var u=.5+.5*Math.sin(t*(.4+i*.13)+i*2.1);blobs[i].position.set(Math.sin(t*.7+i)*.015,.1+u*.33,0);var s=.035+.012*Math.sin(t*1.1+i);blobs[i].scale.set(s,s*1.3,s);}});
  item('r9Lava',s5.cx-3.2,.4,s5.cz-.4,.5,['🫧 מנורת לבה. הגושים עולים, יורדים, ולא מגיעים לשום מקום, כמו ישיבת הפקה.','הצבעים התחלפו. הצוות מצביע בעד הצבע הוורוד.'],function(){lc=(lc+1)%3;glass.color.setHex(CL[lc][0]);bm.color.setHex(CL[lc][1]);blip(500,800,.15);});
  F('lavalamp');}catch(e){ERR('lava',e);}

/* ================= תפקידים ================= */
function $(i){return document.getElementById(i);}
function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
function nt(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
var API=C.roles9={};
/* מתייוון 1: הבהוב אורות, החושך מהבהב שלוש פעמים אצל הקבוצה השנייה */
var fo=null;
function flick(){if(!fo){fo=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;background:#000;opacity:0;transition:opacity .08s',null,document.body);}
  [0,260,520,780].forEach(function(d,i){setTimeout(function(){fo.style.opacity=i%2===0?'.82':'0';},d);});setTimeout(function(){fo.style.opacity='0';},1000);
  nt(90,.6,'sawtooth',.08,0);nt(70,.5,'square',.05,.3);}
API.sendFlicker=function(){var t=myTeam();if(!t)return false;C.pub('ev/r9flick',{t:t,ts:C.nowT()});return true;};
C.evh.r9flick=function(o){try{var t=myTeam();if(!t||o.t===t)return;flick();C.feedLine({e:'💡',n:'יומן הטירה',m:'האורות הבהבו לרגע בטירה',t:''});C.toast('💡 האורות הבהבו…');}catch(e){}};
/* מתייוון 2: פעמון כניסה מזויף */
API.sendBell=function(){var t=myTeam();if(!t)return false;C.pub('ev/r9bell',{t:t,ts:C.nowT()});return true;};
C.evh.r9bell=function(o){try{var t=myTeam();if(!t||o.t===t)return;nt(784,.9,'sine',.1,0);nt(1047,1.1,'sine',.08,.35);
  C.feedLine({e:'🔔',n:'יומן הטירה',m:'מישהו צלצל בפעמון של שער הטירה',t:''});C.toast('🔔 צלצול בשער הטירה. מי זה בכלל?');}catch(e){}};
function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r9flick==null)m.tk.r9flick=2;if(m.tk.r9bell==null)m.tk.r9bell=2;return m.tk;}
function renderTk9(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles9');
  if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles9';}
  box.textContent='';var c=tk(),msg=$('tkMsg')||el('div');
  function row(lbl,key,fn,say){var n=c[key],b=el('button','',lbl+' ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c[key]--;C.saveMe();fn();msg.textContent=say;renderTk9();});}
  row('💡 הבהוב אורות אצל הקבוצה השנייה','r9flick',API.sendFlicker,'💡 האורות הבהבו אצל הקבוצה השנייה.');
  row('🔔 פעמון שער מזויף','r9bell',API.sendBell,'🔔 הקבוצה השנייה שמעה פעמון בשער.');
}catch(e){ERR('renderTk9',e);}}
var tkb=$('tkb'),bh=$('bHost');
if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk9,0);});
C.feat=C.feat||{};C.feat.r9_roles_flicker='ui';C.feat.r9_roles_bell='ui';
C.feats.push('r9:roles:flicker','r9:roles:bell');
});
