addWing('r53_basement',function(C){
  /* ריצה 53: מרתף. שני משחקים חדשים (50/50; CASTLE.r53force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r53_'+k]=room;C.feats.push('r53:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5),gO=new T.OctahedronGeometry(1);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r53=1;scene.add(g);return g;}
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
      if(old&&!C.r53force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r53games=C.r53games||{};C.r53games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR53=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* יקב: "ארגזי היין" - דוחפים שתי חביות אל הסימונים (סוקובן) */
  variant('b_cellar','casksokoban',function(box,g){
    head(box,'🛢️ דחיפת החביות','דחפו כל חבית אל סימון ⭕. אפשר רק לדחוף, לא למשוך, ואי אפשר לדחוף שתי חביות יחד. נתקעתם? לחצו על 🔄.');
    var LV=[{m:['#######','#.  # #','# $$  #','#  @. #','#######'],s:'LLUURRDLDRLLU'},{m:['#######','#  .  #','# $#$ #','#. @  #','#######'],s:'RRUULDRDLLLULUR'}];
    var lv=LV[Math.floor(Math.random()*LV.length)],W=7,H=5,walls,tg,bx,pl,over;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(7,40px);gap:2px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;margin:6px 0;direction:ltr',null,box);
    for(var i=0;i<W*H;i++)cells.push(el('div','width:40px;height:40px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:22px;background:rgba(255,255,255,.08)',null,grid));
    function key(x,y){return x+','+y;}
    function fresh(){walls={};tg=[];bx=[];over=false;lv.m.forEach(function(r,y){for(var x=0;x<W;x++){var c=r[x];if(c==='#')walls[key(x,y)]=1;if(c==='.')tg.push([x,y]);if(c==='$')bx.push([x,y]);if(c==='@')pl=[x,y];}});info.textContent='דחפו את החביות אל הסימונים.';draw();}
    function boxAt(x,y){for(var i=0;i<bx.length;i++)if(bx[i][0]===x&&bx[i][1]===y)return i;return -1;}
    function isT(x,y){return tg.some(function(t){return t[0]===x&&t[1]===y;});}
    function draw(){for(var y=0;y<H;y++)for(var x=0;x<W;x++){var c=cells[y*W+x],t='',bg='rgba(255,255,255,.08)';
      if(walls[key(x,y)]){t='🧱';bg='rgba(120,80,50,.5)';}else if(boxAt(x,y)>=0){t='🛢️';if(isT(x,y))bg='rgba(80,200,90,.4)';}else if(pl[0]===x&&pl[1]===y)t='🧑';else if(isT(x,y))t='⭕';
      c.textContent=t;c.style.background=bg;}}
    function mv(dx,dy){if(g.dead||over)return;var nx=pl[0]+dx,ny=pl[1]+dy;if(walls[key(nx,ny)])return;var b=boxAt(nx,ny);
      if(b>=0){var mx=nx+dx,my=ny+dy;if(walls[key(mx,my)]||boxAt(mx,my)>=0){C.sfx('bad');return;}bx[b]=[mx,my];C.sfx('pick');blip(180,0,.06);}
      pl=[nx,ny];draw();
      if(bx.every(function(q){return isT(q[0],q[1]);})){over=true;info.textContent='כל החביות במקום!';blip(600,900,.15);g.later(function(){g.win('החביות סודרו ביקב.');},400);}}
    [null,['⬆️',[0,-1]],null,['⬅️',[-1,0]],['⬇️',[0,1]],['➡️',[1,0]]].forEach(function(a){if(!a){el('div','',null,pad);return;}var b=el('button',BTN+'width:56px;height:56px;font-size:22px',a[0],pad);b.onclick=function(){mv(a[1][0],a[1][1]);};});
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px','🔄 מתחילים מחדש',box);rs.onclick=function(){if(!g.dead)fresh();};
    fresh();
    g.solve=function(){fresh();var D={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]};lv.s.split('').forEach(function(k){mv(D[k][0],D[k][1]);});};
  });
  /* דוודים: "גחלים נופלות" - תפסו גחלים בדלי, הימנעו מטיפות מים */
  variant('b_boiler','embercatch',function(box,g){
    head(box,'🪣 גחלים נופלות','הזיזו את הדלי שמאלה וימינה ותפסו 8 גחלים 🔥. טיפת מים 💧 מכבה גחל, ושלוש גחלים שנפלו לרצפה מאפסות את הכול.');
    var C5=5,R=7,GOAL=8,bk,items,got,lost,over,loop,tk;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,44px);gap:2px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    var pad=el('div','display:flex;gap:16px;justify-content:center;margin:6px 0;direction:ltr',null,box);
    for(var i=0;i<C5*R;i++)cells.push(el('div','width:44px;height:36px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:20px;background:rgba(255,255,255,.08)',null,grid));
    function draw(){for(var i=0;i<C5*R;i++)cells[i].textContent='';items.forEach(function(it){cells[it.r*C5+it.c].textContent=it.w?'💧':'🔥';});cells[(R-1)*C5+bk].textContent='🪣';info.textContent='נתפסו '+got+' מתוך '+GOAL+' · פספוסים '+lost+'/3';}
    function fresh(){bk=2;items=[];got=0;lost=0;over=false;tk=0;draw();if(!loop){loop=true;g.later(tick,500);}}
    function tick(){loop=false;if(g.dead||over)return;tk++;
      items.forEach(function(it){it.r++;});
      items=items.filter(function(it){if(it.r<R-1)return true;
        if(it.c===bk){if(it.w){got=Math.max(0,got-1);C.sfx('bad');}else{got++;C.sfx('pick');blip(500,0,.05);}}else if(!it.w){lost++;C.sfx('bad');}return false;});
      if(got>=GOAL){over=true;draw();info.textContent='הדוד מלא בגחלים!';blip(600,900,.15);g.later(function(){g.win('הדוד התמלא בגחלים.');},400);return;}
      if(lost>=3){over=true;draw();info.textContent='הגחלים התפזרו. מתחילים מחדש...';g.later(fresh,1000);return;}
      if(tk%2===1){var c=Math.floor(Math.random()*C5);if(!items.some(function(it){return it.r<=1&&it.c===c;}))items.push({r:0,c:c,w:Math.random()<.22});}
      draw();loop=true;g.later(tick,Math.max(280,520-got*20));}
    function mvb(d){if(g.dead||over)return;bk=Math.max(0,Math.min(C5-1,bk+d));draw();}
    [['⬅️',-1],['➡️',1]].forEach(function(a){var b=el('button',BTN+'width:90px;height:56px;font-size:24px',a[0],pad);b.onclick=function(){mvb(a[1]);};});
    fresh();
    g.solve=function(){got=GOAL-1;items=[{r:R-2,c:bk,w:false}];over=false;tick();};
  });

  /* ===== חפצים ===== */
  /* יקב: מכבש ענבים עם בורג יורד ומסתובב */
  try{var p1=gp(-11.25,0,24.9,0),sc=new T.Group(),pt,jp;
    ad(p1,gB,sm(0x5a3a22,.9),.9,.12,.9,0,.06,0);
    ad(p1,gC,sm(0x7a5230,.85),.4,.45,.4,0,.34,0);ad(p1,gC,sm(0x3a2a1c,.9),.41,.03,.41,0,.2,0);ad(p1,gC,sm(0x3a2a1c,.9),.41,.03,.41,0,.5,0);
    ad(p1,gC,sm(0x5b1e5a,.5),.34,.03,.34,0,.56,0);
    for(var i5=0;i5<6;i5++)ad(p1,gS,sm(0x6a2a7a,.4),.055,.055,.055,Math.cos(i5*1.05)*.17,.6,Math.sin(i5*1.05)*.17);
    ad(p1,gB,sm(0x5a3a22,.9),.06,1.3,.06,-.38,.77,0);ad(p1,gB,sm(0x5a3a22,.9),.06,1.3,.06,.38,.77,0);ad(p1,gB,sm(0x5a3a22,.9),.84,.08,.1,0,1.42,0);
    pt=ad(p1,gC,sm(0x8a6a40,.8),.32,.05,.32,0,.95,0);
    p1.add(sc);sc.position.set(0,1.42,0);ad(sc,gC,sm(0x777b80,.6,.4),.035,.5,.035,0,-.25,0);ad(sc,gB,sm(0x4a3220,.9),.6,.05,.05,0,.1,0);
    jp=ad(p1,gC,sm(0x7a1a4a,.3),.2,.01,.2,.5,.012,.42);
    var pr=0;anims.push(function(t){if(!inRoom('b_cellar'))return;pr=Math.max(0,pr-.01);var ph=(Math.sin(t*(.5+pr*1.5))+1)/2;sc.rotation.y=t*(1+pr*3);sc.position.y=1.42-ph*.3+.15;pt.position.y=.95-ph*.3+.15;jp.scale.x=.2+ph*.1;jp.scale.z=.2+ph*.1;});
    item('b53_press',-11.25,.8,24.9,.7,['מכבש ענבים 🍇 הבורג יורד ועולה והלוח לוחץ על הענבים.','בתחתית מצטברת שלולית סגולה. זה כנראה יין. או מיץ.','סבא תמיד אמר: "לא מוציאים מהענב יותר ממה שיש בו".'],function(){pr=1;blip(220,160,.12);});
    F('press','b_cellar');}catch(e){}
  /* כביסה: גלגלת עם סל ומשקולת */
  try{var p2=gp(-9.5,0,32.25,PI/2),bs,wt,rp2,rp3;
    ad(p2,gB,sm(0x5a3a22,.9),.08,.08,1.1,0,2.5,-.1);ad(p2,gB,sm(0x5a3a22,.9),.08,.8,.08,0,2.1,-.6);
    var wh=ad(p2,gC,sm(0xb0b5bc,.4,.5),.22,.04,.22,0,2.4,.25);wh.rotation.x=PI/2;wh.rotation.z=0;
    rp2=ad(p2,gB,sm(0xc9b27a,.9),.012,1,.012,-.2,1.6,.25);rp3=ad(p2,gB,sm(0xc9b27a,.9),.012,1,.012,.2,1.6,.25);
    bs=new T.Group();p2.add(bs);bs.position.set(-.2,0,.25);ad(bs,gC,sm(0x9a7a44,.9),.14,.12,.14,0,0,0);ad(bs,gC,sm(0xe8d8b8,.9),.12,.02,.12,0,.065,0);
    wt=ad(p2,gB,sm(0x4a4a52,.6,.4),.1,.12,.1,.2,1,.25);
    var pl2=0;anims.push(function(t){if(!inRoom('b_laundry'))return;pl2=Math.max(0,pl2-.01);var s=Math.sin(t*(.45+pl2*1.2));
      bs.position.y=1.15+s*.55;wt.position.y=1.15-s*.55;var b1=1.15+s*.55,b2=1.15-s*.55;rp2.scale.y=2.4-b1-.07;rp2.position.y=2.4-rp2.scale.y*.5;rp3.scale.y=2.4-b2-.06;rp3.position.y=2.4-rp3.scale.y*.5;wh.rotation.y=-s*1.4;});
    item('b53_pulley',-9.5,1.4,32.25,.8,['גלגלת 🧺 הסל עולה והמשקולת יורדת, וחוזר חלילה.','הסל מלא גרביים. המשקולת מלאה אבנים. כולם מרוצים.','החבל חורק קצת. שמן נחוץ, או סבלנות.'],function(){pl2=1;blip(330,380,.08);});
    F('pulley','b_laundry');}catch(e){}
  /* מסדרון: אבק נופל מהתקרה עם רעם נמוך מרחוק (אפקט וצליל) */
  try{var p4=gp(0,0,19.7,0),dust=[],dmt=sm(0x9a8c78,1),j4;
    for(j4=0;j4<14;j4++)dust.push(ad(p4,gB,dmt,.025,.025,.025,-10+j4*1.55,3.1,(j4%3-1)*.7));
    var nr=14,dn=false,dt0=0;anims.push(function(t){if(!(curRoom&&curRoom.y<-1))return;
      if(!dn&&t>nr){dn=true;dt0=t;nr=t+34+Math.random()*30;try{if(typeof tone==='function'){tone(48,1.6,'sawtooth',.05,0);tone(62,1.2,'triangle',.05,.15);}}catch(e){}}
      if(dn){var k=(t-dt0)/3.2;if(k>1){dn=false;for(var i=0;i<dust.length;i++)dust[i].position.y=3.1;return;}
        for(var i=0;i<dust.length;i++){var kk=k*(1+(i%4)*.25)-i*.01;dust[i].position.y=3.1-Math.max(0,Math.min(1,kk))*3.0;dust[i].visible=kk>0&&kk<1;}}else for(var i=0;i<dust.length;i++)dust[i].visible=false;});
    for(j4=0;j4<dust.length;j4++)dust[j4].visible=false;
    F('rumble','basement_hall');}catch(e){}
  }catch(e){console.error('r53_basement',e);}
});
