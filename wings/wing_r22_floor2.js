addWing('r22_floor2',function(C){
  /* ריצה 15: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r22force=true כופה) וחמישה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r22_'+k]=room;C.feats.push('r22:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!old.isR22&&!C.r22force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR22=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הילדים: "הכדור הכבד" - תשעה כדורים, אחד כבד יותר. שני שקילות במאזניים ואז ניחוש */
  variant('f2_nurs','heavyball',function(box,g){
    head(box,'⚖️ הכדור הכבד','אחד מתשעת הכדורים כבד יותר. לחצו על כדור כדי להציב אותו בצד שמאל, ימין או להוריד. יש לכם שתי שקילות בלבד, ואז נחשו.');
    var heavy=ri(0,8),st=[0,0,0,0,0,0,0,0,0],left=2,guess=false,cells=[];
    var info=el('div','text-align:center;font-size:15px;min-height:40px;color:#bfe3ff;margin-bottom:6px;line-height:1.4','שקילות שנותרו: 2',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;margin-top:10px',null,box);
    var wb=el('button',BTN+'padding:0 18px','שקלו',row),mb=el('button',BTN+'padding:0 18px','מצב ניחוש',row);
    var LB=['⚪','◀️','▶️'];
    function draw(){cells.forEach(function(b,i){b.textContent=guess?'🔮':LB[st[i]];b.style.background=guess?'rgba(180,120,255,.25)':st[i]==1?'rgba(80,160,255,.3)':st[i]==2?'rgba(255,170,70,.3)':'rgba(255,255,255,.1)';});mb.textContent=guess?'חזרה לשקילה':'מצב ניחוש';}
    function weigh(){if(g.dead||guess)return;if(left<=0){info.textContent='נגמרו השקילות. עברו למצב ניחוש.';return;}
      var L=0,R=0,wl=0,wr=0;for(var i=0;i<9;i++){if(st[i]==1){L++;if(i==heavy)wl=1;}if(st[i]==2){R++;if(i==heavy)wr=1;}}
      if(!L||L!=R){C.sfx('bad');info.textContent='שמו אותו מספר כדורים בכל צד.';return;}
      left--;C.sfx('pick');info.textContent=(wl?'הצד השמאלי כבד יותר.':wr?'הצד הימני כבד יותר.':'המאזניים מאוזנים.')+' שקילות שנותרו: '+left;}
    function pick(i){if(g.dead)return;
      if(!guess){st[i]=(st[i]+1)%3;draw();return;}
      if(i==heavy){C.sfx('ok');g.later(function(){g.win('הכדור הכבד נמצא.');},250);}
      else{C.sfx('bad');left=2;st=[0,0,0,0,0,0,0,0,0];guess=false;draw();info.textContent='לא הוא. השקילות התאפסו, נסו שוב.';}}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:72px;height:72px;font-size:28px',null,grid);cells.push(b);b.onclick=function(){pick(i);};})(i);
    wb.onclick=weigh;mb.onclick=function(){guess=!guess;draw();};
    draw();
    g.solve=function(){guess=true;draw();cells[heavy].click();};
  });
  /* חדר המשחקים: "השלמת הסדרה" - שלוש סדרות מספרים, בוחרים את המספר הבא */
  variant('f2_games','series',function(box,g){
    head(box,'🔢 השלמת הסדרה','לכל סדרה חסר מספר אחד בסופה. בחרו את המספר הנכון. שלוש סדרות ברצף.');
    var rd=0,ans=0,btns=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var sq=el('div','text-align:center;font-size:26px;direction:ltr;letter-spacing:2px;margin:8px 0;color:#fff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(2,96px);gap:10px;justify-content:center;direction:ltr',null,box);
    function mk(r){var s=[],a;
      if(r==0){a=ri(2,9);var d=ri(2,6);for(var i=0;i<6;i++)s.push(a+d*i);}
      else if(r==1){if(Math.random()<.5){a=ri(1,3);var q=ri(2,3);for(var i=0;i<6;i++)s.push(a*Math.pow(q,i));}else{var o=ri(1,3);for(var i=0;i<6;i++)s.push((i+o)*(i+o));}}
      else{if(Math.random()<.5){a=ri(1,4);var p=ri(2,4),q2=ri(5,9);var v=a;for(var i=0;i<6;i++){s.push(v);v+=i%2?q2:p;}}else{s=[ri(1,3),ri(2,4)];for(var i=2;i<6;i++)s.push(s[i-1]+s[i-2]);}}
      return s;}
    function show(){if(g.dead)return;var s=mk(rd);ans=s[5];sq.textContent=s.slice(0,5).join(' , ')+' , ?';
      var o=[ans],tries=0;while(o.length<4&&tries++<50){var c=ans+ri(-6,6);if(c>0&&o.indexOf(c)<0)o.push(c);}while(o.length<4)o.push(ans+o.length*7);
      o=shuf(o);btns.forEach(function(b){b.remove();});btns=[];
      o.forEach(function(v){var b=el('button',BTN+'width:96px;height:56px;font-size:22px',String(v),grid);b.dataset.v=v;btns.push(b);b.onclick=function(){choose(v);};});
      info.textContent='סדרה '+(rd+1)+' מתוך 3';}
    function choose(v){if(g.dead)return;
      if(v==ans){rd++;C.sfx('pick');if(rd>=3){C.sfx('ok');g.later(function(){g.win('כל הסדרות הושלמו.');},250);}else show();}
      else{C.sfx('bad');rd=0;info.textContent='לא נכון. מתחילים מסדרה חדשה.';g.later(show,500);}}
    show();
    g.solve=function(){for(var k=0;k<3;k++){var b=btns.filter(function(x){return +x.dataset.v==ans;})[0];if(b)b.click();}};
  });

  /* ===== חפצים ===== */
  /* גלריית האבות: אקווריום על שידה עם דגים שוחים */
  try{var b1=gp(-2.72,.8,-25.85,0),fs=[];
    ad(b1,gB,sm(0x4a7a8a,.5),.26,.01,.4,0,.01,0);
    ad(b1,gB,sm(0x3a8ab0,.3,0,0x0a2a3a),.24,.16,.38,0,.1,0);
    ad(b1,gB,glassM,.26,.22,.4,0,.12,0);
    ad(b1,gB,sm(0x2a2a2a,.6),.28,.015,.42,0,.235,0);
    var fc=[0xff7a1a,0xffd030,0xe8e8f0];
    for(var q=0;q<3;q++){var f=new T.Group();b1.add(f);ad(f,gS,sm(fc[q],.5),.035,.02,.012,0,0,0);ad(f,gB,sm(fc[q],.5),.02,.025,.004,-.04,0,0);fs.push(f);}
    anims.push(function(t){for(var q=0;q<3;q++){var a=t*(.5+q*.15)+q*2.1,f=fs[q];f.position.set(Math.sin(a)*.06,.07+q*.04+Math.sin(a*2)*.01,Math.cos(a)*.15);f.rotation.y=Math.atan2(Math.sin(a)*.15,Math.cos(a)*.06);}});
    item('f22_fishtank',-2.72,1.0,-25.85,.4,['אקווריום 🐠. שלושה דגים בלי ידיים, ובכל זאת שוחים בסדר.','דג כתום ודג צהוב. הם מכנים אותנו "הפנים שמאחורי הזכוכית".','בועות, מים, שקט. הדגים לא ידעו שהחג התחיל.'],function(){snd(700,950,.15,'sine');});
    F('fishtank','f2_hall');}catch(e){}
  /* חדר השינה הראשי: מאוורר תקרה מסתובב */
  try{var b2=gp(-5.2,0,-18.9,0),bl2=new T.Group(),fv=1;
    ad(b2,gC,sm(0x3a3028,.6,.4),.015,.2,.015,0,3.1,0);ad(b2,gC,sm(0xb08a40,.4,.7),.07,.07,.07,0,2.97,0);
    bl2.position.set(0,2.93,0);b2.add(bl2);
    for(var k=0;k<4;k++){var bm=new T.Group();bm.rotation.y=k*PI/2;bl2.add(bm);ad(bm,gB,sm(0x6a4524,.8),.4,.012,.08,.25,0,0);}
    anims.push(function(t){fv=Math.max(1,fv-.02);bl2.rotation.y=t*1.6*fv;});
    item('f22_fan',-5.2,2.9,-18.9,.7,['מאוורר תקרה 🌀. מסתובב לאט ומפזר את ריח הסופגניות.','הלהבים מסתובבים. הקומה כולה מקבלת משב קל.','מאוורר ישן מעץ. בחורף הוא רק קישוט שחושב שהוא חשוב.'],function(){fv=4;snd(300,250,.2,'triangle');});
    F('fan','f2_master');}catch(e){}
  /* הספרייה: עציץ שרך תלוי מהתקרה מתנדנד */
  try{var b3=gp(4.3,0,-22.2,0),pt=new T.Group();
    ad(b3,gC,sm(0x9a8a6a,.8),.006,.55,.006,0,2.92,0);
    pt.position.set(0,2.65,0);b3.add(pt);
    ad(pt,gC,sm(0xa8582e,.8),.12,.1,.12,0,0,0);
    for(var k=0;k<7;k++){var a=k*PI*2/7,l=ad(pt,gS,sm(k%2?0x2e8a3a:0x3ea04a,.8),.05,.16,.02,Math.cos(a)*.1,.06-Math.abs(Math.sin(a))*.04,Math.sin(a)*.1);l.rotation.z=Math.cos(a)*.7;l.rotation.x=-Math.sin(a)*.7;ad(pt,gS,sm(0x2e8a3a,.8),.025,.1,.02,Math.cos(a)*.14,-.1,Math.sin(a)*.14);}
    var sw=0;anims.push(function(t){sw=Math.max(0,sw-.01);pt.rotation.z=Math.sin(t*1.1)*(.04+sw*.15);pt.rotation.x=Math.cos(t*.9)*(.03+sw*.1);});
    item('f22_fern',4.3,2.65,-22.2,.5,['שרך תלוי 🌿. הכי ירוק בספרייה, כנראה בגלל הספרים.','הוא מתנדנד בעדינות. אף עלה לא נשר על הספרים.','צמח בתוך ספרייה. הוא קורא עם השורשים.'],function(){sw=2;snd(420,520,.1,'sine');});
    F('fern','f2_lib');}catch(e){}
  /* חדר המוזיקה: נבל עם מיתרים רוטטים */
  try{var b4=gp(6.9,0,-29.8,0),hs=[],hv=0;
    ad(b4,gB,sm(0x6a3a1a,.5),.42,.07,.26,0,.035,0);
    var col=ad(b4,gB,sm(0x7a4a22,.5),.045,1.25,.05,.17,.65,0);
    var nk=ad(b4,gB,sm(0x7a4a22,.5),.5,.05,.06,-.02,1.28,0);nk.rotation.z=-.22;
    var sb=ad(b4,gB,sm(0x8a5a2a,.5),.05,1.2,.08,-.19,.62,0);sb.rotation.z=.14;
    for(var k=0;k<7;k++){var x=-.15+k*.045,top=1.22-k*.015,s=ad(b4,gC,sm(0xe8dcb0,.3),.003,top-.1,.003,x,.1+(top-.1)/2,0);hs.push(s);}
    ad(b4,gS,sm(0xd8a830,.4,.7),.03,.03,.03,.17,1.3,0);
    anims.push(function(t){hv=Math.max(0,hv-.012);for(var k=0;k<7;k++)hs[k].scale.x=.003*(1+hv*2*Math.abs(Math.sin(t*30+k)));});
    item('f22_harp',6.9,.8,-29.8,.65,['נבל 🪕. דוד המלך היה מנגן כאן אם היה בקומה השנייה.','מיתרים עדינים. כל נגיעה נשמעת כמו חלום קצר.','נבל מעץ וזהב. הוא מחכה לנגן עם אצבעות ארוכות.'],function(){hv=2;snd(660,880,.4,'sine');snd(990,1320,.4,'sine');});
    F('harp','f2_music');}catch(e){}
  /* המרפסת: כוכב נופל חולף בשמיים מדי כמה שניות */
  try{var b5=gp(-7.5,0,-34.2,0),ss=new T.Group(),sp=0;
    ad(ss,gS,sm(0xfff6c0,.3,0,0xfff0a0),.05,.05,.05,0,0,0);
    for(var k=1;k<5;k++)ad(ss,gS,sm(0xfff6c0,.3,0,0xffe080),.04-k*.007,.04-k*.007,.04-k*.007,k*.12,k*.05,0);
    ss.position.set(0,3,0);ss.visible=false;b5.add(ss);var nx=2;
    anims.push(function(t){if(sp<=0){if(t>nx){sp=1;nx=t+9;ss.visible=true;}return;}sp-=.012;if(sp<=0){ss.visible=false;return;}ss.position.set(2.5-(1-sp)*5,3+(1-sp)*-1.1+.5,0);});
    item('f22_shootstar',-7.5,1.7,-33.8,.9,['כוכב נופל ✨. הספיקו לבקש משאלה, או לפחות סופגנייה.','אור קטן חצה את השמיים. נס קטן לקראת החג.','ראיתם? גם הכוכבים רצים בחנוכה.'],function(){sp=1;ss.visible=true;nx=-1+9;snd(1400,1800,.3,'sine');});
    F('shootstar','f2_balc');}catch(e){}
});
