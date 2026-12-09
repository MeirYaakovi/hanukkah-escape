addWing('r25_basement',function(C){
  /* ריצה 24: מרתף. שני משחקי חדר חדשים (50/50 עם הקיים; CASTLE.r25force=true כופה) וחמישה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r25_'+k]=room;C.feats.push('r25:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r25=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r25force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR24?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מסדרון: "טבעות הנרות" - שלוש שורות; כל תזוזה מסובבת שורה אחת ואת שכנתה בכיוון הפוך. מיישרים את כל הנרות בעמודה המסומנת */
  variant('basement_hall','candlerings',function(box,g){
    head(box,'🕯️ טבעות הנרות','בכל שורה נר אחד. כל כפתור מסובב שורה ואת השורה שמתחתיה בכיוון הפוך. העבירו את שלושת הנרות לעמודה המסומנת ⭐.');
    var N=6,pos=[0,0,0],hist=[];
    var grid=el('div','direction:ltr;margin:6px auto;text-align:center',null,box),cells=[];
    var star=el('div','font-size:14px;color:#ffd36a;margin-bottom:2px',null,grid);star.textContent='⭐';
    for(var r=0;r<3;r++){var rw=el('div','display:flex;gap:4px;justify-content:center;margin:3px 0',null,grid),cs=[];
      for(var c=0;c<N;c++){var cl=el('div','width:40px;height:40px;line-height:40px;font-size:22px;border-radius:8px;background:rgba(255,255,255,.08)',null,rw);cs.push(cl);}
      cells.push(cs);}
    var ctl=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin-top:6px;flex-wrap:wrap',null,box),bs=[];
    var target=Math.floor(Math.random()*N);
    function mv(i,d){pos[i]=(pos[i]+d+N)%N;var j=(i+1)%3;pos[j]=(pos[j]-d+N)%N;}
    function draw(){for(var r=0;r<3;r++)for(var c=0;c<N;c++){cells[r][c].textContent=pos[r]===c?'🕯️':'·';cells[r][c].style.outline=c===target?'2px solid #ffd36a':'none';}
      star.style.marginLeft=(8+target*44)+'px';star.style.textAlign='left';}
    function won(){return pos[0]===target&&pos[1]===target&&pos[2]===target;}
    function tap(i,d){if(g.dead)return;mv(i,d);C.sfx('pick');blip(300+i*100,0,.06);draw();if(won())g.later(function(){g.win('שלושת הנרות הוארו בשורה אחת.');},350);}
    [[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]].forEach(function(m){var b=el('button',BTN+'width:56px',(m[1]>0?'↻':'↺')+(m[0]+1),ctl);bs.push(b);b.onclick=function(){tap(m[0],m[1]);};});
    pos=[target,target,target];
    for(var k=0;k<4||won();k++){var i=Math.floor(Math.random()*3),d=Math.random()<.5?1:-1;mv(i,d);hist.push([i,d]);}
    draw();
    g.solve=function(){var h=hist.slice();for(var k=h.length-1;k>=0;k--){bs[h[k][0]*2+(h[k][1]>0?1:0)].click();}};
  });
  /* חדר הכביסה: "רצף הגרביים" - משלימים את הגרב החסר ברצף מספרים; שלוש סיבובים ברצף */
  variant('b_laundry','sockseries',function(box,g){
    head(box,'🧦 רצף הגרביים','על החבל תלויות גרביים עם מספרים. מצאו את המספר שחסר בסוף הרצף. שלוש תשובות נכונות ברצף.');
    var ok=0,ans=0;
    var cord=el('div','text-align:center;font-size:20px;margin:8px 0;direction:ltr;min-height:54px',null,box);
    var info=el('div','text-align:center;font-size:16px;margin:4px 0;color:#bfe3ff;min-height:22px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;flex-wrap:wrap',null,box),bs=[];
    function mk(){var t=Math.floor(Math.random()*3),a=1+Math.floor(Math.random()*5),d=2+Math.floor(Math.random()*4),s=[];
      for(var i=0;i<5;i++)s.push(t===0?a+d*i:t===1?a*Math.pow(2,i):(i%2?a+d:a)+Math.floor(i/2)*d);
      /* t=2: עולה בצעדים כל שניים: מסוג a,a+d,a+d,... נפשט לריבועים */
      if(t===2){s=[];for(i=0;i<5;i++)s.push((i+a)*(i+a));}
      ans=s[4];var opts=[ans];while(opts.length<4){var w=ans+(Math.floor(Math.random()*9)-4)*(1+Math.floor(Math.random()*2));if(w>0&&opts.indexOf(w)<0)opts.push(w);}
      opts.sort(function(){return Math.random()-.5;});
      cord.textContent='🧦'+s.slice(0,4).join(' 🧦')+' 🧦?';
      bs.forEach(function(b,i){b.textContent=opts[i];b._v=opts[i];});}
    function pick(b){if(g.dead)return;C.sfx('pick');
      if(b._v===ans){ok++;blip(500+ok*150,0,.1);info.textContent='נכון! '+ok+'/3';if(ok>=3){g.later(function(){g.win('שלוש גרביים נתלו נכון על החבל.');},350);return;}mk();}
      else{ok=0;C.sfx('bad');info.textContent='לא נכון. מתחילים את הרצף מחדש.';mk();}}
    for(var q=0;q<4;q++)(function(){var b=el('button',BTN+'width:70px;height:54px;font-size:20px',null,row);bs.push(b);b.onclick=function(){pick(b);};})();
    mk();
    g.solve=function(){var n=0;while(!g.dead&&n++<5){for(var i=0;i<4;i++)if(bs[i]._v===ans){bs[i].click();break;}}};
  });

  /* ===== חפצים ===== */
  /* יקב: תוכי על מוט */
  try{var p1=gp(-6.1,0,22.9,PI/2),pb=new T.Group(),pbr=0;
    ad(p1,gB,sm(0x5a3a1c,.9),.04,.7,.04,0,.35,0);ad(p1,gB,sm(0x5a3a1c,.9),.3,.03,.3,0,.02,0);ad(p1,gC,sm(0x7a5028,.8),.02,.16,.02,0,.74,0).rotation.z=PI/2;
    p1.add(pb);pb.position.set(0,.88,0);
    ad(pb,gS,sm(0xd02828,.6),.07,.1,.06,0,0,0);ad(pb,gS,sm(0xe03838,.6),.05,.05,.05,0,.12,.02);ad(pb,gK,sm(0xe8c030,.5),.015,.04,.015,0,.12,.07).rotation.x=PI/2;
    ad(pb,gB,sm(0x2858c8,.6),.03,.12,.02,0,-.1,-.04);ad(pb,gS,sm(0xffffff,.4),.012,.012,.012,.03,.14,.05);
    anims.push(function(t){if(!inRoom('b_cellar'))return;pbr=Math.max(0,pbr-.01);pb.rotation.x=Math.sin(t*2.2)*.05+pbr*Math.sin(t*20)*.3;pb.position.y=.88+Math.sin(t*2.2)*.01;});
    item('b25_parrot',-6.1,.9,22.9,.7,['תוכי אדום 🦜 על מוט עץ. "פיסטוק!" הוא צועק, ואין פיסטוק.','התוכי מנענע את הראש. הוא חוזר אחרי כל מה שאומרים לו, בעיקר ברכות חג.','"חג שמח, חג שמח!" התוכי למד את זה מהשכנים.'],function(){pbr=1;blip(900,1300,.1);});
    F('parrot','b_cellar');}catch(e){}
  /* חדר הדוודים: סדן ופטיש שמכה */
  try{var p2=gp(2.9,0,24.3,PI),hm=new T.Group(),hit=0;
    ad(p2,gB,sm(0x5a3a2a,.9),.3,.28,.3,0,.14,0);ad(p2,gB,sm(0x2a2a30,.4,.8),.34,.1,.14,0,.33,0);ad(p2,gK,sm(0x2a2a30,.4,.8),.06,.12,.06,.22,.34,0).rotation.z=-PI/2;
    p2.add(hm);hm.position.set(-.04,.5,.16);ad(hm,gB,sm(0x7a5028,.8),.015,.2,.015,0,.1,0);ad(hm,gB,sm(0x3a3a42,.4,.7),.1,.05,.05,0,.22,0);
    var spk=new T.MeshBasicMaterial({color:0xffb040,transparent:true,opacity:0,depthWrite:false});var sp=ad(p2,gS,spk,.06,.02,.06,0,.39,0);
    anims.push(function(t){if(!inRoom('b_boiler'))return;hit=Math.max(0,hit-.02);hm.rotation.x=-.2-Math.abs(Math.sin(hit*PI*3))*.9*hit;spk.opacity=hit>.8?(hit-.8)*4:0;sp.scale.y=.02+spk.opacity*.04;});
    item('b25_anvil',2.9,.4,24.3,.7,['סדן ברזל ופטיש ⚒️. עוד מכה, והחנוכייה תהיה מושלמת.','"טאנג!" הניצוצות עפו עד התקרה.','נחרט על הסדן: "מה שלא שבור, אל תתקן".'],function(){hit=1;blip(220,160,.15);blip(1500,0,.05);});
    F('anvil','b_boiler');}catch(e){}
  /* כספת: ספר חשבונות עם נוצת כתיבה */
  try{var p3=gp(3.6,0,31.6,PI),qq=new T.Group();
    ad(p3,gB,sm(0x4a3220,.8),.5,.8,.4,0,.4,0);ad(p3,gB,sm(0x7a1818,.7),.44,.05,.32,0,.83,0);ad(p3,gB,sm(0xf0e6c8,.9),.4,.02,.28,0,.87,0);ad(p3,gB,sm(0x3a2a18,.9),.01,.025,.28,0,.88,0);
    p3.add(qq);qq.position.set(.1,.95,.02);ad(qq,gB,sm(0xf4f4f4,.8),.015,.16,.01,0,.08,0).rotation.z=.5;ad(qq,gS,sm(0x101018,.5),.01,.01,.01,-.04,-.01,0);
    anims.push(function(t){if(!inRoom('b_vault'))return;qq.position.x=.1+Math.sin(t*3)*.08;qq.position.z=.02+Math.sin(t*6)*.02;});
    item('b25_ledger',3.6,.9,31.6,.7,['ספר חשבונות 📒. הנוצה כותבת לבד: "הוצאות נרות: הרבה".','בשורה האחרונה כתוב "סופגניות: 8". בטח נרשם בטעות.','הדיו עוד טרייה. מישהו היה כאן ממש עכשיו.'],function(){blip(700,900,.08);});
    F('ledger','b_vault');}catch(e){}
  /* מעבר סודי: אבן רונה מרחפת עם טבעת סיבוב */
  try{var p4=gp(9.5,0,35.5,0),rn=new T.Group(),rg=new T.Group(),rm=new T.MeshStandardMaterial({color:0x6a2ac8,emissive:0xb06aff,emissiveIntensity:.9,roughness:.3});
    ad(p4,gC,sm(0x3a3a44,.9),.14,.12,.14,0,.06,0);p4.add(rn);rn.position.y=.65;ad(rn,gB,rm,.1,.18,.04,0,0,0).rotation.z=.3;ad(rn,gB,sm(0x1a0a30,.5),.012,.1,.012,0,0,.025);
    rn.add(rg);var rrm=new T.MeshBasicMaterial({color:0xc090ff,transparent:true,opacity:.6,depthWrite:false});
    for(var ri=0;ri<5;ri++){var a=ri/5*PI*2;ad(rg,gS,rrm,.018,.018,.018,Math.cos(a)*.18,Math.sin(a)*.04,Math.sin(a)*.18);}
    var rsp=0;anims.push(function(t){if(!inRoom('b_secret'))return;rsp=Math.max(0,rsp-.01);rn.position.y=.65+Math.sin(t*1.5)*.04;rn.rotation.y=t*.8;rg.rotation.y=-t*(1.6+rsp*8);rm.emissiveIntensity=.6+.4*Math.sin(t*2)+rsp;});
    item('b25_rune',9.5,.7,35.5,.6,['אבן רונה 🔮 מרחפת מעל עמוד. סביבה מסתובבות נקודות אור.','האבן מזמזמת. בשפה ישנה היא אומרת "חנוכה".','כשנוגעים בה היא מאיצה, ואז נרגעת. כמו חתול.'],function(){rsp=1;blip(600,1100,.2);});
    F('rune','b_secret');}catch(e){}
  /* חדר הכביסה: דלי עם ברווז גומי צף */
  try{var p5=gp(-8.2,0,35.6,0),dk=new T.Group(),wt;
    ad(p5,gC,sm(0x6a8aa0,.5,.6),.2,.28,.2,0,.14,0);wt=ad(p5,gC,sm(0x3a7ac8,.1,.2,0x0a2040),.17,.01,.17,0,.26,0);
    p5.add(dk);dk.position.set(0,.3,0);ad(dk,gS,sm(0xf8d820,.5),.07,.05,.06,0,.02,0);ad(dk,gS,sm(0xf8d820,.5),.04,.04,.04,.04,.07,0);ad(dk,gK,sm(0xf08020,.5),.015,.03,.015,.08,.07,0).rotation.z=-PI/2;
    var sq=0;anims.push(function(t){if(!inRoom('b_laundry'))return;sq=Math.max(0,sq-.02);dk.position.y=.3+Math.sin(t*2.5)*.012;dk.rotation.z=Math.sin(t*1.8)*.08+sq*Math.sin(t*25)*.15;dk.position.x=Math.sin(t*.9)*.05;});
    item('b25_duck',-8.2,.35,35.6,.6,['ברווזון גומי צהוב 🦆 צף בדלי. "קווייק!" הוא אמר, כמעט.','הברווזון התנדנד ואמר "פּיפּ". הוא מנקה בזמנו הפנוי.','בלי ברווז, אין כביסה. זה כלל ידוע.'],function(){sq=1;blip(1100,1500,.08);blip(900,0,.06);});
    F('duck','b_laundry');}catch(e){}
  }catch(e){console.error('r25_basement',e);}
});
