addWing('r21_basement', function(C){
  /* ריצה 21: מרתף. שני משחקי חדר (צפרדעי הקטקומבות, גלגלי הכספת) וחמישה חפצים. בלי אורות ובלי צללים, מש'ים בודדים. */
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r21:basement:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};mix(id,f);F('game-'+slug);}
  var anims=[],fr=0;
  C.winAnim.push(function(t){
    try{if(typeof camera==='undefined'||camera.position.y>-1.5)return;}catch(e){return;}
    fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* יקב: צפרדעים מחליפות צדדים (קפיצה מעל צפרדע אחת, קדימה בלבד) */
  def('basement_hall','frogs',function(box,g){
    head(box,'🐸 צפרדעי הקטקומבות','שלוש צפרדעים ירוקות משמאל ושלוש אדומות מימין. כל צפרדע זזה רק קדימה: צעד למשבצת ריקה או קפיצה מעל צפרדע אחת. החליפו את הצדדים. לחצו על צפרדע כדי להזיז אותה.');
    var s,moves=0;function init(){s=[1,1,1,0,2,2,2];moves=0;}init();
    var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:10px 0',null,box),cells=[];
    var info=el('div','text-align:center;font-size:14px;margin:4px 0',null,box);
    function draw(){cells.forEach(function(c,i){c.textContent=s[i]===1?'🐸':s[i]===2?'🦎':'';c.style.background=s[i]===1?'rgba(90,200,90,.25)':s[i]===2?'rgba(220,90,70,.25)':'rgba(255,255,255,.07)';});info.textContent='מהלכים: '+moves;}
    function step(a,i){var v=a[i];if(!v)return null;var d=v===1?1:-1,b=a.slice();
      if(a[i+d]===0){b[i+d]=v;b[i]=0;return b;}
      if(a[i+d]&&a[i+d]!==v&&a[i+2*d]===0){b[i+2*d]=v;b[i]=0;return b;}return null;}
    function tap(i){if(g.dead)return;var b=step(s,i);if(!b){C.sfx('bad');return;}s=b;moves++;C.sfx('pick');draw();
      if(s.join('')==='2220111')g.win('כל הצפרדעים החליפו צדדים ב-'+moves+' מהלכים.');}
    for(var j=0;j<7;j++)(function(i){var c=el('div','flex:1 1 0;min-width:0;max-width:42px;height:48px;line-height:48px;text-align:center;font-size:26px;border-radius:10px;border:2px solid rgba(255,255,255,.25);cursor:pointer;touch-action:manipulation',null,row);c.onclick=function(){tap(i);};cells.push(c);})(j);
    var rb=el('button',BTN+'display:block;margin:6px auto;padding:0 16px;font-size:15px','התחילו מחדש',box);rb.onclick=function(){if(g.dead)return;init();draw();};
    draw();
    g.solve=function(){init();draw();var q=[[s,[]]],vis={};vis[s.join('')]=1;
      while(q.length){var n=q.shift();if(n[0].join('')==='2220111'){n[1].forEach(tap);return;}
        for(var i=0;i<7;i++){var b=step(n[0],i);if(b&&!vis[b.join('')]){vis[b.join('')]=1;q.push([b,n[1].concat([i])]);}}}};
  });
  /* כספת: ארבעה גלגלים מחוברים בזוגות, כל לחיצה מקדמת שני גלגלים */
  def('b_vault','gears',function(box,g){
    head(box,'⚙️ גלגלי הכספת','ארבעה גלגלים סביב המנעול. כל לחיצה על גלגל מסובבת אותו ואת הגלגל שלידו (בכיוון השעון) צעד אחד. הביאו את כל הגלגלים לסימן 🕯️.');
    var SY=['🕯️','🌀','⭐','🔥'],N=4,v=[0,0,0,0],moves=0,i,k;
    function bump(a,i){a[i]=(a[i]+1)%4;a[(i+1)%N]=(a[(i+1)%N]+1)%4;}
    do{v=[0,0,0,0];for(k=0;k<7;k++)bump(v,Math.floor(Math.random()*N));}while(v.every(function(x){return !x;}));
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:12px 0',null,box),cells=[];
    var info=el('div','text-align:center;font-size:14px;margin:4px 0',null,box);
    function draw(){cells.forEach(function(c,i){c.textContent=SY[v[i]];c.style.borderColor=v[i]?'rgba(255,255,255,.3)':'#ffe9b0';});info.textContent='לחיצות: '+moves;}
    function tap(i){if(g.dead)return;bump(v,i);moves++;C.sfx('pick');draw();if(v.every(function(x){return !x;}))g.win('הכספת נפתחה אחרי '+moves+' לחיצות.');}
    for(i=0;i<N;i++)(function(i){var c=el('div','width:60px;height:60px;line-height:60px;text-align:center;font-size:30px;border-radius:50%;border:3px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);cursor:pointer;touch-action:manipulation',null,row);c.onclick=function(){tap(i);};cells.push(c);})(i);
    draw();
    g.solve=function(){var q=[[v.slice(),[]]],vis={};vis[v.join('')]=1;
      while(q.length){var n=q.shift();if(n[0].every(function(x){return !x;})){n[1].forEach(tap);return;}
        for(var i=0;i<N;i++){var b=n[0].slice();bump(b,i);var kk=b.join('');if(!vis[kk]){vis[kk]=1;q.push([b,n[1].concat([i])]);}}}};
  });

  /* ===== חפצים ===== */
  /* מסדרון: מנורת לבה */
  try{var a1=gp(11.6,0,18.6,0),lv=sm(0xff4080,.5,0,0xc02060);
    ad(a1,gC,sm(0x303036,.5,.6),.08,.05,.08,0,.05,0);ad(a1,gC,sm(0x303036,.5,.6),.05,.015,.05,0,.7,0);
    ad(a1,gC,new T.MeshStandardMaterial({color:0x80c0ff,transparent:true,opacity:.35,roughness:.2}),.06,.28,.06,0,.4,0);
    var bl=[ad(a1,gS,lv,.035,.035,.035,0,.2,0),ad(a1,gS,lv,.028,.028,.028,0,.4,0),ad(a1,gS,lv,.03,.03,.03,0,.3,0)],lk=0;
    anims.push(function(t){lk=Math.max(0,lk-.01);var sp=1+lk*3;for(var i=0;i<3;i++)bl[i].position.y=.4+Math.sin(t*.7*sp+i*2.1)*.17;});
    item('r21a_lava',11.6,.4,18.6,.45,['מנורת לבה 🫧. הבועות הורודות עולות ויורדות לאט, כמו בשנות השבעים.','הבועות מתערבלות מהר לרגע, ואז נרגעות.','על הבסיס מודבק פתק: "גם לאור יש מצב רוח".'],function(){lk=1;blip(300,450,.2);});
    F('lavalamp');}catch(e){}
  /* דוודים: כלוב קנרית */
  try{var a2=gp(3.9,0,31.3,0),bd=new T.Group();bd.position.set(0,1.28,0);a2.add(bd);
    ad(a2,gC,sm(0x5a4a30,.8),.03,1.1,.03,0,.55,0);ad(a2,gC,sm(0x5a4a30,.8),.18,.02,.18,0,.02,0);
    ad(a2,gC,sm(0xb0a060,.4,.6),.16,.16,.16,0,1.28,0).material=new T.MeshStandardMaterial({color:0xb0a060,metalness:.6,roughness:.4,transparent:true,opacity:.28});
    ad(a2,gC,sm(0xb0a060,.4,.6),.17,.012,.17,0,1.44,0);
    var cy=sm(0xffd020,.7);ad(bd,gS,cy,.045,.04,.035,0,0,0);ad(bd,gS,cy,.025,.025,.025,.04,.03,0);ad(bd,gB,sm(0xe08020,.5),.012,.008,.02,.065,.03,0);
    var ch=0;anims.push(function(t){ch=Math.max(0,ch-.01);bd.position.y=1.28+(ch>0?Math.abs(Math.sin(t*14))*.03:0);bd.rotation.z=Math.sin(t*(ch>0?10:1.4))*.15;});
    item('r21a_canary',3.9,1.3,31.3,.5,['קנרית צהובה בכלוב 🐤. פעם כרו בה במכרות, היום היא רק שומרת על החום.','ציוץ! הקנרית מקפצת על המוט. אם היא שרה, האוויר טוב.','הקנרית מסתכלת עליך בעין אחת. כנראה היא יודעת מי המתייוון.'],function(){ch=1;blip(1700,2100,.1);});
    F('canary');}catch(e){}
  /* מחסן: קרוסלת מוזיקה */
  try{var a3=gp(6.2,0,26.6,0),cr=new T.Group();cr.position.y=.45;a3.add(cr);
    ad(a3,gC,sm(0x7a4a2a,.7),.18,.1,.18,0,.05,0);ad(a3,gC,sm(0xc0a040,.4,.6),.025,.38,.025,0,.3,0);
    ad(cr,gC,sm(0xd04040,.6),.2,.015,.2,0,.25,0);ad(cr,gC,sm(0xe8d8a0,.6),.04,.03,.04,0,.27,0);
    [0,1,2,3].forEach(function(i){var a=i*PI/2,hs=new T.Group();hs.position.set(Math.cos(a)*.14,0,Math.sin(a)*.14);cr.add(hs);
      ad(hs,gC,sm(0xc0a040,.4,.6),.006,.12,.006,0,.17,0);ad(hs,gB,sm([0xf0f0f0,0x70b0f0,0xf0c040,0x80d080][i],.7),.07,.05,.025,0,.1,0);ad(hs,gB,sm(0xf0f0f0,.7),.02,.04,.02,.035,.14,0);});
    var cs=0;anims.push(function(t){cs=Math.max(0,cs-.01);cr.rotation.y=t*(.5+cs*3);});
    item('r21a_carousel',6.2,.5,26.6,.5,['קרוסלת מוזיקה קטנה 🎠. הסוסונים מסתובבים לאט ושרים בשקט.','הקרוסלה מסתובבת מהר, והסוסונים כמעט עפים.','בבסיס חרוט: "לכל הילדים שמחכים לחנוכה".'],function(){cs=1;blip(700,1000,.2);});
    F('carousel');}catch(e){}
  /* כביסה: מכונת כביסה עם תוף מסתובב */
  try{var a4=gp(-6.0,0,37.35,PI),dr=new T.Group();dr.position.set(0,.5,.292);a4.add(dr);
    ad(a4,gB,sm(0xe8e8ee,.5,.1),.6,.9,.55,0,.45,0);ad(a4,gB,sm(0x555560,.5),.56,.1,.02,0,.8,.285);
    ad(a4,gC,sm(0x303036,.5,.4),.2,.012,.2,0,.5,.282).rotation.x=PI/2;
    ad(a4,gC,new T.MeshStandardMaterial({color:0x9cc0e0,transparent:true,opacity:.4,roughness:.1}),.17,.012,.17,0,.5,.288).rotation.x=PI/2;
    [0xc84040,0x4070c0,0xe0c040].forEach(function(c,i){ad(dr,gB,sm(c,.9),.05,.05,.01,Math.cos(i*2.1)*.08,Math.sin(i*2.1)*.08,.01);});
    dr.position.y=.5;var sp=0;anims.push(function(t){sp=Math.max(0,sp-.01);dr.rotation.z=t*(.8+sp*8);});
    item('r21a_washer',-6.0,.5,37.35,.6,['מכונת כביסה ישנה 🫧. דרך הזכוכית רואים גרביים צבעוניות מסתובבות.','התוף מסתובב כמו משוגע. אחת הגרביים כבר ניסתה לברוח.','על המכונה כתוב בטוש: "מי ששוכח גרב, הגרב שלו שלו לנצח".'],function(){sp=1;blip(250,180,.25);});
    F('washer');}catch(e){}
  /* חדר סודי: גביש זוהר */
  try{var a5=gp(7.0,0,31.0,0),cm=new T.MeshStandardMaterial({color:0x60c0ff,roughness:.2,metalness:.2,emissive:0x2060c0,transparent:true,opacity:.85});
    ad(a5,gS,sm(0x40404a,.9),.22,.08,.2,0,.04,0);
    var cl=[[0,.3,0,.07,.6,0],[.1,.2,.03,.05,.4,.25],[-.1,.18,-.02,.05,.36,-.3],[.03,.15,.1,.04,.3,.1]].map(function(d){var c=ad(a5,gC,cm,d[3],d[4],d[3],d[0],d[1]+.05,d[2]);c.rotation.z=d[5];return c;});
    var gk=0;anims.push(function(t){gk=Math.max(0,gk-.01);cm.emissive.setHex(gk>0?0x60b0ff:0x2060c0);cm.emissiveIntensity=.7+Math.sin(t*(gk>0?10:2))*.3;});
    item('r21a_crystal',7.0,.35,31.0,.5,['גביש כחול זוהר 💎. הוא פועם באור חלש, כמו לב קטן.','הגביש נדלק חזק ומאיר את כל פינת החדר.','כשמקרבים אוזן שומעים זמזום עדין, כמו נר שמזמזם.'],function(){gk=1;blip(1200,1600,.25);});
    F('crystal');}catch(e){}
});
