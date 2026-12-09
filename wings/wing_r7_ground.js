/* wing_r7_ground (ריצה 7): קומת הקרקע. 2 משחקי חדר חדשים (exit_r מסילת הרכבת, exit_b מספר התחנה),
   מצלמה בהפקה, רדיו במבוא המגדל, שמשיות בבריכות, לוח הודעות ביציאות. אין אורות חדשים ואין צללים. אנימציה אחת משותפת. */
addWing('r7_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],NOW=0;
function F(id){(C.feats=C.feats||[]).push('r7:ground:'+id);}
function ERR(n,e){console.error('r7_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
var R={};['hall','studio','garage','archive','tower','pool_r','pool_b','exit_r','exit_b'].forEach(function(i){R[i]=C.ridx(i);});

/* ===== משחקי חדר ===== */
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var last={};
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
function def(id,key,fn){
  var f=function(box,done){var g={dead:false,won:false};last[id]&&(last[id].dead=true);last[id]=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g,id);};
  f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;F(key);C.feat=C.feat||{};C.feat['ground_r7_'+key]=id;
}
/* יציאת האדומים: מסילת הרכבת - מסובבים לוחיות עד שהמסילה רציפה מהתחנה לסיום */
def('exit_r','exit_r_rail',function(box,g){
  head(box,'🚂 מסילת הרכבת','הרכבת צריכה לעבור מהתחנה בצד שמאל עד היציאה בצד ימין. לחצו על לוחית כדי לסובב אותה ברבע סיבוב, עד שהמסילה רציפה.');
  var CH={5:'┃',10:'━',3:'┗',6:'┏',12:'┓',9:'┛'},rows=[rnd(3),rnd(3),rnd(3),rnd(3)],seq=[],r=rows[0],c,i;
  for(c=0;c<3;c++){var re=rows[c+1],s=re>r?1:-1;while(true){seq.push([r,c]);if(r===re)break;r+=s;}}
  function db(a,b){var dr=b[0]-a[0],dc=b[1]-a[1];return dr<0?1:dc>0?2:dr>0?4:8;}
  var want={},cur={},cells={};
  for(i=0;i<seq.length;i++){var inn=i?db(seq[i],seq[i-1]):8,out=i<seq.length-1?db(seq[i],seq[i+1]):2;want[seq[i][0]+','+seq[i][1]]=inn|out;}
  function rot(m){return ((m<<1)|(m>>3))&15;}
  var st=el('div','text-align:center;font-size:16px;margin-bottom:6px;min-height:22px',null,box);
  var wrap=el('div','display:flex;align-items:center;justify-content:center;gap:6px;direction:ltr',null,box);
  el('div','font-size:30px',' 🚉',wrap);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;direction:ltr',null,wrap);
  el('div','font-size:30px','🏁',wrap);
  function ok(){for(var k in want)if(cur[k]!==want[k])return false;return true;}
  function paint(k){var b=cells[k];b.textContent=CH[cur[k]];b.style.color=cur[k]===want[k]?'#9be29b':'#ffe9b0';}
  for(var rr=0;rr<3;rr++)for(c=0;c<3;c++)(function(rr,c){var k=rr+','+c,b=el('button','min-height:64px;min-width:64px;border-radius:10px;border:2px solid rgba(255,255,255,.3);background:#3a2f22;color:#ffe9b0;font-size:44px;line-height:1;padding:0;cursor:pointer;touch-action:manipulation',null,grid);cells[k]=b;
    if(want[k]==null){b.textContent='🌲';b.disabled=true;b.style.background='#1f3a26';b.style.fontSize='28px';return;}
    var n=1+rnd(3),m=want[k];while(n--)m=rot(m);cur[k]=m;
    b.onclick=function(){if(g.won)return;cur[k]=rot(cur[k]);sfx('pick');tone(200,260,.08,'square',.05);paint(k);if(ok()){st.textContent='🎉 המסילה רציפה!';setTimeout(function(){g.win('הרכבת עברה במסילה הרציפה והדלת נפתחת.');},300);}else st.textContent='מסובבים...';};})(rr,c);
  if(ok()){var f0=seq[0][0]+','+seq[0][1];cur[f0]=rot(cur[f0]);}
  for(var q in cur)paint(q);
  st.textContent='סובבו את הלוחיות';
  g.solve=function(){for(var k in want){var guard=0;while(cur[k]!==want[k]&&guard++<4)cells[k].click();}};
});
/* יציאת הכחולים: מספר התחנה - חיפוש בינארי עם "גבוה / נמוך" */
def('exit_b','exit_b_station',function(box,g){
  head(box,'🔢 מספר התחנה','הכרטיס מוביל לתחנה מספר נסתר בין 1 ל-40. נחשו, והקונדוקטור יגיד אם התחנה גבוהה או נמוכה. יש 6 ניחושים בלבד, ואם נגמרו מגרילים תחנה חדשה.');
  var N=40,L=6,secret=1+rnd(N),left=L,lo=1,hi=N;
  var st=el('div','text-align:center;font-size:17px;margin-bottom:6px;min-height:46px;line-height:1.4',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box);
  var inp=el('input','width:90px;font-size:24px;text-align:center;border-radius:10px;border:2px solid #aaa;background:#222;color:#fff;padding:8px',null,row);inp.type='number';inp.inputMode='numeric';inp.min=1;inp.max=N;
  var go=el('button','font-size:20px;border-radius:10px;border:2px solid #aaa;background:#3a6fd8;color:#fff;padding:8px 16px;cursor:pointer;touch-action:manipulation','🚆 נחשו',row);
  var lg=el('div','text-align:center;margin-top:8px;font-size:15px;opacity:.85;direction:ltr',null,box);
  function info(){st.textContent='ניחושים שנותרו: '+left+'   |   התחנה בין '+lo+' ל-'+hi;}
  function guess(v){if(g.won)return;v=parseInt(v,10);if(!(v>=1&&v<=N)){st.textContent='הקלידו מספר בין 1 ל-'+N;return;}
    left--;if(v===secret){lg.textContent+=' '+v+'✅';st.textContent='🎉 הגעתם לתחנה '+v+'!';sfx('ok');setTimeout(function(){g.win('מצאתם את התחנה הנכונה והדלת נפתחת.');},300);return;}
    sfx('pick');if(v<secret){lo=Math.max(lo,v+1);lg.textContent+=' '+v+'⬆️';}else{hi=Math.min(hi,v-1);lg.textContent+=' '+v+'⬇️';}
    tone(300,v<secret?500:200,.15,'sine',.07);
    if(left<=0){sfx('bad');secret=1+rnd(N);left=L;lo=1;hi=N;lg.textContent='';st.textContent='❌ הניחושים נגמרו. תחנה חדשה הוגרלה.';setTimeout(info,1400);}else info();}
  go.onclick=function(){guess(inp.value);inp.value='';};
  inp.onkeydown=function(e){if(e.key==='Enter')go.onclick();};
  info();
  g.solve=function(){var a=lo,b=hi,t=0;while(t++<8&&!g.won){var m=Math.floor((lo+hi)/2);inp.value=m;go.onclick();if(left===L)break;}};
});

/* ===== חפצים ===== */
/* 1. הפקה: מצלמת וידאו על חצובה, נורת REC מהבהבת, לחיצה = הבזק */
try{var s=R.studio,cg=grp(s.cx+2.7,0,s.cz+2.0,-PI*.75),rec=new T.MeshBasicMaterial({color:0xff2020}),flash=0,lens;
  var dk=M(0x1c1c20,.5,.4);
  [[-.25,-.12],[.25,-.12],[0,.28]].forEach(function(p){var l=bx(cg,.03,1.0,.03,dk,p[0]*.8,.48,p[1]*.8);l.rotation.z=-p[0]*.5;l.rotation.x=p[1]*.4;});
  cy(cg,.07,.12,dk,0,1.0,0);bx(cg,.28,.2,.5,dk,0,1.2,0);cy(cg,.09,.14,M(0x3a3a44,.3,.6),0,1.2,-.3).rotation.x=PI/2;
  lens=sp(cg,.06,.06,.02,M(0x6fa8ff,.1,.8),0,1.2,-.38);
  bx(cg,.06,.04,.04,rec,.09,1.33,.1);bx(cg,.22,.1,.04,M(0x555566,.4,.3),0,1.33,.22);
  A.push(function(t){rec.color.setHex((t*1.2)%1<.5?0xff2020:0x501010);lens.scale.setScalar(.06+(flash>0?.03:0));if(flash>0)flash-=.05;});
  hit('h7_cam',s.cx+2.7,1.1,s.cz+2.0,.8,function(){flash=1;C.sfx('pick');tone(1800,300,.12,'square',.06);C.toast('🎥 "מצלמה... פעולה!" המפיק צועק "עוד פעם, והפעם עם יותר נרות!"');});
  F('studio-cam');C.feat['ground_r7_studio_cam']='studio';}catch(e){ERR('cam',e);}
/* 2. מבוא המגדל: רדיו עתיק על שולחן קטן */
try{var tw=R.tower,rg=grp(tw.cx+2.9,0,tw.cz-0.2,-PI/2),dial,wood=M(0x6b4423,.7);
  bx(rg,.7,.7,.5,M(0x4a3020,.8),0,.35,0);
  bx(rg,.5,.28,.22,wood,0,.84,0);bx(rg,.2,.14,.02,M(0xe8d9a0,.5),-.1,.86,-.12);dial=bx(rg,.012,.12,.02,M(0xaa2020,.4),-.1,.86,-.125);
  cy(rg,.045,.02,M(0xc9a64a,.3,.8),.14,.86,-.12).rotation.x=PI/2;
  var an=bx(rg,.01,.5,.01,M(0xbbbbbb,.3,.8),.18,1.2,0);an.rotation.z=-.3;
  var rn=0;A.push(function(t){if(rn>0){rn-=.016;dial.position.x=-.1+Math.sin(t*9)*.07;}});
  hit('h7_radio',tw.cx+2.9,.9,tw.cz-0.2,.7,function(){rn=1.2;C.sfx('pick');tone(500,900,.1,'sawtooth',.04);setTimeout(function(){tone(900,500,.15,'sawtooth',.04);},120);setTimeout(function(){tone(392,392,.3,'triangle',.07);},320);
    C.toast(['📻 הרדיו מפצח... ואז שיר חנוכה ישן ושמח.','📻 "כאן קול הטירה, שידור חג שמח לכל המשחקים"'][rnd(2)]);});
  F('tower-radio');C.feat['ground_r7_tower_radio']='tower';}catch(e){ERR('radio',e);}
/* 3. בריכות: שמשייה צבעונית עם מגבת */
try{[['pool_r',0xe5484d,1],['pool_b',0x3a6fd8,-1]].forEach(function(q,k){var p=R[q[0]],ug=grp(p.cx+q[2]*0.9,0,p.cz+2.3,0),open=1,tg=1;
  cy(ug,.025,2.1,M(0xe0e0e0,.4,.5),0,1.05,0);
  var top=new T.Mesh(new T.ConeGeometry(1,.4,10),M(q[1],.7));top.scale.set(1.0,1,1);top.position.y=2.15;ug.add(top);
  bx(ug,.02,.04,.02,M(0xf5f0e0,.4),0,2.37,0);
  var tw2=bx(ug,.5,.04,.9,M(0xf5f0e0,.9),.55,.03,0);bx(tw2,1,1.5,.2,M(q[1],.9),0,.1,0);
  A.push(function(t){top.rotation.z=Math.sin(t*1.1+k)*.02*open;});
  hit('h7_umb'+k,p.cx+q[2]*0.9,1.5,p.cz+2.3,.9,function(){open=open?0:1;tg=open;top.scale.set(open?1:.45,open?1:1.3,open?1:.45);C.sfx('pick');tone(open?300:500,open?500:300,.15,'triangle',.06);C.toast(open?'⛱️ השמשייה נפתחה בפתאומיות. מישהו צועק "היי, זה היה הכובע שלי!"':'⛱️ השמשייה נסגרה בנקישה. תורי להתייבש.');});});
  F('pool-umbrella');C.feat['ground_r7_pool_umbrella']='pool_r';}catch(e){ERR('umb',e);}
/* 4. יציאות: לוח הודעות בקיר הצפוני (תיקון: שלטי הוראות חסרים ביציאות) */
try{[['exit_r',-9.1,0xa8262c,'#e5484d'],['exit_b',9.1,0x1f4fa8,'#3b82f6']].forEach(function(q,k){var p=R[q[0]],sg=grp(q[1],0,p.cz-3.0,0);
  var tx=C.canvasTex(256,160,function(ctx,w,h){ctx.fillStyle='#f3ead2';ctx.fillRect(0,0,w,h);ctx.fillStyle=q[3];ctx.fillRect(0,0,w,34);ctx.fillStyle='#fff';ctx.font='bold 22px sans-serif';ctx.textAlign='center';ctx.direction='rtl';ctx.fillText('לוח הודעות',w/2,25);
    ctx.fillStyle='#2a2a2a';ctx.font='bold 17px sans-serif';ctx.fillText('נא לסגור את הדלת אחריכם',w/2,70);ctx.fillText('אין להשאיר נרות דולקים',w/2,100);ctx.fillText('הטירה נסגרת בחצות',w/2,130);});
  bx(sg,.96,.66,.04,M(0x4a3020,.8),0,1.8,.02);var pl=new T.Mesh(new T.PlaneGeometry(.86,.54),new T.MeshBasicMaterial({map:tx}));pl.position.set(0,1.8,.05);sg.add(pl);
  hit('h7_board'+k,q[1],1.8,p.cz-2.8,.8,function(){C.sfx('pick');C.toast('📌 לוח הודעות: "נא לסגור את הדלת אחריכם. אין להשאיר נרות דולקים. הטירה נסגרת בחצות."');});});
  F('exit-board');C.feat['ground_r7_exit_board']='exit_r';}catch(e){ERR('board',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
