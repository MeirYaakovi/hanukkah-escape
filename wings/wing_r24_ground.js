addWing('r24_ground', function(C){
  /* ריצה 24: קומת הקרקע. שני משחקי חדר (היפוך הסופגניות בסלון, מצאו את השונה בחדר ההפקה), שלושה חפצים, יכולת מתייוון (פתק מזויף) ויכולת מארח (צילום קבוצתי). בלי אורות ובלי צללים. */
  var T=C.THREE,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r24:ground:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,10,8);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};var h=C.mkHit(key,x,y,z,r);if(h&&h.material)h.material.visible=false;}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};mix(id,f);F('game-'+slug);}
  var anims=[],fr=0,R={};['hall','studio','garage','archive','pool_r'].forEach(function(i){try{R[i]=C.ridx(i);}catch(e){}});
  C.winAnim.push(function(t){fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* סלון: היפוך הסופגניות. לוחצים על סופגניה כדי להפוך אותה ואת כל מה שמעליה. הקטנה למעלה, הגדולה למטה */
  def('hall','flip',function(box,g){
    head(box,'🍩 היפוך הסופגניות','ערימת סופגניות בגדלים שונים. לחיצה על סופגניה הופכת אותה ואת כל הסופגניות שמעליה. סדרו שהקטנה תהיה למעלה והגדולה למטה.');
    var N=5,S=[],i,mv=0;
    function sorted(a){for(var j=0;j<N-1;j++)if(a[j]>a[j+1])return false;return true;}
    do{S=[1,2,3,4,5];for(i=N-1;i>0;i--){var r=Math.floor(Math.random()*(i+1)),t=S[i];S[i]=S[r];S[r]=t;}}while(sorted(S));
    var st=el('div','display:flex;flex-direction:column;align-items:center;gap:4px;margin:8px 0;direction:ltr',null,box),info=el('div','text-align:center;font-size:14px',null,box),bs=[];
    function draw(){bs.forEach(function(b,j){b.style.width=(36+S[j]*28)+'px';b.textContent='🍩'.repeat(1)+' '+S[j];});info.textContent='מהלכים: '+mv;}
    function flip(j){if(g.dead)return;var top=S.slice(0,j+1).reverse();for(var k=0;k<=j;k++)S[k]=top[k];mv++;C.sfx('pick');draw();if(sorted(S))g.win('הסופגניות מסודרות מהקטנה לגדולה!');}
    for(i=0;i<N;i++)(function(j){var b=el('button',BTN+'height:44px;font-size:17px;background:#a8682a',null,st);b.onclick=function(){flip(j);};bs.push(b);})(i);
    draw();
    g.solve=function(){for(var m=N-1;m>0;m--){var p=S.indexOf(m+1);if(p===m)continue;if(p>0)flip(p);flip(m);if(g.won)return;}};
  });
  /* חדר הפקה: מצאו את השונה. שלושה סבבים, רשת שמכילה סמל אחד שונה. טעות מתחילה את הסבב מחדש */
  def('studio','odd',function(box,g){
    head(box,'🔍 מצאו את השונה','ברשת יש סמל אחד שונה מהאחרים. לחצו עליו. שלושה סבבים, והרשת גדלה. טעות מתחילה את הסבב מחדש.');
    var P=[['🍩','🍪'],['🕎','✡️'],['🧆','🥔'],['🕯️','🔦']],round=0,odd=0,info=el('div','text-align:center;font-size:14px;margin-bottom:4px',null,box),grid=el('div','display:grid;gap:4px;justify-content:center;direction:ltr',null,box),cells=[];
    function build(){grid.textContent='';cells=[];var n=[4,5,6][round],p=P[(round+Math.floor(Math.random()*2)*3)%P.length],sw=Math.random()<.5,a=sw?p[1]:p[0],b=sw?p[0]:p[1];
      odd=Math.floor(Math.random()*n*n);grid.style.gridTemplateColumns='repeat('+n+',44px)';
      for(var k=0;k<n*n;k++)(function(k){var c=el('button',BTN+'width:44px;height:44px;font-size:22px',k===odd?b:a,grid);c.onclick=function(){tap(k);};cells.push(c);})(k);
      info.textContent='סבב '+(round+1)+' מתוך 3';}
    function tap(k){if(g.dead)return;if(k===odd){C.sfx('ok');round++;if(round>=3){g.win('מצאתם את כל השונים!');return;}build();}
      else{C.sfx('bad');C.toast('זה לא השונה. הסבב מתחיל מחדש.');round=Math.max(0,round);build();}}
    build();g.solve=function(){for(var s=0;s<4&&!g.won;s++)tap(odd);};
  });

  /* ===== חפצים ===== */
  /* חדר הפקה: מסך מוניטור עם גל קול ירוק */
  try{var sd=R.studio,s6=gp(sd.cx+3.3,0,sd.cz+0.4,-PI/2),bars=[],mg=0;
    ad(s6,gB,sm(0x2a2a30,.6,.3),.9,.06,.5,0,.75,0);ad(s6,gB,sm(0x303038,.6,.3),.06,.75,.06,0,.37,0);ad(s6,gB,sm(0x25252b,.6),.5,.04,.3,0,.02,0);
    ad(s6,gB,sm(0x18181c,.5),.8,.5,.05,0,1.05,0);ad(s6,gB,sm(0x061a0e,.4,0,0x041208),.72,.42,.01,0,1.05,.03);
    for(var bi=0;bi<8;bi++)bars.push(ad(s6,gB,sm(0x40ff80,.4,0,0x20c050),.06,.1,.01,-.28+bi*.08,1.05,.04));
    anims.push(function(t){for(var i=0;i<8;i++){var h=.05+(Math.sin(t*3+i*1.3)*.5+.5)*(.12+mg*.12);bars[i].scale.y=h;}mg=Math.max(0,mg-.02);});
    item('r24r_monitor',sd.cx+3.3,1.0,sd.cz+0.4,.7,['מוניטור 📺 עם גל קול ירוק. בדיוק עכשיו אף אחד לא מדבר, אבל הגל לא נרגע.','הגל קפץ! מישהו לחץ על הכפתור הלא נכון בחדר הבקרה.','על המסך מהבהב לרגע: "הקלטה בעיצומה". אין שם קלטת.'],function(){mg=3;blip(520,780,.12);});
    F('monitor');}catch(e){}
  /* מרפסת הבריכה האדומה: שמשיה עם כוס משקה, הלחיצה מסובבת אותה */
  try{var pr=R.pool_r,s7=gp(pr.cx-2.2,0,pr.cz+3.2,0),um=new T.Group(),usp=0;s7.add(um);
    ad(s7,gC,sm(0x8a8a92,.5,.5),.025,1.4,.025,0,.7,0);ad(s7,gC,sm(0x4a4a50,.6),.2,.03,.2,0,.015,0);
    var cone=new T.Mesh(new T.ConeGeometry(.9,.35,8),sm(0xe84040,.7));cone.position.y=1.5;um.add(cone);
    ad(um,gC,sm(0xf4f0e0,.7),.5,.02,.5,0,1.52,0).scale.set(.5,.36,.5);
    ad(s7,gC,sm(0xe8f0f8,.3),.07,.07,.07,.5,.4,0);ad(s7,gC,sm(0xff8a30,.5),.05,.06,.05,.5,.46,0);ad(s7,gB,sm(0x6a4a2a,.8),.4,.04,.4,.5,.28,0);ad(s7,gC,sm(0x6a4a2a,.8),.03,.28,.03,.5,.14,0);
    anims.push(function(t){usp=Math.max(0,usp*.97-.002);um.rotation.y+=.004+usp*.1;});
    item('r24r_parasol',pr.cx-2.2,1.0,pr.cz+3.2,.9,['שמשיה אדומה ⛱️ ליד כוס מיץ תפוזים. אין שמש, אבל מי שאל.','השמשיה מסתובבת בעליזות. הכוס נשארת יציבה, עיצוב מוצלח.','מישהו הניח מתחת לשמשיה פתק: "חוזר מיד, סוף עונה".'],function(){usp=1;blip(600,900,.1);});
    F('parasol');}catch(e){}
  /* ארכיון: שעון חול שמתהפך בלחיצה */
  try{var ah=R.archive,s8=gp(ah.cx-3.0,0,ah.cz-2.6,0),hg=new T.Group(),fl=0,sand=null;
    s8.add(hg);hg.position.y=1.03;
    ad(hg,gC,sm(0x7a5a30,.7),.1,.015,.1,0,.17,0);ad(hg,gC,sm(0x7a5a30,.7),.1,.015,.1,0,-.17,0);
    var gm=sm(0xcfe8f0,.1,.2),c1=new T.Mesh(new T.ConeGeometry(.08,.16,8),gm);c1.position.y=.08;c1.rotation.x=PI;hg.add(c1);var c2=new T.Mesh(new T.ConeGeometry(.08,.16,8),gm);c2.position.y=-.08;hg.add(c2);
    ad(hg,gC,sm(0xe8c860,.8),.012,.05,.012,0,-.09,0);ad(hg,gS,sm(0xe8c860,.8),.05,.03,.05,0,-.15,0);
    var tg=0;anims.push(function(t){if(fl>0){fl=Math.max(0,fl-.03);hg.rotation.z=tg+(1-fl)*PI*0+ (fl)*PI*(tg?-1:1);}else hg.rotation.z=tg;});
    item('r24r_hourglass',ah.cx-3.0,1.0,ah.cz-2.6,.7,['שעון חול ⏳ בארכיון. כל גרגר חול כאן מחכה לתורו.','השעון התהפך. הזמן התחיל מחדש, בערך.','מתחת לשעון מודבק פתק: "הזמן אינו אחראי לחידות שלא נפתרו".'],function(){tg=tg?0:PI;fl=1;blip(300,200,.15);});
    F('hourglass');}catch(e){}

  /* ===== תפקידים ===== */
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  var API=C.roles24g={};
  /* מתייוון: פתק מזויף. מופיע אצל הקבוצה השנייה כמגילה עם הכוונה מטעה, 2 שימושים */
  var NOTES=['מישהו השאיר פתק: "כל התשובות במרתף, תבדקו שם."','פתק על הרצפה: "אל תסמכו על הנר הכחול."','פתק מקופל: "החידה הבאה פשוטה, תתחילו בלי לבדוק."','פתק מרוח: "שמעתי שהארכיון ריק, אין מה לחפש שם."'];
  var noteEl=null,noteT=0,lastN=0;
  API.sendNote=function(){var t=myTeam();if(!t)return false;C.pub('ev/r24note',{t:t,k:Math.floor(Math.random()*NOTES.length),ts:C.nowT()});return true;};
  C.evh.r24note=function(o){try{var t=myTeam();if(!t||o.t===t)return;var m=NOTES[(o.k|0)%NOTES.length];
    if(!noteEl)noteEl=el('div','position:fixed;left:50%;top:28%;transform:translateX(-50%) rotate(-3deg);z-index:44;pointer-events:none;direction:rtl;max-width:78%;padding:14px 18px;background:#e8d8a8;color:#4a3418;border:2px solid #8a6a38;border-radius:6px;font-size:16px;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.5);transition:opacity .6s;opacity:0',null,document.body);
    noteEl.textContent='📜 '+m;noteEl.style.opacity='1';clearTimeout(noteT);noteT=setTimeout(function(){noteEl.style.opacity='0';},5000);
    blip(400,300,.12);C.feedLine({e:'📜',n:'יומן הטירה',m:'נמצא פתק חשוד על הרצפה',t:''});}catch(e){}};
  function renderTk(){var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles24g');
    if(!box){box=el('div','margin-top:8px;border-top:1px solid #5a4a6a;padding-top:6px',null,card);box.id='tkRoles24g';}
    box.textContent='';var m=C.me;m.tk=m.tk||{};if(m.tk.note24==null)m.tk.note24=2;var n=m.tk.note24,msg=$('tkMsg');
    var b=el('button','',' 📜 פתק מזויף ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;if(Date.now()-lastN<20000){if(msg)msg.textContent='חכו '+Math.ceil((20000-(Date.now()-lastN))/1000)+' שניות.';return;}lastN=Date.now();m.tk.note24--;C.saveMe();API.sendNote();if(msg)msg.textContent='📜 פתק מטעה הונח אצל הקבוצה השנייה.';renderTk();});}
  /* מארח: צילום קבוצתי. הבזק ומסגרת אצל כולם */
  var flashEl=null,flashT=0;
  function flash(){if(!flashEl)flashEl=el('div','position:fixed;inset:0;z-index:45;pointer-events:none;background:#fff;opacity:0;transition:opacity .5s;display:flex;align-items:center;justify-content:center;font-size:60px',null,document.body);
    flashEl.textContent='📸';flashEl.style.transition='none';flashEl.style.opacity='.9';void flashEl.offsetWidth;flashEl.style.transition='opacity .6s';flashEl.style.opacity='0';
    blip(1800,900,.08);setTimeout(function(){blip(300,200,.1);},120);}
  API.sendPhoto=function(){C.pub('ev/r24photo',{ts:C.nowT()});C.evh.r24photo({});};
  C.evh.r24photo=function(){try{flash();C.showAnn('📸 המארח מצלם! כולם לחייך!');C.feedLine({e:'📸',n:'המארח',m:'צילום קבוצתי של כל השחקנים',t:''});}catch(e){}};
  var phUses=3,lastP=0;
  function renderHost(){var card=document.querySelector('#host .card');if(!card||$('hostRoles24g'))return;
    var box=el('div','margin-top:10px;border-top:1px solid #8a7a5a;padding-top:8px',null,card);box.id='hostRoles24g';
    var msg=el('div','min-height:18px;font-size:13px',null,null);
    var bt=el('button','',' 📸 צילום קבוצתי ('+phUses+')',box);bt.className='sm';bt.style.cssText='display:block;width:100%;margin:6px 0';
    bt.addEventListener('click',function(){if(phUses<=0){msg.textContent='נגמרו השימושים.';return;}if(Date.now()-lastP<15000){msg.textContent='חכו '+Math.ceil((15000-(Date.now()-lastP))/1000)+' שניות.';return;}lastP=Date.now();phUses--;API.sendPhoto();bt.textContent=' 📸 צילום קבוצתי ('+phUses+')';msg.textContent='📸 צילמתם את כולם.';});
    box.appendChild(msg);}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())renderTk();});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())renderHost();});
  C.feat=C.feat||{};C.feat.roles_tk_note='ui';C.feat.roles_host_photo='ui';F('roles-note');F('roles-photo');
});
