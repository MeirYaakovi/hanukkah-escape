/* wing_r110_ground: קומת הקרקע, ריצה 110. שני משחקי חדר (50/50 מול הקיים, CASTLE.r110force כופה, CASTLE.r110games[id]): "מאזני הסופגניות" (hall, איתור כבדה) ו"הצפת הצבע" (exit_r) + 4 אביזרים: ג'ירפה (tower), פנדה (studio), משקפת (pool_r), כבשה (archive). בלי אורות. */

addWing('r110_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r110_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r110gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r110_'+key]=room;C.feats.push('r110:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r110force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR110=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r110games=C.r110games||{};C.r110games[id]=f;reg('game_'+key,id);
}





/* ===== משחק 1: מאזני הסופגניות (hall). תשע סופגניות, אחת כבדה יותר. שני שקילות בלבד, ואז בוחרים ===== */
try{variant('hall','scale',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','⚖️ מאזני הסופגניות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','אחת מתשע הסופגניות כבדה מהאחרות, כי מישהו הוסיף לה ריבה. לחיצה על סופגנייה מעבירה אותה בין: בצד, כף שמאל, כף ימין. מותר לשקול פעמיים בלבד, ואז לבחור את הכבדה.',box);
  var heavy=rnd(9),st=[0,0,0,0,0,0,0,0,0],left=2,cells=[],msg=el('div','text-align:center;font-size:15px;min-height:42px;margin:4px 0;line-height:1.4',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:6px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var wb=el('button',BTN+'display:block;margin:6px auto;padding:0 18px;font-size:17px','שקול',box);
  var lab=el('div','text-align:center;font-size:14px;opacity:.85;margin-top:8px','בחירה סופית:',box);
  var pad=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:4px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var TX=['','⬅️ שמאל','ימין ➡️'];
  function paint(){for(var i=0;i<9;i++){var b=cells[i];b.textContent='🍩 '+(i+1)+(st[i]?'\n'+TX[st[i]]:'');b.style.whiteSpace='pre-line';b.style.fontSize='15px';b.style.background=st[i]===1?'rgba(90,170,255,.35)':st[i]===2?'rgba(255,170,90,.35)':'rgba(255,255,255,.1)';}
    wb.textContent='שקול ('+left+' נותרו)';wb.style.opacity=left?1:.4;}
  function weigh(){if(g.won||g.dead)return;if(!left){msg.textContent='נגמרו השקילות. בחרו סופגנייה.';return;}
    var L=0,R=0,nl=0,nr=0;for(var i=0;i<9;i++){if(st[i]===1){nl++;if(i===heavy)L=1;}if(st[i]===2){nr++;if(i===heavy)R=1;}}
    if(nl!==nr||!nl){msg.textContent='שמו אותו מספר סופגניות בשתי הכפות.';return;}
    left--;tone(260,200,.3,'triangle',.05);
    msg.textContent=L?'⚖️ הכף השמאלית ירדה':R?'⚖️ הכף הימנית ירדה':'⚖️ שתי הכפות מאוזנות';
    for(i=0;i<9;i++)st[i]=0;paint();}
  function pick(n){if(g.won||g.dead)return;if(n===heavy){sfx('ok');msg.textContent='🎉 זו הסופגנייה עם הריבה';g.later(function(){g.win('הסופגנייה הכבדה נמצאה.');},500);}
    else{tone(180,120,.3,'sawtooth',.05);heavy=rnd(9);left=2;for(var i=0;i<9;i++)st[i]=0;msg.textContent='לא הסופגנייה הנכונה. הוחלפה הסופגנייה הכבדה, ויש שוב שתי שקילות.';paint();}}
  for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:72px;height:56px',null,grid);b.setAttribute('aria-label','סופגנייה '+(i+1));b.onclick=function(){if(g.won||g.dead)return;st[i]=(st[i]+1)%3;tone(330,350,.05,'sine',.04);paint();};cells.push(b);})(i);
  wb.onclick=weigh;
  for(i=1;i<=9;i++)(function(n){var b=el('button',BTN+'width:48px;height:48px;font-size:18px',String(n),pad);b.setAttribute('aria-label','בחירת סופגנייה '+n);b.onclick=function(){pick(n-1);};})(i);
  paint();msg.textContent='שקלו כדי לגלות.';
  g.solve=function(){pick(heavy);};
});}catch(e){ERR('scale',e);}

/* ===== משחק 2: הצפת הצבע (exit_r). צובעים את האזור מהפינה, ומטרה: לצבוע את כל הלוח בצבע אחד במספר צעדים מוגבל ===== */
try{variant('exit_r','flood',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎨 הצפת הצבע',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','האזור שבפינה השמאלית העליונה גדל כשצובעים אותו בצבע שכנה. צבעו את כל הלוח בצבע אחד לפני שנגמרים הצעדים.',box);
  var N=6,CL=['#e04a4a','#e8c040','#4aa0e0','#4ac07a'],SY=['●','▲','■','★'],b0=[],v=[],cells=[],mv=0,lim=0;
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  function nb(i){var r=[],x=i%N,y=(i/N)|0;if(x>0)r.push(i-1);if(x<N-1)r.push(i+1);if(y>0)r.push(i-N);if(y<N-1)r.push(i+N);return r;}
  function fl(a,c){var o=a[0],seen={0:1},q=[0];if(o===c)return 0;while(q.length){var i=q.pop();a[i]=c;nb(i).forEach(function(j){if(!seen[j]&&a[j]===o){seen[j]=1;q.push(j);}});}return 1;}
  function area(a){var o=a[0],seen={0:1},q=[0],n=0;while(q.length){var i=q.pop();n++;nb(i).forEach(function(j){if(!seen[j]&&a[j]===o){seen[j]=1;q.push(j);}});}return n;}
  function same(a){return a.every(function(x){return x===a[0];});}
  function best(a){var bc=-1,bs=-1;for(var c=0;c<4;c++){if(c===a[0])continue;var t=a.slice();fl(t,c);var s=area(t);if(s>bs){bs=s;bc=c;}}return bc;}
  function gen(){var t=0;do{b0=[];for(var i=0;i<N*N;i++)b0.push(rnd(4));t++;}while(same(b0)&&t<9);
    var a=b0.slice(),k=0;while(!same(a)&&k<80){fl(a,best(a));k++;}lim=k+3;v=b0.slice();mv=0;}
  var grid=el('div','display:grid;grid-template-columns:repeat(6,44px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(var i=0;i<N*N;i++){var c=el('div','width:44px;height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:18px;color:rgba(0,0,0,.55)',null,grid);cells.push(c);}
  var pad=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  function paint(){for(var i=0;i<N*N;i++){cells[i].style.background=CL[v[i]];cells[i].textContent=SY[v[i]];}st.textContent=same(v)?'🎉 כל הלוח בצבע אחד':'צעדים: '+mv+' מתוך '+lim;}
  function step(c){if(g.won||g.dead)return;if(v[0]===c)return;fl(v,c);mv++;tone(300+c*60,320+c*60,.06,'triangle',.05);paint();
    if(same(v)){sfx('ok');g.later(function(){g.win('הלוח נצבע כולו.');},500);}
    else if(mv>=lim){st.textContent='נגמרו הצעדים. הלוח התחיל מחדש.';g.later(function(){v=b0.slice();mv=0;paint();},900);}}
  for(var k=0;k<4;k++)(function(k){var b=el('button',BTN+'width:56px;height:56px;font-size:22px;background:'+CL[k]+';color:rgba(0,0,0,.6)',SY[k],pad);b.setAttribute('aria-label','צבע '+(k+1));b.onclick=function(){step(k);};})(k);
  gen();paint();
  g.solve=function(){var n=0;while(!same(v)&&n++<80){fl(v,best(v));}mv=Math.min(mv,lim-1);paint();sfx('ok');g.later(function(){g.win('הלוח נצבע כולו.');},300);};
});}catch(e){ERR('flood',e);}

/* ===== אביזרים ===== */
var UTOR=new T.TorusGeometry(1,.09,6,20);
function tr(g,r,m,x,y,z){var o=new T.Mesh(UTOR,m);o.scale.set(r,r,r);o.position.set(x,y,z);g.add(o);return o;}

/* 1. מבוא המגדל: ג'ירפה צעצוע שצווארה מתנדנד ולחיצה גורמת לה ללעוס עלה */
try{var GX=-2.9,GZ=-13.4,gg=grp(GX,0,GZ,.5),gneck=new T.Group(),gT0=-99,gy=M(0xe8b84a,.8),gsp=M(0x8a5a22,.9),gdk=M(0x222222,.5);
  bx(gg,.5,.4,.26,gy,0,.7,0);[[-.2,-.1],[.2,-.1],[-.2,.1],[.2,.1]].forEach(function(p){bx(gg,.07,.5,.07,gy,p[0],.25,p[1]);});
  gneck.position.set(.2,.85,0);gg.add(gneck);var nk=bx(gneck,.12,.9,.12,gy,0,.45,0);nk.rotation.z=-.1;
  var gh=new T.Group();gh.position.set(.04,.92,0);gneck.add(gh);bx(gh,.28,.14,.14,gy,.08,0,0);bx(gh,.03,.1,.03,gsp,0,.1,.04);bx(gh,.03,.1,.03,gsp,0,.1,-.04);sp(gh,.025,.025,.025,gdk,.12,.04,.075);sp(gh,.025,.025,.025,gdk,.12,.04,-.075);
  for(var gi=0;gi<5;gi++)bx(gg,.1,.1,.01,gsp,-.15+gi*.08,.7+(gi%2)*.1,.14);
  A.push(function(t){if(!near(GX,GZ,7))return;var e=t-gT0,ch=e>=0&&e<2;gneck.rotation.z=Math.sin(t*.8)*.06+(ch?.25:0);gh.rotation.z=ch?Math.sin(e*14)*.18:Math.sin(t*1.3)*.04;});
  hit('h110_giraffe',GX,1.1,GZ,.6,function(){gT0=NOW;sfx('pick');tone(500,420,.2,'triangle',.03);C.toast(['🦒 הג\'ירפה כרסמה עלה בשקט. מהגובה שלה היא רואה את כל המבוא, וגם את מי שמעכב.','🦒 היא ירדה לכוס מים ונזכרה שהיא צעצוע. הצוואר נשאר בעמדה.'][rnd(2)]);});
  reg('tower_giraffe','tower');}catch(e){ERR('giraffe',e);}

/* 2. חדר ההפקה: פנדה שמחזיקה במבוק ולועסת; לחיצה מכניסה אותה למצב אכילה מהיר */
try{var PX=3.0,PZ=9.8,pg=grp(PX,0,PZ,-2.3),pT0=-99,pw=M(0xf4f4f0,.9),pb=M(0x222222,.9),pbam=M(0x4a8a3a,.7),phead=new T.Group(),parm=new T.Group();
  sp(pg,.32,.28,.26,pw,0,.4,0);sp(pg,.3,.26,.25,pb,0,.14,0).scale.y=.2;
  phead.position.set(0,.78,.12);pg.add(phead);sp(phead,.2,.18,.18,pw,0,0,0);sp(phead,.07,.07,.05,pb,-.17,.15,0);sp(phead,.07,.07,.05,pb,.17,.15,0);sp(phead,.05,.06,.02,pb,-.08,.02,.17);sp(phead,.05,.06,.02,pb,.08,.02,.17);sp(phead,.04,.04,.04,pb,0,-.03,.18);
  parm.position.set(.2,.55,.18);pg.add(parm);bx(parm,.09,.28,.09,pb,0,-.12,0);var pst=bx(parm,.03,.5,.03,pbam,0,.02,.05);pst.rotation.z=.2;
  bx(pg,.1,.2,.1,pb,-.15,.12,.12);bx(pg,.1,.2,.1,pb,.15,.12,.12);
  A.push(function(t){if(!near(PX,PZ,7))return;var e=t-pT0,fast=e>=0&&e<3,s=fast?12:2.5;phead.rotation.x=Math.abs(Math.sin(t*s))*.18;parm.rotation.x=-.5-Math.sin(t*s)*.12;});
  hit('h110_panda',PX,.6,PZ,.55,function(){pT0=NOW;sfx('pick');tone(400,330,.3,'sine',.03);C.toast(['🐼 הפנדה אכלה במבוק במהירות שיא. בחדר ההפקה זה קרוי "קייטרינג".','🐼 היא לעסה, הביטה במצלמה ולא ויתרה על הבמבוק. מקצוענית.'][rnd(2)]);});
  reg('studio_panda','studio');}catch(e){ERR('panda',e);}

/* 3. מרפסת הבריכה (אדומים): משקפת על חצובה; לחיצה מסובבת אותה לאט כמו סריקה של האופק */
try{var BX=-10.4,BZ=-13.2,bg=grp(BX,0,BZ,.4),bhead=new T.Group(),bT0=-99,bm=M(0x2a2a30,.5,.4),blens=M(0x6ab0e0,.2,.6);
  for(var bi=0;bi<3;bi++){var ba=bi*PI*2/3,lg=bx(bg,.04,1.0,.04,bm,Math.sin(ba)*.18,.5,Math.cos(ba)*.18);lg.rotation.z=-Math.sin(ba)*.18;lg.rotation.x=Math.cos(ba)*.18;}
  bhead.position.set(0,1.02,0);bg.add(bhead);cy(bhead,.05,.3,bm,-.08,0,0).rotation.x=PI/2;cy(bhead,.05,.3,bm,.08,0,0).rotation.x=PI/2;
  cy(bhead,.065,.04,blens,-.08,0,.16).rotation.x=PI/2;cy(bhead,.065,.04,blens,.08,0,.16).rotation.x=PI/2;bx(bhead,.1,.05,.12,bm,0,0,0);
  A.push(function(t){if(!near(BX,BZ,7))return;var e=t-bT0,on=e>=0&&e<4;bhead.rotation.y=on?Math.sin(e*1.6)*.9:bhead.rotation.y*.97;bhead.rotation.x=on?Math.sin(e*3)*.06:bhead.rotation.x*.97;});
  hit('h110_binoculars',BX,1.0,BZ,.55,function(){bT0=NOW;sfx('pick');tone(600,700,.3,'sine',.03);C.toast(['🔭 המשקפת סרקה את האופק ומצאה ענן, שני שחפים ומישהו שמנסה לשכנע את הבריכה לשתף פעולה.','🔭 נראה משהו רחוק. אחרי בדיקה: זה הקיר.'][rnd(2)]);});
  reg('poolr_binoculars','pool_r');}catch(e){ERR('binoculars',e);}

/* 4. ארכיון החידות: כבשה שמכרסמת עשב; לחיצה גורמת לה להרים ראש ולבעבע */
try{var SX=-11.6,SZ=5.6,sg=grp(SX,0,SZ,.9),sT0=-99,swool=M(0xf2eee4,1),sface=M(0x3a3028,.8),shead=new T.Group();
  sp(sg,.34,.26,.26,swool,0,.5,0);sp(sg,.2,.18,.2,swool,-.12,.62,0);sp(sg,.2,.18,.2,swool,.12,.64,.05);
  [[-.16,-.1],[.16,-.1],[-.16,.1],[.16,.1]].forEach(function(p){bx(sg,.05,.32,.05,sface,p[0],.16,p[1]);});
  shead.position.set(.34,.5,0);sg.add(shead);sp(shead,.12,.1,.09,sface,0,0,0);sp(shead,.06,.03,.03,sface,.02,.08,.1).rotation.z=.4;sp(shead,.06,.03,.03,sface,.02,.08,-.1).rotation.z=-.4;
  var tuft=bx(sg,.4,.05,.12,M(0x4a8a3a,.9),.52,.03,0);
  A.push(function(t){if(!near(SX,SZ,7))return;var e=t-sT0,up=e>=0&&e<2.5;shead.position.y=.5+(up?.18:-.04+Math.abs(Math.sin(t*3))*.04);shead.rotation.z=up?.5:-.6+Math.sin(t*3)*.15;tuft.visible=!up;});
  hit('h110_sheep',SX,.5,SZ,.55,function(){sT0=NOW;sfx('pick');tone(300,350,.4,'sawtooth',.025);C.toast(['🐑 "ממממה". כך אמרה הכבשה, והביטה בארכיון כאילו הוא שלה.','🐑 היא הרימה ראש מהעשב, בדקה אם יש חידה ללעיסה, וחזרה לאכול.'][rnd(2)]);});
  reg('archive_sheep','archive');}catch(e){ERR('sheep',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
