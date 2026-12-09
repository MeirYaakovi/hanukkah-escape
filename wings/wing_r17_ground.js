/* wing_r17_ground (ריצה 17): קומת הקרקע. 2 משחקי חדר (garage "תיבת נתיכים", pool_b "לוח התוצאות"; מתחלפים עם הקיים, CASTLE.r17force כופה) + פטיפון (hall), מקרן סרטים (studio), עששית (exit_r), גלשן (pool_b). */
addWing('r17_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r17:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r17_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r17_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var R={};['hall','studio','garage','archive','tower','pool_r','pool_b','exit_r','exit_b'].forEach(function(i){R[i]=C.ridx(i);});
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}


/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r17force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR17=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;reg(key,id);
}
/* מוסך: תיבת נתיכים - 3x3, לחיצה הופכת את המשבצת ושכנותיה (לא באלכסון); מדליקים את כולם. התחלה = סידור פתיר */
variant('garage','garage_fusebox',function(box,g){
  head(box,'🔌 תיבת נתיכים','הדליקו את כל תשעת הנתיבים. לחיצה על נתיך הופכת אותו ואת שכניו (למעלה, למטה, ימין, שמאל).');
  var s=[1,1,1,1,1,1,1,1,1],cells=[],presses=[],i;
  function flip(k){var r=Math.floor(k/3),c=k%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)s[rr*3+cc]^=1;});}
  do{presses=[];for(i=0;i<9;i++)if(Math.random()<.45){presses.push(i);flip(i);}}while(s.join('')==='111111111');
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px','לחצו כדי להפוך נתיכים',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;direction:ltr',null,box);
  function paint(){for(var k=0;k<9;k++){cells[k].style.background=s[k]?'#ffd23a':'#3a3a40';cells[k].textContent=s[k]?'💡':'';}}
  for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:64px;min-height:64px;font-size:26px',null,grid);cells.push(b);
    b.onclick=function(){if(g.won)return;flip(k);sfx('pick');tone(s[k]?600:300,s[k]?800:200,.08,'square',.05);paint();
      if(s.join('')==='111111111'){st.textContent='🎉 כל הנתיכים דולקים!';sfx('ok');g.later(function(){g.win('הדלקתם את כל הנתיכים במוסך.');},350);}};})(i);
  paint();
  g.solve=function(){var p=presses.slice();for(var j=0;j<p.length&&!g.won;j++)cells[p[j]].click();};
});
/* בריכה כחולה: לוח התוצאות - משלימים את הרצף המספרי, 3 סבבים */
variant('pool_b','pool_b_scoreboard',function(box,g){
  head(box,'🏊 לוח התוצאות','זמני השחייה בלוח עוקבים אחרי חוק קבוע. בחרו את המספר שחסר, 3 סבבים ברצף.');
  var round=0,ans=0,btns=[],q,opts;
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  q=el('div','text-align:center;font-size:26px;font-weight:bold;direction:ltr;margin:8px 0;color:#ffe9b0',null,box);
  opts=el('div','display:flex;gap:10px;justify-content:center;flex-wrap:wrap;direction:ltr',null,box);
  function next(){
    var a=2+rnd(8),d=2+rnd(6),mul=round===2,seq=[],k;
    for(k=0;k<5;k++)seq.push(mul?a*Math.pow(2,k):a+d*k);
    var hole=1+rnd(3);ans=seq[hole];q.textContent=seq.map(function(v,j){return j===hole?'?':v;}).join('  ,  ');
    var o=[ans];while(o.length<4){var v=ans+(rnd(9)-4)*(mul?Math.max(1,a):d||1);if(v>0&&o.indexOf(v)<0)o.push(v);}
    o.sort(function(x,y){return Math.random()-.5;});opts.textContent='';btns=[];
    o.forEach(function(v){var b=el('button',BTN+'width:64px;font-size:20px',String(v),opts);b.dataset.v=v;btns.push(b);
      b.onclick=function(){if(g.won)return;if(v!==ans){sfx('bad');st.textContent='❌ לא נכון, נסו שוב';return;}
        round++;tone(500+round*100,700+round*100,.1,'sine',.06);if(round>=3){st.textContent='🎉 הלוח מעודכן!';sfx('ok');g.later(function(){g.win('השלמתם את כל הרצפים בלוח התוצאות.');},350);}else{st.textContent='נכון! סבב '+(round+1)+' מתוך 3';next();}};});
  }
  st.textContent='סבב 1 מתוך 3';next();
  g.solve=function(){var n=0;while(!g.won&&n++<5){var b=btns.filter(function(x){return +x.dataset.v===ans;})[0];if(!b)break;b.click();}};
});

/* ===== חפצים ===== */
/* 1. סלון: פטיפון על שרפרף עגול במרכז, התקליט מסתובב; לחיצה = מנגינה */
try{var rp=grp(0,0,1.7,0),rec,spin=0;
  cy(rp,.22,.5,M(0x6b4423,.8),0,.25,0);bx(rp,.42,.08,.34,M(0x1c1c20,.5),0,.54,0);
  rec=cy(rp,.14,.02,M(0x0e0e10,.4),-.02,.6,0);cy(rp,.035,.025,M(0xe5484d,.6),-.02,.61,0);
  bx(rp,.14,.015,.015,M(0xc9a64a,.3,.8),.12,.63,-.1);
  A.push(function(t){rec.rotation.y+=spin>0?.25:.03;if(spin>0)spin-=.016;});
  hit('h17_recordplayer',0,.7,1.7,.6,function(){spin=4;sfx('pick');[523,659,784,659,523].forEach(function(f,i){setTimeout(function(){tone(f,f,.22,'triangle',.06);},i*230);});C.toast(['🎵 הפטיפון מנגן סביבון חד-גדיא בקול חרוק.','🎵 התקליט נתקע על "סובבו סביבון סב סב סב"...'][rnd(2)]);});
  reg('hall_recordplayer','hall');}catch(e){ERR('recordplayer',e);}
/* 2. חדר הפקה: מקרן סרטים תלוי מהתקרה עם גלגלים מסתובבים ואלומת אור */
try{var pj=grp(-1.5,0,7.6,0),r1,r2,pw=0,beam;
  cy(pj,.015,.6,M(0x333338,.5,.5),0,2.45,0);bx(pj,.5,.3,.3,M(0x2a2d33,.6),0,2.0,0);
  r1=cy(pj,.14,.04,M(0xb8bcc4,.4,.6),-.12,2.25,0);r2=cy(pj,.14,.04,M(0xb8bcc4,.4,.6),.12,2.25,0);
  r1.rotation.x=r2.rotation.x=PI/2;
  var lens=cy(pj,.06,.12,M(0x111114,.3),0,2.0,-.2);lens.rotation.x=PI/2;
  beam=new T.Mesh(new T.ConeGeometry(.35,1.6,8,1,true),new T.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:.08,depthWrite:false,side:T.DoubleSide}));beam.rotation.x=-PI/2-.5;beam.position.set(0,1.45,-.7);pj.add(beam);
  A.push(function(t){var v=pw>0?.3:.04;r1.rotation.y+=v;r2.rotation.y-=v;if(pw>0)pw-=.016;beam.material.opacity=.06+Math.sin(t*20)*.015*(pw>0?3:1);});
  hit('h17_projector',-1.5,2.0,7.6,.9,function(){pw=3;sfx('pick');tone(180,240,.5,'sawtooth',.04);C.toast(['🎞️ המקרן מקרין סרט אילם: מכבים ומכבים ומכבים. כוכבת הסרט: סביבון.','🎞️ הסרט נקרע באמצע. הבמאי מתעלם בגאווה.'][rnd(2)]);});
  reg('studio_projector','studio');}catch(e){ERR('projector',e);}
/* 3-4. יציאות: עששית מהבהבת על ארגז, בצבע הקבוצה */
[['exit_r',-5.2,-2.4,PI/2,0xff8a3a],['exit_b',5.2,-2.4,-PI/2,0x6ab0ff]].forEach(function(c){try{
  var lg2=grp(c[1],0,c[2],c[3]),fm=new T.MeshBasicMaterial({color:c[4]});
  bx(lg2,.5,.45,.4,M(0x6b4423,.85),0,.23,0);
  cy(lg2,.1,.04,M(0x333338,.5,.5),0,.47,0);var gl2=cy(lg2,.08,.22,new T.MeshBasicMaterial({color:c[4],transparent:true,opacity:.55}),0,.6,0);
  cy(lg2,.1,.03,M(0x333338,.5,.5),0,.74,0);sp(lg2,.04,.07,.04,fm,0,.6,0);
  var th=new T.Mesh(new T.TorusGeometry(.09,.008,4,10,PI),M(0x333338,.5,.5));th.position.y=.75;lg2.add(th);
  A.push(function(t){var f=.5+Math.sin(t*9+c[1])*.15+Math.sin(t*23)*.1;gl2.material.opacity=f;});
  hit('h17_lantern_'+c[0],c[1],.6,c[2],.7,function(){sfx('pick');tone(1200,900,.12,'sine',.04);C.toast('🏮 עששית יציאה: "אם נגמר השמן, נשארים בחושך. אבל זה בסדר, יש כאן נס."');});
  reg('lantern_'+c[0],c[0]);}catch(e){ERR('lantern',e);}});
/* 5. בריכה כחולה: גלשן נשען על הקיר האחורי עם דלי וצבעון; לחיצה = נדנוד */
try{var sb=grp(5.2,0,-14.0,0),wb=0,bd=new T.Group();sb.add(bd);bd.position.set(0,0,-.1);
  var bm=bd.userData;var board=bx(bd,.5,1.7,.06,M(0xff7a3a,.5),0,.9,0);board.rotation.x=-.12;
  var stp=bx(bd,.5,.18,.07,M(0xffffff,.5),0,1.0,0);stp.rotation.x=-.12;
  var fin=bx(bd,.04,.22,.18,M(0x222228,.6),0,.15,.1);
  cy(sb,.12,.2,M(0x3b82f6,.6),.55,.1,.35);cy(sb,.1,.02,M(0x2a5db0,.6),.55,.21,.35);bx(sb,.03,.3,.03,M(0xe5484d,.6),.7,.2,.35).rotation.z=.4;
  A.push(function(t){if(wb>0){wb-=.02;bd.rotation.z=Math.sin(wb*28)*.08*wb;}else bd.rotation.z=0;});
  hit('h17_surfboard',5.2,.9,-14.0,.8,function(){wb=1;sfx('pick');tone(150,320,.2,'sine',.05);C.toast('🏄 הגלשן נופל וקם: "אין כאן גלים, אבל אני מוכן."');});
  reg('pool_b_surfboard','pool_b');}catch(e){ERR('surfboard',e);}

if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
