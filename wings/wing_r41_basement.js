addWing('r41_basement',function(C){
  /* ריצה 41: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r41force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r41_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r41_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r41:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r41=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r41force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r41games=C.r41games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* המרתף-יין: "קוד הפקק" - ניחוש קוד של 3 ספרות עם רמזים */
  try{variant('b_cellar','corkcode',function(box,g){
    head(box,'🍷 קוד הפקק','בחבית יש קוד סודי של 3 ספרות שונות (1 עד 6). אחרי כל ניחוש תראו כמה ספרות במקום הנכון וכמה נכונות אבל במקום אחר.');
    var sec=shuf([1,2,3,4,5,6]).slice(0,3),v=[1,2,3],vs=[],i;
    var log=el('div','text-align:center;font-size:17px;color:#ffd9a0;margin:6px 0;line-height:1.5;min-height:24px;direction:rtl',null,box);
    var row=el('div','display:flex;justify-content:center;gap:12px;margin:8px 0;direction:ltr',null,box);
    function upd(){for(var k=0;k<3;k++)vs[k].textContent=String(v[k]);}
    function bump(k,d){if(g.dead)return;v[k]=(v[k]-1+d+6)%6+1;C.sfx('pick');blip(220+v[k]*50,0,.06);upd();}
    function guess(){if(g.dead)return;var ex=0,pa=0,k,j;for(k=0;k<3;k++){if(v[k]===sec[k])ex++;else for(j=0;j<3;j++)if(v[k]===sec[j])pa++;}
      el('div','',v.join(' ')+'  ←  '+ex+' במקום, '+pa+' במקום אחר',log);C.sfx(ex===3?'ok':'bad');
      if(ex===3)g.later(function(){g.win('הפקק נפתח. היין זורם.');},300);}
    for(i=0;i<3;i++)(function(k){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:6px',null,row);
      var up=el('button',BTN+'width:56px','▲',col);vs[k]=el('div','font-size:30px;min-width:56px;text-align:center','1',col);var dn=el('button',BTN+'width:56px','▼',col);
      up.onclick=function(){bump(k,1);};dn.onclick=function(){bump(k,-1);};})(i);
    var gb=el('button',BTN+'display:block;margin:8px auto;padding:0 22px','נחשו',box);gb.onclick=guess;
    upd();
    g.solve=function(){for(var k=0;k<3;k++)v[k]=sec[k];upd();guess();};
  });}catch(e){ERR('corkcode',e);}
  /* חדר הכביסה: "חבל הכביסה" - מיון חולצות לפי אורך בהחלפת שכנות */
  try{variant('b_laundry','shirtline',function(box,g){
    head(box,'👕 חבל הכביסה','תלו את החולצות מהקצרה לארוכה (משמאל לימין). לחצו על חולצה ואז על חולצה אחרת כדי להחליף ביניהן.');
    var a=shuf([1,2,3,4,5]),sel=-1,bt=[],i,sw=[];
    while(a.every(function(x,k){return x===k+1;}))a=shuf(a);
    var row=el('div','display:flex;justify-content:center;align-items:flex-start;gap:8px;margin:12px 0;direction:ltr;border-top:3px solid #c9a46a;padding-top:6px',null,box);
    function draw(){for(var k=0;k<5;k++){bt[k].style.height=(26+a[k]*18)+'px';bt[k].textContent='👕';bt[k].style.borderColor=k===sel?'#ffe9b0':'rgba(255,255,255,.25)';}}
    function ok(){return a.every(function(x,k){return x===k+1;});}
    function tap(p){if(g.dead)return;C.sfx('pick');if(sel<0){sel=p;draw();return;}if(sel!==p){var t=a[sel];a[sel]=a[p];a[p]=t;sw.push([sel,p]);blip(300+p*40,0,.06);}sel=-1;draw();
      if(ok())g.later(function(){g.win('החולצות תלויות לפי הסדר. הכביסה מוכנה.');},300);}
    for(i=0;i<5;i++)(function(p){bt.push(el('button',BTN+'width:50px;align-items:flex-start',null,row));bt[p].onclick=function(){tap(p);};})(i);
    draw();
    g.solve=function(){sel=-1;for(var k=0;k<5;k++){var m=a.indexOf(k+1);if(m!==k)tap(k),tap(m);}};
  });}catch(e){ERR('shirtline',e);}

  /* ===== חפצים ===== */
  /* חדר האחסון: סוס נדנדה מתנדנד */
  try{var a3=gp(11.6,0,24.3,PI),hs=new T.Group();
    hs.position.set(0,.05,0);a3.add(hs);
    ad(hs,gB,sm(0x8a5a2a,.8),.7,.04,.1,0,0,0.12).scale.y=.04;
    ad(hs,gB,sm(0xb07a3a,.8),.5,.22,.1,0,.3,0);ad(hs,gB,sm(0xb07a3a,.8),.12,.3,.1,.26,.5,0).rotation.z=-.3;ad(hs,gB,sm(0x8a4a1a,.8),.1,.12,.12,.36,.62,0);
    ad(hs,gB,sm(0xb07a3a,.8),.06,.28,.06,-.2,.1,0);ad(hs,gB,sm(0xb07a3a,.8),.06,.28,.06,.18,.1,0);
    ad(hs,gS,sm(0x111111,.5),.02,.02,.02,.37,.65,.06);
    anims.push(function(t){if(!inRoom('b_storage'))return;hs.rotation.z=Math.sin(t*1.6)*.12;});
    item('b41_rockhorse',11.6,.4,24.3,.7,['סוס נדנדה ישן 🐴. הוא מתנדנד לבד.','הנדנדה חורקת בקצב קבוע. תקתק, תקתק.','ילד קטן ישב עליו פעם. עכשיו הוא שומר על הצעצועים.']);
    F('obj_rockhorse','b_storage');}catch(e){ERR('rockhorse',e);}
  /* המעבר הסודי: מעגל רונות זוהר מסתובב על הרצפה */
  try{var a4=gp(7.6,.02,35.9,0),rg,rn=[],i;
    rg=new T.Group();a4.add(rg);
    ad(a4,gC,sm(0x1a1a30,.9),.7,.01,.7,0,0,0);
    ad(rg,gC,sm(0x6080ff,.4,0,0x2040c0),.62,.012,.62,0,.01,0);ad(rg,gC,sm(0x1a1a30,.9),.55,.014,.55,0,.012,0);
    for(i=0;i<6;i++){var an=i/6*PI*2;rn.push(ad(rg,gB,sm(0x9ab8ff,.4,0,0x4060e0),.05,.02,.1,Math.sin(an)*.4,.03,Math.cos(an)*.4));rn[i].rotation.y=an;}
    anims.push(function(t){if(!inRoom('b_secret'))return;rg.rotation.y=t*.5;for(var i=0;i<6;i++)rn[i].scale.y=.02*(1+.6*Math.sin(t*2+i));});
    item('b41_runes',7.6,.1,35.9,.7,['מעגל רונות כחול זוהר ✨. הוא מסתובב לאט.','הסימנים משתנים כשמסתכלים עליהם. אולי זה כתב סודי.','המעגל מזמזם חרישית. כדאי לא לדרוך עליו.']);
    F('obj_runes','b_secret');}catch(e){ERR('runes',e);}
  }catch(e){console.error('r41_basement',e);}
});
