addWing('r60_basement',function(C){
  /* ריצה 56: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r60force=true כופה) וארבעה חפצים: דובי, קומקום נחושת, חנוכייה וקקטוס. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r60_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r60_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r60:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gTo=new T.TorusGeometry(1,.05,5,16);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r60=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r60force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r60games=C.r60games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* הכספת: "עכברי הכספת" - תופסים 7 עכברים לפני שבורחים 3 */
  try{variant('b_vault','mousewhack',function(box,g){
    var NEED=7,MAXESC=3;
    head(box,'🐭 עכברי הכספת','עכברים מציצים מהחורים בכספת. לחצו על כל עכבר לפני שהוא בורח. תפסו '+NEED+' עכברים, ואם '+MAXESC+' בורחים מתחילים מחדש.');
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;margin:8px auto',null,box);
    var cells=[],caught=0,esc=0,cur=-1,tmr=null,k;
    function upd(){info.textContent='נתפסו: '+caught+' מתוך '+NEED+'   |   ברחו: '+esc+' מתוך '+MAXESC;}
    function show(i,v){cells[i].textContent=v?'🐭':'🕳️';cells[i].style.background=v?'#6a5320':'rgba(255,255,255,.1)';}
    function hideCur(){if(cur>=0)show(cur,false);cur=-1;}
    function next(){if(g.dead)return;hideCur();var i;do{i=Math.floor(Math.random()*9);}while(i===cur);cur=i;show(i,true);
      tmr=g.later(function(){if(cur!==i)return;esc++;hideCur();C.sfx('bad');upd();
        if(esc>=MAXESC){info.textContent='ברחו '+MAXESC+' עכברים. מתחילים מחדש.';caught=0;esc=0;g.later(function(){upd();next();},1100);return;}
        g.later(next,350);},1250);}
    for(k=0;k<9;k++)(function(i){var b=el('button',BTN+'width:76px;height:76px;font-size:34px',null,grid);cells.push(b);show(i,false);
      b.onclick=function(){if(g.dead||cur!==i)return;clearTimeout(tmr);hideCur();caught++;C.sfx('pick');blip(520,700,.06);upd();
        if(caught>=NEED){info.textContent='תפסתם את כולם!';g.later(function(){g.win('כל העכברים נתפסו והכספת שקטה.');},400);return;}
        g.later(next,300);};})(k);
    upd();g.later(next,700);
    g.solve=function(){g.win('כל העכברים נתפסו והכספת שקטה.');};
  });}catch(e){ERR('mousewhack',e);}

  /* המעבר הסודי: "חשבון 24" - ארבעה מספרים, ארבע פעולות */
  try{variant('b_secret','make24',function(box,g){
    var SETS=[[3,3,8,8],[1,5,5,5],[4,7,8,8],[1,3,4,6],[2,3,5,12],[2,2,6,7]];
    function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
    function R(n,d){if(d<0){n=-n;d=-d;}var q=gcd(n,d);return {n:n/q,d:d/q};}
    function ap(a,b,o){return o==='+'?R(a.n*b.d+b.n*a.d,a.d*b.d):o==='-'?R(a.n*b.d-b.n*a.d,a.d*b.d):o==='*'?R(a.n*b.n,a.d*b.d):(b.n===0?null:R(a.n*b.d,a.d*b.n));}
    function fmt(a){return a.d===1?String(a.n):a.n+'/'+a.d;}
    function solveFrom(list){if(list.length===1)return list[0].n===24&&list[0].d===1?[]:null;
      for(var i=0;i<list.length;i++)for(var j=0;j<list.length;j++){if(i===j)continue;
        for(var oi=0;oi<4;oi++){var o='+-*/'.charAt(oi);var v=ap(list[i],list[j],o);if(!v)continue;
          var rest=list.filter(function(_,k){return k!==i&&k!==j;});rest.push(v);var s=solveFrom(rest);if(s)return [[i,j,o]].concat(s);}}
      return null;}
    var set=SETS[Math.floor(Math.random()*SETS.length)];
    head(box,'🔢 חשבון 24','משתמשים בכל ארבעת המספרים פעם אחת, עם חיבור, חיסור, כפל וחילוק, כדי להגיע בדיוק ל-24. בוחרים מספר, פעולה ומספר נוסף.');
    var list,a,op,hist=[];
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    var nr=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px',null,box);
    var orow=el('div','display:flex;gap:8px;justify-content:center;margin:6px',null,box);
    var ctl=el('div','display:flex;gap:8px;justify-content:center;margin:6px',null,box);
    var OPS=[['+','+'],['-','−'],['*','×'],['/','÷']];
    function reset(){list=set.map(function(v){return R(v,1);});a=-1;op=null;hist=[];draw();}
    function apply(i,j){var v=ap(list[i],list[j],op);if(!v){C.sfx('bad');info.textContent='אי אפשר לחלק באפס.';return;}
      hist.push(list.slice());var rest=list.filter(function(_,k){return k!==i&&k!==j;});rest.push(v);list=rest;a=-1;op=null;C.sfx('pick');draw();
      if(list.length===1){if(v.n===24&&v.d===1){info.textContent='24! בדיוק.';g.later(function(){g.win('המספרים הגיעו ל-24 והמעבר נפתח.');},400);}
        else{info.textContent='יצא '+fmt(v)+'. לא 24. נסו שוב.';C.sfx('bad');}}}
    function draw(){nr.textContent='';orow.textContent='';
      list.forEach(function(x,i){var b=el('button',BTN+'width:64px;height:56px;font-size:22px'+(a===i?';background:#6a5320;border-color:#ffd070':''),fmt(x),nr);
        b.onclick=function(){if(g.dead)return;if(a<0||!op){a=i;op=null;draw();return;}if(i===a){a=-1;op=null;draw();return;}apply(a,i);};});
      OPS.forEach(function(o){var b=el('button',BTN+'width:56px;height:52px;font-size:24px'+(op===o[0]?';background:#6a5320;border-color:#ffd070':''),o[1],orow);
        b.onclick=function(){if(g.dead||a<0){C.sfx('bad');return;}op=o[0];draw();};});
      ctl.textContent='';
      var u=el('button',BTN+'padding:0 14px;font-size:16px','↩ בטל',ctl);u.onclick=function(){if(g.dead||!hist.length)return;list=hist.pop();a=-1;op=null;draw();};
      var r=el('button',BTN+'padding:0 14px;font-size:16px','🔄 מההתחלה',ctl);r.onclick=function(){if(!g.dead){reset();info.textContent='';}};
      if(list.length>1)info.textContent='נשארו '+list.length+' מספרים';}
    reset();
    g.solve=function(){reset();var st=solveFrom(list)||[],i;
      for(i=0;i<st.length;i++){op=st[i][2];apply(st[i][0],st[i][1]);}};
  });}catch(e){ERR('make24',e);}

  /* ===== חפצים ===== */
  var CONE=new T.ConeGeometry(1,1,8);
  /* b_storage: דובי יושב ומנופף */
  try{var a1=gp(7.9,0,26.6,PI*.9),arm1,hd1,fur=sm(0x9a6a3a,.95),fur2=sm(0xc9a070,.95);
    ad(a1,gB,sm(0x6a4a2a,.85),.5,.3,.5,0,.15,0);
    ad(a1,gS,fur,.2,.22,.18,0,.42,0);ad(a1,gS,fur2,.12,.14,.05,0,.42,.15);
    hd1=new T.Group();hd1.position.set(0,.72,0);a1.add(hd1);
    ad(hd1,gS,fur,.14,.13,.13,0,0,0);ad(hd1,gS,fur,.05,.05,.04,-.1,.12,0);ad(hd1,gS,fur,.05,.05,.04,.1,.12,0);
    ad(hd1,gS,fur2,.06,.045,.04,0,-.03,.12);ad(hd1,gS,sm(0x111111,.4),.02,.02,.02,0,-.01,.16);
    ad(hd1,gS,sm(0x111111,.4),.014,.014,.014,-.05,.04,.12);ad(hd1,gS,sm(0x111111,.4),.014,.014,.014,.05,.04,.12);
    ad(a1,gS,fur,.06,.06,.07,-.12,.26,.12);ad(a1,gS,fur,.06,.06,.07,.12,.26,.12);
    arm1=new T.Group();arm1.position.set(.2,.52,0);a1.add(arm1);ad(arm1,gS,fur,.05,.12,.05,0,.1,0);
    ad(a1,gB,sm(0xc03030,.6),.3,.04,.02,0,.58,.15);
    a1.userData.r60=1;
    anims.push(function(t){if(!inRoom('b_storage'))return;arm1.rotation.z=-2.4+Math.sin(t*5)*.4;hd1.rotation.z=Math.sin(t*1.3)*.08;});
    item('b60_teddy',7.9,.45,26.6,.6,['דובי בצעיף אדום 🧸. הוא מנופף לכם בשמחה.','הוא יושב על הארגז כבר מאה שנה ולא התלונן אפילו פעם.','הדובי מחזיק סוד: הסופגניה האחרונה מוסתרת מאחוריו. אולי.']);
    F('obj_teddy','b_storage');}catch(e){ERR('teddy',e);}
  /* b_secret: חנוכייה נחושת על שולחנון, שמונה להבות */
  try{var a3=gp(9.3,0,32.4,PI),fl=[],bs=sm(0xc8a030,.35,.8),k3,fm=new T.MeshBasicMaterial({color:0xffb830});
    ad(a3,gB,sm(0x5a3a1a,.85),.9,.5,.4,0,.25,0);
    ad(a3,gB,bs,.8,.04,.1,0,.54,0);ad(a3,gC,bs,.03,.08,.03,0,.6,0);ad(a3,gC,bs,.06,.02,.06,0,.52,0);
    for(k3=0;k3<9;k3++){var cx=(k3-4)*.085,cy=k3===4?.78:.64,hh=k3===4?.2:.1;
      ad(a3,gC,sm(0xf0e6c8,.9),.012,hh,.012,cx,.56+hh/2,0);
      fl.push(ad(a3,CONE,fm,.022,.06,.022,cx,.56+hh+.03,0));}
    a3.userData.r60=1;
    anims.push(function(t){if(!inRoom('b_secret'))return;for(var k=0;k<9;k++){var s=1+Math.sin(t*11+k*2.1)*.18+Math.sin(t*17+k)*.1;fl[k].scale.y=.06*s;}});
    item('b60_menorah',9.3,.7,32.4,.6,['חנוכייה מנחושת עם תשע להבות 🕎. הן מרצדות בחושך.','נר אחרי נר, וכל הקטקומבות מתחממות קצת.','חג אורים שמח. מישהו הדליק בשבילכם גם את השמש.']);
    F('obj_menorah','b_secret');}catch(e){ERR('menorah',e);}
  /* basement_hall: קקטוס בעציץ עם פרח פועם */
  try{var a4=gp(-11.7,0,20.9,0),fw;
    ad(a4,gC,sm(0xb85a30,.85),.2,.26,.2,0,.13,0);ad(a4,gC,sm(0x8a4020,.85),.22,.04,.22,0,.27,0);
    var cg=sm(0x3a8a3a,.8);
    ad(a4,gC,cg,.08,.46,.08,0,.5,0);ad(a4,gS,cg,.08,.08,.08,0,.73,0);
    ad(a4,gC,cg,.05,.18,.05,-.12,.52,0);ad(a4,gC,cg,.04,.12,.04,-.1,.43,0).rotation.z=PI/2;
    ad(a4,gS,cg,.05,.05,.05,-.12,.7,0);
    ad(a4,gC,cg,.05,.2,.05,.12,.58,0);ad(a4,gC,cg,.04,.12,.04,.1,.5,0).rotation.z=PI/2;ad(a4,gS,cg,.05,.05,.05,.12,.8,0);
    fw=ad(a4,gS,sm(0xff5a9a,.5,0,0x401020),.06,.045,.06,0,.8,0);
    a4.userData.r60=1;
    anims.push(function(t){if(!inRoom('basement_hall'))return;var s=1+Math.sin(t*2.2)*.25;fw.scale.set(.06*s,.045*s,.06*s);});
    item('b60_cactus',-11.7,.5,20.9,.6,['קקטוס בעציץ 🌵. פרח ורוד פועם על הראש שלו.','הוא מושקה פעם בשנה ושמח מאוד. בקטקומבות זה יוקרה.','שימו לב: דוקרני. עדיף חיבוק מרחוק.']);
    F('obj_cactus','basement_hall');}catch(e){ERR('cactus',e);}
  }catch(e){console.error('r60_basement',e);}
});
