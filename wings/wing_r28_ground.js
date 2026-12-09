/* wing_r28_ground (ריצה 26): קומת הקרקע. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים, CASTLE.r28force כופה):
   "פנסי הבריכה" (pool_r, חמש עשרה נורות 3x3 שמשנות שכנות) ו"פאזל הסביבון" (exit_r, שמונה אריחים מחליקים)
   + ינשוף על עמוד (tower), מכונת פופקורן (studio), ג'ק הרמה עם מכונית צעצוע (garage), מכונת מסטיק (exit_r).
   בלי אורות, גאומטריות משותפות, האנימציות רצות רק כשפעילות או כשהחדר קרוב. */
addWing('r28_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r28_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r28_'+key]=room;C.feats.push('r28:ground-'+key);}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r28force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR28=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: פנסי הבריכה (מרפסת אדומים). 9 פנסים, לחיצה הופכת את הפנס ושכניו (למעלה/למטה/ימין/שמאל). מכבים את כולם ===== */
try{variant('pool_r','poollamps',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','💡 פנסי הבריכה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','תשעה פנסים מאירים את הבריכה, ויש לכבות את כולם. לחיצה על פנס הופכת אותו ואת השכנים שלו (למעלה, למטה, ימין ושמאל). חשבו איזה סדר יעבוד.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,68px);gap:8px;justify-content:center;direction:ltr',null,box),bs=[],on=[],presses=[],moves=0;
  function paint(){var n=0;for(var i=0;i<9;i++){bs[i].textContent=on[i]?'💡':'⚫';bs[i].style.background=on[i]?'rgba(255,220,100,.45)':'rgba(255,255,255,.08)';if(on[i])n++;}st.textContent='פנסים דולקים: '+n+' | לחיצות: '+moves;return n;}
  function flip(i){var r=Math.floor(i/3),c=i%3;on[i]^=1;if(r>0)on[i-3]^=1;if(r<2)on[i+3]^=1;if(c>0)on[i-1]^=1;if(c<2)on[i+1]^=1;}
  function fresh(){var i;do{on=[0,0,0,0,0,0,0,0,0];presses=[];for(i=0;i<9;i++)if(Math.random()<.5){presses.push(i);flip(i);}}while(presses.length<3);moves=0;paint();}
  for(var k=0;k<9;k++)(function(i){var b=el('button',BTN+'font-size:26px;height:68px',null,grid);bs.push(b);b.setAttribute('aria-label','פנס '+(i+1));
    b.onclick=function(){if(g.won||g.dead)return;flip(i);moves++;sfx('pick');tone(500+i*40,500+i*40,.06,'triangle',.04);
      if(paint()===0){g.won=true;st.textContent='🎉 כל הפנסים כבויים! הבריכה שקטה';sfx('ok');g.later(function(){g.dead=true;done('כיבתם את כל פנסי הבריכה.');},350);}};})(k);
  var rb=el('button',BTN+'display:block;margin:10px auto 0;padding:0 20px;font-size:15px','🔀 לוח חדש',box);rb.onclick=function(){if(!g.won){fresh();sfx('pick');}};
  fresh();
  g.solve=function(){var p=presses.slice();p.forEach(function(i){bs[i].onclick();});};
});}catch(e){ERR('poollamps',e);}

/* ===== משחק 2: פאזל הסביבון (יציאת אדומים). שמונה אריחים מחליקים, מסדרים 1 עד 8 בסדר עולה ===== */
try{variant('exit_r','slidepuzzle',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🧩 פאזל הסביבון',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','לחצו על אריח שצמוד למקום הריק כדי להחליק אותו אליו. סדרו את האריחים מ-1 עד 8, שורה אחרי שורה, כשהמקום הריק בפינה הימנית התחתונה.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,68px);gap:6px;justify-content:center;direction:ltr',null,box),bs=[],bd=[],blank=8,hist=[],moves=0;
  function paint(){for(var i=0;i<9;i++){var v=bd[i];bs[i].textContent=v?String(v):'';bs[i].style.background=v?(v===i+1?'rgba(90,200,120,.45)':'rgba(255,255,255,.14)'):'transparent';bs[i].style.borderColor=v?'rgba(255,255,255,.3)':'transparent';}st.textContent='מהלכים: '+moves;}
  function adj(a,b){var ra=Math.floor(a/3),ca=a%3,rb=Math.floor(b/3),cb=b%3;return Math.abs(ra-rb)+Math.abs(ca-cb)===1;}
  function slide(i){if(!adj(i,blank))return false;bd[blank]=bd[i];bd[i]=0;blank=i;return true;}
  function solved(){for(var i=0;i<8;i++)if(bd[i]!==i+1)return false;return true;}
  function fresh(){bd=[1,2,3,4,5,6,7,8,0];blank=8;hist=[];moves=0;var prev=-1,n=0;
    while(n<60||solved()){var opts=[],i;for(i=0;i<9;i++)if(adj(i,blank)&&i!==prev)opts.push(i);var t=opts[rnd(opts.length)],ob=blank;slide(t);hist.push(ob);prev=ob;n++;}
    paint();}
  for(var k=0;k<9;k++)(function(i){var b=el('button',BTN+'font-size:26px;font-weight:bold;height:68px',null,grid);bs.push(b);
    b.onclick=function(){if(g.won||g.dead)return;if(!slide(i)){sfx('bad');return;}moves++;sfx('pick');tone(380,380,.05,'square',.03);
      paint();if(solved()){g.won=true;st.textContent='🎉 הפאזל מסודר! הסביבון מסתובב';sfx('ok');g.later(function(){g.dead=true;done('סידרתם את פאזל הסביבון.');},350);}};})(k);
  var rb=el('button',BTN+'display:block;margin:10px auto 0;padding:0 20px;font-size:15px','🔀 ערבוב מחדש',box);rb.onclick=function(){if(!g.won){fresh();sfx('pick');}};
  fresh();
  /* פתרון לבדיקות: BFS מהמצב הנוכחי למצב הסידור */
  g.solve=function(){
    var cur=bd.join(''),goal='123456780',q=[cur],par={};par[cur]=null;
    while(q.length&&par[goal]===undefined){var s=q.shift(),bi=s.indexOf('0'),i2;for(i2=0;i2<9;i2++)if(adj(i2,bi)){var a=s.split('');a[bi]=a[i2];a[i2]='0';var ns=a.join('');if(par[ns]===undefined){par[ns]={p:s,t:i2};q.push(ns);}}}
    var path=[],c=goal;while(par[c]){path.push(par[c].t);c=par[c].p;}path.reverse();
    path.forEach(function(t){bs[t].onclick();});};
});}catch(e){ERR('slidepuzzle',e);}

/* 1. מבוא המגדל: ינשוף על עמוד עץ, הראש מסתובב לאט ולחיצה = מצמוץ והוט */
try{var og=grp(-2.0,0,-8.1,PI/2),oh,oc=0,eyeL,eyeR,lidL,lidR;
  cy(og,.05,1.0,M(0x4a3320,.85),0,.5,0);cy(og,.2,.04,M(0x3a2618,.85),0,.02,0);bx(og,.5,.04,.06,M(0x5a3a22,.8),0,1.02,0);
  var br=M(0x8a6a42,.9),cr=M(0xe8d9b8,.9);
  sp(og,.14,.2,.12,br,0,1.25,0);sp(og,.09,.14,.04,cr,0,1.22,.09);
  oh=new T.Group();oh.position.set(0,1.46,0);og.add(oh);
  sp(oh,.13,.11,.11,br,0,0,0);sp(oh,.045,.045,.03,cr,-.055,.01,.095);sp(oh,.045,.045,.03,cr,.055,.01,.095);
  eyeL=sp(oh,.025,.025,.02,M(0xf5b800,.4),-.055,.01,.115);eyeR=sp(oh,.025,.025,.02,M(0xf5b800,.4),.055,.01,.115);
  var bk=bx(oh,.025,.04,.03,M(0xd98a2b,.6),0,-.03,.12);bk.rotation.x=.4;
  var t1=bx(oh,.025,.06,.02,br,-.1,.1,0);t1.rotation.z=.3;var t2=bx(oh,.025,.06,.02,br,.1,.1,0);t2.rotation.z=-.3;
  A.push(function(t){if(oc>0){oc-=.02;var s=oc>.6?0:1;eyeL.scale.y=eyeR.scale.y=s?.025:.004;oh.rotation.y=Math.sin((1-oc)*PI)*1.5;}else{oh.rotation.y=Math.sin(t*.5)*.35;var bl=(Math.sin(t*1.7)>.985)?.004:.025;eyeL.scale.y=eyeR.scale.y=bl;}});
  hit('r28_owl',-2.0,1.3,-8.1,.6,function(){if(oc>0)return;oc=1;sfx('pick');tone(420,300,.3,'sine',.07);setTimeout(function(){tone(360,260,.35,'sine',.07);},380);C.toast(['🦉 הינשוף סובב את הראש כמעט עד הסוף: "הוּוּ". הוא ראה מי לקח את הסופגנייה האחרונה.','🦉 "הוּ הוּ" הינשוף מצמץ פעמיים ונרדם שוב, מבוא המגדל לא מרשים אותו.'][rnd(2)]);});
  reg('tower_owl','tower');}catch(e){ERR('owl',e);}

/* 2. חדר ההפקה: מכונת פופקורן זכוכית עם גרעינים קופצים, לחיצה = פיצוץ גרעינים */
try{var pg2=grp(2.3,0,7.4,-PI/2),pk=[],pc=0,pw=M(0xfff3c4,.9),pr=M(0xc0392b,.5,.2);pg2.scale.setScalar(.8);
  bx(pg2,.6,.7,.5,pr,0,.35,0);bx(pg2,.64,.05,.54,M(0xf2c14e,.4,.5),0,.72,0);
  bx(pg2,.56,.5,.46,new T.MeshStandardMaterial({color:0xd8f0f8,roughness:.1,transparent:true,opacity:.28}),0,1.0,0);
  bx(pg2,.64,.05,.54,M(0xf2c14e,.4,.5),0,1.27,0);var rf2=bx(pg2,.3,.14,.3,pr,0,1.36,0);rf2.rotation.y=PI/4;
  bx(pg2,.4,.05,.02,M(0xfaf5e6,.9),0,.5,.255);
  for(var i3=0;i3<10;i3++){var k=sp(pg2,.035,.03,.035,pw,-.15+(i3%5)*.075,.78+Math.floor(i3/5)*.05,-.1+(i3%3)*.08);k.userData.b=k.position.y;k.userData.ph=i3*1.3;pk.push(k);}
  A.push(function(t){if(pc>0){pc-=.012;for(var i=0;i<pk.length;i++){var k=pk[i];k.position.y=k.userData.b+Math.abs(Math.sin(t*9+k.userData.ph))*.38*Math.min(1,pc*3);}}
    else if(pk[0].position.y!==pk[0].userData.b){for(var j=0;j<pk.length;j++)pk[j].position.y=pk[j].userData.b;}});
  hit('r28_popcorn',2.3,.9,7.4,.5,function(){if(pc>0)return;pc=1;sfx('pick');for(var i=0;i<8;i++)(function(i){setTimeout(function(){tone(900+rnd(500),400,.05,'square',.04);},i*90+rnd(60));})(i);C.toast(['🍿 פופקורן! הגרעינים קופצים וממלאים את החדר בריח חמאה. הבמאי מבקש קצת בלי מלח.','🍿 פופ פופ פופ! חצי מהצוות עצר לאכול והצילומים התעכבו.'][rnd(2)]);});
  reg('studio_popcorn','studio');}catch(e){ERR('popcorn',e);}

/* 3. מוסך: ג'ק הרמה עם מכונית צעצוע, לחיצה = המכונית עולה ויורדת לאט */
try{var jg=grp(12.1,0,7.3,PI/2),jp,jl=0,jdir=0,jh=0;
  jg.scale.setScalar(.7);bx(jg,.7,.04,.5,M(0x2a2a30,.8),0,.02,0);
  bx(jg,.5,.06,.3,M(0xd6a418,.5,.4),0,.07,0);
  jp=new T.Group();jg.add(jp);
  bx(jp,.5,.04,.34,M(0xb8b8c0,.35,.8),0,.12,0);
  cy(jg,.03,.1,M(0x888890,.4,.8),0,.12,0);
  /* מכונית צעצוע */
  bx(jp,.4,.07,.2,M(0x2a7ad6,.5,.3),0,.18,0);bx(jp,.2,.06,.17,M(0x2a7ad6,.5,.3),-.02,.24,0);bx(jp,.17,.04,.15,M(0xbfe6f0,.2),-.02,.24,0);
  [[-.13,.1],[.13,.1],[-.13,-.1],[.13,-.1]].forEach(function(w){var c=cy(jp,.04,.03,M(0x111111,.9),w[0],.15,w[1]);c.rotation.x=PI/2;});
  var hnd=bx(jg,.04,.04,.4,M(0xc0392b,.6),.4,.08,0);hnd.rotation.y=.4;
  A.push(function(t){if(jl>0){jl-=.012;var p=1-jl;jh=Math.sin(p*PI);jp.position.y=jh*.5;jp.rotation.z=Math.sin(p*PI*2)*.06;hnd.rotation.z=jh*.4;if(jl<=0){jp.position.y=0;jp.rotation.z=0;hnd.rotation.z=0;}}});
  hit('r28_jack',12.1,.2,7.3,.5,function(){if(jl>0)return;jl=1;sfx('pick');for(var i=0;i<4;i++)(function(i){setTimeout(function(){tone(250+i*40,300+i*40,.08,'square',.05);},i*160);})(i);C.toast(['🚗 הג\'ק מרים את מכונית הצעצוע, והמוסך מעריך: "זה בערך הגודל של התקציב".','🚗 קליק קליק קליק. המכונית עלתה, ירדה, ואף אחד לא החליף גלגל.'][rnd(2)]);});
  reg('garage_jack','garage');}catch(e){ERR('jack',e);}

/* 4. יציאת אדומים: מכונת מסטיק עם כדורים צבעוניים, לחיצה = כדור מתגלגל החוצה */
try{var gg=grp(-10.2,0,2.0,PI/2),gb=null,gt=0,gcols=[0xe74c3c,0x3498db,0xf1c40f,0x2ecc71,0xe67e22,0x9b59b6];
  cy(gg,.14,.5,M(0x1c1c22,.5,.3),0,.25,0);cy(gg,.2,.04,M(0x1c1c22,.5,.3),0,.02,0);
  sp(gg,.22,.22,.22,new T.MeshStandardMaterial({color:0xd8f0f8,roughness:.1,transparent:true,opacity:.3}),0,.72,0);
  for(var q=0;q<12;q++){var a=q*2.4,rr=.05+(q%3)*.04;sp(gg,.045,.045,.045,M(gcols[q%6],.4),Math.cos(a)*rr,.6+(q%4)*.07,Math.sin(a)*rr);}
  cy(gg,.07,.04,M(0xc0392b,.5),0,.95,0);
  bx(gg,.12,.1,.05,M(0xc0392b,.5),.0,.32,.15);bx(gg,.1,.04,.03,M(0x111111,.9),0,.2,.15);
  gb=sp(gg,.045,.045,.045,M(0xe74c3c,.4),0,.2,.18);gb.visible=false;
  A.push(function(t){if(gt>0){gt-=.016;var p=1-gt;gb.visible=gt>0;gb.position.set(0,Math.max(.045,.2-p*p*.2),.18+p*.7);gb.position.y=Math.max(.045,.2-Math.min(p*3,1)*.155+Math.abs(Math.sin(p*14))*.04*p);}});
  hit('r28_gumball',-10.2,.35,2.0,.6,function(){if(gt>0)return;gt=1.5;gb.material=M(gcols[rnd(6)],.4);sfx('pick');tone(500,350,.1,'square',.05);setTimeout(function(){tone(900,1200,.08,'sine',.05);},220);C.toast(['🍬 לחצתם על הידית והכדור התגלגל החוצה. בלי מטבע, כי לטירה יש הנחה למקורבים.','🍬 מסטיק צבעוני התגלגל על הרצפה. אל תדרכו.'][rnd(2)]);});
  reg('exit_r_gumball','exit_r');}catch(e){ERR('gumball',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
