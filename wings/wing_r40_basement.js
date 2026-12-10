addWing('r40_basement',function(C){
  /* ריצה 34: מרתף. שני משחקים חדשים (50/50; CASTLE.r40force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r40_'+k]=room;C.feats.push('r40:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5),gT=new T.TorusGeometry(1,.14,5,14);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r40=1;scene.add(g);return g;}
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
      if(old&&!C.r40force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR24?c:old;C.roomGames[id]=nf;}}
    C.r40games=C.r40games||{};inst();C.r40games[id]=nf;F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הדוודים: "שסתומי הלחץ" - שלושה שסתומים 0-4. לחיצה מעלה אותו ב-1 ואת הבא אחריו ב-2 (מודולו 5). מאפסים את שלושתם */
  variant('b_boiler','valvemod',function(box,g){
    head(box,'🛞 שסתומי הלחץ','כל לחיצה על שסתום מעלה אותו ב-1 ואת השסתום שאחריו ב-2. אחרי 4 מגיעים ל-0 וחוזרים. הורידו את שלושתם ל-0.');
    var s=[0,0,0],start=[],pr=[0,0,0];
    function press(a,i){a[i]=(a[i]+1)%5;a[(i+1)%3]=(a[(i+1)%3]+2)%5;}
    function pick(){var a=[0,0,0],t=0;do{a=[0,0,0];pr=[0,0,0];for(var i=0;i<3;i++){pr[i]=1+Math.floor(Math.random()*4);for(var k=0;k<pr[i];k++)press(a,i);}t++;}while(a.join('')==='000'&&t<50);return a;}
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box),cs=[];
    var rs=el('button',BTN+'display:block;margin:8px auto 0;padding:0 14px;font-size:14px','🔄 מחדש',box);
    function ref(){for(var i=0;i<3;i++)cs[i].textContent='🛞 '+s[i];info.textContent='';}
    function rst(){s=start.slice();ref();}
    function go(i){if(g.dead)return;press(s,i);ref();C.sfx('pick');blip(250+i*80+s[i]*30,0,.08);
      if(s.join('')==='000'){info.textContent='הלחץ מאוזן!';g.later(function(){g.win('הלחץ אוזן.');},400);}}
    for(var i=0;i<3;i++)(function(i){var c=el('button',BTN+'width:80px;height:64px;font-size:22px',null,row);cs.push(c);c.onclick=function(){go(i);};})(i);
    rs.onclick=function(){if(!g.dead)rst();};
    start=pick();rst();
    g.solve=function(){rst();/* ההפך מהלחיצות: 5-k לכל שסתום */var n=[0,0,0];for(var i=0;i<3;i++)n[i]=(5-pr[i])%5;for(var i=0;i<3;i++)for(var k=0;k<n[i];k++)go(i);};
  });
  /* חדר הכביסה: "סלי הגרביים" - מפצלים 8 גרביים (עם מספרים) לשני סלים בסכום שווה */
  variant('b_laundry','sockbaskets',function(box,g){
    head(box,'🧦 סלי הגרביים','לחצו על גרב כדי להעביר אותו בין הסל הכחול לסל האדום. שני הסלים צריכים להגיע לאותו סכום, וכל סל חייב לפחות גרב אחת.');
    var v=[],side=[];
    function pick(){var t=0,a,b,c;do{a=[];b=[];for(var i=0;i<4;i++)a.push(1+Math.floor(Math.random()*9));for(var i=0;i<3;i++)b.push(1+Math.floor(Math.random()*9));c=a.reduce(function(x,y){return x+y;},0)-b.reduce(function(x,y){return x+y;},0);t++;}while((c<1||c>9)&&t<500);if(c<1||c>9){a=[3,4,5,2];b=[4,6,2];c=2;}var r=a.concat(b,[c]);r.sort(function(){return Math.random()-.5;});return r;}
    function sums(){var x=0,y=0,n=0,m=0;for(var i=0;i<v.length;i++){if(side[i]){x+=v[i];n++;}else{y+=v[i];m++;}}return[x,y,n,m];}
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#ffe9b0;margin:4px 0','',box);
    var row=el('div','display:flex;gap:4px;flex-wrap:wrap;justify-content:center;direction:ltr;max-width:300px;margin:0 auto',null,box),cs=[];
    function ref(){var s=sums();for(var i=0;i<v.length;i++){cs[i].textContent='🧦'+v[i];cs[i].style.background=side[i]?'rgba(220,60,60,.45)':'rgba(60,120,230,.45)';}info.textContent='כחול '+s[1]+'  |  אדום '+s[0];}
    function tog(i){if(g.dead)return;side[i]=side[i]?0:1;ref();C.sfx('pick');blip(400+v[i]*40,0,.06);var s=sums();
      if(s[0]===s[1]&&s[2]&&s[3]){info.textContent='הסלים שווים: '+s[0]+'!';g.later(function(){g.win('הגרביים חולקו.');},400);}}
    v=pick();for(var i=0;i<v.length;i++)side.push(0);
    for(var i=0;i<v.length;i++)(function(i){var c=el('button',BTN+'width:64px;height:52px;font-size:18px',null,row);cs.push(c);c.onclick=function(){tog(i);};})(i);
    ref();
    g.solve=function(){var n=v.length,tot=v.reduce(function(x,y){return x+y;},0);
      for(var m=1;m<(1<<n)-1;m++){var x=0;for(var i=0;i<n;i++)if(m&(1<<i))x+=v[i];if(x*2===tot){for(var i=0;i<n;i++)if((m>>i&1)&&!side[i])tog(i);return;}}};
  });

  /* ===== חפצים ===== */
  /* מסדרון: שריון אבירים עם משקף שנפתח */
  try{var q1=gp(-1.2,0,18.5,0),vz=new T.Group(),st=sm(0x8a8e96,.35,.7);
    ad(q1,gB,sm(0x3a3a40,.8),.4,.08,.4,0,.04,0);ad(q1,gB,st,.1,.7,.1,-.09,.43,0);ad(q1,gB,st,.1,.7,.1,.09,.43,0);ad(q1,gB,st,.32,.4,.18,0,1.0,0);
    ad(q1,gB,st,.08,.4,.08,-.22,1.0,0);ad(q1,gB,st,.08,.4,.08,.22,1.0,0);ad(q1,gS,st,.12,.14,.12,0,1.3,0);
    q1.add(vz);vz.position.set(0,1.31,.1);ad(vz,gB,sm(0x202024,.6,.5),.14,.05,.02,0,0,0);
    ad(q1,gB,sm(0x5a3a1a,.9),.025,1.0,.025,.3,.6,.05);ad(q1,gB,sm(0xc0c4cc,.3,.8),.03,.7,.01,.3,1.4,.05);ad(q1,gB,sm(0xc0c4cc,.3,.8),.14,.025,.02,.3,1.08,.05);
    var vo=0;anims.push(function(t){if(!inRoom('basement_hall'))return;vo=Math.max(0,vo-.012);vz.rotation.x=-Math.min(1,vo*3)*1.2;});
    item("b40_knight",-1.2,1.2,18.7,.7,['שריון אבירים 🛡️. הוא עומד זקוף כבר מאה שנה ולא התלונן.','המשקף נפתח... ריק. רק קורי עכביש ובדיחה ישנה.','"מי שם?" אומר השריון. אתם מניחים שזה הרוח.'],function(){vo=1;blip(300,200,.15);});
    F('knight','basement_hall');}catch(e){}
  /* מחסן: מובייל סביבונים תלוי מהתקרה */
  try{var q2=gp(9.5,0,25.6,0),mb=new T.Group(),cols=[0xe03030,0x3070e0,0xe0c030,0x30b060];
    ad(q2,gC,sm(0x4a3a2a,.9),.008,.5,.008,0,2.2,0);q2.add(mb);mb.position.set(0,1.95,0);ad(mb,gB,sm(0x6a4a2a,.9),.6,.015,.015,0,0,0);ad(mb,gB,sm(0x6a4a2a,.9),.015,.015,.6,0,0,0);
    for(var i=0;i<4;i++){var a=i*PI/2,px=Math.cos(a)*.3,pz=Math.sin(a)*.3;ad(mb,gC,sm(0x777777,.5),.004,.14,.004,px,-.07,pz);var dd=ad(mb,gK,sm(cols[i],.5),.06,.1,.06,px,-.18,pz);dd.rotation.x=PI;ad(mb,gB,sm(cols[i],.5),.07,.07,.07,px,-.12,pz);}
    var mv=0;anims.push(function(t){if(!inRoom('b_storage'))return;mv=Math.max(0,mv-.01);mb.rotation.y=t*.3+mv*mv*t*6;});
    item('b40_mobile',9.5,1.9,25.6,.8,['מובייל סביבונים 🕎 מסתובב לאט מעל הראש. מרדים תינוקות ואת הצוות.','הסביבונים מסתובבים מהר. תעשו מזה סרט פעולה.','אף סביבון לא נפל. כנראה זה הדבר היחיד במרתף שמחזיק.'],function(){mv=1;blip(700,900,.12);});
    F('mobile','b_storage');}catch(e){}
  /* כספת: עץ אבני חן זוהר */
  try{var q3=gp(-4.2,0,34.2,PI/2),gm=[],gc=[0xff3060,0x30e0a0,0x40a0ff];
    ad(q3,gC,sm(0x3a3a40,.6,.3),.22,.5,.22,0,.25,0);ad(q3,gB,sm(0x5a4a1a,.5,.6),.3,.04,.3,0,.52,0);
    for(var i=0;i<3;i++){var m=new T.MeshStandardMaterial({color:gc[i],emissive:gc[i],emissiveIntensity:.5,roughness:.2});var o=ad(q3,gK,m,.06,.12,.06,(i-1)*.1,.65+(i===1?.06:0),0);o.userData.m=m;gm.push(m);ad(q3,gK,m,.06,.1,.06,(i-1)*.1,.58+(i===1?.06:0),0).rotation.x=PI;}
    var gx=0;anims.push(function(t){if(!inRoom('b_vault'))return;gx=Math.max(0,gx-.012);for(var i=0;i<3;i++)gm[i].emissiveIntensity=.4+.3*Math.sin(t*2+i*2.1)+gx*.8;});
    item("b40_gems",-4.0,.85,34.2,.7,['עץ אבני חן 💎 על בסיס אבן. שלוש אבנים, שלושה צבעים, אפס מזומן.','האבנים מנצנצות. הן אמיתיות? עדיף לא לבדוק עם השיניים.','האור בפנים משתנה לאט. כמו שעון, אבל יותר יקר.'],function(){gx=1;blip(1000,1400,.12);});
    F('gems','b_vault');}catch(e){}
  /* כביסה: סל כביסה עם גרב מציצה */
  try{var q4=gp(-11.2,0,37.2,PI),sk,sn=0;
    ad(q4,gC,sm(0xb08a50,.9),.3,.35,.3,0,.18,0);ad(q4,gT,sm(0x8a6a38,.9),.3,.3,.3,0,.35,0).rotation.x=PI/2;
    ad(q4,gS,sm(0xe8e0d0,.9),.25,.1,.25,0,.36,0);ad(q4,gS,sm(0x6a9ad0,.9),.14,.08,.14,.08,.4,.05);
    sk=new T.Group();sk.position.set(-.05,.4,.02);q4.add(sk);ad(sk,gB,sm(0xd04040,.9),.05,.18,.05,0,.09,0);ad(sk,gB,sm(0xf0f0f0,.9),.052,.03,.052,0,.17,0);
    anims.push(function(t){if(!inRoom('b_laundry'))return;sn=Math.max(0,sn-.014);sk.rotation.z=Math.sin(t*1.5)*.06+Math.sin(sn*PI*4)*sn*.5;sk.position.y=.4+sn*.06;});
    item('b40_basket',-11.2,.6,37.0,.7,['סל כביסה 🧺 מלא עד אפס מקום. הגרב האדומה מנסה לברוח.','הגרב קפצה ונפלה בחזרה. גם היא יודעת שאין לאן.','הכביסה נקייה? אף אחד לא יודע. כך גם עם הצוות.'],function(){sn=1;blip(500,350,.1);});
    F('basket','b_laundry');}catch(e){}
  }catch(e){console.error('r40_basement',e);}
});
