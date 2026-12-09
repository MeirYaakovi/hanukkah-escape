addWing('r23_basement',function(C){
  /* ריצה 23: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r23force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['basement_r23_'+k]=room;}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r23=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  /* משחק שמתחלף 50/50 עם הקיים; ההתקנה חוזרת אחרי load כי wing_basement עוטף חלק מהחדרים */
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r23force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  function F2(k,room){F(k,room);try{C.feats=C.feats||[];C.feats.push('r23:basement:'+k);}catch(e){}}
  /* ===== משחקים ===== */
  /* חדר הדוודים: "לחץ הדוד" - מכוונים שלושה מדים לפי הרמזים */
  variant('b_boiler','pressure',function(box,g){
    head(box,'🌡️ לחץ הדוד','כוונו את שלושת המדים לפי הרמזים ולחצו "בדקו".');
    var t2=1+Math.floor(Math.random()*3),t1=t2*2,t3=t1+1+Math.floor(Math.random()*2),tg=[t1,t2,t3],sum=t1+t2+t3;
    var cl=el('div','font-size:15px;line-height:1.6;text-align:center;margin-bottom:8px;color:#ffe9b0',null,box);
    el('div','','המד הראשון כפול מהשני.',cl);el('div','','המד השלישי גדול מהראשון ב-'+(t3-t1)+'.',cl);el('div','','סכום שלושת המדים: '+sum+'.',cl);
    var v=[0,0,0],vs=[],info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff','',box);
    var row=el('div','display:flex;gap:14px;justify-content:center;direction:ltr',null,box);
    function draw(){vs.forEach(function(e,i){e.textContent=v[i];});}
    for(var q=0;q<3;q++)(function(q){var c=el('div','display:flex;flex-direction:column;align-items:center;gap:6px',null,row);
      var up=el('button',BTN,'▲',c),val=el('div','font-size:30px;font-weight:bold;min-width:56px;text-align:center;border:3px solid #aaa;border-radius:50%;padding:8px 0;background:rgba(0,0,0,.35)','0',c),dn=el('button',BTN,'▼',c);vs.push(val);
      up.onclick=function(){if(g.dead)return;v[q]=Math.min(9,v[q]+1);C.sfx('pick');draw();};dn.onclick=function(){if(g.dead)return;v[q]=Math.max(0,v[q]-1);C.sfx('pick');draw();};})(q);
    var ok=el('button',BTN+'display:block;margin:12px auto 0;padding:4px 28px','בדקו',box);
    ok.onclick=function(){if(g.dead)return;var n=0;for(var i=0;i<3;i++)if(v[i]===tg[i])n++;
      if(n===3){C.sfx('pick');g.later(function(){g.win('הלחץ מכוון.');},300);}else{C.sfx('bad');info.textContent='מדים נכונים: '+n+' מתוך 3';}};
    draw();
    g.solve=function(){v=tg.slice();draw();ok.click();};
  });
  /* כספת: "השלמת הרצף" - שלוש סדרות, בוחרים את המספר הבא */
  variant('b_vault','sequence',function(box,g){
    head(box,'🔢 השלמת הרצף','על לוח הכספת סדרת מספרים. בחרו את המספר שבא אחריה. שלוש סדרות.');
    var n=0,ans=0,bs=[],ord=shuf([0,1,2,3]);
    var seq=el('div','font-size:26px;font-weight:bold;text-align:center;direction:ltr;margin:8px 0;color:#ffe9b0;letter-spacing:2px',null,box);
    var info=el('div','text-align:center;font-size:16px;margin:4px 0;color:#bfe3ff','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(2,96px);gap:10px;justify-content:center;direction:ltr',null,box);
    function gen(){var ty=ord[n%4],a,s=[];
      if(ty===0){var d=2+Math.floor(Math.random()*6);a=2+Math.floor(Math.random()*8);for(var i=0;i<5;i++)s.push(a+d*i);}
      else if(ty===1){a=1+Math.floor(Math.random()*3);for(var i=0;i<5;i++)s.push(a*Math.pow(2,i));}
      else if(ty===2){var x=1+Math.floor(Math.random()*3),y=x+1+Math.floor(Math.random()*3);s=[x,y];for(var i=2;i<5;i++)s.push(s[i-1]+s[i-2]);}
      else{a=1+Math.floor(Math.random()*5);s=[a];for(var i=1;i<5;i++)s.push(s[i-1]+i);}
      return s;}
    function round(){var s=gen();ans=s[4];seq.textContent=s.slice(0,4).join(' , ')+' , ?';
      var o=[ans],k=0;while(o.length<4){var c=ans+[-3,-2,-1,1,2,3,4,-4][(k++)%8]*(1+Math.floor(k/8));if(c>0&&o.indexOf(c)<0)o.push(c);}
      o=shuf(o);bs.forEach(function(b,i){b.textContent=o[i];});info.textContent='סדרה '+(n+1)+'/3';}
    for(var q=0;q<4;q++)(function(){var b=el('button',BTN+'height:56px;font-size:24px','',grid);bs.push(b);b.onclick=function(){if(g.dead)return;
      if(+b.textContent===ans){n++;C.sfx('pick');blip(500+n*150,0,.12);if(n>=3){g.later(function(){g.win('הכספת נפתחה.');},300);}else round();}
      else{C.sfx('bad');info.textContent='לא נכון, נסו שוב';}};})();
    round();
    g.solve=function(){for(var r=0;r<3;r++){for(var i=0;i<4;i++)if(+bs[i].textContent===ans){bs[i].click();break;}}};
  });

  /* ===== חפצים ===== */
  /* יקב: מדף צנצנות ריבה */
  try{var a1=gp(-11.3,0,28.0,PI/2);
    ad(a1,gB,sm(0x5a3a20,.8),1.3,.05,.3,0,.9,0);ad(a1,gB,sm(0x5a3a20,.8),1.3,.05,.3,0,1.4,0);
    [-.62,.62].forEach(function(x){ad(a1,gB,sm(0x4a2c18,.8),.05,1.5,.3,x,.75,0);});
    var cols=[0xa01830,0x6a2a8a,0xd08020,0x308040,0xa01830,0xd08020];
    for(var r=0;r<2;r++)for(var i=0;i<6;i++){var y=r?1.4:.9;ad(a1,gC,sm(cols[(i+r*2)%6],.4),.07,.17,.07,-.5+i*.2,y+.11,0);ad(a1,gC,sm(0xe8e0c8,.7),.075,.02,.075,-.5+i*.2,y+.21,0);}
    item('b23_jam',-11.0,1.1,28.0,.8,['מדף צנצנות ריבה 🍓. תות, שזיפים וחבושים.','על המכסה כתוב בעט: "ריבה לחנוכה, לא לגעת".','צנצנת אחת ריקה. מישהו כבר טעם.']);
    F2('jam','b_cellar');}catch(e){console.error(e);}
  /* חדר הדוודים: מד לחץ עם מחוג רוטט */
  var gnd=null;
  try{var a2=gp(2.4,0,27.2,PI),nd;
    ad(a2,gC,sm(0x303030,.5,.6),.28,.06,.28,0,1.5,.03).rotation.x=PI/2;
    ad(a2,gC,sm(0xf0ead8,.6),.23,.02,.23,0,1.5,.07).rotation.x=PI/2;
    ad(a2,gB,sm(0xc02020,.6),.1,.05,.01,.1,1.43,.085);
    nd=new T.Group();nd.position.set(0,1.5,.09);a2.add(nd);ad(nd,gB,sm(0x101010,.5),.012,.19,.005,0,.09,0);
    ad(a2,gC,sm(0x707070,.4,.8),.04,1.45,.04,0,.73,0);ad(a2,gC,sm(0x404040,.6),.25,.04,.25,0,.02,0);
    gnd=nd;anims.push(function(t){if(!inRoom('b_boiler'))return;nd.rotation.z=-.5+Math.sin(t*1.7)*.05+Math.sin(t*9)*.015;});
    item('b23_gauge',2.4,1.4,27.0,.7,['מד לחץ 🌡️. המחוג רועד קרוב לאזור האדום.','הדוד מתחמם. כדאי לא להישאר כאן הרבה.','מישהו הדביק פתק: "לא לגעת, גם לא בחנוכה".']);
    F2('gauge','b_boiler');}catch(e){console.error(e);}
  /* מעבר סודי: צפרדע קופצת על אבן */
  try{var a3=gp(7.7,0,33.1,0),fr=new T.Group();
    ad(a3,gS,sm(0x6a6a64,.95),.5,.18,.4,0,.1,0);fr.position.set(0,.26,0);a3.add(fr);
    ad(fr,gS,sm(0x3a9a40,.6),.11,.07,.14,0,0,0);ad(fr,gS,sm(0x3a9a40,.6),.07,.06,.07,0,.06,-.1);
    [-.04,.04].forEach(function(x){ad(fr,gS,sm(0xf0f0e0,.4),.02,.02,.02,x,.1,-.12);ad(fr,gB,sm(0x3a9a40,.6),.03,.02,.1,x*2.4,-.03,.08);});
    anims.push(function(t){if(!inRoom('b_secret'))return;var u=(t*.6)%1;fr.position.y=.26+(u<.3?Math.sin(u/.3*PI)*.22:0);});
    item('b23_frog',7.7,.5,33.1,.6,['צפרדע ירוקה 🐸 על אבן לחה.','קרא-קרא. היא מתרגלת לשיר "מעוז צור".','היא קפצה, ונחתה בדיוק על אותה אבן.']);
    F2('frog','b_secret');}catch(e){console.error(e);}
  /* מסדרון: עגלת יד עם חביות קטנות */
  try{var a4=gp(-9.9,0,18.95,0);
    ad(a4,gB,sm(0x6a4a2a,.8),1.1,.06,.55,0,.35,0);
    [-.3,.3].forEach(function(z){var w=ad(a4,gC,sm(0x3a2a1a,.8),.28,.04,.28,-.2,.28,z);w.rotation.x=PI/2;ad(a4,gC,sm(0x909090,.4,.7),.05,.06,.05,-.2,.28,z).rotation.x=PI/2;});
    [-.2,.2].forEach(function(z){ad(a4,gB,sm(0x4a2c18,.8),.7,.04,.04,.8,.3,z);});
    ad(a4,gC,sm(0x8a5a30,.8),.17,.28,.17,-.3,.52,0);ad(a4,gC,sm(0x8a5a30,.8),.17,.28,.17,0,.52,0);ad(a4,gC,sm(0x7a4a28,.8),.15,.25,.15,.3,.51,0);
    [-.3,0].forEach(function(x){ad(a4,gC,sm(0x303030,.5,.6),.175,.015,.175,x,.46,0);ad(a4,gC,sm(0x303030,.5,.6),.175,.015,.175,x,.6,0);});
    item('b23_cart',-9.9,.6,19.0,.8,['עגלת יד עם חביות 🛒. מישהו חנה אותה כאן בחופזה.','שלוש חביות קטנות. אחת עדיין מלאה, לפי המשקל.','בצד כתוב בגיר: "משלוח חנוכה, דחוף".']);
    F2('cart','basement_hall');}catch(e){console.error(e);}
  }catch(e){console.error('r23_basement',e);}
});
