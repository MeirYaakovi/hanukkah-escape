addWing('r113_floor2',function(C){
  /* ריצה 113: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r113force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var TGX=11.5,TGZ=-24.5,STX=2.3,STZ=-19.6,GMX=4.35,GMZ=-19.75,MQX=-5.2,MQZ=-17.9;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r113_'+k]=room;C.feats.push('r113:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r113=1;C.scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r113force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR113=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r113games=C.r113games||{};C.r113games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר השינה: לוח ההחלקה. שמונה אריחים ומשבצת ריקה אחת, מסדרים לפי המספרים */
  variant('f2_master','slidetiles',function(box,g){
    head(box,'🧩 אריחי הארון','החליקו אריח אל המשבצת הריקה. סדרו את האריחים לפי המספרים 1 עד 8, משמאל לימין ומלמעלה למטה, כשהמשבצת הריקה בפינה הימנית התחתונה.');
    var st=[1,2,3,4,5,6,7,8,0],cells=[],i,mv=0,last=-1,CL=['#8e3b46','#3b6ea8','#3f8f5a','#a8832e','#7a4aa0','#2f8f8f','#b0623a','#5a6a7a'];
    function nb(z){var r=(z/3)|0,c=z%3,o=[];if(r>0)o.push(z-3);if(r<2)o.push(z+3);if(c>0)o.push(z-1);if(c<2)o.push(z+1);return o;}
    var z0=8,k;for(k=0;k<140;k++){var o=nb(z0).filter(function(q){return q!==last;}),q=o[ri(0,o.length-1)];st[z0]=st[q];st[q]=0;last=z0;z0=q;}
    function solved(){for(var a=0;a<8;a++)if(st[a]!==a+1)return false;return st[8]===0;}
    if(solved()){st[8]=st[7];st[7]=0;}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:5px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    for(i=0;i<9;i++)(function(p){var b=el('button',BTN+'width:76px;height:76px;font-size:30px;font-weight:bold;border-width:3px',null,grid);cells[p]=b;b.setAttribute('aria-label','משבצת '+((p/3|0)+1)+','+(p%3+1));
      b.onclick=function(){if(g.dead)return;var e=st.indexOf(0);if(nb(p).indexOf(e)<0){snd(150,0,.08,'square');return;}st[e]=st[p];st[p]=0;mv++;snd(380+st[e]*30,0,.05,'triangle');draw();};})(i);
    function draw(){for(var a=0;a<9;a++){var v=st[a],b=cells[a];b.textContent=v?String(v):'';b.style.background=v?CL[v-1]:'rgba(0,0,0,.25)';b.style.borderColor=v&&v===a+1?'#8ef0a0':'rgba(255,255,255,.3)';}
      if(solved()&&!g.dead){C.sfx('ok');info.textContent='כל האריחים במקומם!';g.later(function(){g.win('אריחי הארון סודרו.');},450);}
      else info.textContent='מהלכים: '+mv+'. מסגרת ירוקה: אריח במקומו.';}
    draw();
    g.solve=function(){st=[1,2,3,4,5,6,7,8,0];draw();};
  });
  /* המרפסת: ציור הכוכבים. מספרי הרצפים בכל שורה ועמודה, ממלאים משבצות עד שהתמונה מתיישבת */
  variant('f2_balc','starpicture',function(box,g){
    head(box,'🌠 תמונת הכוכבים','המספרים ליד כל שורה ועמודה אומרים כמה משבצות צבועות ברצף בכל קבוצה, בסדר הנתון ועם רווח ביניהן. הקישו פעם לצביעה, פעמיים לסימון ריק.');
    var N=5,sol=[],cur=[],cells=[],i,r,c,ok;
    function runs(a){var o=[],n=0;for(var k=0;k<a.length;k++){if(a[k]===1)n++;else if(n){o.push(n);n=0;}}if(n)o.push(n);return o.length?o:[0];}
    function row(a,rr){var o=[];for(var k=0;k<N;k++)o.push(a[rr*N+k]===1?1:0);return o;}
    function col(a,cc){var o=[];for(var k=0;k<N;k++)o.push(a[k*N+cc]===1?1:0);return o;}
    do{sol=[];for(i=0;i<25;i++)sol.push(Math.random()<.55?1:0);ok=true;var tot=0;for(i=0;i<25;i++)tot+=sol[i];if(tot<11||tot>16)ok=false;
      for(i=0;i<N;i++){if(runs(row(sol,i))[0]===0||runs(col(sol,i))[0]===0)ok=false;}}while(!ok);
    var RC=[],CC=[];for(i=0;i<N;i++){RC.push(runs(row(sol,i)));CC.push(runs(col(sol,i)));cur.push(0,0,0,0,0);}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var wrap=el('div','display:grid;grid-template-columns:64px repeat(5,52px);gap:3px;justify-content:center;margin:8px auto;direction:ltr',null,box);
    el('div','',null,wrap);
    for(c=0;c<N;c++)el('div','display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:15px;line-height:1.15;color:#ffe27a;font-weight:bold',CC[c].join('\n'),wrap).style.whiteSpace='pre';
    for(r=0;r<N;r++){el('div','display:flex;align-items:center;justify-content:flex-end;font-size:15px;color:#ffe27a;font-weight:bold;padding-right:6px',RC[r].join(' '),wrap);
      for(c=0;c<N;c++)(function(q){var b=el('button',BTN+'width:52px;height:52px;font-size:22px;padding:0',null,wrap);cells[q]=b;b.setAttribute('aria-label','משבצת '+((q/5|0)+1)+','+(q%5+1));
        b.onclick=function(){if(g.dead)return;cur[q]=(cur[q]+1)%3;snd(cur[q]===1?560:cur[q]===2?300:420,0,.05,'triangle');draw();};})(r*N+c);}
    function ck(){for(var k=0;k<N;k++){if(runs(row(cur,k)).join()!==RC[k].join()||runs(col(cur,k)).join()!==CC[k].join())return false;}return true;}
    function draw(){for(var a=0;a<25;a++){var b=cells[a];b.textContent=cur[a]===1?'★':cur[a]===2?'·':'';b.style.background=cur[a]===1?'rgba(255,214,90,.55)':'rgba(255,255,255,.1)';b.style.color=cur[a]===1?'#fff6c8':'#9fb3c8';}
      if(ck()&&!g.dead){C.sfx('ok');info.textContent='התמונה התיישבה!';g.later(function(){g.win('תמונת הכוכבים הושלמה.');},450);}
      else{var n=0;for(var a2=0;a2<25;a2++)n+=cur[a2]===1?1:0;info.textContent='כוכבים צבועים: '+n;}}
    draw();
    g.solve=function(){for(var a=0;a<25;a++)cur[a]=sol[a]?1:0;draw();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8),brass=sm(0xb8903a,.35,.8);
  /* ספריית העיון: מברק מורס על קרש עץ עם נורית מהבהבת */
  try{var tg=gp(TGX,0,TGZ,-PI/2),tlv=new T.Group(),tlp=0,tlm=sm(0xffe9a0,.3,0,0x907010),tld=sm(0x3a3010,.6);
    ad(tg,gC,sm(0x3a2414,.7),.12,.03,.12,0,.015,0);ad(tg,gC,sm(0x3a2414,.7),.045,.46,.045,0,.25,0);
    var tt=new T.Group();tt.position.set(0,.48,0);tg.add(tt);
    ad(tt,gB,sm(0x3a2414,.7),.3,.05,.2,0,.025,0);
    ad(tt,gB,brass,.22,.012,.05,0,.056,.03);
    ad(tt,gC,brass,.012,.045,.012,-.08,.08,-.02);ad(tt,gC,brass,.012,.045,.012,.08,.08,-.02);
    tlv.position.set(-.08,.1,-.02);tt.add(tlv);
    ad(tlv,gB,brass,.2,.012,.02,.1,0,0);ad(tlv,gS,sm(0x1a1a1a,.5),.022,.02,.022,.2,.014,0);
    ad(tt,gC,sm(0x2a2a2e,.6),.03,.02,.03,.1,.06,-.06);
    var tbulb=ad(tt,gS,tlm,.022,.022,.022,.1,.095,-.06);
    ad(tt,gC,brass,.008,.03,.008,.1,.075,-.06);
    tg.scale.set(1.5,1.5,1.5);
    var tpat=[1,0,1,0,1,1,1,0,0,0,1,1,0,1,0,0,0,0];
    anims.push(function(t){if(!near(TGX,TGZ,7))return;tlp=Math.max(0,tlp-.012);var on=tlp>0||tpat[Math.floor(t*3)%tpat.length]===1;tbulb.material=on?tlm:tld;tlv.rotation.z=-tlp*.12;});
    item('f113_telegraph',TGX,1.0,TGZ,.45,['מברק 📡 ישן עם מפתח פליז. הנורית מהבהבת בקצב משלה, ואין בו שום הודעה.','מי שמקיש עליו מרגיש כמו קצין קשר בחזית. הצלילים רק אצלו בראש.','המפתח קצת תקוע. הוא נלחץ ויורד כמו שצריך, בלי להעביר מידע לאף אחד.'],function(){tlp=1.2;snd(780,0,.07,'square');});
    F('telegraph','f2_lib');}catch(e){}
  /* מסדרון גלריית האבות: פסלון אייל על כן עץ שמסובב את הראש */
  try{var sg=gp(STX,0,STZ,-PI/2),shd=new T.Group(),stp=0,sbr=sm(0x8a5a30,.85),slt=sm(0xd8b888,.85),sbn=sm(0xe0d4b0,.7);
    ad(sg,gC,sm(0x2e2418,.6),.25,.05,.25,0,.025,0).scale.set(.25,.05,.25);
    ad(sg,gS,sbr,.22,.15,.1,0,.42,0);
    ad(sg,gS,slt,.1,.09,.08,.12,.4,0);
    [[.14,.06],[.14,-.06],[-.14,.06],[-.14,-.06]].forEach(function(l){ad(sg,gC,sbr,.022,.34,.022,l[0],.22,l[1]);ad(sg,gC,sm(0x2a1a10,.8),.026,.02,.026,l[0],.06,l[1]);});
    ad(sg,gK,sbr,.03,.05,.03,-.22,.46,0).rotation.z=PI/2;
    ad(sg,gC,sbr,.045,.2,.045,.19,.55,0).rotation.z=-.5;
    shd.position.set(.25,.64,0);sg.add(shd);
    ad(shd,gS,sbr,.07,.06,.055,.04,0,0);ad(shd,gS,slt,.035,.04,.04,.1,-.02,0);ad(shd,gS,sm(0x1a1a1a,.4),.008,.008,.008,.14,-.01,0);
    ad(shd,gS,sm(0x111111,.4),.01,.01,.01,.04,.02,.04);ad(shd,gS,sm(0x111111,.4),.01,.01,.01,.04,.02,-.04);
    ad(shd,gK,sbr,.02,.05,.02,-.01,.05,.05).rotation.x=-.5;ad(shd,gK,sbr,.02,.05,.02,-.01,.05,-.05).rotation.x=.5;
    [1,-1].forEach(function(s){var b=ad(shd,gC,sbn,.007,.2,.007,-.02,.12,s*.04);b.rotation.x=-s*.3;b.rotation.z=.25;
      var b2=ad(shd,gC,sbn,.006,.1,.006,.01,.23,s*.07);b2.rotation.x=-s*.45;b2.rotation.z=-.5;
      var b3=ad(shd,gC,sbn,.005,.08,.005,-.07,.19,s*.06);b3.rotation.x=-s*.4;b3.rotation.z=.6;});
    sg.scale.set(1.15,1.15,1.15);
    anims.push(function(t){if(!near(STX,STZ,6))return;stp=Math.max(0,stp-.01);shd.rotation.y=Math.sin(t*.6)*.45+stp*Math.sin(t*10)*.2;shd.rotation.z=-stp*.3;});
    item('f113_stag',STX,.55,STZ,.45,['איל 🦌 קטן מגולף בעץ. הוא סובב את הראש לאט, כמו שומר שבודק שלא נשכח אף אחד.','הקרניים מסועפות וחלקות. הוא לא משתמש בהן אלא בשביל להיראות מרשים.','האייל שומר על המסדרון בלי לומר מילה, וזה בדיוק מה שהיינו מצפים משומר.'],function(){stp=1.4;snd(300,450,.12,'sine');});
    F('stag','f2_hall');}catch(e){}
  /* חדר הילדים: מכונת גולות צבעוניות על עמוד */
  try{var gm=gp(GMX,0,GMZ,PI/2),gbl=new T.Group(),gkn=new T.Group(),gmp=0,gcol=[0xd8283a,0x2a62c8,0xe8b030,0x2f9e5a,0xe86aa8,0xff8a20];
    ad(gm,gC,sm(0x2a2a30,.6),.1,.03,.1,0,.015,0);
    ad(gm,gC,sm(0xa81e2a,.45,.2),.07,.34,.07,0,.2,0);
    ad(gm,gC,sm(0xa81e2a,.45,.2),.115,.03,.115,0,.385,0);
    ad(gm,gB,sm(0x1a1a1a,.6),.06,.04,.03,0,.1,.065);
    gkn.position.set(0,.24,.075);gm.add(gkn);ad(gkn,gB,metal,.045,.012,.02,0,0,0);ad(gkn,gC,metal,.014,.012,.014,0,0,-.005).rotation.x=PI/2;
    var gg=ad(gm,gS,sm(0xcfeaf6,.1,.1),.11,.12,.11,0,.51,0);gg.material=new T.MeshStandardMaterial({color:0xcfeaf6,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
    gbl.position.set(0,.5,0);gm.add(gbl);
    for(var gi=0;gi<14;gi++){var ga=gi*2.4,gr=.02+(gi%3)*.025,gy=-.06+Math.floor(gi/5)*.05;ad(gbl,gS,sm(gcol[gi%6],.3),.019,.019,.019,Math.cos(ga)*gr,gy,Math.sin(ga)*gr);}
    ad(gm,gC,sm(0xa81e2a,.45,.2),.115,.025,.115,0,.625,0);ad(gm,gS,sm(0xe8c040,.4,.7),.02,.02,.02,0,.65,0);
    gm.scale.set(1.3,1.3,1.3);
    anims.push(function(t){if(!near(GMX,GMZ,6))return;gmp=Math.max(0,gmp-.012);gbl.rotation.y=Math.sin(t*.9)*.2+gmp*Math.sin(t*12)*.3;gbl.position.y=.5+gmp*Math.abs(Math.sin(t*14))*.01;gkn.rotation.z=gmp*PI*2;});
    item('f113_gumball',GMX,.55,GMZ,.45,['מכונת גולות 🔴 על עמוד. הידית מסתובבת והגולות רוטטות בבועה.','יצאה גולה, אבל היא נשארה בפנים. מכונה שקטה וזהירה.','כל הצבעים שם, והמכונה מסרבת לבחור אהובה אחת.'],function(){gmp=1.5;snd(600,900,.06,'triangle');});
    F('gumball','f2_nurs');}catch(e){}
  /* חדר השינה: בובת חייט עם סרט מדידה מתנדנד */
  try{var mq=gp(MQX,0,MQZ,PI/2),mtp=new T.Group(),mqp=0,mfb=sm(0xe8dcc0,.9),mtc=sm(0xf0c830,.6);
    ad(mq,gC,sm(0x2a1a10,.7),.14,.03,.14,0,.015,0);
    ad(mq,gC,sm(0x2a1a10,.7),.014,.7,.014,0,.4,0);
    var tors=ad(mq,gC,mfb,.14,.42,.1,0,1.05,0);tors.scale.set(.14,.42,.1);
    ad(mq,gS,mfb,.16,.1,.11,0,1.18,0);ad(mq,gS,mfb,.15,.1,.1,0,.94,0);
    ad(mq,gC,sm(0x2a1a10,.7),.03,.07,.03,0,1.34,0);ad(mq,gS,sm(0x2a1a10,.7),.032,.035,.032,0,1.39,0);
    mtp.position.set(0,1.14,.115);mq.add(mtp);ad(mtp,gB,mtc,.012,.5,.003,0,-.25,.003);
    ad(mq,gB,mtc,.3,.014,.003,0,1.14,.095).rotation.y=0;
    ad(mq,gB,sm(0xb02030,.6),.06,.03,.003,.05,1.0,.105);
    mq.scale.set(1.0,1.0,1.0);
    anims.push(function(t){if(!near(MQX,MQZ,6))return;mqp=Math.max(0,mqp-.01);mtp.rotation.x=Math.sin(t*1.4)*.05+mqp*Math.sin(t*9)*.4;mtp.rotation.z=Math.sin(t*1.1)*.04;});
    item('f113_mannequin',MQX,.95,MQZ,.5,['בובת חייט 🪡 עם סרט מדידה שמתנדנד על הצוואר. אין בה ראש, אבל יש לה מידות מושלמות.','החייט מודד אותה כל בוקר, והיא עומדת ישר ולא מתלוננת.','היא לובשת רק סרט מדידה, וזה מספיק לעת עתה.'],function(){mqp=1.3;snd(440,560,.08,'triangle');});
    F('mannequin','f2_master');}catch(e){}
});
