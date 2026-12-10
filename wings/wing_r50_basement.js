addWing('r50_basement',function(C){
  /* ריצה 50: מרתף. שני משחקים חדשים (50/50; CASTLE.r49force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r50_'+k]=room;C.feats.push('r50:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5),gO=new T.OctahedronGeometry(1);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r50=1;scene.add(g);return g;}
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
      if(old&&!C.r50force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r50games=C.r50games||{};C.r50games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR50=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* כביסה: "נחש החוט" - חוט תפירה אוסף 6 כפתורים על לוח 7x7 בלי להתנגש */
  variant('b_laundry','threadsnake',function(box,g){
    head(box,'🧵 נחש החוט','החוט זז לבד. כוונו אותו עם החיצים, אספו 6 כפתורים 🔘 ואל תתנגשו בקיר או בעצמכם.');
    var N=7,GOAL=6,sn,dir,nd,food,eaten,over,on,loop;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(7,36px);gap:2px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;margin:6px 0;direction:ltr',null,box);
    for(var i=0;i<N*N;i++)cells.push(el('div','width:36px;height:36px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:20px;background:rgba(255,255,255,.08)',null,grid));
    function draw(){for(var i=0;i<N*N;i++){cells[i].textContent='';cells[i].style.background='rgba(255,255,255,.08)';}
      sn.forEach(function(p,k){var c=cells[p[1]*N+p[0]];c.style.background=k?'#c0392b':'#ff7a59';});cells[food[1]*N+food[0]].textContent='🔘';}
    function put(){var e=[];for(var y=0;y<N;y++)for(var x=0;x<N;x++)if(!sn.some(function(p){return p[0]===x&&p[1]===y;}))e.push([x,y]);food=e[Math.floor(Math.random()*e.length)];}
    function fresh(){sn=[[3,3],[2,3]];dir=[1,0];nd=[1,0];eaten=0;over=false;on=false;loop=false;put();info.textContent='לחצו על חץ כדי להתחיל. נאספו 0 מתוך '+GOAL;draw();}
    function tick(){loop=false;if(g.dead||over)return;dir=nd;var h=[sn[0][0]+dir[0],sn[0][1]+dir[1]];
      var eat=h[0]===food[0]&&h[1]===food[1];var body=eat?sn:sn.slice(0,-1);
      if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||body.some(function(p){return p[0]===h[0]&&p[1]===h[1];})){over=true;info.textContent='החוט נסתבך. מתחילים מחדש...';C.sfx('bad');g.later(fresh,900);return;}
      sn.unshift(h);if(eat){eaten++;C.sfx('pick');blip(500,0,.05);info.textContent='נאספו '+eaten+' מתוך '+GOAL;
        if(eaten>=GOAL){over=true;draw();info.textContent='כל הכפתורים נתפרו!';blip(600,900,.15);g.later(function(){g.win('החוט תפר את הכפתורים.');},400);return;}put();}else sn.pop();
      draw();loop=true;g.later(tick,380);}
    function turn(d){if(g.dead||over)return;if(sn.length>1&&dir[0]+d[0]===0&&dir[1]+d[1]===0)return;nd=d;if(!on){on=true;}if(!loop){loop=true;g.later(tick,120);}}
    [null,['⬆️',[0,-1]],null,['⬅️',[-1,0]],['⬇️',[0,1]],['➡️',[1,0]]].forEach(function(a){if(!a){el('div','',null,pad);return;}var b=el('button',BTN+'width:56px;height:56px;font-size:22px',a[0],pad);b.onclick=function(){turn(a[1]);};});
    fresh();
    g.solve=function(){sn=[[2,2]];dir=[1,0];nd=[1,0];food=[3,2];eaten=GOAL-1;over=false;tick();};
  });
  /* כספת: "דו-קרב השומר" - אבן נייר ומספריים נגד שומר הכספת, הראשון ל-3 ניצחונות */
  variant('b_vault','guardrps',function(box,g){
    head(box,'✊ דו-קרב השומר','אבן מנצחת מספריים, מספריים מנצחים נייר, נייר מנצח אבן. נצחו את שומר הכספת שלוש פעמים לפני שינצח אתכם שלוש פעמים.');
    var NM=['🪨 אבן','📜 נייר','✂️ מספריים'],me=0,gd=0,ai,over=false;
    var info=el('div','text-align:center;font-size:16px;min-height:44px;color:#bfe3ff;margin:4px 0;line-height:1.4','',box);
    var sc=el('div','text-align:center;font-size:18px;font-weight:bold;margin:6px 0','',box);
    var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0',null,box),bt=[];
    function show(){sc.textContent='אתם '+me+'  :  '+gd+' השומר';}
    function roll(){ai=Math.floor(Math.random()*3);}
    function play(p){if(g.dead||over)return;var a=ai;roll();
      if(p===a){info.textContent='תיקו! שניכם בחרתם '+NM[p]+'.';C.sfx('pick');}
      else if((p+2)%3===a){me++;info.textContent='ניצחתם! '+NM[p]+' מנצח את '+NM[a]+'.';C.sfx('pick');blip(500,700,.08);}
      else{gd++;info.textContent='השומר ניצח: '+NM[a]+' מנצח את '+NM[p]+'.';C.sfx('bad');}
      show();
      if(me>=3){over=true;info.textContent+=' הכספת נפתחת!';blip(600,900,.15);g.later(function(){g.win('השומר הובס.');},500);}
      else if(gd>=3){over=true;info.textContent='השומר ניצח במשחק. מתחילים מחדש...';g.later(function(){me=0;gd=0;over=false;roll();show();info.textContent='סיבוב חדש. בחרו.';},1100);}}
    NM.forEach(function(n,i){var b=el('button',BTN+'min-width:96px;height:56px;font-size:16px;padding:0 6px',n,row);b.onclick=function(){play(i);};bt.push(b);});
    roll();show();info.textContent='בחרו כלי.';
    g.solve=function(){for(var k=0;k<3;k++){bt[(ai+1)%3].click();}};
  });

  /* ===== חפצים ===== */
  /* יקב: באר עם גלגל ודלי מתנדנד */
  try{var q1=gp(-12.7,0,28.6,0),cr=new T.Group(),bk=ad(q1,gC,sm(0x7a5a30,.8),.09,.1,.09,0,.7,0),rp=ad(q1,gB,sm(0xc9b27a,.9),.008,.5,.008,0,.95,0);
    ad(q1,gC,sm(0x777b80,.9),.4,.5,.4,0,.25,0);ad(q1,gC,sm(0x15202a,.3),.3,.01,.3,0,.51,0);
    ad(q1,gB,sm(0x5a3a22,.9),.05,.9,.05,-.38,.7,0);ad(q1,gB,sm(0x5a3a22,.9),.05,.9,.05,.38,.7,0);ad(q1,gB,sm(0x5a3a22,.9),.8,.04,.05,0,1.17,0);
    q1.add(cr);cr.position.set(0,1.1,0);ad(cr,gC,sm(0x8a6a40,.8),.05,.7,.05,0,0,0).rotation.z=PI/2;ad(cr,gB,sm(0x333333,.5,.5),.02,.2,.02,.38,-.1,0);
    var wq=0;anims.push(function(t){if(!inRoom('b_cellar'))return;wq=Math.max(0,wq-.01);var s=Math.sin(t*(.8+wq*3));cr.rotation.x=s*1.2;bk.position.y=.7+s*.18;rp.position.y=.95+s*.09;rp.scale.y=.5+s*.1;});
    item('b50_well',-12.7,.7,28.6,.7,['באר יקב 🪣 הגלגל מסתובב והדלי עולה ויורד. לא ברור אם יש בה מים או יין.','שפשוף חבל ארוך. בתחתית אפשר לשמוע הד של "שלום".','הדלי מגיע למעלה ריק. כנראה מישהו שתה לפניכם.'],function(){wq=1;blip(300,200,.1);});
    F('well','b_cellar');}catch(e){}
  /* דוודים: לוח בקרה עם נורות רצות ומחוג */
  try{var q2=gp(3.0,0,29.55,PI),lm=[],md=[sm(0x2a0a0a,.6),sm(0x0a2a0a,.6)],ndl=new T.Group(),i2;
    ad(q2,gB,sm(0x3a3d42,.5,.5),.9,.6,.06,0,1.4,0);
    var on2=new T.MeshBasicMaterial({color:0xffaa22}),off2=new T.MeshBasicMaterial({color:0x3a2a10});
    for(i2=0;i2<6;i2++)lm.push(ad(q2,gS,off2,.03,.03,.03,-.3+i2*.08,1.6,.04));
    ad(q2,gC,sm(0xdddddd,.4,.3),.1,.02,.1,.2,1.35,.04).rotation.x=PI/2;
    q2.add(ndl);ndl.position.set(.2,1.35,.055);ad(ndl,gB,sm(0xcc2222,.5),.008,.08,.005,0,.04,0);
    ad(q2,gB,sm(0x222222,.6),.4,.18,.02,-.2,1.28,.04);
    var pq=0,pl=-1;anims.push(function(t){if(!inRoom('b_boiler'))return;pq=Math.max(0,pq-.01);var k=Math.floor(t*(4+pq*8))%6;if(k!==pl){if(pl>=0)lm[pl].material=off2;lm[k].material=on2;pl=k;}ndl.rotation.z=-1+Math.sin(t*1.3)*.6;});
    item('b50_panel',3.0,1.4,29.4,.8,['לוח בקרה 🎛️ שש נורות כתומות רצות בשורה ומחוג אדום מתנדנד.','כל הנורות נדלקות בתורן. אף אחת לא מסבירה מה היא שולטת בו.','אל תלחצו על כפתורים. ואם כבר לחצתם, תעמידו פנים שלא.'],function(){pq=1;blip(600,800,.06);});
    F('panel','b_boiler');}catch(e){}
  /* כביסה: גיגית עם בועות סבון עולות */
  try{var q3=gp(-6.4,0,37.0,0),bb=[],bmt=new T.MeshStandardMaterial({color:0xcfe9ff,roughness:.2,transparent:true,opacity:.55}),i3;
    ad(q3,gB,sm(0x8a8f94,.6,.4),.8,.4,.5,0,.2,0);ad(q3,gB,sm(0xe8f4ff,.3),.7,.02,.4,0,.41,0);
    for(i3=0;i3<5;i3++)bb.push(ad(q3,gS,bmt,.06,.06,.06,-.25+i3*.12,.5,(i3%2?.06:-.06)));
    var bp=0;anims.push(function(t){if(!inRoom('b_laundry'))return;bp=Math.max(0,bp-.01);for(var k=0;k<bb.length;k++){var ph=(t*(.35+bp*.6)+k*.21)%1;bb[k].position.y=.45+ph*.9;bb[k].scale.setScalar(.03+Math.sin(ph*PI)*.05);}});
    item('b50_suds',-6.4,.5,37.0,.7,['גיגית כביסה 🫧 בועות סבון מתרוממות לאט ופורצות באוויר.','אחת הבועות הצליחה להגיע לתקרה. בבוקר היא תקבל תעודה.','יש בגיגית יותר קצף ממים. מישהו הגזים בסבון.'],function(){bp=1;blip(900,1200,.05);});
    F('suds','b_laundry');}catch(e){}
  /* כספת: יהלום צף מסתובב על כן */
  try{var q4=gp(3.9,0,31.1,0),dm=ad(q4,gO,new T.MeshStandardMaterial({color:0x7fe8ff,roughness:.1,metalness:.5,emissive:0x0a3a4a}),.18,.26,.18,0,1.35,0);
    ad(q4,gC,sm(0x4a4a52,.5,.3),.2,.9,.2,0,.45,0);ad(q4,gC,sm(0xc8a030,.3,.7),.26,.05,.26,0,.92,0);
    var dq=0;anims.push(function(t){if(!inRoom('b_vault'))return;dq=Math.max(0,dq-.01);dm.rotation.y=t*(1+dq*4);dm.position.y=1.35+Math.sin(t*1.6)*.05;});
    item('b50_diamond',3.9,1.2,31.1,.7,['יהלום כחול 💎 מסתובב לאט מעל כן זהב וקורן.','הוא כנראה שווה יותר מכל הטירה. הוא גם כנראה זכוכית.','אסור לגעת. אבל כולם נוגעים.'],function(){dq=1;blip(1000,1400,.08);});
    F('diamond','b_vault');}catch(e){}
  }catch(e){console.error('r50_basement',e);}
});
