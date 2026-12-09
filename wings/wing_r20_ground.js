addWing('r20_ground', function(C){
  /* ריצה 9: קומת הקרקע. שני משחקי חדר (סידור הכלים במוסך, ערימות הנרות בארכיון), חמישה חפצים, יכולת מתייוון (עכברים) ויכולת מארח (מצפן חג). בלי אורות ובלי צללים. */
  var T=C.THREE,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r20:ground:'+s);}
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
  var anims=[],fr=0,R={};['hall','studio','garage','archive','exit_r','pool_r','pool_b'].forEach(function(i){try{R[i]=C.ridx(i);}catch(e){}});
  C.winAnim.push(function(t){fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מוסך: סידור הכלים. לוחצים על הכלים מהקצר אל הארוך. טעות מאפסת */
  def('garage','tools',function(box,g){
    head(box,'🔧 סידור הכלים','סדרו את הכלים על הקיר מהקצר אל הארוך: לחצו קודם על הכלי הקצר ביותר, אחר כך על הבא אחריו. טעות מתחילה את הסידור מחדש.');
    var N=6,L=[],i,k=0,hung={};while(L.length<N){var v=3+Math.floor(Math.random()*9);if(L.indexOf(v)<0)L.push(v);}
    var row=el('div','display:flex;gap:8px;justify-content:center;align-items:flex-end;direction:ltr;height:150px;margin:8px 0',null,box),bs=[];
    var info=el('div','text-align:center;font-size:14px',null,box);
    var order=L.slice().sort(function(a,b){return a-b;});
    function draw(){bs.forEach(function(b,j){b.style.opacity=hung[j]?.35:1;b.style.outline=hung[j]?'3px solid #7fdc7f':'none';});info.textContent='כלים מסודרים: '+k+' מתוך '+N;}
    function tap(j){if(g.dead||hung[j])return;if(L[j]===order[k]){hung[j]=1;k++;C.sfx('ok');draw();if(k===N)g.win('כל הכלים נתלו בסדר הנכון.');}
      else{C.sfx('bad');C.toast('זה לא הכלי הקצר ביותר שנשאר. מתחילים מחדש.');k=0;hung={};draw();}}
    for(i=0;i<N;i++)(function(j){var b=el('button',BTN+'width:40px;height:'+(24+L[j]*10)+'px;background:'+['#9aa0a8','#c0a060','#a06040','#6a8ab0','#8a8a58','#a07ab0'][j%6],'🔧',row);b.onclick=function(){tap(j);};bs.push(b);})(i);
    draw();
    g.solve=function(){for(var n=0;n<N;n++)for(var j=0;j<N;j++)if(L[j]===order[n]){tap(j);break;}};
  });
  /* ארכיון: ערימות הנרות (ניים). מי שלוקח את הנר האחרון מנצח. */
  def('archive','nim',function(box,g){
    head(box,'🕯️ ערימות הנרות','לוחצים על נר כדי לקחת אותו ואת כל הנרות שמעליו באותה ערימה. תורות לסירוגין מול הארכיונאי, ומי שלוקח את הנר האחרון מנצח.');
    var P=[3,4,5],row=el('div','display:flex;gap:12px;justify-content:center;direction:ltr;margin:8px 0;align-items:flex-end',null,box),
      info=el('div','text-align:center;font-size:14px;min-height:20px',null,box),cols=[],busy=false;
    function total(){return P[0]+P[1]+P[2];}
    function draw(){cols.forEach(function(c,i){c.textContent='';for(var n=P[i];n>=1;n--){(function(n){var b=el('button',BTN+'width:44px;height:44px;display:block;margin:3px auto','🕯️',c);b.onclick=function(){take(i,P[i]-n+1);};})(n);}});
      info.textContent=g.won?'ניצחתם!':(busy?'הארכיונאי חושב...':'תורכם');}
    function best(){var x=P[0]^P[1]^P[2],i;if(x){for(i=0;i<3;i++){var t=P[i]^x;if(t<P[i])return [i,P[i]-t];}}
      var m=0;for(i=1;i<3;i++)if(P[i]>P[m])m=i;return [m,1];}
    function reply(){if(g.dead)return;var m=best();P[m[0]]-=m[1];
        if(!total()){C.toast('הארכיונאי לקח את הנר האחרון. מתחילים מחדש.');C.sfx('bad');P=[3,4,5];}busy=false;draw();}
    function take(i,n,sync){if(g.dead||(busy&&!sync)||n<1||n>P[i])return;P[i]-=n;C.sfx('pick');
      if(!total()){draw();g.win('לקחתם את הנר האחרון!');return;}
      busy=true;draw();if(sync)reply();else setTimeout(reply,450);}
    for(var j=0;j<3;j++){cols.push(el('div','width:64px;min-height:60px;padding:4px 0;border-radius:10px;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.2)',null,row));}
    draw();
    g.solve=function(){for(var k=0;k<30&&!g.won;k++){var m=best();take(m[0],m[1],true);}};
  });

  /* ===== חפצים ===== */
  /* (האקווריום הוסר: כפילות והתנגשות עם לחיצת הסופגניות בסלון) */
  /* חדר הפקה: מיקרופון על מעמד, נורה אדומה מהבהבת */
  try{var st=R.studio,s2=gp(st.cx-2.9,0,st.cz-2.0,PI/2),lamp=sm(0xff2020,.5,0,0xff0000);
    ad(s2,gC,sm(0x222226,.5,.6),.16,.02,.16,0,.01,0);ad(s2,gC,sm(0x303036,.4,.7),.015,.75,.015,0,.4,0);
    ad(s2,gS,sm(0x555560,.4,.6),.05,.07,.05,0,.82,0);var ml=ad(s2,gS,lamp,.012,.012,.012,0,.9,.03),on=0;
    anims.push(function(t){lamp.emissive.setHex(on>0||Math.sin(t*2)>0?0xff0000:0x300000);on=Math.max(0,on-.015);});
    item('r20g_mic',st.cx-2.9,.8,st.cz-2.0,.6,['מיקרופון 🎤 על מעמד. אחת, שתיים, אחת, שתיים… נראה שהוא עובד.','"שלום לכל הצופים בבית!" נשמע מהרמקול ונעלם.','מישהו השאיר פתק על המעמד: "אל תתנו למתייוון לדבר".'],function(){on=1;blip(700,500,.12);});
    F('mic');}catch(e){}
  /* ארכיון: גלובוס מסתובב */
  try{var ar=R.archive,s3=gp(ar.cx+3.2,0,ar.cz-2.3,0),gl=new T.Group();
    ad(s3,gB,sm(0x5a3a20,.8),.4,.8,.4,0,.4,0);ad(s3,gC,sm(0xb89030,.4,.7),.05,.05,.05,0,.84,0);gl.position.y=1.08;s3.add(gl);
    ad(gl,gS,sm(0x3a78c8,.5),.22,.22,.22,0,0,0);ad(gl,gS,sm(0x4a9a48,.7),.12,.1,.1,.1,.05,.14);ad(gl,gS,sm(0x4a9a48,.7),.08,.12,.08,-.12,-.05,.12);ad(gl,gS,sm(0xe8e8f0,.7),.07,.03,.07,0,.21,0);
    var sp=.4;anims.push(function(t){sp=Math.max(.4,sp*.985);gl.rotation.y+=sp*.03;});
    item('r20g_globe',ar.cx+3.2,1.0,ar.cz-2.3,.6,['גלובוס 🌍 בארכיון. הוא מסתובב לאט, וכל היבשות נראות קצת מבולבלות.','הגלובוס מסתובב מהר. אין עליו סימון של ארץ הסביבונים, בדקנו.','על קו המשווה מישהו רשם בעיפרון: "הנס היה פה".'],function(){sp=6;blip(500,800,.15);});
    F('globe');}catch(e){}
  /* יציאת האדומים: מטרת חצים על הקיר, לחיצה תוקעת חץ */
  try{var tw=R.exit_r,s4=gp(tw.cx+1.7,0,tw.cz+3.02,PI),dts=[];
    ad(s4,gC,sm(0x5a3a20,.8),.4,.04,.4,0,1.7,0).rotation.x=PI/2;
    [[.36,0xe8e0d0],[.27,0xc82828],[.18,0xe8e0d0],[.09,0xc82828],[.035,0x207a30]].forEach(function(d,i){var r=ad(s4,gC,sm(d[1],.7),d[0],.04,d[0],0,1.7,.01+i*.004);r.rotation.x=PI/2;});
    var dm=sm(0x8a8a92,.4,.6);for(var di=0;di<3;di++){var dg=new T.Group();dg.visible=false;dg.position.set(0,1.7,.1);s4.add(dg);ad(dg,gC,dm,.008,.14,.008,0,0,0).rotation.x=PI/2;ad(dg,gB,sm(0xc82828,.8),.03,.03,.01,0,0,.08);dts.push(dg);}
    var dn=0;
    item('r20g_darts',tw.cx+1.7,1.7,tw.cz+2.9,.7,['מטרת חצים 🎯 על הקיר. שלושה חצים כבר תקועים, בערך ליד המטרה.','חץ חדש! הוא פגע ממש בקצה. עדיף שלא תעסקו בזה לפני החידות.','המטרה נקייה לגמרי. מישהו הוריד את כל החצים.'],function(){var d=dts[dn%3];d.visible=true;var a=dn*2.1;d.position.set(Math.cos(a)*(.05+dn%3*.08),1.7+Math.sin(a)*(.05+dn%3*.08),.1);dn++;blip(1100,300,.08);if(dn%4===0)dts.forEach(function(q){q.visible=false;});});
    F('darts');}catch(e){}
  /* בריכת הכחולים: סירת צעצוע צפה */
  try{var pb=R.pool_b,s5=gp(pb.cx+1.4,0,pb.cz+0.2,0),bt=new T.Group();s5.add(bt);
    ad(bt,gB,sm(0xd84040,.7),.3,.07,.12,0,0,0);ad(bt,gB,sm(0xf0f0f0,.8),.015,.28,.015,0,.17,0);ad(bt,gB,sm(0xf4e8c0,.8),.12,.2,.01,.06,.18,0);
    var ph=0,sg=0;anims.push(function(t){sg=Math.max(0,sg-.01);ph+=.01+sg*.06;bt.position.set(Math.cos(ph)*.9,.04+Math.sin(t*2.2)*.012,Math.sin(ph)*.9);bt.rotation.y=-ph;bt.rotation.z=Math.sin(t*2.2)*.06;});
    item('r20g_boat',pb.cx+1.4,.2,pb.cz+.2,1.2,['סירת צעצוע ⛵ צפה על המים ומקיפה את הבריכה בלי למהר.','הסירה האיצה. הקפטן הקטנה מחזיקה חזק את המפרש.','על הירכתיים כתוב: "ספינת הנס".'],function(){sg=1;blip(400,600,.12);});
    F('toyboat');}catch(e){}

  /* ===== תפקידים ===== */
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  var API=C.roles15g={};
  /* מתייוון: עכברים בפנים. רצים על המסך אצל הקבוצה השנייה (שכבה בלבד), 2 שימושים */
  var mouseEl=null,mouseT=0,lastM=0;
  API.sendMice=function(){var t=myTeam();if(!t)return false;C.pub('ev/r20mice',{t:t,ts:C.nowT()});return true;};
  C.evh.r20mice=function(o){try{var t=myTeam();if(!t||o.t===t)return;
    if(!mouseEl)mouseEl=el('div','position:fixed;inset:0;z-index:44;pointer-events:none;overflow:hidden',null,document.body);
    mouseEl.textContent='';for(var i=0;i<6;i++){var m=el('span','position:absolute;font-size:28px;left:-10%;top:'+(55+i*7)+'%;transition:left '+(2.4+i*.25)+'s linear',i%2?'🐀':'🐁',mouseEl);
      (function(m,i){setTimeout(function(){m.style.left='110%';},60+i*200);})(m,i);}
    clearTimeout(mouseT);mouseT=setTimeout(function(){mouseEl.textContent='';},4500);
    blip(2200,2600,.08);setTimeout(function(){blip(2400,2000,.08);},350);
    C.feedLine({e:'🐀',n:'יומן הטירה',m:'עכברים רצו בין הרגליים',t:''});C.toast('🐀 עכברים! הם רצים על הרצפה!');}catch(e){}};
  function renderTk(){var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles9g');
    if(!box){box=el('div','margin-top:8px;border-top:1px solid #5a4a6a;padding-top:6px',null,card);box.id='tkRoles9g';}
    box.textContent='';var m=C.me;m.tk=m.tk||{};if(m.tk.mice9==null)m.tk.mice9=2;var n=m.tk.mice9,msg=$('tkMsg');
    var b=el('button','',' 🐀 עכברים בפנים ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;if(Date.now()-lastM<20000){if(msg)msg.textContent='חכו '+Math.ceil((20000-(Date.now()-lastM))/1000)+' שניות.';return;}lastM=Date.now();m.tk.mice9--;C.saveMe();API.sendMice();if(msg)msg.textContent='🐀 עכברים רצים אצל הקבוצה השנייה.';renderTk();});}
  /* מארח: מצפן חג. רומז לכולם לאיזה חדר "כדאי להציץ", בלי לגלות תשובות */
  API.sendCompass=function(){var r=Math.floor(Math.random()*C.nRooms());C.pub('ev/r20compass',{r:r,ts:C.nowT()});C.evh.r20compass({r:r});return r;};
  C.evh.r20compass=function(o){try{var nm=C.roomName(o.r|0);if(!nm)return;blip(660,990,.2);C.showAnn('🧭 המארח מצביע: כדאי להציץ ב'+nm);C.feedLine({e:'🧭',n:'המארח',m:'מצפן החג מצביע אל '+nm,t:''});}catch(e){}};
  var cmpUses=3,lastC=0;
  function renderHost(){var card=document.querySelector('#host .card');if(!card||$('hostRoles9g'))return;
    var box=el('div','margin-top:10px;border-top:1px solid #8a7a5a;padding-top:8px',null,card);box.id='hostRoles9g';
    var msg=el('div','min-height:18px;font-size:13px',null,null);
    var bt=el('button','',' 🧭 מצפן חג ('+cmpUses+')',box);bt.className='sm';bt.style.cssText='display:block;width:100%;margin:6px 0';
    bt.addEventListener('click',function(){if(cmpUses<=0){msg.textContent='נגמרו השימושים.';return;}if(Date.now()-lastC<15000){msg.textContent='חכו '+Math.ceil((15000-(Date.now()-lastC))/1000)+' שניות.';return;}lastC=Date.now();cmpUses--;var r=API.sendCompass();bt.textContent=' 🧭 מצפן חג ('+cmpUses+')';msg.textContent='🧭 הצבעתם אל '+C.roomName(r);});
    box.appendChild(msg);}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())renderTk();});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())renderHost();});
  C.feat=C.feat||{};C.feat.roles_tk_mice='ui';C.feat.roles_host_compass='ui';F('roles-mice');F('roles-compass');
});
