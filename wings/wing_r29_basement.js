addWing('r29_basement',function(C){
  /* ריצה 29: מרתף. שני משחקי חדר חדשים (50/50 עם הקיים; CASTLE.r29force=true כופה) וחמישה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r29_'+k]=room;C.feats.push('r29:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r29=1;scene.add(g);return g;}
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
      if(old&&!C.r29force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR29=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR29?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מחסן: "נרות הניצחון" - ניים. לוקחים 1-3 נרות מהשורה, מי שלוקח את האחרון מנצח. המחשב משחק חכם */
  variant('b_storage','nimcandles',function(box,g){
    head(box,'🕯️ נרות הניצחון','בשורה יש נרות. בכל תור לוקחים 1, 2 או 3 נרות. מי שלוקח את הנר האחרון מנצח. אתם פותחים.');
    var starts=[13,17,21],n=starts[Math.floor(Math.random()*3)],n0=n;
    var row=el('div','text-align:center;font-size:22px;margin:8px 0;direction:ltr;min-height:60px;line-height:1.3;word-break:break-all',null,box);
    var info=el('div','text-align:center;font-size:16px;margin:4px 0;color:#bfe3ff;min-height:22px',null,box);
    var ctl=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin-top:6px',null,box),bs=[];
    function draw(){var s='';for(var i=0;i<n;i++)s+='🕯️';row.textContent=s||'—';bs.forEach(function(b,i){b.style.opacity=(i+1<=n)?1:.35;});}
    function take(k){if(g.dead||k>n)return;C.sfx('pick');blip(300+k*80,0,.06);n-=k;
      if(n===0){draw();info.textContent='לקחתם את הנר האחרון!';g.later(function(){g.win('הנר האחרון הוא שלכם. ניצחתם את החושך.');},350);return;}
      var m=n%4||1+Math.floor(Math.random()*Math.min(3,n));if(m>n)m=n;n-=m;
      if(n===0){draw();C.sfx('bad');info.textContent='החושך לקח את הנר האחרון. מתחילים מחדש.';g.later(function(){n=n0;info.textContent='';draw();},900);return;}
      info.textContent='החושך לקח '+m+'. נשארו '+n+'.';draw();}
    for(var k=1;k<=3;k++)(function(k){var b=el('button',BTN+'width:70px;height:54px;font-size:20px','לקחת '+k,ctl);bs.push(b);b.onclick=function(){take(k);};})(k);
    draw();
    g.solve=function(){var z=0;while(!g.dead&&z++<30){var k=n%4||1;if(k>n)k=n;if(n<=0){break;}bs[k-1].click();}};
  });
  /* מעבר סודי: "אבני הזיכרון" - סיימון עם ארבע אבנים זוהרות, שלושה סבבים באורך 3,4,5 */
  variant('b_secret','gemsimon',function(box,g){
    head(box,'💎 אבני הזיכרון','האבנים מהבהבות בסדר מסוים. חזרו על הסדר בדיוק. שלושה סבבים, כל פעם ארוך יותר.');
    var cols=['#e03a3a','#3ac85a','#3a7ae0','#e0c63a'],lens=[3,4,5],rd=0,seq=[],idx=0,showing=true,gap=false;
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff;min-height:22px',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:8px 0',null,box),bs=[];
    function lit(i,on){bs[i].style.opacity=on?1:.4;bs[i].style.boxShadow=on?'0 0 18px '+cols[i]:'none';}
    function play(){gap=false;showing=true;idx=0;info.textContent='צפו...';seq=[];for(var i=0;i<lens[rd];i++)seq.push(Math.floor(Math.random()*4));
      seq.forEach(function(v,i){g.later(function(){lit(v,1);blip(350+v*120,0,.15);},700+i*650);g.later(function(){lit(v,0);},1100+i*650);});
      g.later(function(){showing=false;info.textContent='עכשיו אתם ('+lens[rd]+' אבנים)';},700+seq.length*650);}
    function press(i){if(g.dead||gap||(showing&&!g.force))return;lit(i,1);g.later(function(){lit(i,0);},180);blip(350+i*120,0,.1);
      if(i!==seq[idx]){C.sfx('bad');info.textContent='טעות. הסבב מתחיל מחדש.';play();return;}
      idx++;if(idx>=seq.length){gap=true;rd++;if(rd>=3){g.later(function(){g.win('כל האבנים זהרו בסדר הנכון.');},300);return;}C.sfx('ok');info.textContent='יפה! סבב '+(rd+1)+'/3';g.later(play,700);}}
    for(var i=0;i<4;i++)(function(i){var b=el('button','width:62px;height:62px;border-radius:14px;border:2px solid rgba(255,255,255,.4);cursor:pointer;touch-action:manipulation;background:'+cols[i],null,row);b.style.opacity=.4;bs.push(b);b.onclick=function(){press(i);};})(i);
    play();
    g.solve=function(){g.force=true;function step(){if(g.dead)return;if(!gap){showing=false;seq.slice().forEach(function(v){bs[v].click();});}g.later(step,900);}step();};
  });

  /* ===== חפצים ===== */
  /* מסדרון: גרמופון עם תקליט מסתובב */
  try{var p1=gp(-5.0,0,20.85,PI),rec=new T.Group();
    ad(p1,gB,sm(0x5a3418,.8),.4,.5,.34,0,.25,0);ad(p1,gB,sm(0x2a1a0c,.8),.42,.03,.36,0,.52,0);
    p1.add(rec);rec.position.set(0,.56,0);ad(rec,gC,sm(0x101014,.3,.3),.15,.012,.15,0,0,0);ad(rec,gC,sm(0xc02828,.6),.04,.014,.04,0,0,0);
    ad(p1,gC,sm(0x7a5028,.8),.012,.2,.012,.12,.64,-.1);
    var hn=ad(p1,gK,sm(0xd8a830,.3,.8),.14,.3,.14,.0,.78,-.1);hn.rotation.x=-.9;
    var gr=0;anims.push(function(t){if(!inRoom('basement_hall'))return;gr=Math.max(0,gr-.01);rec.rotation.y=-t*(1.5+gr*5);hn.scale.x=.14+Math.sin(t*6)*.01*(.4+gr);});
    item('b29_gramophone',-5.0,.6,20.85,.7,['גרמופון 🎶. התקליט מסתובב ושר "מעוז צור" בקול חרישי.','התקליט נתקע על "ימי חנוכה, ימי חנוכה". שוב ושוב.','על התווית: "הקלטה חיה, מרתף הקטקומבות, 1932".'],function(){gr=1;blip(500,700,.12);blip(600,0,.1);});
    F('gramophone','basement_hall');}catch(e){}
  /* יקב: שעון חול גדול עם חול זורם */
  try{var p2=gp(-7.0,0,28.9,PI),snd,top;
    ad(p2,gB,sm(0x4a3220,.8),.3,.55,.3,0,.275,0);ad(p2,gB,sm(0x3a2410,.8),.3,.03,.3,0,.57,0);ad(p2,gB,sm(0x3a2410,.8),.3,.03,.3,0,1.07,0);
    ad(p2,gC,sm(0xbfe8ff,.1,.1),.12,.22,.12,0,.7,0).material=new T.MeshStandardMaterial({color:0xbfe8ff,transparent:true,opacity:.35,roughness:.1});
    ad(p2,gC,p2.children[p2.children.length-1].material,.12,.22,.12,0,.94,0);
    top=ad(p2,gK,sm(0xe0b860,.9),.09,.16,.09,0,.96,0);top.rotation.x=PI;snd=ad(p2,gC,sm(0xe0b860,.9),.015,.3,.015,0,.82,0);ad(p2,gK,sm(0xe0b860,.9),.1,.1,.1,0,.65,0);
    var ht=0;anims.push(function(t){if(!inRoom('b_cellar'))return;ht=Math.max(0,ht-.015);snd.scale.y=.3*(.7+.3*Math.sin(t*9));top.scale.y=.16*(.7+.3*Math.sin(t*.3));p2.rotation.z=ht*Math.sin(ht*PI*4)*.2;});
    item('b29_hourglass',-7.0,.8,28.9,.7,['שעון חול ⏳ עצום. החול יורד וחוזר. אף אחד לא יודע כמה זמן עבר.','החול נגמר, ושוב התחיל. הזמן במרתף עובד אחרת.','"בזמן שהיין מתיישן, גם אתם." חרוט על הבסיס.'],function(){ht=1;blip(800,500,.15);});
    F('hourglass','b_cellar');}catch(e){}
  /* חדר הדוודים: מפוח אש עם גחלים */
  try{var p3=gp(-3.8,0,22.5,0),bl=new T.Group(),em,bp=0;
    ad(p3,gB,sm(0x3a3a42,.5,.6),.4,.3,.3,0,.15,0);em=new T.MeshStandardMaterial({color:0xff6a20,emissive:0xff4a10,emissiveIntensity:1,roughness:.6});ad(p3,gB,em,.3,.04,.2,0,.32,0);
    p3.add(bl);bl.position.set(0,.45,.28);ad(bl,gB,sm(0x6a3a1c,.9),.24,.03,.34,0,.06,0);ad(bl,gB,sm(0x6a3a1c,.9),.24,.03,.34,0,-.06,0);ad(bl,gB,sm(0x2a1a10,.9),.22,.1,.3,0,0,0);
    ad(bl,gK,sm(0x2a2a30,.4,.7),.04,.2,.04,0,-.02,-.3).rotation.x=-PI/2;
    anims.push(function(t){if(!inRoom('b_boiler'))return;bp=Math.max(0,bp-.01);var s=Math.sin(t*(2+bp*4)),k=.5+.5*s;bl.children[0].rotation.x=-.18*k;bl.scale.y=1-.25*k;em.emissiveIntensity=.6+.8*k+bp;});
    item('b29_bellows',-3.8,.5,22.5,.7,['מפוח נפח 🔥. כל נשיפה מלהיבה את הגחלים.','"פווווף!" הגחלים האדימו. פעם היו כאן מכשפים שעבדו על זה.','המפוח נושף לבד. אולי הדוד עצבני.'],function(){bp=1;blip(180,260,.2);});
    F('bellows','b_boiler');}catch(e){}
  /* כספת: תיבת אוצר שמכסה שלה נפתח בקצב ומרצד זהב */
  try{var p4=gp(-0.6,0,36.9,PI),lid=new T.Group(),gl,tc=0;
    ad(p4,gB,sm(0x6a3a1c,.8),.5,.28,.34,0,.14,0);ad(p4,gB,sm(0xd8a830,.3,.8),.52,.03,.36,0,.1,0);ad(p4,gB,sm(0xd8a830,.3,.8),.52,.03,.36,0,.24,0);
    gl=new T.MeshStandardMaterial({color:0xffd040,emissive:0xffa820,emissiveIntensity:.8,roughness:.4,metalness:.6});ad(p4,gB,gl,.44,.03,.28,0,.27,0);
    p4.add(lid);lid.position.set(0,.29,-.17);ad(lid,gB,sm(0x6a3a1c,.8),.5,.05,.34,0,.03,.17);ad(lid,gB,sm(0xd8a830,.3,.8),.04,.06,.35,0,.04,.17);
    anims.push(function(t){if(!inRoom('b_vault'))return;tc=Math.max(0,tc-.01);var o=Math.max(0,Math.sin(t*.9))*.5+tc*.5;lid.rotation.x=-o;gl.emissiveIntensity=.5+o*1.2;});
    item('b29_chest',-0.6,.3,36.9,.7,['תיבת אוצר 💰. המכסה נפתח, מבהיק, ונסגר. ממש מנומס.','בפנים: מטבעות שוקולד, כפתור, וסביבון קטן.','"אל תפתחו בלי ברכה". נחרט בתוך המכסה.'],function(){tc=1;blip(900,1200,.1);blip(1500,0,.06);});
    F('chest','b_vault');}catch(e){}
  /* חדר הכביסה: מכונת תפירה עם מחט קופצת */
  try{var p5=gp(-6.1,0,30.8,-PI/2),nd=new T.Group(),wh=new T.Group(),sw=0;
    ad(p5,gB,sm(0x5a3a1c,.8),.5,.5,.3,0,.25,0);ad(p5,gB,sm(0x1a1a22,.4,.5),.4,.18,.14,0,.59,0);ad(p5,gB,sm(0x1a1a22,.4,.5),.1,.3,.14,-.15,.68,0);ad(p5,gB,sm(0x1a1a22,.4,.5),.28,.07,.12,.0,.84,0);
    p5.add(nd);nd.position.set(.17,.7,.0);ad(nd,gB,sm(0xc8c8d0,.2,.9),.008,.2,.008,0,0,0);
    p5.add(wh);wh.position.set(-.12,.78,.08);ad(wh,gC,sm(0xb02828,.6),.07,.015,.07,0,0,0).rotation.x=PI/2;
    ad(p5,gC,sm(0xe8e0c8,.8),.03,.05,.03,-.2,.9,0);
    anims.push(function(t){if(!inRoom('b_laundry'))return;sw=Math.max(0,sw-.01);var sp=4+sw*14;nd.position.y=.68+Math.abs(Math.sin(t*sp))*.1;wh.rotation.x=t*sp;});
    item('b29_sewing',-6.1,.7,30.8,.7,['מכונת תפירה 🧵. המחט תופרת באוויר חולצה בלתי נראית.','"טק-טק-טק". היא תופרת כבר שלוש שעות על אותו כפתור.','קרוב לגלגל הנחושת כתוב "תופרים אור לחג".'],function(){sw=1;blip(1200,0,.04);blip(1250,0,.04);});
    F('sewing','b_laundry');}catch(e){}
  }catch(e){console.error('r29_basement',e);}
});
