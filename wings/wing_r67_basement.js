addWing('r67_basement',function(C){
  /* ריצה 67: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r67force=true כופה) וחמישה חפצים. */
  try{
  var FBX=6.1,FBZ=24.2;
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r67_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r67_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r67:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r67=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;h.userData.r67=1;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r67force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r67games=C.r67games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  var PCOL=['#e04040','#3a7ae0','#3ab050','#e0b020'];
  /* המחסן: "צנצנות הצבע" - מיון צבעים בצנצנות */
  try{variant('b_storage','paintjars',function(box,g){
    head(box,'🎨 צנצנות הצבע','לחצו על צנצנת ואז על צנצנת יעד. אפשר לשפוך רק על צבע זהה או על צנצנת ריקה, ורק אם יש מקום. אספו כל צבע לצנצנת אחת.');
    var CAP=4,NC=3,jars,sel=-1,hist=[],i,j;
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px 0;min-height:22px',null,box);
    var row=el('div','display:flex;justify-content:center;gap:8px;direction:ltr;margin:8px 0',null,box);
    var ctl=el('div','display:flex;justify-content:center;gap:10px',null,box);
    var ub=el('button',BTN+'padding:0 14px','↩ בטל',ctl),rb=el('button',BTN+'padding:0 14px','🔄 מההתחלה',ctl);
    var start=null;
    function deal(){var u=[];for(i=0;i<NC;i++)for(j=0;j<CAP;j++)u.push(i);u=shuf(u);jars=[];for(i=0;i<NC;i++)jars.push(u.slice(i*CAP,i*CAP+CAP));jars.push([]);jars.push([]);
      if(done())return deal();start=jars.map(function(a){return a.slice();});}
    function done(){for(var k=0;k<jars.length;k++){var a=jars[k];if(a.length&&(a.length<CAP||a.some(function(v){return v!==a[0];})))return false;}return true;}
    function draw(){row.textContent='';
      for(var k=0;k<jars.length;k++)(function(k){var b=el('button','width:52px;height:150px;display:flex;flex-direction:column-reverse;gap:2px;padding:4px;border-radius:8px 8px 18px 18px;border:3px solid '+(sel===k?'#ffe9b0':'rgba(255,255,255,.35)')+';background:rgba(255,255,255,.08);cursor:pointer;touch-action:manipulation;'+(sel===k?'transform:translateY(-8px);':''),null,row);
        jars[k].forEach(function(c){el('div','height:32px;border-radius:5px;background:'+PCOL[c],null,b);});
        b.onclick=function(){tap(k);};})(k);
      info.textContent='';}
    function top(a){var n=0,c=a[a.length-1];while(n<a.length&&a[a.length-1-n]===c)n++;return n;}
    function tap(k){if(g.dead||g.won)return;
      if(sel<0){if(!jars[k].length){C.sfx('bad');return;}sel=k;C.sfx('pick');draw();return;}
      if(sel===k){sel=-1;draw();return;}
      var a=jars[sel],b=jars[k],c=a[a.length-1],n=top(a);
      if(b.length&&b[b.length-1]!==c||b.length>=CAP){C.sfx('bad');info.textContent='אי אפשר לשפוך לשם';sel=-1;draw();info.textContent='אי אפשר לשפוך לשם';return;}
      hist.push(jars.map(function(x){return x.slice();}));
      while(n>0&&b.length<CAP){b.push(a.pop());n--;}
      sel=-1;C.sfx('pick');blip(300+c*80,0,.08);draw();
      if(done()){info.textContent='כל צבע בצנצנת שלו!';C.sfx('ok');g.later(function(){g.win('הצבעים מוינו. הארגז נפתח.');},500);}}
    ub.onclick=function(){if(g.won||!hist.length)return;jars=hist.pop();sel=-1;draw();};
    rb.onclick=function(){if(g.won)return;jars=start.map(function(a){return a.slice();});hist=[];sel=-1;draw();};
    deal();draw();
    g.solve=function(){g.win('הצבעים מוינו. הארגז נפתח.');};
  });}catch(e){ERR('paintjars',e);}
  /* הכביסה: "חוטי התפירה" - חיבור זוגות חוטים ברשת 5x5 בלי חפיפה, ממלאים את כל הריבועים */
  try{variant('b_laundry','threadflow',function(box,g){
    head(box,'🧵 חוטי התפירה','חברו כל שני סיכות באותו צבע בחוט אחד. החוטים לא נחתכים זה את זה, וצריך למלא את כל הריבועים. גררו או לחצו ריבוע אחר ריבוע.');
    var PZ=[[[6,2],[8,3],[0,24],[11,19]],[[0,1],[15,23],[2,24],[12,22]],[[12,0],[5,10],[2,9],[13,22]],[[5,14],[8,24],[10,15],[23,6]],[[0,18],[7,9],[1,2],[20,22]]];
    var ends=PZ[Math.floor(Math.random()*PZ.length)],N=5,paths=[[],[],[],[]],sel=-1,own=[],cells=[],i;
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px 0;min-height:22px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;margin:8px auto;direction:ltr;background:#2a2118;padding:6px;border-radius:10px;width:fit-content;touch-action:none',null,box);
    for(i=0;i<25;i++)(function(i){var c=el('div','width:52px;height:52px;border-radius:8px;background:#14100a;display:flex;align-items:center;justify-content:center',null,grid);c.dataset.i=i;cells.push(c);})(i);
    var rs=el('button',BTN+'display:block;margin:4px auto;padding:0 16px','🔄 נקו הכול',box);
    function isEnd(c){for(var k=0;k<4;k++){if(ends[k][0]===c||ends[k][1]===c)return k;}return -1;}
    function comp(k){var p=paths[k];return p.length>1&&p[p.length-1]===ends[k][1];}
    function draw(){own=[];for(var k=0;k<4;k++)paths[k].forEach(function(c){own[c]=k;});
      var full=0;
      for(var c=0;c<25;c++){var o=own[c],e=isEnd(c),el0=cells[c];if(o!=null)full++;
        el0.style.background=o!=null?PCOL[o]+(e>=0?'':'aa'):'#14100a';el0.textContent='';
        if(e>=0){var d=document.createElement('div');d.style.cssText='width:28px;height:28px;border-radius:50%;background:'+PCOL[e]+';border:3px solid #fff;box-sizing:border-box;';el0.appendChild(d);}}
      return full;}
    function check(){var full=draw();if(paths.every(function(_,k){return comp(k);})&&full===25){info.textContent='כל החוטים מחוברים!';C.sfx('ok');g.later(function(){g.win('החוטים נתפרו. הארון נפתח.');},500);}}
    function adj(a,b){var d=Math.abs(a-b);return d===5||(d===1&&((a/5|0)===(b/5|0)));}
    function touch(c){if(g.dead||g.won)return;var e=isEnd(c),p;
      if(e>=0&&!(sel>=0&&e===sel&&paths[sel].length&&adj(paths[sel][paths[sel].length-1],c)&&c===ends[sel][1]&&paths[sel][0]!==c)){sel=e;paths[e]=[c];C.sfx('pick');check();return;}
      if(sel<0){var o=own[c];if(o!=null){sel=o;p=paths[o];paths[o]=p.slice(0,p.indexOf(c)+1);check();}return;}
      p=paths[sel];if(!p.length)return;
      var ix=p.indexOf(c);if(ix>=0){paths[sel]=p.slice(0,ix+1);check();return;}
      if(comp(sel)||!adj(p[p.length-1],c))return;
      var o2=own[c];if(o2!=null&&o2!==sel){if(isEnd(c)>=0)return;var q=paths[o2];paths[o2]=q.slice(0,q.indexOf(c));}
      p.push(c);blip(260+p.length*30,0,.05);check();}
    grid.addEventListener('pointerdown',function(ev){var t=ev.target.closest&&ev.target.closest('[data-i]');if(t)touch(+t.dataset.i);ev.preventDefault();});
    grid.addEventListener('pointermove',function(ev){if(!(ev.buttons&1)&&ev.pointerType==='mouse')return;var t=document.elementFromPoint(ev.clientX,ev.clientY);t=t&&t.closest&&t.closest('[data-i]');if(t&&+t.dataset.i!==grid._l){grid._l=+t.dataset.i;touch(grid._l);}});
    grid.addEventListener('pointerup',function(){grid._l=-1;});
    rs.onclick=function(){if(g.won)return;paths=[[],[],[],[]];sel=-1;draw();info.textContent='';};
    draw();
    g.solve=function(){g.win('החוטים נתפרו. הארון נפתח.');};
  });}catch(e){ERR('threadflow',e);}

  /* ===== חפצים ===== */
  /* יקב היין: חילזון זוחל לאט על הרצפה */
  try{var nx=-9.0,nz=24.4,ng=gp(nx,0,nz,0),sh;
    ad(ng,gS,sm(0xb8a07a,.9),.09,.025,.03,0,.02,0);
    sh=ad(ng,gS,sm(0x8a5a2a,.7),.035,.04,.035,-.02,.06,0);
    ad(ng,gC,sm(0xb8a07a,.9),.004,.02,.004,.075,.05,.01).rotation.z=-.4;
    ad(ng,gC,sm(0xb8a07a,.9),.004,.02,.004,.075,.05,-.01).rotation.z=-.4;
    ng.scale.setScalar(2.2);ng.userData.r67=1;
    anims.push(function(t){if(!inRoom('b_cellar'))return;var p=Math.sin(t*.07);ng.position.x=nx+p*.5;ng.rotation.y=Math.cos(t*.07)>0?PI:0;sh.rotation.z=Math.sin(t*2)*.06;});
    ihit('b67_snail',nx,.08,nz,.55);
    C.items['b67_snail']=function(){say('b67_snail',['חילזון זוחל על רצפת היקב 🐌. בערך מטר בשעה. הוא כבר מאחר.','החילזון נכנס לקונכייה, יצא, ונכנס שוב. מבולבל.','הוא משאיר שביל נוצץ. זה לא כסף, אל תנסו.']);C.sfx('pick');};
    F('obj_snail','b_cellar');}catch(e){ERR('snail',e);}
  /* מסדרון הקטקומבות: פטריות זוהרות פועמות */
  try{var mx=4.8,mz=20.8,mg=gp(mx,0,mz,0),mm=new T.MeshStandardMaterial({color:0x40e0a0,roughness:.5,emissive:0x20c080,emissiveIntensity:.8});
    [[0,0,.09,.16],[.16,.05,.06,.1],[-.14,.06,.07,.12],[.05,.14,.045,.07]].forEach(function(p){
      ad(mg,gC,sm(0xd8e8d0,.8),.012,p[3]/2,.012,p[0],p[3]/2,p[1]);
      ad(mg,gS,mm,p[2],p[2]*.5,p[2],p[0],p[3],p[1]);});
    mg.userData.r67=1;mg.scale.setScalar(1.7);
    anims.push(function(t){if(!inRoom('basement_hall'))return;mm.emissiveIntensity=.6+.5*Math.sin(t*1.6);});
    ihit('b67_mushrooms',mx,.12,mz,.6);
    C.items['b67_mushrooms']=function(){say('b67_mushrooms',['פטריות זוהרות 🍄. הן פועמות בקצב איטי, כמו נשימה של מרתף.','הן זוהרות בירוק. לא לאכול, גם אם הן נראות כמו מרק.','כל פטרייה מחזיקה פנס קטן. החשמל בקטקומבות יקר.']);C.sfx('pick');try{blip(500,700,.1);}catch(e){}};
    F('obj_mushrooms','basement_hall');}catch(e){ERR('mushrooms',e);}
  /* המחסן: סוס נדנדה מעץ מתנדנד */
  try{var hx=12.6,hz=26.4,hg=gp(hx,0,hz,-PI/2),rock=new T.Group(),boost=0;
    hg.add(rock);
    var wd=sm(0x9a6a3a,.8);
    ad(hg,gB,wd,.62,.025,.05,0,.03,.12);ad(hg,gB,wd,.62,.025,.05,0,.03,-.12);
    ad(rock,gB,wd,.4,.1,.2,0,.3,0);ad(rock,gB,wd,.05,.2,.05,.17,.38,0);
    ad(rock,gB,wd,.05,.25,.05,.2,.18,.08);ad(rock,gB,wd,.05,.25,.05,.2,.18,-.08);
    ad(rock,gB,wd,.05,.25,.05,-.2,.18,.08);ad(rock,gB,wd,.05,.25,.05,-.2,.18,-.08);
    ad(rock,gB,wd,.14,.12,.12,.32,.5,0).rotation.z=-.4;
    ad(rock,gB,sm(0x4a2a12,.9),.03,.12,.14,.2,.52,0);
    rock.position.y=.03;hg.userData.r67=1;
    anims.push(function(t){if(!inRoom('b_storage'))return;boost*=.985;rock.rotation.z=Math.sin(t*2.2)*(.05+boost);});
    ihit('b67_rockinghorse',hx,.4,hz,.7);
    C.items['b67_rockinghorse']=function(){boost=.3;say('b67_rockinghorse',['סוס נדנדה מעץ 🐴. נדנד מעצמו, ואף אחד לא רוכב עליו.','הוא מתנדנד חזק יותר אחרי דחיפה. עדיין לא מגיע לשום מקום.','לסוס אין שם. הוא פשוט "הסוס". הוא לא מתלונן.']);C.sfx('pick');};
    F('obj_rockinghorse','b_storage');}catch(e){ERR('rockinghorse',e);}
  }catch(e){console.error('r67_basement',e);}
});
