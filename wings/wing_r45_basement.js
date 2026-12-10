addWing('r45_basement',function(C){
  /* ריצה 45: מרתף. שני משחקי חדר (b_vault, b_secret) וארבעה אובייקטים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||{};
  function ERR(k,e){try{console.error('r45_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r45_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r45:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r45=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r45force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r45games=C.r45games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* הכספת: "גלגלי הכספת" - שלושה גלגלים וכללים לוגיים */
  try{variant('b_vault','dials',function(box,g){
    head(box,'🔐 גלגלי הכספת','סובבו את שלושת הגלגלים כך שיתקיימו שלושת הכללים. לחצו על חץ כדי להעלות או להוריד ספרה.');
    var d=[Math.floor(Math.random()*10),Math.floor(Math.random()*10),Math.floor(Math.random()*10)];
    var rules=['הגלגל הראשון זוגי ואינו אפס','השני גדול מהראשון ב-3 בדיוק','השלישי הוא סכום שני הראשונים, בלי העשרות (מודולו 10)'];
    var rl=el('div','font-size:15px;line-height:1.7;margin:6px 8px;text-align:right;color:#ffd9a0',null,box);
    var rr=rules.map(function(t){return el('div','',null,rl);});
    var row=el('div','display:flex;justify-content:center;gap:12px;margin:10px 0;direction:ltr',null,box),nums=[],msg=el('div','text-align:center;min-height:24px;font-size:16px;color:#ffd9a0',null,box);
    function check(){return[d[0]%2===0&&d[0]!==0,d[1]===d[0]+3,d[2]===(d[0]+d[1])%10];}
    function draw(){var c=check();for(var i=0;i<3;i++){nums[i].textContent=d[i];rr[i].textContent=(c[i]?'✅ ':'⬜ ')+rules[i];}
      if(c[0]&&c[1]&&c[2]&&!g.won)g.later(function(){C.sfx('pick');g.win('הגלגלים ננעלו במקום. הכספת נפתחה.');},350);}
    for(var k=0;k<3;k++)(function(i){var col=el('div','display:flex;flex-direction:column;gap:6px',null,row);
      var u=el('button',BTN+'width:64px','▲',col);nums.push(el('div','text-align:center;font-size:30px;font-weight:bold;background:#222;border-radius:10px;padding:6px 0;color:#ffe9b0;width:64px',null,col));var w=el('button',BTN+'width:64px','▼',col);
      u.onclick=function(){if(g.dead)return;d[i]=(d[i]+1)%10;blip(300+d[i]*30,0,.06);draw();};w.onclick=function(){if(g.dead)return;d[i]=(d[i]+9)%10;blip(300+d[i]*30,0,.06);draw();};})(k);
    draw();
    g.solve=function(){d=[2,5,7];draw();};
  });}catch(e){ERR('dials',e);}
  /* המעבר הסודי: "טבעת החצים" - מסובבים חצים עד שהם זורמים בטבעת */
  try{variant('b_secret','arrowring',function(box,g){
    head(box,'🧭 טבעת החצים','לחצו על משבצת כדי לסובב את החץ. סדרו את שמונת החצים כך שיזרמו סביב המרכז בכיוון השעון.');
    /* 0=ימינה 1=למטה 2=שמאלה 3=למעלה */
    var AR=['➡️','⬇️','⬅️','⬆️'],cells=[0,1,2,7,-1,3,6,5,4],want=[0,0,1,3,-1,1,3,2,2],a=[],btn=[];
    for(var i=0;i<9;i++)a[i]=want[i]<0?-1:Math.floor(Math.random()*4);
    function solved(){for(var i=0;i<9;i++)if(want[i]>=0&&a[i]!==want[i])return false;return true;}
    if(solved())a[0]=1;
    var gr=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;margin:10px 0;direction:ltr',null,box);
    function draw(){for(var i=0;i<9;i++){if(a[i]<0){btn[i].textContent='🕯️';continue;}btn[i].textContent=AR[a[i]];btn[i].style.background=a[i]===want[i]?'rgba(120,220,120,.3)':'rgba(255,255,255,.1)';}}
    for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:64px;height:64px;font-size:28px',null,gr);btn.push(b);
      b.onclick=function(){if(g.dead||a[k]<0)return;a[k]=(a[k]+1)%4;blip(250+a[k]*60,0,.06);draw();if(solved())g.later(function(){C.sfx('pick');g.win('החצים זורמים במעגל. הדלת הסודית נפתחה.');},350);};})(i);
    draw();
    g.solve=function(){for(var i=0;i<9;i++)if(want[i]>=0)a[i]=want[i];draw();g.later(function(){g.win('החצים זורמים במעגל. הדלת הסודית נפתחה.');},200);};
  });}catch(e){ERR('arrowring',e);}

  /* ===== חפצים ===== */
  /* הדוד: מד לחץ עם מחוג רועד */
  try{var a1=gp(2.0,0,22.4,0),nd;
    ad(a1,gC,sm(0x555a60,.5,.6),.05,.7,.05,0,.35,0);ad(a1,gB,sm(0x3a3d42,.6,.5),.28,.04,.2,0,.02,0);
    ad(a1,gC,sm(0xb89030,.4,.7),.15,.03,.15,0,.78,0).rotation.x=PI/2;
    ad(a1,gC,sm(0xf0ead8,.6),.13,.025,.13,0,.78,.02).rotation.x=PI/2;
    nd=new T.Group();nd.position.set(0,.78,.04);a1.add(nd);ad(nd,gB,sm(0xcc2222,.5),.012,.1,.008,0,.05,0);
    anims.push(function(t){if(!inRoom('b_boiler'))return;nd.rotation.z=-.6+Math.sin(t*3)*.08+Math.sin(t*.4)*.7;});
    item('b45_gauge',2.0,.5,22.4,.6,['מד לחץ על עמוד 🌡️. המחוג רועד באזור האדום.','הדוד עובד קשה הערב.','אם המחוג יגיע לקצה, כדאי לברוח.']);
    F('obj_gauge','b_boiler');}catch(e){ERR('gauge',e);}
  /* הכביסה: מכונת כביסה קטנה עם תוף מסתובב */
  try{var a2=gp(-6.3,0,32.9,-PI/2),dr;
    ad(a2,gB,sm(0xe8e8ea,.5),.5,.7,.45,0,.35,0);ad(a2,gB,sm(0x9aa0a8,.5,.3),.5,.08,.46,0,.66,0);
    ad(a2,gC,sm(0x2a3a4a,.3,.5),.15,.02,.15,0,.33,.23).rotation.x=PI/2;
    dr=new T.Group();dr.position.set(0,.33,.24);a2.add(dr);
    ad(dr,gB,sm(0xd04a4a,.9),.05,.08,.01,.04,0,0);ad(dr,gB,sm(0x4a7ad0,.9),.06,.04,.01,-.05,.03,0);ad(dr,gB,sm(0xf0d050,.9),.04,.05,.01,0,-.06,0);
    anims.push(function(t){if(!inRoom('b_laundry'))return;dr.rotation.z=t*2.2;});
    item('b45_washer',-6.3,.4,32.9,.6,['מכונת כביסה ישנה 🧺. התוף מסתובב עם גרבים צבעוניות.','היא רועדת קצת. כמעט מתחילה לצעוד.','סיבוב אחרון, ואז סחיטה.']);
    F('obj_washer','b_laundry');}catch(e){ERR('washer',e);}
  /* המחסן: גלגל מזל מסתובב */
  try{var a3=gp(7.0,0,28.6,0),wh;
    ad(a3,gB,sm(0x6a4a2a,.9),.3,.04,.2,0,.02,0);ad(a3,gC,sm(0x5a3a1a,.9),.03,.45,.03,0,.25,0);
    wh=new T.Group();wh.position.set(0,.5,.03);a3.add(wh);
    var cc=[0xd04040,0xf0d050,0x4a90d0,0x50b060,0xd08a30,0x9a5ac0];
    for(var s=0;s<6;s++){var sg=ad(wh,gB,sm(cc[s],.7),.02,.17,.02,Math.sin(s*PI/3)*.1,Math.cos(s*PI/3)*.1,0);sg.rotation.z=-s*PI/3;}
    ad(wh,gC,sm(0xb89030,.4,.6),.025,.03,.025,0,0,.01).rotation.x=PI/2;
    anims.push(function(t){if(!inRoom('b_storage'))return;wh.rotation.z=-t*.9;});
    item('b45_wheel',7.0,.5,28.6,.6,['גלגל מזל צבעוני 🎡. סובב לאט על עמוד עץ.','כל הצבעים נראים טוב. אין הפסדים כאן.','פעם הוא חילק סופגניות בחנוכה.']);
    F('obj_wheel','b_storage');}catch(e){ERR('wheel',e);}
  /* המסדרון: טיפה נופלת לשלולית עם גלים */
  try{var a4=gp(2.6,0,19.3,0),dp,rp=[];
    ad(a4,gC,sm(0x2a3a4a,.2,.2),.18,.006,.18,0,.004,0);ad(a4,gB,sm(0x4a4a50,.7,.5),.05,.03,.05,0,2.3,0);
    ad(a4,gC,sm(0x3a3a40,.8),.02,.15,.02,0,2.2,0);
    dp=ad(a4,gS,sm(0x7ab8ff,.2,0,0x103050),.015,.022,.015,0,2.0,0);
    for(var q=0;q<2;q++){var rg=ad(a4,gC,sm(0x7ab8ff,.3,0,0x102030),.05,.003,.05,0,.01,0);rp.push(rg);}
    anims.push(function(t){if(!inRoom('basement_hall'))return;var u=(t*.5)%1;
      if(u<.8){var f=u/.8;dp.visible=true;dp.position.y=2.0-f*f*1.98;for(var i=0;i<2;i++)rp[i].visible=false;}
      else{dp.visible=false;var r=(u-.8)/.2;for(i=0;i<2;i++){rp[i].visible=true;var s=.05+(r+i*.35)%1*.14;rp[i].scale.set(s,.003,s);}}});
    item('b45_drip',2.6,.6,19.3,.6,['טיפה נופלת מהתקרה לשלולית 💧. פלוץ.','הצינור הזה דולף כבר מאה שנה.','כל טיפה משמיעה הד קטן במסדרון.']);
    F('obj_drip','basement_hall');}catch(e){ERR('drip',e);}
  }catch(e){console.error('r45_basement',e);}
});
