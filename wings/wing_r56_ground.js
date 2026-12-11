/* wing_r56_ground: קומת הקרקע, ריצה 56. 2 משחקי חדר (garage "דחיפת הארגזים", archive "המטבע הכבד"; 50/50 מול הקיים, CASTLE.r56force כופה) + 4 חפצים h56_. בלי אורות, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r56_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r56:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r56_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r56=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r56_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r56force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR56=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r56games=C.r56games||{})[id]=f;reg(key,id);
}


/* המוסך: דחיפת הארגזים (סוקובן קטן, שלושה ארגזים). חצים/מקלדת, ביטול מהלך ואיפוס */
try{variant('garage','garage_sokoban',function(box,g){
  head(box,'📦 דחיפת הארגזים','דחפו את שלושת הארגזים אל שלושת הסימנים ⭕. אפשר רק לדחוף, לא למשוך. נתקעתם? ↩ מבטל מהלך, ↺ מתחיל מחדש.');
  var MAP;
  /* מפה: # קיר, . יעד, $ ארגז, @ שחקן */
  MAP=['#######','#. .  #','#     #','# $$  #','#  @$ #','#    .#','#######'];
  var W=7,H=7,walls={},goals=[],b0=[],p0=null,x,y;
  for(y=0;y<H;y++)for(x=0;x<W;x++){var ch=MAP[y][x];if(ch==='#')walls[x+','+y]=1;if(ch==='.')goals.push(x+','+y);if(ch==='$')b0.push(x+','+y);if(ch==='@')p0=[x,y];}
  var bxs,pl,hist,res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px',null,box);
  var grid=el('div','position:relative;width:'+W*40+'px;height:'+H*40+'px;margin:0 auto 8px;direction:ltr;background:#1d1a14;border-radius:8px',null,box);
  var cells=[];
  for(y=0;y<H;y++)for(x=0;x<W;x++){var c=el('div','position:absolute;left:'+x*40+'px;top:'+y*40+'px;width:40px;height:40px;box-sizing:border-box;text-align:center;line-height:40px;font-size:26px',null,grid);cells.push(c);}
  function has(a,k){return a.indexOf(k)>=0;}
  function paint(){var done=0;for(var i=0;i<cells.length;i++){var cx=i%W,cy=(i/W)|0,k=cx+','+cy,c=cells[i],t='',bg='transparent';
      if(walls[k]){bg='#5a4a3a';}else{if(has(goals,k)){t='⭕';}if(has(bxs,k)){t='📦';if(has(goals,k)){bg='rgba(255,200,60,.35)';done++;}}if(pl[0]===cx&&pl[1]===cy)t='🧑‍🔧';}
      c.textContent=t;c.style.background=bg;}
    res.textContent='ארגזים במקום: '+done+' מתוך '+goals.length;return done;}
  function reset(){bxs=b0.slice();pl=p0.slice();hist=[];paint();}
  function move(dx,dy){if(g.won)return;var nx=pl[0]+dx,ny=pl[1]+dy,k=nx+','+ny;if(walls[k]){sfx('bad');return;}
    var bi=bxs.indexOf(k),snap={b:bxs.slice(),p:pl.slice()};
    if(bi>=0){var k2=(nx+dx)+','+(ny+dy);if(walls[k2]||has(bxs,k2)){sfx('bad');return;}bxs[bi]=k2;}
    hist.push(snap);pl=[nx,ny];sfx('pick');if(bi>=0)tone(200,260,.06,'square',.03);
    if(paint()===goals.length){res.textContent='🎉 כל הארגזים במקום!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('הארגזים הועמסו במקומם.');},450);}}
  var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);grid-template-rows:repeat(2,52px);gap:6px;justify-content:center;direction:ltr;margin-bottom:8px',null,box);
  function pb(txt,col,row,dx,dy,lab){var b=el('button',BTN+'grid-column:'+col+';grid-row:'+row+';width:56px;height:52px',txt,pad);b.setAttribute('aria-label',lab);b.onclick=function(){move(dx,dy);};return b;}
  pb('⬆️',2,1,0,-1,'למעלה');pb('⬅️',1,2,-1,0,'שמאלה');pb('⬇️',2,2,0,1,'למטה');pb('➡️',3,2,1,0,'ימינה');
  var rw=el('div','display:flex;gap:8px;justify-content:center',null,box);
  var un=el('button',BTN+'font-size:16px;padding:0 18px','↩ ביטול מהלך',rw);un.onclick=function(){if(g.won||!hist.length)return;var s=hist.pop();bxs=s.b;pl=s.p;paint();};
  var rs=el('button',BTN+'font-size:16px;padding:0 18px','↺ מההתחלה',rw);rs.onclick=function(){if(!g.won)reset();};
  reset();
  /* פותר BFS על מצבים */
  g.solve=function(){reset();var key=function(p,b){return p.join(',')+'|'+b.slice().sort().join(';');},D=[[0,-1],[0,1],[-1,0],[1,0]],q=[[pl.slice(),bxs.slice(),[]]],seen={};seen[key(pl,bxs)]=1;
    while(q.length){var s=q.shift();if(goals.every(function(k){return has(s[1],k);})){s[2].forEach(function(d){move(D[d][0],D[d][1]);});return;}
      for(var d=0;d<4;d++){var nx=s[0][0]+D[d][0],ny=s[0][1]+D[d][1],k=nx+','+ny;if(walls[k])continue;var nb=s[1].slice(),bi=nb.indexOf(k);
        if(bi>=0){var k2=(nx+D[d][0])+','+(ny+D[d][1]);if(walls[k2]||nb.indexOf(k2)>=0)continue;nb[bi]=k2;}
        var kk=key([nx,ny],nb);if(seen[kk])continue;seen[kk]=1;q.push([[nx,ny],nb,s[2].concat([d])]);}}};
});}catch(e){ERR('game garage',e);}

/* ארכיון: המטבע הכבד. תשעה מטבעות, אחד כבד יותר. שני שקילות בלבד ואז מצביעים על הכבד */
try{variant('archive','archive_heavycoin',function(box,g){
  head(box,'⚖️ המטבע הכבד','אחד מתשעת המטבעות כבד מהאחרים. לחצו על מטבע כדי לשים אותו בכף שמאל או ימין (או להסיר). יש לכם רק שתי שקילות, ואז בוחרים את הכבד.');
  var heavy=rnd(9),st=[0,0,0,0,0,0,0,0,0],used=0,guess=false,btn=[],LAB=['','שמאל','ימין'],COL=['rgba(40,40,60,.95)','#3a6ea5','#c98a1a'];
  var res=el('div','text-align:center;font-size:16px;min-height:44px;margin-bottom:6px;line-height:1.4',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;direction:rtl;margin-bottom:8px',null,box);
  for(var i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:76px;height:64px;font-size:24px;line-height:1.1',null,gr);b.onclick=function(){tap(k);};btn[k]=b;})(i);
  var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap',null,box);
  var wb=el('button',BTN+'font-size:16px;padding:0 16px','⚖️ שקלו',row),gb=el('button',BTN+'font-size:16px;padding:0 16px','☝️ מצאתי את הכבד',row);
  function paint(msg){for(var k=0;k<9;k++){btn[k].textContent='🪙'+(guess?'':(LAB[st[k]]?'\n'+LAB[st[k]]:''));btn[k].style.whiteSpace='pre';btn[k].style.background=guess?'rgba(40,40,60,.95)':COL[st[k]];btn[k].setAttribute('aria-label','מטבע '+(k+1));}
    wb.style.opacity=used>=2||guess?.4:1;gb.textContent=guess?'↩ חזרה לשקילה':'☝️ מצאתי את הכבד';
    res.textContent=msg||(guess?'הצביעו על המטבע הכבד.':'שקילות שנותרו: '+(2-used));}
  function newRound(m){heavy=rnd(9);st=[0,0,0,0,0,0,0,0,0];used=0;guess=false;paint(m);}
  function tap(k){if(g.won)return;if(guess){if(k===heavy){res.textContent='🎉 זה המטבע הכבד!';sfx('ok');tone(500,900,.25,'triangle',.05);g.won0=1;g.later(function(){g.win('המטבע הכבד נמצא.');},450);}
      else{sfx('bad');newRound('לא הוא. המטבעות נערבבו מחדש, נסו שוב.');}return;}
    st[k]=(st[k]+1)%3;sfx('pick');paint();}
  wb.onclick=function(){if(g.won||guess)return;if(used>=2){res.textContent='נגמרו השקילות. הצביעו על הכבד.';sfx('bad');return;}
    var l=0,r=0;for(var k=0;k<9;k++){if(st[k]===1)l+=(k===heavy?2:1);if(st[k]===2)r+=(k===heavy?2:1);var cl=st[k];}
    var nl=st.filter(function(v){return v===1;}).length,nr=st.filter(function(v){return v===2;}).length;
    if(!nl||nl!==nr){res.textContent='שימו מספר שווה של מטבעות בכל כף.';sfx('bad');return;}
    used++;sfx('pick');tone(300,l===r?300:(l>r?200:400),.3,'sine',.05);
    paint(l===r?'⚖️ המאזניים מאוזנים. הכבד נשאר בחוץ. (נותרו '+(2-used)+')':l>r?'⚖️ כף שמאל כבדה יותר. (נותרו '+(2-used)+')':'⚖️ כף ימין כבדה יותר. (נותרו '+(2-used)+')');};
  gb.onclick=function(){if(g.won)return;guess=!guess;paint();};
  paint();
  g.solve=function(){newRound();var h=heavy,s;st=[1,1,1,2,2,2,0,0,0];wb.onclick();var m=res.textContent,grp0;
    if(m.indexOf('שמאל')>=0)grp0=[0,1,2];else if(m.indexOf('ימין')>=0)grp0=[3,4,5];else grp0=[6,7,8];
    st=[0,0,0,0,0,0,0,0,0];st[grp0[0]]=1;st[grp0[1]]=2;wb.onclick();m=res.textContent;
    var pick=m.indexOf('שמאל')>=0?grp0[0]:m.indexOf('ימין')>=0?grp0[1]:grp0[2];
    guess=true;paint();tap(pick);};
});}catch(e){ERR('game archive',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. סלון: צב ענק שמהלך לאט במעגל קטן; לחיצה והוא מסתתר בשריון */
try{var tg=grp(.95,0,-.35,0),tb=new T.Group(),thd=new T.Group(),tl=[],th=0,tgm=M(0x5a7a3a,.8),tsm=M(0x7a5a2a,.7);
  tg.add(tb);sp(tb,.3,.16,.38,tsm,0,.2,0);sp(tb,.22,.05,.3,M(0x9a7a42,.7),0,.3,0);
  thd.position.set(0,.2,.36);tb.add(thd);sp(thd,.07,.07,.1,tgm,0,0,.08);sp(thd,.012,.012,.012,M(0x111111,.5),.045,.02,.17);sp(thd,.012,.012,.012,M(0x111111,.5),-.045,.02,.17);
  for(var u=0;u<4;u++){var lg=sp(tb,.07,.06,.09,tgm,u<2?-.23:.23,.07,u%2?-.2:.2);tl.push(lg);}
  sp(tb,.03,.03,.06,tgm,0,.16,-.4);
  anim.tg=function(t){if(!inRoom('hall'))return;var a=t*.3;tg.position.set(.95+Math.cos(a)*.22,0,-.35+Math.sin(a)*.22);tg.rotation.y=-a;
    var hid=th>t;thd.position.z=hid?.12:.36;thd.scale.setScalar(hid?.6:1);for(var u=0;u<4;u++)tl[u].position.y=.07+Math.max(0,Math.sin(t*3+u*1.6))*.03;};
  hit('h56_turtle',.95,.3,-.35,.5,function(){th=NOW+3;sfx('pick');tone(240,160,.25,'sine',.04);say(['🐢 הצב נכנס לשריון. "אני לא בבית. תשאירו הודעה אחרי הצפצוף."','🐢 צב ענק. הוא בדרך לשם כבר שבעה חגים.','🐢 לאט ובטוח: זה הסלוגן שלו, והוא גם התחיל להתעכב בו.']);});
  reg('hall_turtle','hall');}catch(e){ERR('turtle',e);}
/* 2. ארכיון: מיקרוסקופ על שולחנון עם מנורה פועמת; לחיצה מסובבת את הטורית */
try{var mc=grp(-6.0,0,7.9,PI/2),mt=new T.Group(),mg=0,mlm=new T.MeshBasicMaterial({color:0xfff2a8,transparent:true,opacity:.8});
  bx(mc,.8,.04,.6,M(0x6b4a2a,.7),0,.7,0);bx(mc,.06,.7,.06,M(0x6b4a2a,.7),-.34,.35,-.24);bx(mc,.06,.7,.06,M(0x6b4a2a,.7),.34,.35,-.24);bx(mc,.06,.7,.06,M(0x6b4a2a,.7),-.34,.35,.24);bx(mc,.06,.7,.06,M(0x6b4a2a,.7),.34,.35,.24);
  bx(mc,.26,.04,.3,M(0x222a30,.4,.5),0,.74,0);bx(mc,.05,.38,.05,M(0x222a30,.4,.5),0,.94,-.12);
  mt.position.set(0,1.1,-.02);mt.rotation.x=.5;mc.add(mt);cy(mt,.035,.3,M(0xc9c9c9,.3,.7),0,0,0);cy(mt,.045,.04,M(0x111111,.5),0,.17,0);
  cy(mc,.012,.12,M(0x111111,.5),.1,.82,-.1);sp(mc,.04,.01,.04,mlm,0,.77,.0);
  anim.mc=function(t){if(!inRoom('archive'))return;mlm.opacity=.55+Math.sin(t*(mg>t?9:2.4))*.3;mt.rotation.z=mg>t?Math.sin(t*10)*.05:0;};
  hit('h56_microscope',-6.0,.95,7.9,.55,function(){mg=NOW+2;sfx('pick');tone(700,900,.12,'sine',.03);say(['🔬 מיקרוסקופ. על השקף: אבק של 1962. מרשים.','🔬 תחת העדשה: אות אלף קטנה שמתחבאת בין שני כתמי דיו.','🔬 כל כך הרבה פירורי ספרים! הארכיונאי כנראה אוכל בין הדפים.']);});
  reg('archive_microscope','archive');}catch(e){ERR('microscope',e);}
/* 3. יציאת הכחולים: ויטרינה עם גביע זהב מסתובב */
try{var tc=grp(5.6,0,2.4,0),tcup=new T.Group(),tcg=0,tgl=new T.MeshStandardMaterial({color:0xaadfff,transparent:true,opacity:.18,roughness:.1});
  bx(tc,.7,.5,.7,M(0x4a3020,.7),0,.25,0);bx(tc,.62,.8,.62,tgl,0,.9,0);bx(tc,.72,.05,.72,M(0x4a3020,.7),0,1.32,0);
  tcup.position.set(0,.55,0);tc.add(tcup);cy(tcup,.14,.03,C.gold,0,0,0);cy(tcup,.03,.18,C.gold,0,.1,0);
  var cb=new T.Mesh(UC,C.gold);cb.scale.set(.15,.2,.15);cb.position.y=.31;tcup.add(cb);
  anim.tc=function(t){if(!inRoom('exit_b'))return;tcup.rotation.y=t*(tcg>t?5:.9);tcup.position.y=.55+(tcg>t?Math.abs(Math.sin(t*6))*.05:0);};
  hit('h56_trophycase',5.6,.9,2.4,.6,function(){tcg=NOW+2.5;sfx('pick');tone(800,1200,.2,'triangle',.04);say(['🏆 גביע "המסתובב המצטיין". אף אחד לא זוכר על מה.','🏆 ויטרינה מבריקה. מישהו מנקה אותה כל יום ואף פעם לא רואים מי.','🏆 על התווית: "זוכה בתחרות הסביבונים, 1987". מדהים.']);});
  reg('exit_b_trophycase','exit_b');}catch(e){ERR('trophycase',e);}
/* 4. חדר ההפקה: מכונת בועות סבון עם בועות עולות */
try{var bm=grp(-1.3,0,8.3,PI/2),bb=[],bmt=new T.MeshBasicMaterial({color:0xeaf6ff,transparent:true,opacity:.6}),bgo=0;
  bx(bm,.4,.5,.3,M(0x7a2a8a,.6),0,.25,0);cy(bm,.1,.04,M(0x222222,.5),.0,.52,0).rotation.x=PI/2;bx(bm,.25,.04,.04,M(0x222222,.5),0,.52,.17);
  for(var u=0;u<6;u++)bb.push(sp(bm,.05,.05,.05,bmt,0,.6,.2));
  anim.bm=function(t){if(!inRoom('studio'))return;var sp2=bgo>t?2.2:1;for(var u=0;u<6;u++){var p=((t*.35*sp2+u/6)%1);bb[u].position.set(Math.sin(p*9+u)*.18,.6+p*1.5,.2+p*.9);bb[u].scale.setScalar(.03+p*.04);bb[u].visible=p<.95;}};
  hit('h56_bubbles',-1.3,.5,8.3,.5,function(){bgo=NOW+3;sfx('pick');tone(500,1100,.3,'sine',.03);say(['🫧 מכונת בועות! הבמאי אסר, אבל הצלם התעקש.','🫧 בועה גדולה התפוצצה על האף של מישהו. קאט!','🫧 "זה אפקט מיוחד", אומרים. במציאות זו מכונה מהסופר.']);});
  reg('studio_bubbles','studio');}catch(e){ERR('bubbles',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
