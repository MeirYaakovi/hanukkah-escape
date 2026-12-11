addWing('r62_basement',function(C){
  /* ריצה 62: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r62force=true כופה) וחמישה חפצים. */
  try{
  var FBX=6.1,FBZ=24.2;
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r62_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r62_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r62:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r62=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;h.userData.r62=1;return h;}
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
      if(old&&!C.r62force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r62games=C.r62games||{})[id]=nf;if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* יקב היין: "חציית התעלה" - מעבירים חתול, עכבר וגבינה בסירה, בלי להשאיר זוג מסוכן לבד */
  try{variant('b_cellar','canalcross',function(box,g){
    head(box,'🛶 חציית התעלה','הסירה מחזיקה פריט אחד בלבד. אם משאירים חתול ליד עכבר, או עכבר ליד גבינה, בלי הסירה, זה נגמר רע. העבירו את כולם לגדה השנייה.');
    var names=['🐈 חתול','🐁 עכבר','🧀 גבינה'],side=[0,0,0],boat=0,moves=0;
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px 0;min-height:22px',null,box);
    var wrap=el('div','display:flex;justify-content:center;gap:10px;direction:rtl;margin:8px 0',null,box);
    var colA=el('div','flex:1;max-width:150px;display:flex;flex-direction:column;gap:8px;padding:8px;border-radius:12px;background:rgba(120,80,40,.35)',null,wrap);
    var mid=el('div','flex:0 0 52px;display:flex;align-items:center;justify-content:center;font-size:30px;background:rgba(60,120,200,.35);border-radius:12px',null,wrap);
    var colB=el('div','flex:1;max-width:150px;display:flex;flex-direction:column;gap:8px;padding:8px;border-radius:12px;background:rgba(120,80,40,.35)',null,wrap);
    var boatEl=el('div','',null,mid);
    var solo=el('button',BTN+'display:block;margin:6px auto;padding:0 18px','🛶 חצו בלי נוסע',box);
    function bad(){return (side[0]===side[1]&&side[0]!==boat)||(side[1]===side[2]&&side[1]!==boat);}
    function draw(){colA.textContent='';colB.textContent='';boatEl.textContent=boat?'⬅🛶':'🛶➡';
      el('div','text-align:center;font-size:13px;opacity:.8',boat?'גדה ב (הסירה כאן)':'גדה א (הסירה כאן)',boat?colB:colA);
      info.textContent='חצייות: '+moves;
      for(var i=0;i<3;i++)(function(i){var b=el('button',BTN+'font-size:16px;width:100%;'+(side[i]===boat?'':'opacity:.55;'),names[i],side[i]?colB:colA);b.onclick=function(){go(i);};})(i);}
    function reset(){side=[0,0,0];boat=0;moves=0;draw();}
    function go(i){if(g.dead||g.won)return;if(i>=0){if(side[i]!==boat){C.sfx('bad');info.textContent='הפריט הזה בגדה השנייה';return;}side[i]=1-boat;}
      boat=1-boat;moves++;C.sfx('pick');blip(300+moves*20,0,.08);draw();
      if(bad()){C.sfx('bad');info.textContent='אוי! נשארו לבד ביחד. מתחילים מחדש.';g.later(reset,1100);return;}
      if(side[0]&&side[1]&&side[2]){info.textContent='כולם עברו בשלום!';C.sfx('ok');g.later(function(){g.win('כולם חצו את התעלה. המעבר נפתח.');},400);}}
    solo.onclick=function(){go(-1);};
    draw();
    g.solve=function(){g.win('כולם חצו את התעלה. המעבר נפתח.');};
  });}catch(e){ERR('canalcross',e);}
  /* חדר הדוודים: "גחלים בשורה" - ארבע בשורה מול הדוד */
  try{variant('b_boiler','connect4',function(box,g){
    head(box,'🔥 גחלים בשורה','לחצו על עמודה כדי להפיל גחל כתום. חברו ארבע גחלים בשורה (אופקית, אנכית או באלכסון) לפני שהדוד יחבר ארבע כחולות.');
    var W=7,H=6,b,over=false,i,j,turn=1;
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px 0;min-height:22px','התור שלכם',box);
    var area=el('div','display:grid;grid-template-columns:repeat('+W+',38px);gap:3px;justify-content:center;margin:6px auto;direction:ltr;background:#3a2a1a;padding:6px;border-radius:10px;width:fit-content',null,box),cells=[];
    for(i=0;i<H;i++)for(j=0;j<W;j++)cells.push(el('div','width:38px;height:38px;border-radius:50%;background:#14100a',null,area));
    var row=el('div','display:grid;grid-template-columns:repeat('+W+',38px);gap:3px;justify-content:center;direction:ltr;margin-bottom:4px',null,box);
    function mkb(){b=[];for(i=0;i<H;i++){b[i]=[];for(j=0;j<W;j++)b[i][j]=0;}}mkb();
    function draw(){for(var r=0;r<H;r++)for(var c=0;c<W;c++){var v=b[r][c];cells[r*W+c].style.background=v===1?'#ff9a20':v===2?'#4a8ae0':'#14100a';}}
    function drop(c,p){for(var r=H-1;r>=0;r--)if(!b[r][c]){b[r][c]=p;return r;}return -1;}
    function four(p){var d=[[0,1],[1,0],[1,1],[1,-1]];for(var r=0;r<H;r++)for(var c=0;c<W;c++){if(b[r][c]!==p)continue;for(var k=0;k<4;k++){var n=1;while(n<4){var rr=r+d[k][0]*n,cc=c+d[k][1]*n;if(rr<0||rr>=H||cc<0||cc>=W||b[rr][cc]!==p)break;n++;}if(n===4)return true;}}return false;}
    function full(){for(var c=0;c<W;c++)if(!b[0][c])return false;return true;}
    function wins(c,p){var r=drop(c,p);if(r<0)return false;var w=four(p);b[r][c]=0;return w;}
    function ai(){var c,order=[3,2,4,1,5,0,6],ok=order.filter(function(x){return !b[0][x];});
      for(c=0;c<ok.length;c++)if(wins(ok[c],2))return ok[c];
      if(Math.random()<.75)for(c=0;c<ok.length;c++)if(wins(ok[c],1))return ok[c];
      var safe=ok.filter(function(x){var r=drop(x,2);var bad=false;if(r>0){b[r-1][x]=1;bad=four(1);b[r-1][x]=0;}b[r][x]=0;return !bad;});
      var pool=safe.length?safe:ok;return pool[Math.floor(Math.random()*Math.min(3,pool.length))];}
    function restart(){mkb();over=false;turn=1;draw();info.textContent='התור שלכם';}
    function play(c){if(g.dead||g.won||over||turn!==1||b[0][c])return;drop(c,1);draw();C.sfx('pick');blip(400+c*40,0,.07);
      if(four(1)){over=true;info.textContent='ארבע בשורה! הדוד נכנע.';C.sfx('ok');g.later(function(){g.win('הגחלים חוברו. הדוד נפתח.');},500);return;}
      if(full()){over=true;info.textContent='תיקו. מתחילים מחדש.';g.later(restart,1000);return;}
      turn=2;info.textContent='הדוד חושב...';
      g.later(function(){var c2=ai();drop(c2,2);draw();blip(200,0,.1);
        if(four(2)){over=true;C.sfx('bad');info.textContent='הדוד ניצח. מתחילים מחדש.';g.later(restart,1100);return;}
        if(full()){over=true;info.textContent='תיקו. מתחילים מחדש.';g.later(restart,1000);return;}
        turn=1;info.textContent='התור שלכם';},450);}
    for(j=0;j<W;j++)(function(c){var bt=el('button',BTN+'width:38px;min-width:38px;min-height:36px;font-size:16px','▼',row);bt.onclick=function(){play(c);};})(j);
    draw();
    g.solve=function(){over=true;g.win('הגחלים חוברו. הדוד נפתח.');};
  });}catch(e){ERR('connect4',e);}

  /* ===== חפצים ===== */
  /* הכביסה: רדיו ישן עם חוגה נעה ונורית */
  try{var rx=-8.0,rz=37.3,rg=gp(rx,0,rz,PI),needle,lamp;
    ad(rg,gB,sm(0x5a3a1a,.8),.5,.1,.5,0,.05,0);
    ad(rg,gB,sm(0x7a4a22,.7),.36,.22,.2,0,.21,0);
    ad(rg,gB,sm(0xe8d8a0,.6,0,0x2a2010),.2,.07,.01,-.04,.25,.101);
    needle=ad(rg,gB,sm(0xc02020,.5),.006,.07,.012,-.04,.25,.106);
    ad(rg,gC,sm(0xc09a30,.4,.6),.025,.01,.025,.12,.25,.104).rotation.x=PI/2;
    ad(rg,gC,sm(0xc09a30,.4,.6),.02,.01,.02,.12,.18,.104).rotation.x=PI/2;
    lamp=ad(rg,gS,new T.MeshBasicMaterial({color:0xffb040}),.014,.014,.01,.14,.31,.1);
    var ant=ad(rg,gC,sm(0xaaaaaa,.3,.8),.004,.2,.004,.14,.42,-.05);ant.rotation.z=-.4;
    rg.userData.r62=1;var rlast=0;
    anims.push(function(t){if(!inRoom('b_laundry'))return;needle.position.x=-.04+Math.sin(t*.5)*.08;lamp.scale.setScalar(.014*(.8+.3*Math.sin(t*5)));
      var n=Math.floor(t/12);if(n!==rlast&&t%12<.05){rlast=n;blip(600,720,.06);}});
    ihit('b62_radio',rx,.3,rz,.7);
    C.items['b62_radio']=function(){say('b62_radio',['רדיו ישן 📻. תחנה אחת מנגנת רק קרקורים.','הוא קולט שידור מהמאה הקודמת. החדשות לא השתנו הרבה.','הנורית דולקת. החוגה זזה. הקול נשאר בחוץ.']);C.sfx('pick');try{blip(520,380,.1);}catch(e){}};
    F('obj_radio','b_laundry');}catch(e){ERR('radio',e);}
  /* הכספת: טלסקופ פליז על חצובה, מסתובב לאט */
  try{var vx=2.5,vz=32.0,vg=gp(vx,0,vz,0),tube;
    [[.12,0],[-.06,.1],[-.06,-.1]].forEach(function(p,k){var l=ad(vg,gC,sm(0x3a2a1a,.7),.012,.7,.012,p[0]*.6,.35,p[1]*.6);l.rotation.z=-p[0]*1.2;l.rotation.x=p[1]*1.2;});
    ad(vg,gC,sm(0xc09a30,.3,.8),.05,.04,.05,0,.72,0);
    tube=new T.Group();tube.position.set(0,.78,0);vg.add(tube);
    var tb=ad(tube,gC,sm(0xb88a28,.3,.8),.04,.32,.04,0,0,0);tb.rotation.z=PI/2-.5;tb.position.set(.1,.07,0);
    var tc=ad(tube,gC,sm(0x7a5a18,.4,.6),.052,.03,.052,.26,.17,0);tc.rotation.z=PI/2-.5;
    vg.userData.r62=1;anims.push(function(t){if(!inRoom('b_vault'))return;tube.rotation.y=Math.sin(t*.25)*.9;});
    ihit('b62_telescope',vx,.6,vz,.7);
    C.items['b62_telescope']=function(){say('b62_telescope',['טלסקופ פליז 🔭. מכוון אל תקרה של מרתף, שם יש הרבה טיח.','דרך העינית רואים כוכבים. כנראה כוכבים של מכה בראש.','הוא מצביע לשמיים, אבל יש מעליו שלוש קומות.']);C.sfx('pick');};
    F('obj_telescope','b_vault');}catch(e){ERR('telescope',e);}
  /* המעבר הסודי: פרפר זוהר מרפרף במסלול */
  try{var bx=11.4,bz=35.3,bg=gp(bx,1.0,bz,0),w1,w2;
    var wm=new T.MeshBasicMaterial({color:0x80e0ff,side:T.DoubleSide,transparent:true,opacity:.85});
    ad(bg,gC,sm(0x203040,.6),.012,.06,.012,0,0,0).rotation.x=PI/2;
    w1=new T.Group();bg.add(w1);ad(w1,gS,wm,.06,.004,.045,-.06,0,0);
    w2=new T.Group();bg.add(w2);ad(w2,gS,wm,.06,.004,.045,.06,0,0);
    bg.userData.r62=1;bg.scale.setScalar(1.8);
    anims.push(function(t){if(!inRoom('b_secret'))return;var a=t*.6;bg.position.set(bx+Math.cos(a)*.4,FY+1.0+Math.sin(t*1.7)*.12,bz+Math.sin(a*1.3)*.25);bg.rotation.y=-a;w1.rotation.z=Math.sin(t*14)*.8;w2.rotation.z=-Math.sin(t*14)*.8;});
    ihit('b62_butterfly',bx,1.0,bz,1.1);
    C.items['b62_butterfly']=function(){say('b62_butterfly',['פרפר כחול זוהר 🦋. איך הוא הגיע לכאן, בלי חלונות?','הוא מרפרף במעגלים ואף פעם לא נוחת. מאוד מקצועי.','כנפיים זוהרות במעבר הסודי. כנראה הוא גם יודע את הסוד.']);C.sfx('pick');};
    F('obj_butterfly','b_secret');}catch(e){ERR('butterfly',e);}
  }catch(e){console.error('r62_basement',e);}
});
