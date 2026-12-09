addWing('r28_basement',function(C){
  /* ריצה 26: מרתף. שני משחקי חדר חדשים (50/50 עם הקיים; CASTLE.r28force=true כופה) וחמישה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r28_'+k]=room;C.feats.push('r28:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r28=1;scene.add(g);return g;}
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
      if(old&&!C.r28force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR24?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מחסן: "זיכרון הסביבונים" - צופים ברצף אותיות וחוזרים עליו; שלושה סיבובים */
  variant('b_storage','dreidelmem',function(box,g){
    head(box,'🪀 זיכרון הסביבונים','הסביבון מראה רצף אותיות. חזרו עליו בדיוק באותו הסדר. שלושה סיבובים, והרצף מתארך.');
    var L=['נ','ג','ה','ש'],rnd=0,seq=[],pos=0,ready=false;
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var show=el('div','text-align:center;font-size:44px;height:60px;line-height:60px;color:#ffd36a',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin-top:8px',null,box),bs=[];
    function play(i){if(i>=seq.length){show.textContent='?';ready=true;pos=0;info.textContent='עכשיו אתם. סיבוב '+(rnd+1)+' מתוך 3';return;}
      show.textContent=L[seq[i]];blip(300+seq[i]*120,0,.2);g.later(function(){show.textContent='·';g.later(function(){play(i+1);},200);},650);}
    function start(){seq=[];for(var i=0;i<3+rnd;i++)seq.push(Math.floor(Math.random()*4));ready=false;info.textContent='שימו לב...';g.later(function(){play(0);},600);}
    function tap(i){if(g.dead||!ready)return;C.sfx('pick');blip(300+i*120,0,.12);
      if(i===seq[pos]){pos++;if(pos>=seq.length){ready=false;rnd++;if(rnd>=3){show.textContent='✔';g.later(function(){g.win('הסביבונים נזכרו ברצף.');},350);}else{info.textContent='נכון!';g.later(start,700);}}}
      else{C.sfx('bad');ready=false;info.textContent='טעות. הרצף יוצג שוב.';g.later(function(){play(0);},900);}}
    L.forEach(function(l,i){var b=el('button',BTN+'width:64px;height:64px;font-size:28px',l,row);bs.push(b);b.onclick=function(){tap(i);};});
    start();
    g.solve=function(){var n=0;while(!g.dead&&n++<3){ready=true;pos=0;var s=seq.slice();for(var k=0;k<s.length&&!g.dead;k++){ready=true;bs[s[k]].click();}}};
  });
  /* מעבר סודי: "ארנק החנוכה" - בוחרים מטבעות שמסתכמים בדיוק בסכום היעד */
  variant('b_secret','coinpurse',function(box,g){
    head(box,'🪙 ארנק החנוכה','לחצו על מטבעות כדי לאסוף אותם לארנק. הסכום צריך להיות בדיוק הסכום המבוקש. לחצו שוב כדי להחזיר.');
    var vals=[1,2,3,5,7,10,15,20],pick=[],tgt=0;
    var cs=vals.slice().sort(function(){return Math.random()-.5;}).slice(0,6),on=cs.map(function(){return false;});
    var n=2+Math.floor(Math.random()*2),idx=cs.map(function(v,i){return i;}).sort(function(){return Math.random()-.5;}).slice(0,n);
    idx.forEach(function(i){tgt+=cs[i];});
    var info=el('div','text-align:center;font-size:18px;color:#ffd36a;margin:4px 0','סכום מבוקש: '+tgt+' 🪙',box);
    var sum=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;direction:ltr',null,box),bs=[];
    function cur(){var s=0;on.forEach(function(o,i){if(o)s+=cs[i];});return s;}
    function ref(){var s=cur();sum.textContent='בארנק עכשיו: '+s;bs.forEach(function(b,i){b.style.background=on[i]?'rgba(255,211,106,.55)':'rgba(255,255,255,.1)';});}
    cs.forEach(function(v,i){var b=el('button',BTN+'width:64px;height:64px;font-size:20px','🪙'+v,row);bs.push(b);b.onclick=function(){if(g.dead)return;on[i]=!on[i];C.sfx('pick');blip(600+v*20,0,.08);ref();if(cur()===tgt)g.later(function(){g.win('הארנק מלא בסכום המדויק.');},350);};});
    ref();
    g.solve=function(){on=on.map(function(){return false;});idx.forEach(function(i){bs[i].click();});};
  });

  /* ===== חפצים ===== */
  /* יקב: ארגז תפוחים עם תפוח מתגלגל */
  try{var q1=gp(-12.7,0,28.6,.3),ap=new T.Group(),av=0;
    ad(q1,gB,sm(0x8a6a3a,.9),.5,.22,.38,0,.11,0);ad(q1,gB,sm(0x6a4a24,.9),.52,.03,.4,0,.23,0);
    for(var i=0;i<5;i++)ad(q1,gS,sm(i%2?0xc83020:0x6aa030,.5),.07,.07,.07,-.15+i*.075,.28,(i%2)*.06-.03);
    q1.add(ap);ap.position.set(.4,.07,.2);ad(ap,gS,sm(0xd02818,.4),.07,.07,.07,0,0,0);ad(ap,gC,sm(0x4a3010,.8),.006,.03,.006,0,.07,0);
    anims.push(function(t){if(!inRoom('b_cellar'))return;av=Math.max(0,av-.012);ap.position.x=.4-av*.5*(1-av*.4);ap.rotation.z=av*5;});
    item('b28_apples',-12.7,.3,28.6,.7,['ארגז תפוחים 🍎. הירוקים בשביל הפאי, האדומים בשביל הסופגניות. לא ברור למה.','תפוח התגלגל מהארגז ועצר ליד הרגל. הוא רוצה להישאר בחוץ.','ריח תפוחים ביקב. אפילו החביות מרגישות בבית.'],function(){av=1;blip(500,350,.1);});
    F('apples','b_cellar');}catch(e){}
  /* חדר הדוודים: גלגלי שיניים מסתובבים על עמוד */
  try{var q2=gp(-4.1,0,28.3,PI/2),g1=new T.Group(),g2=new T.Group(),gs=0;
    ad(q2,gB,sm(0x4a4a50,.6,.5),.34,.9,.1,0,.45,0);
    function gear(gr,r,n,col){ad(gr,gC,sm(col,.35,.8),r,.04,r,0,0,0).rotation.x=PI/2;for(var i=0;i<n;i++){var a=i/n*PI*2;ad(gr,gB,sm(col,.35,.8),.035,.05,.04,Math.cos(a)*r*1.1,Math.sin(a)*r*1.1,0).rotation.z=a;}}
    g1.position.set(-.07,.62,.08);gear(g1,.1,8,0xc8a040);q2.add(g1);g2.position.set(.08,.48,.08);gear(g2,.07,6,0x9a9aa8);q2.add(g2);
    anims.push(function(t){if(!inRoom('b_boiler'))return;gs=Math.max(0,gs-.01);var sp=1+gs*6;g1.rotation.z=t*.8*sp;g2.rotation.z=-t*.8*sp*1.43+.3;});
    item('b28_gears',-4.1,.55,28.3,.7,['גלגלי שיניים ⚙️. הגדול מסובב את הקטן, והקטן מתלונן שהוא מסתובב מהר מדי.','שני גלגלים נוגעים זה בזה. ככה נולד מנגנון.','המנגנון הזה לא מחבר שום דבר. הוא פשוט שמח להסתובב.'],function(){gs=1;blip(180,260,.1);});
    F('gears','b_boiler');}catch(e){}
  /* כספת: מפתח זהב מרחף מעל כרית */
  try{var q3=gp(-3.9,0,36.9,0),ky=new T.Group();
    ad(q3,gC,sm(0x5a2a2a,.8),.16,.3,.16,0,.15,0);ad(q3,gC,sm(0x7a1a1a,.7),.15,.03,.15,0,.31,0);q3.add(ky);ky.position.y=.6;
    ad(ky,gC,sm(0xe0b030,.25,.9),.04,.012,.04,0,.08,0).rotation.x=PI/2;ad(ky,gB,sm(0xe0b030,.25,.9),.012,.16,.012,0,-.02,0);ad(ky,gB,sm(0xe0b030,.25,.9),.04,.02,.012,.02,-.08,0);ad(ky,gB,sm(0xe0b030,.25,.9),.03,.02,.012,.015,-.04,0);
    var kg=0;anims.push(function(t){if(!inRoom('b_vault'))return;kg=Math.max(0,kg-.01);ky.position.y=.6+Math.sin(t*1.7)*.04;ky.rotation.y=t*(.9+kg*6);});
    item('b28_key',-3.9,.6,36.9,.7,['מפתח זהב 🗝️ מרחף מעל כרית. הוא לא פותח כלום, אבל נראה חשוב.','המפתח מסתובב לאט. כל סיבוב נוצץ אחרת.','"אל תיקחו אותי", אומר המפתח. "אני רק לתצוגה".'],function(){kg=1;blip(1200,1800,.15);});
    F('key','b_vault');}catch(e){}
  /* מסדרון: פנס קיר עם גחליליות מסתובבות */
  try{var q4=gp(3.0,0,19.0,0),ff=[],fm=new T.MeshBasicMaterial({color:0xd8ff60,transparent:true,opacity:.9,depthWrite:false});
    ad(q4,gC,sm(0x3a3a3a,.5,.5),.1,.03,.1,0,.02,0);ad(q4,gC,sm(0x3a3a3a,.5,.5),.012,.9,.012,0,.45,0);ad(q4,gB,sm(0x2a2a2e,.5,.6),.2,.03,.2,0,.92,0);ad(q4,gB,sm(0x9ad0e8,.1),.17,.25,.17,0,1.06,0).material=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.2,depthWrite:false});
    ad(q4,gB,sm(0x2a2a2e,.5,.6),.22,.03,.22,0,1.2,0);
    for(var i=0;i<4;i++)ff.push(ad(q4,gS,fm,.014,.014,.014,0,1.05,0));
    var fg=0;anims.push(function(t){if(!inRoom('basement_hall'))return;fg=Math.max(0,fg-.01);for(var i=0;i<4;i++){var a=t*(1+i*.3+fg*3)+i*1.6;ff[i].position.set(Math.cos(a)*.06,1.06+Math.sin(t*1.3+i)*.08,Math.sin(a)*.06);}fm.opacity=.6+.4*Math.sin(t*5);});
    item('b28_fireflies',3.0,1.05,19.0,.7,['פנס עם גחליליות ✨. הן קיבלו חופשה מהקיץ.','הגחליליות רצות במעגל. כל אחת מדליקה נר משלה.','האור מהבהב כמו נר שמש. החשכה בקטקומבות מנצחת, אבל לא היום.'],function(){fg=1;blip(1400,1000,.12);});
    F('fireflies','basement_hall');}catch(e){}
  /* מעבר סודי: ספינה בבקבוק על מעמד */
  try{var q5=gp(12.9,0,36.9,PI),sh=new T.Group();
    ad(q5,gB,sm(0x4a3220,.8),.5,.5,.3,0,.25,0);ad(q5,gC,sm(0x9ad0e8,.1),.1,.3,.1,0,.65,0).rotation.z=PI/2;
    q5.children[q5.children.length-1].material=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.25,depthWrite:false});
    ad(q5,gC,sm(0xc8a060,.8),.03,.04,.03,.17,.65,0).rotation.z=PI/2;
    q5.add(sh);sh.position.set(-.02,.64,0);ad(sh,gB,sm(0x6a3a1a,.8),.14,.03,.04,0,-.02,0);ad(sh,gB,sm(0x5a3a1a,.8),.006,.12,.006,0,.05,0);ad(sh,gB,sm(0xf0e6c8,.9),.07,.08,.004,.01,.06,0);
    var sw=0;anims.push(function(t){if(!inRoom('b_secret'))return;sw=Math.max(0,sw-.01);sh.rotation.z=Math.sin(t*1.5)*(.05+sw*.2);sh.rotation.x=Math.sin(t*1.1)*.04;});
    item('b28_ship',12.9,.65,36.9,.7,['ספינה בבקבוק ⛵. איך היא נכנסה? בקצרה: בסבלנות.','הספינה מתנדנדת על גלים שאינם קיימים.','"אל תנערו", כתוב על התווית. מישהו כבר ניער.'],function(){sw=2;blip(400,550,.15);});
    F('ship','b_secret');}catch(e){}
  }catch(e){console.error('r28_basement',e);}
});
