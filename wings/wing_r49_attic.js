/* wing_r49_attic: 2 משחקים (קפיצת היונים attic_loft, מספרי המדרגות attic_stairs) + 4 עצמים (רדיו ישן, צפרדע עץ, בובת חוטים, נוצות תלויות). */
addWing('r49_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r49_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r49=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r49:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r49force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR49=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r49games=C.r49games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r49:attic:'+key);reg(key,id);
}

/* משחק 1. הלול: קפיצת היונים - 3 לבנות ו-3 אפורות מחליפות צדדים, צעד אחד או קפיצה מעל יונה אחת */
game('attic_loft','game_dove-leap',function(box,g){
  head(box,'🕊️ קפיצת היונים','שלוש יונות לבנות משמאל ושלוש אפורות מימין. הלבנות הולכות ימינה והאפורות שמאלה. כל יונה זזה צעד אחד למקום פנוי, או קופצת מעל יונה אחת. החליפו את הצדדים. נתקעתם? לחצו על התחלה מחדש.');
  var S,mv=0;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:flex;gap:4px;justify-content:center;direction:ltr;margin:10px auto',null,box);
  var bs=[];
  function fresh(){S=[1,1,1,0,2,2,2];mv=0;paint();}
  function moves(s){var a=[];for(var i=0;i<7;i++){var d=s[i]===1?1:s[i]===2?-1:0;if(!d)continue;
    if(s[i+d]===0)a.push([i,i+d]);else if(s[i+d]&&s[i+2*d]===0&&i+2*d>=0&&i+2*d<7)a.push([i,i+2*d]);}return a;}
  function paint(){bs.forEach(function(b,i){var v=S[i];b.textContent=v===1?'🕊️':v===2?'🐦':'';b.style.background=v===1?'#e8e0c8':v===2?'#6a6a72':'#3a2a1a';});
    st.textContent='צעדים: '+mv;}
  function done(){return S.join('')==='2220111';}
  function go(i){if(g.won)return;var m=moves(S).filter(function(x){return x[0]===i;})[0];if(!m){C.sfx('bad');st.textContent='היונה הזו לא יכולה לזוז';return;}
    S[m[1]]=S[i];S[i]=0;mv++;C.sfx('pick');paint();
    if(done())g.win('כל היונות החליפו צדדים. הלול מצייץ בהקלה.');
    else if(!moves(S).length){st.textContent='נתקעתם. מתחילים מחדש';g.tm.push(setTimeout(function(){if(!g.dead)fresh();},900));}}
  for(var i=0;i<7;i++)(function(i){var b=el('button',BT+'width:44px;height:52px;font-size:22px',null,gr);bs.push(b);b.onclick=function(){go(i);};})(i);
  el('button',BT+'display:block;margin:6px auto;padding:8px 16px;font-size:15px;background:#5a3a1a','התחלה מחדש',box).onclick=function(){if(!g.won)fresh();};
  g.solve=function(){fresh();var seen={},q=[[S.slice(),[]]];seen[S.join('')]=1;var path=null;
    while(q.length){var c=q.shift();if(c[0].join('')==='2220111'){path=c[1];break;}
      moves(c[0]).forEach(function(m){var n=c[0].slice();n[m[1]]=n[m[0]];n[m[0]]=0;var k=n.join('');if(!seen[k]){seen[k]=1;q.push([n,c[1].concat([m])]);}});}
    (path||[]).forEach(function(m){go(m[0]);});};
  fresh();
});

/* משחק 2. המדרגות: מספרי המדרגות - מדליקים מנורות בערכים 1,2,4,8,16 (בסדר מעורבב) כך שהסכום יהיה המספר הנדרש, 3 סיבובים */
game('attic_stairs','game_stair-sum',function(box,g){
  head(box,'🪜 מספרי המדרגות','על כל מנורה כתוב ערך. הדליקו מנורות כך שהסכום יהיה בדיוק המספר שעל המדרגה. שלושה סיבובים. הסדר של המנורות משתנה בכל סיבוב.');
  var rd=0,tg=0,vals=[],on=[];
  var st=el('div','text-align:center;font-size:20px;color:#ffe9b0;min-height:30px;direction:rtl',null,box);
  var sm=el('div','text-align:center;font-size:15px;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:10px auto',null,box);
  var bs=[];
  function sum(){var s=0;vals.forEach(function(v,i){if(on[i])s+=v;});return s;}
  function paint(){bs.forEach(function(b,i){b.textContent=vals[i];b.style.background=on[i]?'#d4a017':'#3a2a1a';b.style.color=on[i]?'#2a1a00':'#fff';});sm.textContent='הסכום עכשיו: '+sum();}
  function round(){vals=[1,2,4,8,16];for(var k=4;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=vals[k];vals[k]=vals[j];vals[j]=t;}
    on=[false,false,false,false,false];var c;do{c=11+Math.floor(Math.random()*21);}while(c===tg||c>31||c.toString(2).replace(/0/g,'').length<3);tg=c;
    st.textContent='סיבוב '+(rd+1)+' מתוך 3. המספר: '+tg;paint();}
  for(var i=0;i<5;i++)(function(i){var b=el('button',BT+'width:56px;height:64px;font-size:24px;font-weight:bold',null,gr);bs.push(b);
    b.onclick=function(){if(g.won)return;on[i]=!on[i];C.sfx('pick');paint();
      if(sum()===tg){rd++;if(rd>=3){g.win('כל המדרגות מוארות במספר הנכון. אפשר לעלות בבטחה.');return;}C.sfx('good');g.tm.push(setTimeout(function(){if(!g.dead)round();},500));}};})(i);
  g.solve=function(){for(var n=0;n<5&&!g.won;n++){var r=tg;[16,8,4,2,1].forEach(function(p){if(r>=p){r-=p;}});rd++;if(rd>=3){g.win('כל המדרגות מוארות במספר הנכון. אפשר לעלות בבטחה.');return;}round();}};
  round();
});

/* 1. אולם החנוכה הישן: רדיו ישן על מדף בקיר המזרחי, מחוג מסתובב ותווים עולים */
(function(){
  var g=grp(2.45,0,-43.0,-PI/2);
  var wd=M(0x6b3e1c,.8);
  mesh(g,new T.BoxGeometry(.5,.05,.3),wd,0,.85,0);
  mesh(g,new T.BoxGeometry(.4,.26,.2),M(0x8a4a22,.7),0,1.0,0);
  mesh(g,new T.CircleGeometry(.07,10),B(0x2a2018),-.1,1.02,.101);
  mesh(g,new T.PlaneGeometry(.1,.04),B(0xe8d9a0),.1,1.07,.101);
  var nd=mesh(g,new T.BoxGeometry(.005,.04,.003),B(0xc02020),.1,1.07,.103);
  mesh(g,new T.CylinderGeometry(.01,.01,.4,4),M(0x9a9a9a,.4,.7),.15,1.33,0,[0,0,.3]);
  var nt=[],nm=B(0xffe9b0);for(var i=0;i<3;i++){var m=mesh(g,new T.SphereGeometry(.02,4,3),nm,0,1.2,.12);m.visible=false;nt.push(m);}
  var k0=0;
  C.items.a49_radio=function(){k0=now()+2600;C.sfx('chat');C.toast('📻 הרדיו מקרקר, נתפס רגע תחנה עם מנגינת חנוכה, ואז חוזר לרשרוש. מישהו עדיין שולח משם דרישות שלום.');tone(523,.12,'triangle',.03);tone(659,.12,'triangle',.03,.14);tone(784,.2,'triangle',.03,.28);};
  hit('a49_radio',2.45,1.0,-43.0,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);nd.position.x=.1+Math.sin(t*(q>0?5:.4))*.04;
    nt.forEach(function(m,i){m.visible=q>0;if(q>0){var p=((t*.8+i*.33)%1);m.position.set(-.15+i*.12,1.2+p*.4,.12);}});});
  feat('radio','attic_main');
})();

/* 2. הגניזה: צפרדע עץ עם גב מתומן, "גרגרנית" בלחיצה */
(function(){
  var g=grp(8.6,0,-40.2,-PI/2);
  var gm=M(0x5a9a3a,.7);
  mesh(g,new T.CylinderGeometry(.2,.24,.12,8),M(0x6b3e1c,.9),0,.06,0);
  var fr=new T.Group();fr.position.y=.12;g.add(fr);
  var bd=mesh(fr,new T.SphereGeometry(.14,8,6),gm,0,.1,0);bd.scale.set(1,.7,1.3);
  mesh(fr,new T.SphereGeometry(.07,6,5),gm,0,.2,.12);
  mesh(fr,new T.SphereGeometry(.03,5,4),B(0xfff0a0),-.045,.27,.14);mesh(fr,new T.SphereGeometry(.03,5,4),B(0xfff0a0),.045,.27,.14);
  mesh(fr,new T.SphereGeometry(.012,4,3),B(0x000000),-.045,.275,.165);mesh(fr,new T.SphereGeometry(.012,4,3),B(0x000000),.045,.275,.165);
  for(var i=0;i<4;i++)mesh(fr,new T.BoxGeometry(.2,.015,.02),M(0x2d5a1e,.8),0,.12+i*.03,-.05-i*.05);
  var k0=0;
  C.items.a49_frog=function(){k0=now()+1800;C.sfx('chat');C.toast('🐸 צפרדע העץ מגרגרת על הגב שלה, קראק קראק קראק. היא מתעקשת שהיא נסיכה, אבל כבר ויתרנו על הנשיקות.');for(var i=0;i<5;i++)tone(300+i*40,.05,'square',.025,i*.09);};
  hit('a49_frog',8.6,.35,-40.2,.4);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1800);fr.scale.y=1+(q>0?Math.abs(Math.sin(t*14))*.12:Math.sin(t*1.2)*.01);fr.position.y=.12+(q>0?Math.abs(Math.sin(t*7))*.02:0);});
  feat('frog','attic_genizah');
})();

/* 3. המחסן: בובת חוטים תלויה מהתקרה שרוקדת בלחיצה */
(function(){
  var g=grp(-5.8,0,-39.9,0);
  mesh(g,new T.CylinderGeometry(.008,.008,1.2,4),B(0xcccccc),0,3.3,0);
  var pp=new T.Group();pp.position.set(0,2.7,0);g.add(pp);
  mesh(pp,new T.BoxGeometry(.22,.08,.04),M(0x6b3e1c,.8),0,.5,0);
  var cl=M(0xc03030,.8);
  mesh(pp,new T.SphereGeometry(.07,8,6),M(0xf0c8a0,.8),0,.2,0);
  mesh(pp,new T.ConeGeometry(.07,.12,6),M(0x2a4a9a,.8),0,.32,0);
  mesh(pp,new T.BoxGeometry(.14,.2,.07),cl,0,0,0);
  var la=mesh(pp,new T.BoxGeometry(.04,.2,.04),cl,-.1,-.02,0),ra=mesh(pp,new T.BoxGeometry(.04,.2,.04),cl,.1,-.02,0);
  var ll=mesh(pp,new T.BoxGeometry(.05,.22,.05),M(0x2a2a4a,.8),-.04,-.2,0),rl=mesh(pp,new T.BoxGeometry(.05,.22,.05),M(0x2a2a4a,.8),.04,-.2,0);
  [-.1,.1].forEach(function(x){mesh(g,new T.CylinderGeometry(.004,.004,.5,3),B(0xcccccc),x,3.0,0);});
  var k0=0;
  C.items.a49_puppet=function(){k0=now()+2400;C.sfx('chat');C.toast('🎎 בובת החוטים מקפצת ומנופפת בידיים. מי מושך בחוטים? כנראה רק הרוח, והרוח אומרת שהיא אף פעם לא נוגעת.');tone(660,.08,'triangle',.03);tone(880,.08,'triangle',.03,.15);tone(660,.08,'triangle',.03,.3);};
  hit('a49_puppet',-5.8,2.7,-39.9,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400),a=q>0?q:.15;pp.position.y=2.7+(q>0?Math.abs(Math.sin(t*8))*.1*q:0);pp.rotation.y=Math.sin(t*(q>0?5:.7))*.3*a;
    la.rotation.z=Math.sin(t*(q>0?9:.7))*.8*a;ra.rotation.z=-Math.sin(t*(q>0?9:.7))*.8*a;ll.rotation.x=Math.sin(t*8)*.5*(q>0?1:0);rl.rotation.x=-ll.rotation.x;});
  feat('puppet','attic_store');
})();

/* 4. הלול: מובייל נוצות גדולות תלוי ומסתובב */
(function(){
  var g=grp(1.2,0,-48.6,0);
  mesh(g,new T.CylinderGeometry(.008,.008,1.0,4),B(0xdddddd),0,3.4,0);
  var mb=new T.Group();mb.position.y=2.9;g.add(mb);
  mesh(mb,new T.CylinderGeometry(.18,.18,.02,8),M(0x6b3e1c,.8),0,0,0);
  var fm=[M(0xf4f0e0,.9),M(0xbfa070,.9),M(0x7a8aa0,.9)],fs=[];
  for(var i=0;i<3;i++){var a=i*2.094,fg=new T.Group();fg.position.set(Math.cos(a)*.16,0,Math.sin(a)*.16);mb.add(fg);
    mesh(fg,new T.CylinderGeometry(.004,.004,.2,3),B(0xdddddd),0,-.1,0);
    var f=mesh(fg,new T.SphereGeometry(.07,6,5),fm[i],0,-.32,0);f.scale.set(.35,2.2,.12);fs.push(fg);}
  var k0=0;
  C.items.a49_feathers=function(){k0=now()+2200;C.sfx('chat');C.toast('🪶 שלוש נוצות ענקיות מסתובבות לאט. הינשוף מכחיש שהן שלו, אבל אף אחד לא שאל.');tone(1000,.1,'sine',.02);tone(1300,.12,'sine',.02,.12);};
  hit('a49_feathers',1.2,2.6,-48.6,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200);mb.rotation.y=t*(.3+q*2);fs.forEach(function(f,i){f.rotation.z=Math.sin(t*1.5+i*2)*.12*(1+q*2);f.rotation.x=Math.cos(t*1.3+i)*.1;});});
  feat('feathers','attic_loft');
})();
}catch(e){console.warn('r49_attic',e);}
});
