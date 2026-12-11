addWing('r58_basement',function(C){
  /* ריצה 58: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r58force=true כופה) וחמישה חפצים. */
  try{
  var FBX=6.1,FBZ=24.2;
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r58_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r58_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r58:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r58=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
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
      if(old&&!old.isR14&&!C.r58force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r58games=C.r58games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* המסדרון: "צביעת הקטקומבות" - צובעים אזור מהפינה עד שהקיר כולו בצבע אחד */
  try{variant('basement_hall','flood',function(box,g){
    head(box,'🎨 צביעת הקטקומבות','לחצו על צבע כדי לצבוע את כל האזור שמחובר לפינה השמאלית העליונה. האזור גדל וסופג שכנים באותו צבע. צבעו את כל הקיר בצבע אחד תוך 12 מהלכים.');
    var N=5,LIM=12,cols=['#d04a4a','#4a7ad0','#f0d050','#50b060'],grid,start,moves=0,i,j;
    function mk(){var a=[];for(i=0;i<N;i++){a[i]=[];for(j=0;j<N;j++)a[i][j]=Math.floor(Math.random()*4);}return a;}
    function reg(a){var seen={},st=[[0,0]],c=a[0][0],out=[];seen['0,0']=1;while(st.length){var p=st.pop();out.push(p);[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var x=p[0]+d[0],y=p[1]+d[1],k=x+','+y;if(x<0||y<0||x>=N||y>=N||seen[k]||a[x][y]!==c)return;seen[k]=1;st.push([x,y]);});}return out;}
    function apply(a,c){var r=reg(a);r.forEach(function(p){a[p[0]][p[1]]=c;});}
    function copy(a){return a.map(function(r){return r.slice();});}
    function greedy(a){var b=copy(a),n=0;while(!done(b)&&n<60){var best=-1,bs=-1;for(var c=0;c<4;c++){if(c===b[0][0])continue;var t=copy(b);apply(t,c);var s=reg(t).length;if(s>bs){bs=s;best=c;}}apply(b,best);n++;}return n;}
    function done(a){for(var x=0;x<N;x++)for(var y=0;y<N;y++)if(a[x][y]!==a[0][0])return false;return true;}
    var tries=0;do{start=mk();tries++;}while((greedy(start)>9||done(start))&&tries<300);
    grid=copy(start);
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px 0;min-height:22px',null,box);
    var area=el('div','display:grid;grid-template-columns:repeat('+N+',40px);gap:2px;justify-content:center;margin:6px auto;direction:ltr',null,box),cells=[];
    for(i=0;i<N;i++)for(j=0;j<N;j++)cells.push(el('div','width:40px;height:40px;border-radius:6px',null,area));
    function draw(){for(var x=0;x<N;x++)for(var y=0;y<N;y++)cells[x*N+y].style.background=cols[grid[x][y]];info.textContent='מהלכים: '+moves+' מתוך '+LIM;}
    function pick(c){if(g.dead||g.won||c===grid[0][0])return;apply(grid,c);moves++;C.sfx('pick');blip(260+c*80,0,.07);draw();
      if(done(grid)){info.textContent='כל הקיר באותו צבע!';C.sfx('ok');g.later(function(){g.win('הקיר נצבע כולו. המעבר נפתח.');},400);return;}
      if(moves>=LIM){C.sfx('bad');info.textContent='נגמרו המהלכים. הלוח מתאפס.';g.later(function(){grid=copy(start);moves=0;draw();},900);}}
    var row=el('div','display:flex;justify-content:center;gap:10px;margin:10px 0',null,box);
    cols.forEach(function(c,k){var b=el('button',BTN+'width:56px;height:56px;background:'+c+';border-color:#fff',null,row);b.onclick=function(){pick(k);};});
    draw();
    g.solve=function(){var n=0;while(!done(grid)&&n<80){var best=-1,bs=-1;for(var c=0;c<4;c++){if(c===grid[0][0])continue;var t=copy(grid);apply(t,c);var s=reg(t).length;if(s>bs){bs=s;best=c;}}apply(grid,best);n++;}draw();g.win('הקיר נצבע כולו. המעבר נפתח.');};
  });}catch(e){ERR('flood',e);}
  /* הכספת: "שבץ הזהב" - נונוגרם 5x5 לפי מספרי השורות והעמודות */
  try{variant('b_vault','nono',function(box,g){
    head(box,'🧩 שבץ הזהב','המספרים ליד כל שורה ועמודה אומרים כמה משבצות מסומנות ברצף, לפי הסדר. סמנו משבצות בלחיצה כך שכל המספרים יתאימו.');
    var N=5,sol,i,j,tries=0,cur=[];
    function runs(a){var r=[],c=0;a.forEach(function(v){if(v)c++;else if(c){r.push(c);c=0;}});if(c)r.push(c);return r.length?r:[0];}
    function rowOf(m,x){return m[x];}function colOf(m,y){return m.map(function(r){return r[y];});}
    do{sol=[];for(i=0;i<N;i++){sol[i]=[];for(j=0;j<N;j++)sol[i][j]=Math.random()<.55?1:0;}tries++;
      var ok=true;for(i=0;i<N;i++){if(!rowOf(sol,i).some(Boolean)||!colOf(sol,i).some(Boolean))ok=false;}}while(!ok&&tries<200);
    for(i=0;i<N;i++){cur[i]=[];for(j=0;j<N;j++)cur[i][j]=0;}
    var rh=sol.map(function(r){return runs(r);}),ch=[];for(j=0;j<N;j++)ch.push(runs(colOf(sol,j)));
    var msg=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px 0;min-height:22px','סמנו את המשבצות',box);
    var area=el('div','display:grid;grid-template-columns:70px repeat('+N+',42px);gap:2px;justify-content:center;margin:8px auto;direction:ltr;align-items:center',null,box),cells=[];
    el('div','',null,area);
    for(j=0;j<N;j++)el('div','font-size:13px;color:#ffe9b0;text-align:center;line-height:1.1;white-space:pre',ch[j].join('\n'),area);
    for(i=0;i<N;i++){el('div','font-size:14px;color:#ffe9b0;text-align:right;padding-right:6px',rh[i].join(' '),area);
      for(j=0;j<N;j++)(function(x,y){var c=el('div','width:42px;height:42px;border-radius:6px;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.25);cursor:pointer;touch-action:manipulation',null,area);cells.push(c);
        c.onclick=function(){if(g.dead||g.won)return;cur[x][y]^=1;paint();C.sfx('pick');chk();};})(i,j);}
    function paint(){for(var x=0;x<N;x++)for(var y=0;y<N;y++)cells[x*N+y].style.background=cur[x][y]?'#e0b030':'rgba(255,255,255,.12)';}
    function same(a,b){return a.length===b.length&&a.every(function(v,k){return v===b[k];});}
    function chk(){for(var x=0;x<N;x++){if(!same(runs(rowOf(cur,x)),rh[x])||!same(runs(colOf(cur,x)),ch[x])){msg.textContent='עוד לא מתאים';return;}}
      msg.textContent='הלוח מתאים!';C.sfx('ok');g.later(function(){g.win('הזהב מסודר. הכספת נפתחת.');},400);}
    g.solve=function(){for(var x=0;x<N;x++)for(var y=0;y<N;y++)cur[x][y]=sol[x][y];paint();g.win('הזהב מסודר. הכספת נפתחת.');};
  });}catch(e){ERR('nono',e);}

  /* ===== חפצים ===== */
  /* המסדרון: שעון קוקייה על הקיר, הציפור יוצאת ומצפצפת כל כמה שניות */
  try{var k1=gp(2.4,1.9,21.19,PI),bird,pend,lastC=-1;
    ad(k1,gB,sm(0x6a3a1a,.8),.34,.3,.12,0,0,0);ad(k1,gB,sm(0x5a2a10,.8),.42,.1,.14,0,.2,0);ad(k1,gB,sm(0x1a1208,.9),.12,.1,.02,0,.06,.06);
    ad(k1,gC,sm(0xf4ecd8,.6),.07,.01,.07,0,-.03,.075).rotation.x=PI/2;
    bird=new T.Group();bird.position.set(0,.06,.02);k1.add(bird);ad(bird,gS,sm(0xe0b030,.6),.035,.03,.03,0,0,0);ad(bird,gB,sm(0xd04020,.6),.015,.008,.015,0,-.005,.04);
    pend=new T.Group();pend.position.set(0,-.1,.07);k1.add(pend);ad(pend,gC,sm(0xc09a30,.3,.8),.004,.18,.004,0,-.1,0);ad(pend,gC,sm(0xc09a30,.3,.8),.04,.01,.04,0,-.2,0).rotation.x=PI/2;
    k1.userData.r58=1;
    anims.push(function(t){if(!inRoom('basement_hall'))return;pend.rotation.z=Math.sin(t*3.1)*.25;var ph=t%10,out=ph<1.6?Math.sin(ph/1.6*PI):0;bird.position.z=.02+out*.07;
      var n=Math.floor(t/10);if(n!==lastC&&ph<.05){lastC=n;blip(880,660,.1);}});
    item('b58_cuckoo',2.4,1.9,21.19,.7,['שעון קוקייה 🐦. הציפור יוצאת רק כשהיא מרגישה בנוח.','הוא מראה זמן שרק הוא מבין. הציפור מפגרת בקפדנות.','קוקייה! ואחרי זה שקט עמוק.']);
    F('obj_cuckoo','basement_hall');F('snd_cuckoo','basement_hall');}catch(e){ERR('cuckoo',e);}
  /* הכספת: גלובוס זהב מסתובב על כן */
  try{var k2=gp(-1.5,0,35.8,0),gl=new T.Group();
    ad(k2,gC,sm(0x3a2a1a,.7),.18,.04,.18,0,.02,0);ad(k2,gC,sm(0x3a2a1a,.7),.03,.5,.03,0,.28,0);ad(k2,gC,sm(0x3a2a1a,.7),.14,.03,.14,0,.55,0);
    gl.position.set(0,.8,0);k2.add(gl);ad(gl,gS,sm(0x2a6ab0,.4,.2),.22,.22,.22,0,0,0);
    ad(gl,gS,sm(0xd0b040,.4,.7),.1,.07,.1,.12,.07,.14);ad(gl,gS,sm(0xd0b040,.4,.7),.08,.12,.08,-.14,-.03,.12);ad(gl,gS,sm(0xd0b040,.4,.7),.09,.06,.09,.02,.1,-.19);
    ad(k2,gC,sm(0xc09a30,.3,.8),.012,.5,.012,.25,.8,0).rotation.z=0;
    k2.userData.r58=1;anims.push(function(t){if(!inRoom('b_vault'))return;gl.rotation.y=t*.7;});
    item('b58_globe',-1.5,.8,35.8,.7,['גלובוס זהב-כחול 🌍. הוא מסתובב לאט, כמו ועדה.','כל היבשות מוזהבות. אין עליו את הכספת.','מישהו סימן עליו מקום ובסוף שכח איפה.']);
    F('obj_globe','b_vault');}catch(e){ERR('globe',e);}
  /* הכביסה: קערת דג זהב עם דג שוחה במעגל */
  try{var k3=gp(-10.0,0,32.4,0),fh;
    ad(k3,gB,sm(0x6a4a2a,.9),.5,.55,.4,0,.28,0);
    ad(k3,gS,new T.MeshStandardMaterial({color:0x9ad0ff,transparent:true,opacity:.35,roughness:.1}),.17,.15,.17,0,.7,0);
    fh=new T.Group();fh.position.set(0,.7,0);k3.add(fh);ad(fh,gS,sm(0xff8a20,.5,0,0x803000),.045,.03,.02,.09,0,0);ad(fh,gB,sm(0xff6a10,.5),.02,.035,.005,.045,0,0);
    ad(k3,gS,sm(0x3a7a3a,.8),.025,.07,.025,-.05,.6,.03);
    k3.userData.r58=1;anims.push(function(t){if(!inRoom('b_laundry'))return;fh.rotation.y=-t*1.6;fh.position.y=.7+Math.sin(t*2)*.02;});
    item('b58_fish',-10.0,.7,32.4,.7,['דג זהב בקערה 🐠. הוא מקיף את הקערה בסבלנות של בעל מקצוע.','הוא שוכח הכול כל סיבוב. זה מה שמחזיק אותו שמח.','בלוב לוב. אף אחד לא מבין אותו, כולל הדג.']);
    F('obj_fish','b_laundry');}catch(e){ERR('fish',e);}
  /* המעבר הסודי: שלושה כדורי אור מסתובבים סביב אבן */
  try{var k4=gp(9.6,0,32.6,0),ob=[],o4;
    ad(k4,gC,sm(0x4a4a50,.9),.22,.3,.22,0,.15,0);
    var om=new T.MeshBasicMaterial({color:0x80ffb0});
    for(o4=0;o4<3;o4++)ob.push(ad(k4,gS,om,.04,.04,.04,0,.75,0));
    k4.userData.r58=1;anims.push(function(t){if(!inRoom('b_secret'))return;for(var q=0;q<3;q++){var a=t*1.4+q*2.094;ob[q].position.set(Math.cos(a)*.22,.75+Math.sin(t*2+q)*.06,Math.sin(a)*.22);}});
    item('b58_orbs',9.6,.75,32.6,.7,['שלושה כדורי אור רוקדים סביב אבן 🟢. הם מסרבים לעמוד בשורה.','אור ירקרק בלי חשמל. הצוות המקצועי מתנצל.','האבן נראית רגועה. הכדורים עושים עליה כל הרעש.']);
    F('obj_orbs','b_secret');}catch(e){ERR('orbs',e);}
  /* המחסן: יו-יו על מעמד קופץ מעלה ומטה */
  try{var k5=gp(7.7,0,26.1,0),yo;
    ad(k5,gC,sm(0x6a4a2a,.9),.04,.9,.04,0,.45,0);ad(k5,gB,sm(0x6a4a2a,.9),.3,.03,.03,.14,.9,0);ad(k5,gB,sm(0x3a2a1a,.9),.3,.03,.3,0,.015,0);
    yo=new T.Group();yo.position.set(.26,.5,0);k5.add(yo);
    var ym=sm(0xd04a4a,.5);ad(yo,gC,ym,.06,.015,.06,0,0,0).rotation.z=PI/2;
    var yst=ad(k5,gC,sm(0xeeeeee,.9),.003,.4,.003,.26,.7,0);
    k5.userData.r58=1;anims.push(function(t){if(!inRoom('b_storage'))return;var u=(Math.sin(t*2.4)+1)/2;yo.position.y=.9-.03-u*.55;yo.rotation.x=t*8;yst.scale.y=(.88-yo.position.y)/1; yst.position.y=(.88+yo.position.y)/2;});
    item('b58_yoyo',7.7,.6,26.1,.6,['יו-יו אדום על מעמד 🪀. עולה ויורד בלי להתלונן.','הוא עושה את אותו הדבר שוב ושוב. נשמע מוכר?','החוט נראה דק, אבל הוא חזק מהמצב הרוח שלי.']);
    F('obj_yoyo','b_storage');}catch(e){ERR('yoyo',e);}
  }catch(e){console.error('r58_basement',e);}
});
