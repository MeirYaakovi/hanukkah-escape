addWing('r39_basement',function(C){
  /* ריצה 39: מרתף. שני משחקים חדשים (50/50; CASTLE.r39force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r39_'+k]=room;C.feats.push('r39:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r39=1;scene.add(g);return g;}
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
      if(old&&!C.r39force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR39=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* דוודים: "חצי הקיטור" - 9 חיצים; מסובבים כל חץ כך שהקיטור זורם לפי המספרים אל המרכז */
  variant('b_boiler','steamflow',function(box,g){
    head(box,'♨️ זרימת הקיטור','לחצו על חץ כדי לסובב אותו. כל חץ צריך להצביע אל המשבצת עם המספר הבא, עד המרכז.');
    var AR=['⬆️','➡️','⬇️','⬅️'],DX=[0,1,0,-1],DY=[-1,0,1,0];
    var path=[[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2],[0,1],[1,1]];
    var want={},num={};for(var i=0;i<9;i++){num[path[i][1]*3+path[i][0]]=i+1;}
    for(i=0;i<8;i++){var dx=path[i+1][0]-path[i][0],dy=path[i+1][1]-path[i][1];for(var d=0;d<4;d++)if(DX[d]===dx&&DY[d]===dy)want[path[i][1]*3+path[i][0]]=d;}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:6px;justify-content:center;margin:8px 0',null,box);
    var dir=[],bt=[];
    function ref(){for(var c=0;c<9;c++){if(c===4){bt[c].textContent='🔥 '+num[c];continue;}bt[c].textContent=AR[dir[c]]+' '+num[c];}}
    function fresh(){for(var c=0;c<9;c++)if(c!==4)dir[c]=(want[c]+1+Math.floor(Math.random()*3))%4;info.textContent='';ref();}
    function done(){for(var c=0;c<9;c++)if(c!==4&&dir[c]!==want[c])return false;return true;}
    for(var c=0;c<9;c++){(function(c){var b=el('button',BTN+'width:76px;height:76px;font-size:22px',null,grid);bt.push(b);
      if(c===4){b.disabled=true;return;}
      b.onclick=function(){if(g.dead)return;C.sfx('pick');dir[c]=(dir[c]+1)%4;ref();blip(300+dir[c]*80,0,.06);
        if(done()){info.textContent='הקיטור זורם למרכז!';g.later(function(){g.win('הקיטור זרם.');},400);}};})(c);}
    fresh();
    g.solve=function(){for(var c=0;c<9;c++){if(c===4)continue;while(dir[c]!==want[c])bt[c].click();}};
  });
  /* סודי: "המטבע הכבד" - 9 מטבעות, אחד כבד יותר, שתי שקילות על מאזניים */
  variant('b_secret','heavycoin',function(box,g){
    head(box,'🪙 המטבע הכבד','תשעה מטבעות, אחד מהם כבד יותר. יש לכם רק שתי שקילות. סמנו מטבעות לצד שמאל או ימין ולחצו "שקלו", ואז בחרו את הכבד.');
    var heavy,used,side,info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,92px);gap:6px;justify-content:center',null,box),bt=[];
    var res=el('div','text-align:center;font-size:20px;min-height:30px;margin:6px 0;color:#ffe9b0','',box);
    var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap',null,box);
    var wb=el('button',BTN+'width:110px;height:48px;font-size:16px','⚖️ שקלו',row),mode=el('button',BTN+'width:150px;height:48px;font-size:15px','מצב: סימון',row);
    var pick=false,SD=['','⬅️ שמאל','ימין ➡️'];
    function ref(){for(var i=0;i<9;i++)bt[i].textContent='🪙'+(i+1)+(pick?'':(side[i]?'\n'+SD[side[i]]:''));wb.textContent='⚖️ שקלו ('+(2-used)+')';mode.textContent=pick?'מצב: בחירה':'מצב: סימון';}
    function fresh(){heavy=Math.floor(Math.random()*9);used=0;side=[];for(var i=0;i<9;i++)side[i]=0;pick=false;res.textContent='';info.textContent='שתי שקילות בלבד.';ref();}
    for(var i=0;i<9;i++){(function(i){var b=el('button',BTN+'width:92px;height:62px;font-size:15px;white-space:pre-line',null,grid);bt.push(b);
      b.onclick=function(){if(g.dead)return;C.sfx('pick');
        if(pick){if(i===heavy){info.textContent='זה המטבע הכבד!';blip(600,900,.15);g.later(function(){g.win('המטבע נמצא.');},400);}else{info.textContent='לא הכבד. המטבעות עורבבו, נסו שוב.';C.sfx('bad');blip(180,140,.15);g.later(fresh,900);}return;}
        side[i]=(side[i]+1)%3;ref();};})(i);}
    mode.onclick=function(){if(g.dead)return;C.sfx('pick');pick=!pick;ref();};
    wb.onclick=function(){if(g.dead)return;if(used>=2){info.textContent='נגמרו השקילות. עברו לבחירה.';C.sfx('bad');return;}
      var l=0,r=0;for(var i=0;i<9;i++){if(side[i]===1&&i===heavy)l=1;if(side[i]===2&&i===heavy)r=1;}
      var nl=side.filter(function(v){return v===1;}).length,nr=side.filter(function(v){return v===2;}).length;
      if(nl!==nr||nl===0){info.textContent='שני הצדדים צריכים מספר שווה של מטבעות.';C.sfx('bad');return;}
      used++;C.sfx('pick');res.textContent=(l?'⬅️ שמאל כבד יותר':r?'ימין כבד יותר ➡️':'⚖️ שווה');for(i=0;i<9;i++)side[i]=0;ref();blip(400,l||r?300:400,.1);if(used>=2)info.textContent='נגמרו השקילות. עברו לבחירה.';};
    fresh();
    g.solve=function(){fresh();function w(L,R){for(var i=0;i<9;i++)side[i]=0;L.forEach(function(k){side[k]=1;});R.forEach(function(k){side[k]=2;});wb.click();return res.textContent;}
      var o=w([0,1,2],[3,4,5]),b0=o.indexOf('שמאל')>=0?0:o.indexOf('ימין')>=0?3:6;
      var o2=w([b0],[b0+1]),h=o2.indexOf('שמאל')>=0?b0:o2.indexOf('ימין')>=0?b0+1:b0+2;
      mode.click();bt[h].click();};
  });

  /* ===== חפצים ===== */
  /* כביסה: סל עם גרב מתנופפת */
  try{var q1=gp(-12.7,0,35.4,PI*.2),sk;
    ad(q1,gC,sm(0x8a6a3a,.9),.22,.26,.22,0,.13,0);ad(q1,gC,sm(0x3a2a18,.9),.19,.02,.19,0,.27,0);
    ad(q1,gB,sm(0xe8e0d0,.9),.16,.1,.1,.03,.31,0);sk=ad(q1,gB,sm(0xc03030,.9),.05,.2,.05,-.08,.38,0);sk.rotation.z=.4;
    anims.push(function(t){if(!inRoom('b_laundry'))return;sk.rotation.z=.4+Math.sin(t*3)*.25;});
    item('b39_basket',-12.7,.3,35.4,.7,['סל כביסה 🧺 ובו גרב שמנסה לברוח. יש לה רק אחת, אז היא לא רחוקה.','הגרב התנופפה. היא מחפשת את הזוג שלה כבר שנה.','בסל גם חולצת חג וגרב אחת. התנדבו למצוא את הצמד.'],function(){blip(500,650,.08);});
    F('basket','b_laundry');}catch(e){}
  /* מחסן: בלון צף קשור לארגז */
  try{var q2=gp(12.6,0,23.2,0),bn,sg;
    ad(q2,gB,sm(0x8a5a2a,.9),.4,.3,.4,0,.15,0);
    bn=new T.Group();q2.add(bn);bn.position.set(0,.8,0);
    ad(bn,gS,sm(0xd03a5a,.3,.1),.2,.25,.2,0,.45,0);ad(bn,gK,sm(0xd03a5a,.3),.04,.06,.04,0,.17,0).rotation.x=PI;
    sg=ad(q2,gC,sm(0xeeeeee,.9),.004,.6,.004,0,.6,0);
    anims.push(function(t){if(!inRoom('b_storage'))return;bn.position.y=.78+Math.sin(t*1.3)*.07;bn.position.x=Math.sin(t*.8)*.05;sg.scale.y=.28+Math.sin(t*1.3)*.035;sg.position.y=.3+sg.scale.y;});
    item('b39_balloon',12.6,.9,23.2,.7,['בלון חנוכה 🎈 קשור לארגז. מישהו חגג כאן מסיבה ושכח אותה.','הבלון מתנדנד. הוא מאמין שיום אחד יצא דרך הארובה.','פוף! לא התפוצץ. הוא איש קשוח.'],function(){blip(700,900,.08);});
    F('balloon','b_storage');}catch(e){}
  /* סודי: עש מסתובב סביב מנורה */
  try{var q3=gp(6.2,0,31.1,0),ms,ml,mw1,mw2;
    ad(q3,gC,sm(0x3a3a3a,.6,.4),.06,.5,.06,0,.25,0);ad(q3,gS,new T.MeshBasicMaterial({color:0xffd070}),.09,.1,.09,0,.58,0);
    ms=new T.Group();q3.add(ms);ad(ms,gS,sm(0x5a4a3a,.9),.015,.015,.03,0,0,0);
    mw1=ad(ms,gB,sm(0x8a7a60,.9),.05,.003,.035,-.03,0,0);mw2=ad(ms,gB,sm(0x8a7a60,.9),.05,.003,.035,.03,0,0);
    anims.push(function(t){if(!inRoom('b_secret'))return;var a=t*2.2;ms.position.set(Math.cos(a)*.2,.58+Math.sin(t*3)*.08,Math.sin(a)*.2);ms.rotation.y=-a;var f=Math.sin(t*40)*.6;mw1.rotation.z=f;mw2.rotation.z=-f;});
    item('b39_moth',6.2,.6,31.1,.7,['עש 🦋 מסתובב סביב המנורה. הוא בטוח שהיא ירח קטן.','העש נפל מעט ואז חזר. הוא מתמיד.','שאלו אותו למה הוא אוהב אור. הוא ענה: "גם אתם".'],function(){blip(1000,1200,.05);});
    F('moth','b_secret');}catch(e){}
  /* מסדרון: שעון קיר עם מחוג שניות */
  try{var q4=gp(-7,0,18.35,0),hs,hm;
    ad(q4,gC,sm(0x5a3a1a,.7),.2,.03,.2,0,1.9,0).rotation.x=PI/2;ad(q4,gC,sm(0xf0e8d0,.8),.17,.035,.17,0,1.9,.005).rotation.x=PI/2;
    hm=ad(q4,gB,sm(0x222222,.6),.012,.1,.01,0,1.9,.03);hm.position.y=1.95;
    hs=new T.Group();hs.position.set(0,1.9,.035);q4.add(hs);ad(hs,gB,sm(0xb02020,.5),.006,.07,.006,0,.035,0);
    anims.push(function(t){if(!inRoom('basement_hall'))return;hs.rotation.z=-Math.floor(t)*PI/30;});
    item('b39_clock',-7,1.9,18.5,.7,['שעון קיר ⏰ שמתקתק בלי להתעייף. הוא מראה שעה כמעט נכונה.','טיק טק. זה השעון היחיד במרתף שלא מאחר.','מחוג השניות רץ. הוא מקווה להגיע לנרות לפני כולם.'],function(){blip(900,0,.04);});
    F('clock','basement_hall');}catch(e){}
  }catch(e){console.error('r39_basement',e);}
});
