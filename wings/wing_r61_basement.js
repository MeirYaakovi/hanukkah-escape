addWing('r61_basement',function(C){
  /* ריצה 61: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r61force=true כופה) וארבעה חפצים. */
  try{
    var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r61_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r61_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r61:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r61=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r61force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r61games=C.r61games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* היקב: "מדפי הבקבוקים" - מסובבים שורות ועמודות עד שהמדפים תואמים את התבנית */
  try{variant('b_cellar','shelves',function(box,g){
    head(box,'🍾 מדפי הבקבוקים','החליקו שורות (◀) ועמודות (▼) במעגל, עד שסידור הבקבוקים בלוח הגדול זהה לתבנית הקטנה.');
    var N=4,cols=['#c0392b','#2e86c1','#d4ac0d','#27ae60'],tgt=[],cur,i,j,k;
    for(i=0;i<N;i++){tgt[i]=[];for(j=0;j<N;j++)tgt[i][j]=(i+j*2+(i>1?1:0))%4;}
    var all=[];for(i=0;i<N;i++)for(j=0;j<N;j++)all.push(tgt[i][j]);all=shuf(all);for(k=0;k<16;k++)tgt[(k/4)|0][k%4]=all[k];
    function cp(a){return a.map(function(r){return r.slice();});}
    function sr(a,r){a[r].unshift(a[r].pop());}
    function sc(a,c){var t=a[N-1][c];for(var x=N-1;x>0;x--)a[x][c]=a[x-1][c];a[0][c]=t;}
    function eq(){for(var x=0;x<N;x++)for(var y=0;y<N;y++)if(cur[x][y]!==tgt[x][y])return false;return true;}
    var n=0;do{cur=cp(tgt);for(k=0;k<9;k++){if(Math.random()<.5)sr(cur,Math.floor(Math.random()*N));else sc(cur,Math.floor(Math.random()*N));}n++;}while(eq()&&n<20);
    var pv=el('div','display:grid;grid-template-columns:repeat(4,16px);gap:2px;justify-content:center;margin:4px auto;direction:ltr',null,box);
    for(i=0;i<N;i++)for(j=0;j<N;j++)el('div','width:16px;height:16px;border-radius:50%;background:'+cols[tgt[i][j]],null,pv);
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:2px 0;min-height:22px','התאימו ללוח הקטן',box);
    var area=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:3px;justify-content:center;margin:6px auto;direction:ltr',null,box),cells=[];
    for(i=0;i<=N;i++)for(j=0;j<=N;j++){
      if(i===0&&j===0){el('div','',null,area);continue;}
      if(i===0){(function(c){var b=el('button',BTN,'▼',area);b.onclick=function(){mv(function(){sc(cur,c);});};})(j-1);continue;}
      if(j===0){(function(r){var b=el('button',BTN,'◀',area);b.onclick=function(){mv(function(){sr(cur,r);});};})(i-1);continue;}
      cells.push(el('div','width:48px;height:48px;border-radius:50%;box-sizing:border-box;border:3px solid rgba(255,255,255,.35)',null,area));}
    function draw(){for(var x=0;x<N;x++)for(var y=0;y<N;y++)cells[x*N+y].style.background=cols[cur[x][y]];}
    function mv(f){if(g.dead||g.won)return;f();C.sfx('pick');blip(300+Math.random()*200,0,.06);draw();if(eq()){info.textContent='המדפים מסודרים!';C.sfx('ok');g.later(function(){g.win('הבקבוקים בסדר. המעבר נפתח.');},400);}}
    draw();
    g.solve=function(){cur=cp(tgt);draw();g.win('הבקבוקים בסדר. המעבר נפתח.');};
  });}catch(e){ERR('shelves',e);}
  /* המחסן: "שני סוגי ארגזים" - טקוזו 4x4: שני מכל סוג בכל שורה ועמודה, בלי שלושה ברצף */
  try{variant('b_storage','crates',function(box,g){
    head(box,'📦 שני סוגי ארגזים','לחצו על משבצת להחלפה בין ארגז זהב לארגז עץ. בכל שורה ובכל עמודה בדיוק שני מכל סוג, ואסור שלושה זהים ברצף. המשבצות הנעולות קבועות.');
    var N=4,sol,fix=[],cur=[],i,j,tries=0;
    var rows=[[0,0,1,1],[0,1,0,1],[0,1,1,0],[1,0,0,1],[1,0,1,0],[1,1,0,0]];
    function bal(a){for(var c=0;c<N;c++){var s=0;for(var r=0;r<N;r++)s+=a[r][c];if(s!==2)return false;}return true;}
    function tri(a){var r,c;for(r=0;r<N;r++)for(c=0;c<N-2;c++)if(a[r][c]===a[r][c+1]&&a[r][c]===a[r][c+2])return true;
      for(c=0;c<N;c++)for(r=0;r<N-2;r++)if(a[r][c]===a[r+1][c]&&a[r][c]===a[r+2][c])return true;return false;}
    do{sol=[];for(i=0;i<N;i++)sol.push(rows[Math.floor(Math.random()*6)].slice());tries++;}while((!bal(sol)||tri(sol))&&tries<2000);
    var idx=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,6);
    for(i=0;i<N;i++){fix[i]=[];cur[i]=[];for(j=0;j<N;j++){fix[i][j]=idx.indexOf(i*N+j)>=0;cur[i][j]=fix[i][j]?sol[i][j]:-1;}}
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:2px 0;min-height:22px','מלאו את כל הלוח',box);
    var area=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:4px;justify-content:center;margin:8px auto;direction:ltr',null,box),cells=[];
    for(i=0;i<N;i++)for(j=0;j<N;j++)(function(x,y){var c=el('button',BTN+'width:56px;height:56px;font-size:24px',null,area);cells.push(c);
      c.onclick=function(){if(g.dead||g.won||fix[x][y])return;cur[x][y]=cur[x][y]<0?1:cur[x][y]===1?0:-1;C.sfx('pick');draw();chk();};})(i,j);
    function draw(){for(var x=0;x<N;x++)for(var y=0;y<N;y++){var c=cells[x*N+y],v=cur[x][y];c.textContent=v<0?'':(v?'⬜':'🟫');c.style.background=v<0?'rgba(255,255,255,.1)':v?'#d4ac0d':'#6a4a2a';c.style.outline=fix[x][y]?'3px solid #fff':'none';c.style.outlineOffset='-5px';}}
    function full(){for(var x=0;x<N;x++)for(var y=0;y<N;y++)if(cur[x][y]<0)return false;return true;}
    function chk(){if(!full())return;if(bal(cur)&&!tri(cur)){var ok=true;for(var x=0;x<N;x++){var s=0;for(var y=0;y<N;y++)s+=cur[x][y];if(s!==2)ok=false;}
      if(ok){info.textContent='הכול מסודר!';C.sfx('ok');g.later(function(){g.win('הארגזים מסודרים. המחסן נפתח.');},400);return;}}
      info.textContent='משהו עוד לא מסתדר';C.sfx('bad');}
    draw();
    g.solve=function(){for(var x=0;x<N;x++)for(var y=0;y<N;y++)cur[x][y]=sol[x][y];draw();g.win('הארגזים מסודרים. המחסן נפתח.');};
  });}catch(e){ERR('crates',e);}

  /* ===== חפצים ===== */
  /* הדוד: כדור פלזמה עם קשתות חשמל */
  try{var k1=gp(2.5,0,25.6,0),arcs=[],arcG=[],a1,lt=0;
    ad(k1,gC,sm(0x2a2a30,.5,.5),.2,.05,.2,0,.025,0);ad(k1,gC,sm(0x2a2a30,.5,.5),.08,.25,.08,0,.18,0);
    ad(k1,gC,sm(0x4a4a58,.4,.6),.14,.04,.14,0,.32,0);
    ad(k1,gS,new T.MeshStandardMaterial({color:0xc8b0ff,transparent:true,opacity:.22,roughness:.1}),.26,.26,.26,0,.62,0);
    ad(k1,gS,new T.MeshBasicMaterial({color:0xff80ff}),.045,.045,.045,0,.62,0);
    var am=new T.MeshBasicMaterial({color:0xb090ff});
    for(a1=0;a1<5;a1++){var ag=new T.Group();ag.position.set(0,.62,0);k1.add(ag);ad(ag,gB,am,.012,.012,.2,0,0,.14);arcG.push(ag);}
    k1.userData.r61=1;
    anims.push(function(t){if(!inRoom('b_boiler'))return;if(t-lt>.12){lt=t;for(var q=0;q<5;q++){arcG[q].rotation.y=Math.random()*6.28;arcG[q].rotation.x=(Math.random()-.5)*2.4;arcG[q].scale.z=.6+Math.random()*.4;}}});
    item('b61_plasma',2.5,.62,25.6,.6,['כדור פלזמה 🔮. כשנוגעים בו הברק רץ אל האצבע. אל תנסו.','הקשתות מחליפות כיוון כל רגע. אולי גם הן לא החליטו.','חשמל סטטי בקופסה. הדוד מקנא.']);
    F('obj_plasma','b_boiler');}catch(e){ERR('plasma',e);}
  /* היקב: צב שהולך במעגל איטי */
  try{var k2=gp(-7.9,0,23.8,0),tt=new T.Group(),legs=[];
    k2.add(tt);
    ad(tt,gS,sm(0x4a7a3a,.8),.22,.11,.28,0,.12,0);ad(tt,gS,sm(0x6a9a4a,.8),.14,.05,.18,0,.2,0);
    ad(tt,gS,sm(0x8aaa5a,.8),.07,.06,.08,0,.1,.3);
    ad(tt,gS,sm(0x111111,.5),.012,.012,.012,.03,.12,.37);ad(tt,gS,sm(0x111111,.5),.012,.012,.012,-.03,.12,.37);
    var lp=[[.15,.1],[-.15,.1],[.15,-.12],[-.15,-.12]];
    for(var q2=0;q2<4;q2++){var lg=ad(tt,gS,sm(0x8aaa5a,.8),.045,.04,.06,lp[q2][0],.04,lp[q2][1]);legs.push(lg);}
    k2.userData.r61=1;
    anims.push(function(t){if(!inRoom('b_cellar'))return;var a=t*.35;tt.position.set(Math.sin(a)*.55,0,Math.cos(a)*.55);tt.rotation.y=a+PI/2;for(var q=0;q<4;q++)legs[q].position.z=lp[q][1]+Math.sin(t*4+q*PI*(q%2?1:0)+q)*.04;});
    item('b61_turtle',-7.9,.2,23.8,.8,['צב ירוק 🐢. הוא בדרך לכביסה כבר שלוש שנים.','הוא הולך במעגל ומגיע בדיוק בזמן, לפי הצב.','אין לחץ. הצב לא מכיר את המילה.']);
    F('obj_turtle','b_cellar');}catch(e){ERR('turtle',e);}
  /* המעבר הסודי: מנורת קסמים עם עשן עולה */
  try{var k3=gp(12.3,0,35.9,0),sk=[],q3;
    ad(k3,gC,sm(0x3a2a4a,.8),.2,.35,.2,0,.17,0);ad(k3,gC,sm(0x5a4a6a,.7),.25,.04,.25,0,.37,0);
    ad(k3,gS,sm(0xd4a830,.3,.8),.16,.09,.1,0,.46,0);ad(k3,gB,sm(0xd4a830,.3,.8),.1,.02,.03,.18,.5,0).rotation.z=.5;
    ad(k3,gB,sm(0xd4a830,.3,.8),.03,.06,.02,-.17,.5,0);ad(k3,gS,sm(0xd4a830,.3,.8),.05,.03,.05,0,.56,0);
    var smk=new T.MeshBasicMaterial({color:0x9a8aff,transparent:true,opacity:.45});
    for(q3=0;q3<4;q3++)sk.push(ad(k3,gS,smk,.05,.05,.05,0,.6,0));
    k3.userData.r61=1;
    anims.push(function(t){if(!inRoom('b_secret'))return;for(var q=0;q<4;q++){var u=((t*.3+q/4)%1);sk[q].position.set(Math.sin(u*9+q)*.05*u*3,.6+u*.9,Math.cos(u*7+q)*.04*u*3);var s=.03+u*.09*(1-u*.4);sk[q].scale.set(s,s,s);}});
    item('b61_lamp',12.3,.5,35.9,.6,['מנורת קסמים 🪔. העשן עולה, אבל הג׳יני בחופשה.','שפשפו אותה כמה שתרצו. נשארה בדיקת שלוש משאלות.','יש בה עשן סגול ושקט רב.']);
    F('obj_lamp','b_secret');}catch(e){ERR('lamp',e);}
  /* המסדרון: דובי צעצוע יושב על ארגז ומנופף */
  try{var k4=gp(6.6,0,20.7,PI),arm;
    ad(k4,gB,sm(0x6a4a2a,.9),.4,.3,.4,0,.15,0);
    ad(k4,gS,sm(0xb07a3a,.9),.15,.17,.13,0,.42,0);ad(k4,gS,sm(0xb07a3a,.9),.11,.1,.1,0,.65,0);
    ad(k4,gS,sm(0xd4a870,.9),.05,.04,.03,0,.62,.09);ad(k4,gS,sm(0x111111,.5),.015,.015,.015,0,.64,.12);
    ad(k4,gS,sm(0xb07a3a,.9),.04,.04,.03,.08,.73,0);ad(k4,gS,sm(0xb07a3a,.9),.04,.04,.03,-.08,.73,0);
    ad(k4,gS,sm(0x111111,.5),.012,.012,.012,.04,.67,.09);ad(k4,gS,sm(0x111111,.5),.012,.012,.012,-.04,.67,.09);
    ad(k4,gS,sm(0xb07a3a,.9),.05,.05,.07,.1,.32,.1);ad(k4,gS,sm(0xb07a3a,.9),.05,.05,.07,-.1,.32,.1);
    ad(k4,gB,sm(0xd04a4a,.7),.14,.03,.02,0,.55,.06);
    arm=new T.Group();arm.position.set(-.13,.5,0);k4.add(arm);ad(arm,gS,sm(0xb07a3a,.9),.045,.1,.045,0,.09,0);
    k4.userData.r61=1;
    anims.push(function(t){if(!inRoom('basement_hall'))return;arm.rotation.z=-.5+Math.sin(t*5)*.4;});
    item('b61_teddy',6.6,.45,20.7,.6,['דובי צעצוע 🧸 מנופף. כבר שנים אף אחד לא מנופף חזרה.','הוא ישב על הארגז הזה לפני כולם. ויתר על להתלונן.','הוא מנופף גם כשאין אף אחד. זה אופי.']);
    F('obj_teddy','basement_hall');}catch(e){ERR('teddy',e);}
  }catch(e){console.error('r61_basement',e);}
});
