addWing('r17_basement',function(C){
  /* ריצה 17: מרתף. שני משחקי חדר (50/50 מול הקיים; CASTLE.r17force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['basement_r17_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r17:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r17=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  /* משחק שמתחלף 50/50 עם הקיים; ההתקנה חוזרת אחרי load כי wing_basement עוטף חלק מהחדרים */
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR17&&!C.r17force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR17=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR17?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* יקב: "משקל החביות" - 9 חביות, אחת כבדה, 2 שקילות בלבד */
  variant('b_cellar','barrelscale',function(box,g){
    head(box,'⚖️ משקל החביות','תשע חביות נראות זהות, אחת כבדה יותר. סמנו חביות לצד שמאל או ימין של המאזניים ולחצו "שקלו". יש שתי שקילות בלבד. אחר כך בחרו את הכבדה.');
    var heavy=0,side=[],used=0,MAX=2,info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff;min-height:40px;line-height:1.4',null,box);
    var arrows=['·','◀','▶'],grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;direction:ltr',null,box),bs=[];
    var row=el('div','display:flex;gap:10px;justify-content:center;margin-top:10px',null,box);
    var wb=el('button',BTN+'font-size:15px;padding:4px 14px','⚖️ שקלו',row),mode=el('button',BTN+'font-size:15px;padding:4px 14px','👆 זו הכבדה',row),rb=el('button',BTN+'font-size:15px;padding:4px 14px','🔄 מחדש',row);
    var guess=false;
    function fresh(){heavy=Math.floor(Math.random()*9);side=[0,0,0,0,0,0,0,0,0];used=0;guess=false;draw();info.textContent='שקילות שנותרו: '+MAX;}
    function draw(){bs.forEach(function(b,i){b.textContent='🛢️ '+(guess?'?':arrows[side[i]]);b.style.background=guess?'rgba(224,176,48,.25)':side[i]===1?'rgba(74,138,217,.4)':side[i]===2?'rgba(217,74,74,.4)':'rgba(255,255,255,.1)';});mode.textContent=guess?'↩ חזרה לשקילה':'👆 זו הכבדה';}
    function tap(i){if(g.dead)return;if(guess){if(i===heavy){C.sfx('ok');g.later(function(){g.win('מצאתם את החבית הכבדה ב-'+used+' שקילות.');},250);}else{C.sfx('bad');info.textContent='לא זו. נסו שוב או התחילו מחדש.';}return;}
      side[i]=(side[i]+1)%3;draw();C.sfx('pick');}
    function weigh(){if(g.dead||guess)return;if(used>=MAX){info.textContent='נגמרו השקילות. לחצו "מחדש".';C.sfx('bad');return;}
      var l=0,r=0;for(var i=0;i<9;i++){if(side[i]===1)l+=1+(i===heavy?1:0);if(side[i]===2)r+=1+(i===heavy?1:0);}
      var nl=side.filter(function(s){return s===1;}).length,nr=side.filter(function(s){return s===2;}).length;
      if(!nl||!nr){info.textContent='שימו חביות בשני הצדדים.';C.sfx('bad');return;}
      used++;blip(300,l===r?300:(l>r?200:400),.15);
      info.textContent=(l===r?'המאזניים מאוזנים':l>r?'הצד השמאלי כבד יותר ◀':'הצד הימני כבד יותר ▶')+' | שקילות שנותרו: '+(MAX-used);}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'height:60px;font-size:20px','',grid);bs.push(b);b.onclick=function(){tap(i);};})(i);
    wb.onclick=weigh;mode.onclick=function(){guess=!guess;draw();};rb.onclick=function(){fresh();};
    fresh();
    g.solve=function(){guess=true;draw();bs[heavy].click();};
  });
  /* המעבר הסודי: "פעמוני המעבר" - מסדרים 5 פעמונים מהצליל הנמוך לגבוה */
  variant('b_secret','bells',function(box,g){
    head(box,'🔔 פעמוני המעבר','לחצו על כל פעמון כדי לשמוע את הצליל שלו. אחר כך לחצו עליהם לפי הסדר, מהצליל הנמוך ביותר ועד הגבוה.');
    var freqs=shuf([220,277,330,415,494]),sorted=freqs.slice().sort(function(a,b){return a-b;}),pos=0,mark=false;
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff;min-height:22px',null,box);
    var grid=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box),bs=[];
    var row=el('div','display:flex;gap:10px;justify-content:center;margin-top:10px',null,box);
    var lis=el('button',BTN+'font-size:15px;padding:4px 14px','👂 האזנה',row),ord=el('button',BTN+'font-size:15px;padding:4px 14px','▶ התחלת סידור',row);
    function draw(){info.textContent=mark?'סדרו: '+pos+'/5':'מצב האזנה: לחצו על פעמון לשמוע';}
    function tap(i){if(g.dead)return;blip(freqs[i],0,.4);
      if(!mark){bs[i].style.background='rgba(255,255,255,.25)';g.later(function(){bs[i].style.background='rgba(255,255,255,.1)';},200);return;}
      if(bs[i].dataset.ok)return;
      if(freqs[i]===sorted[pos]){bs[i].dataset.ok=1;bs[i].style.background='rgba(80,180,110,.45)';pos++;C.sfx('pick');draw();if(pos>=5)g.later(function(){g.win('הפעמונים מסודרים, והמעבר נפתח.');},300);}
      else{C.sfx('bad');pos=0;bs.forEach(function(b){delete b.dataset.ok;b.style.background='rgba(255,255,255,.1)';});info.textContent='טעות, מתחילים שוב. האזינו שוב אם צריך.';}}
    for(var i=0;i<5;i++)(function(i){var b=el('button',BTN+'width:56px;height:84px;font-size:28px','🔔',grid);b.setAttribute('aria-label','פעמון '+(i+1));bs.push(b);b.onclick=function(){tap(i);};})(i);
    lis.onclick=function(){mark=false;pos=0;bs.forEach(function(b){delete b.dataset.ok;b.style.background='rgba(255,255,255,.1)';});draw();};
    ord.onclick=function(){mark=true;pos=0;draw();};
    draw();
    g.solve=function(){mark=true;pos=0;bs.forEach(function(b){delete b.dataset.ok;});sorted.forEach(function(f){bs[freqs.indexOf(f)].click();});};
  });

  /* ===== חפצים ===== */
  /* מסדרון: פעמון שולחן על שולחנון קטן */
  try{var a1=gp(3.2,0,18.75,0),bb=new T.Group(),rg=0;
    ad(a1,gB,sm(0x5a3a22,.8),.6,.04,.36,0,.6,0);[[-.25,-.14],[.25,-.14],[-.25,.14],[.25,.14]].forEach(function(p){ad(a1,gB,sm(0x4a2c18,.8),.04,.6,.04,p[0],.3,p[1]);});
    ad(a1,gC,sm(0xc09030,.35,.8),.1,.02,.1,0,.63,0);bb.position.set(0,.65,0);a1.add(bb);
    var dome=ad(bb,gS,sm(0xe0b030,.3,.85),.08,.07,.08,0,.03,0);ad(bb,gS,sm(0xa07020,.4,.8),.014,.014,.014,0,.1,0);
    anims.push(function(t){if(!inRoom('basement_hall'))return;rg=Math.max(0,rg-.015);bb.rotation.z=Math.sin(t*30)*rg*.15;});
    item('b17_deskbell',3.2,.8,18.9,.6,['פעמון שולחן 🔔. "דינג!" נשמע בכל המסדרון.','מישהו השאיר כאן פעמון קבלה. אף אחד לא בא.','חרוט עליו: "לחצו פעם אחת. ברצינות."'],function(){rg=1;blip(1200,1500,.35);});
    F('deskbell','basement_hall');}catch(e){}
  /* חדר הדוודים: מאוורר שולחני מסתובב */
  try{var a2=gp(-3.9,0,25.3,PI/2),hd2=new T.Group(),bl=new T.Group(),boost=0;
    ad(a2,gC,sm(0x2a2a30,.6,.5),.14,.05,.14,0,.025,0);ad(a2,gC,sm(0x2a2a30,.6,.5),.025,.4,.025,0,.2,0);
    hd2.position.set(0,.42,0);a2.add(hd2);ad(hd2,gC,sm(0x3a3a40,.5,.6),.07,.12,.07,0,0,0).rotation.x=PI/2;
    bl.position.set(0,0,.08);hd2.add(bl);for(var k=0;k<3;k++){var bd=ad(bl,gB,sm(0xb0b8c0,.4,.7),.04,.14,.008,0,.08,0);bd.rotation.z=k*2.094;bd.position.set(-Math.sin(k*2.094)*.08,Math.cos(k*2.094)*.08,0);}
    ad(hd2,gB,new T.MeshBasicMaterial({color:0x303030,wireframe:true}),.2,.2,.002,0,0,.11);
    anims.push(function(t){if(!inRoom('b_boiler'))return;boost=Math.max(0,boost-.01);bl.rotation.z=t*(14+boost*20);hd2.rotation.y=Math.sin(t*.6)*.5;});
    item('b17_fan',-3.9,.5,25.3,.6,['מאוורר ישן 🌀. הוא מנפנף את האוויר החם בחדר.','הלהבים מסתובבים חזק יותר. קריר, אבל לא מספיק.','על הבסיס מודבק פתק: "הופעל בחנוכה 1987".'],function(){boost=1;blip(250,300,.2);});
    F('fan','b_boiler');}catch(e){}
  /* חדר הכביסה: קרש גיהוץ עם מגהץ ואדים עולים */
  try{var a3=gp(-12.85,0,35.3,0),st=[],hs=0;
    ad(a3,gB,sm(0x6a7a8a,.8),.34,.03,1.1,0,.8,0);ad(a3,gB,sm(0xd8d0b8,.9),.3,.01,1.0,0,.825,0);
    ad(a3,gB,sm(0x3a3a3a,.6,.5),.03,.8,.03,0,.4,.3);ad(a3,gB,sm(0x3a3a3a,.6,.5),.03,.8,.03,0,.4,-.3);ad(a3,gB,sm(0x3a3a3a,.6,.5),.3,.02,.03,0,.05,.3);ad(a3,gB,sm(0x3a3a3a,.6,.5),.3,.02,.03,0,.05,-.3);
    var iron=new T.Group();iron.position.set(0,.85,.15);a3.add(iron);ad(iron,gB,sm(0xc8ccd0,.3,.8),.12,.05,.2,0,.02,0);ad(iron,gB,sm(0x202020,.6),.05,.04,.1,0,.07,-.02);
    var sm2=new T.MeshBasicMaterial({color:0xe8f0f8,transparent:true,opacity:.35,depthWrite:false});
    for(var q=0;q<3;q++){var pf=ad(iron,gS,sm2,.04,.04,.04,0,.1,.08);pf.userData.p=q/3;st.push(pf);}
    anims.push(function(t){if(!inRoom('b_laundry'))return;hs=Math.max(0,hs-.01);for(var i=0;i<3;i++){var u=(t*(.4+hs*.6)+st[i].userData.p)%1;st[i].position.set(Math.sin(t*2+i)*.02,.1+u*.5,.08);st[i].scale.setScalar(.03+u*.06);st[i].material.opacity=.35*(1-u);}});
    item('b17_iron',-12.85,.95,35.3,.7,['מגהץ על קרש גיהוץ 🔥. אדים עולים ממנו עדיין.','מישהו עזב את המגהץ דולק. מסוכן!','הקרש חם. כדאי לא לגעת.'],function(){hs=1;blip(300,500,.2);});
    F('iron','b_laundry');}catch(e){}
  /* כספת: גביע זהב עם נצנוץ מסתובב */
  try{var a4=gp(3.4,0,36.9,0),sp2=new T.Group(),gl=new T.MeshBasicMaterial({color:0xfff6c0}),sparks=[],shine=0;
    ad(a4,gB,sm(0x4a2c18,.8),.5,.5,.5,0,.25,0);ad(a4,gC,sm(0xe0b030,.25,.9),.12,.02,.12,0,.52,0);ad(a4,gC,sm(0xe0b030,.25,.9),.03,.12,.03,0,.59,0);
    ad(a4,gC,sm(0xf0c040,.2,.9),.12,.02,.07,0,.78,0);ad(a4,gC,sm(0xe0b030,.25,.9),.1,.14,.06,0,.71,0);
    var ha=ad(a4,gC,sm(0xe0b030,.3,.9),.005,.04,.005,.1,.72,0);ha.rotation.z=.4;
    sp2.position.set(0,.8,0);a4.add(sp2);for(var q=0;q<3;q++){var s=ad(sp2,gS,gl,.012,.012,.012,Math.cos(q*2.094)*.14,Math.sin(q*2.094)*.05,Math.sin(q*2.094)*.14);sparks.push(s);}
    anims.push(function(t){if(!inRoom('b_vault'))return;shine=Math.max(0,shine-.01);sp2.rotation.y=t*(1.2+shine*4);for(var i=0;i<3;i++)sparks[i].scale.setScalar(.012*(.5+.5*Math.abs(Math.sin(t*3+i*2))*(1+shine)));});
    item('b17_trophy',3.4,.9,36.9,.6,['גביע זהב על בסיס עץ 🏆. הוא מנצנץ מכל כיוון.','חרוט עליו: "לאלוף הסופגניות, חנוכה תשפ"ו".','הגביע כבד מדי להרים. אולי הוא מזהב אמיתי.'],function(){shine=1;blip(800,1200,.2);});
    F('trophy','b_vault');}catch(e){}
  }catch(e){console.error('r17_basement',e);}
});
