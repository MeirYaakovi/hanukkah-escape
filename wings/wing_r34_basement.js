addWing('r34_basement',function(C){
  /* ריצה 34: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r34force=true כופה) ושלושה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r34_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r34_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r34:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r34=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r34force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r34games=C.r34games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* היקב: "מזיגת היין" - שתי קנקנים (3 ו-5 ליטר), למדוד בדיוק 4 */
  try{variant('b_cellar','winejugs',function(box,g){
    head(box,'🍷 מזיגת היין','יש קנקן של 3 ליטר וקנקן של 5 ליטר, בלי סימונים. צריך למדוד בדיוק 4 ליטר בקנקן הגדול.');
    var cap=[3,5],v=[0,0],info=el('div','text-align:center;font-size:20px;min-height:30px;color:#ffd0d8;margin-bottom:6px;direction:ltr','',box);
    var row=el('div','display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0',null,box);
    function upd(){info.textContent='🍷 '+v[0]+'/3   |   🍷 '+v[1]+'/5';}
    var ops=[['מלא את הקטן',function(s){s[0]=3;}],['מלא את הגדול',function(s){s[1]=5;}],['רוקן את הקטן',function(s){s[0]=0;}],['רוקן את הגדול',function(s){s[1]=0;}],
      ['מזוג קטן לגדול',function(s){var d=Math.min(s[0],5-s[1]);s[0]-=d;s[1]+=d;}],['מזוג גדול לקטן',function(s){var d=Math.min(s[1],3-s[0]);s[1]-=d;s[0]+=d;}]],btns=[];
    function press(i){if(g.dead)return;ops[i][1](v);C.sfx('pick');blip(300+v[1]*60,0,.08);upd();
      if(v[1]===4)g.later(function(){g.win('בדיוק ארבעה ליטר. הקנקן מלא עד הקו.');},300);}
    ops.forEach(function(o,i){btns.push(el('button',BTN+'font-size:15px;padding:6px',o[0],row));btns[i].onclick=function(){press(i);};});
    upd();
    g.solve=function(){var q=[[0,0,[]]],seen={'0,0':1};
      while(q.length){var c=q.shift(),k;if(c[1]===4){c[2].forEach(press);return;}
        for(var i=0;i<6;i++){var s=[c[0],c[1]];ops[i][1](s);k=s[0]+','+s[1];if(!seen[k]){seen[k]=1;q.push([s[0],s[1],c[2].concat(i)]);}}}};
  });}catch(e){ERR('winejugs',e);}
  /* המחסן: "לוח הנרות" - ארבע על ארבע, מספרים בצדי השורות והעמודות אומרים כמה נרות דולקים */
  try{variant('b_storage','candlegrid',function(box,g){
    head(box,'🕯️ לוח הנרות','המספרים בצדדים אומרים כמה נרות דולקים בכל שורה ובכל עמודה. הדליקו נרות עד שכל המספרים מתאימים.');
    var N=4,hid=[],on=[],cells=[],rc=[],cc=[],i,j;
    do{hid=[];on=[];for(i=0;i<N;i++){hid.push([]);on.push([]);for(j=0;j<N;j++){hid[i].push(Math.random()<.45?1:0);on[i].push(0);}}}while(hid.join().split('1').length<5);
    for(i=0;i<N;i++){rc.push(hid[i].reduce(function(a,b){return a+b;},0));cc.push(hid.reduce(function(a,r){return a+r[i];},0));}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','',box);
    var grid=el('div','display:grid;grid-template-columns:30px repeat(4,60px);gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    var rl=[];
    function chk(){var ok=true,bad=0;for(var r=0;r<N;r++){var sr=on[r].reduce(function(a,b){return a+b;},0);rl[r].style.color=sr===rc[r]?'#9f9':'#fff';if(sr!==rc[r])ok=false;}
      for(var c=0;c<N;c++){var sc=0;for(var r2=0;r2<N;r2++)sc+=on[r2][c];cl[c].style.color=sc===cc[c]?'#9f9':'#fff';if(sc!==cc[c])ok=false;}
      return ok;}
    var cl=[];
    function tap(r,c){if(g.dead)return;on[r][c]^=1;cells[r][c].textContent=on[r][c]?'🕯️':'▫️';cells[r][c].style.background=on[r][c]?'rgba(255,200,80,.3)':'rgba(255,255,255,.1)';C.sfx('pick');blip(300+c*80+r*40,0,.07);
      if(chk())g.later(function(){g.win('כל המספרים מתאימים. הלוח דולק.');},300);}
    for(i=0;i<N;i++){cells.push([]);rl.push(null);}
    for(i=0;i<N;i++){rl[i]=el('div','font-size:20px;text-align:center;align-self:center','',null);}
    for(j=0;j<N;j++)cl.push(el('div','font-size:20px;text-align:center','',null));
    el('div','',' ',grid);cl.forEach(function(d,k){d.textContent=String(cc[k]);grid.appendChild(d);});
    for(i=0;i<N;i++){rl[i].textContent=String(rc[i]);grid.appendChild(rl[i]);
      for(j=0;j<N;j++)(function(r,c){var b=el('button',BTN+'width:60px;height:52px;font-size:24px','▫️',grid);cells[r].push(b);b.onclick=function(){tap(r,c);};})(i,j);}
    chk();info.textContent='ירוק אומר שהשורה או העמודה מתאימה.';
    g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(on[r][c]!==hid[r][c])tap(r,c);};
  });}catch(e){ERR('candlegrid',e);}

  /* ===== חפצים ===== */
  /* מחסן: שרך בעציץ עם עלים מתנדנדים */
  try{var a1=gp(13.0,0,28.9,0),lv=[];
    ad(a1,gC,sm(0x9a4a28,.8),.22,.28,.22,0,.14,0);ad(a1,gC,sm(0x3a2418,.9),.2,.02,.2,0,.29,0);
    for(var i=0;i<5;i++){var pv=new T.Group();pv.position.set(0,.3,0);pv.rotation.y=i*1.26;a1.add(pv);var l=ad(pv,gB,sm(0x2f8a3a,.8),.05,.01,.4,0,.1,.2);l.rotation.x=-.5-(i%2)*.2;lv.push(pv);}
    anims.push(function(t){if(!inRoom('b_storage'))return;for(var i=0;i<5;i++)lv[i].rotation.z=Math.sin(t*1.2+i)*.07;});
    item('b34_fern',13.0,.5,28.9,.7,['שרך בעציץ 🌿. גדל במרתף בלי שמש. עקשן.','העלים מתנדנדים. אולי יש טיוטה, אולי הוא מחייך.','מישהו משקה אותו בסתר. הקרקע לחה.']);
    F('fern','b_storage');}catch(e){ERR('fern',e);}
  /* יקב: פנס שמן מתנדנד על קיר */
  try{var a2=gp(-13.3,0,26.8,PI/2),lp,gl;
    ad(a2,gB,sm(0x2a2a2e,.6,.5),.04,.04,.3,0,1.85,.15);
    lp=new T.Group();lp.position.set(0,1.85,.3);a2.add(lp);
    ad(lp,gB,sm(0x2a2a2e,.6,.5),.01,.2,.01,0,-.1,0);ad(lp,gC,sm(0x2a2a2e,.6,.5),.1,.03,.1,0,-.22,0);ad(lp,gC,sm(0xffd070,.3,0,0x8a5010),.07,.1,.07,0,-.3,0);ad(lp,gC,sm(0x2a2a2e,.6,.5),.09,.02,.09,0,-.4,0);
    anims.push(function(t){if(!inRoom('b_cellar'))return;lp.rotation.z=Math.sin(t*1.5)*.12;});
    item('b34_lantern',-12.9,1.5,26.8,.7,['פנס שמן 🏮 מתנדנד על הקיר. אור חם וצהבהב.','הוא מתנדנד בלי רוח. אולי משהו עובר במרתף.','בפנס עוד נר קטן. כמו בחג.']);
    F('lantern','b_cellar');}catch(e){ERR('lantern',e);}
  /* כביסה: חלון עגול קטן עם ירח וענן */
  try{var a3=gp(-13.7,0,34.0,PI/2),cl;
    ad(a3,gC,sm(0x4a3a2a,.8),.4,.03,.4,0,2.2,.01).rotation.x=PI/2;
    var sky=ad(a3,gC,sm(0x101a3a,.6,0,0x0a1030),.33,.03,.33,0,2.2,.03);sky.rotation.x=PI/2;
    ad(a3,gS,sm(0xfff2c0,.5,0,0x887744),.07,.07,.02,.08,2.27,.05);
    cl=ad(a3,gS,sm(0xb0b8d0,.9,0,0x202838),.1,.04,.02,0,2.18,.055);
    ad(a3,gB,sm(0x4a3a2a,.8),.35,.02,.03,0,2.2,.06);ad(a3,gB,sm(0x4a3a2a,.8),.02,.35,.03,0,2.2,.06);
    anims.push(function(t){if(!inRoom('b_laundry'))return;cl.position.x=-.22+((t*.05)%1)*.44;});
    item('b34_window',-13.3,2.2,34.0,.7,['חלון עגול 🌙. מבעדו רואים ירח מעל הגג.','ענן קטן חוצה את הירח לאט.','אור הירח נכנס. הכביסה זוהרת קצת.']);
    F('window','b_laundry');}catch(e){ERR('window',e);}
  }catch(e){console.error('r34_basement',e);}
});
