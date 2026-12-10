addWing('r43_basement',function(C){
  /* ריצה 40: מרתף. שני משחקים חדשים (50/50; CASTLE.r43force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r43_'+k]=room;C.feats.push('r43:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r43=1;scene.add(g);return g;}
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
      if(old&&!C.r43force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR43=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* כספת: "מוקשי הכספת" - גילוי משבצות בלי ליפול למלכודת; מספר = מלכודות שכנות */
  variant('b_vault','traps',function(box,g){
    head(box,'💣 מלכודות הכספת','4x4 משבצות, 3 מלכודות. לחיצה חושפת משבצת; המספר אומר כמה מלכודות סמוכות לה. חשפו את כל הבטוחות. הלחיצה הראשונה תמיד בטוחה.');
    var N=4,M=3,mine,open,flag,placed,flagMode=false,over=false;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,70px);gap:6px;justify-content:center;margin:8px 0',null,box),bt=[];
    var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap',null,box);
    var fb=el('button',BTN+'width:170px;height:48px;font-size:15px','מצב: חשיפה',row);
    function nb(i){var x=i%N,y=(i-x)/N,r=[];for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;var a=x+dx,b=y+dy;if(a>=0&&a<N&&b>=0&&b<N)r.push(b*N+a);}return r;}
    function cnt(i){return nb(i).filter(function(k){return mine[k];}).length;}
    function ref(){for(var i=0;i<N*N;i++){var t='';if(open[i])t=mine[i]?'💥':(cnt(i)||'·');else if(flag[i])t='🚩';bt[i].textContent=t;bt[i].style.background=open[i]?'rgba(255,233,176,.25)':'rgba(255,255,255,.1)';}fb.textContent=flagMode?'מצב: דגל 🚩':'מצב: חשיפה';}
    function fresh(){mine=[];open=[];flag=[];placed=false;over=false;for(var i=0;i<N*N;i++){mine[i]=0;open[i]=0;flag[i]=0;}info.textContent='';ref();}
    function place(safe){var k=0;while(k<M){var r=Math.floor(Math.random()*N*N);if(r!==safe&&!mine[r]){mine[r]=1;k++;}}placed=true;}
    function won(){for(var i=0;i<N*N;i++)if(!mine[i]&&!open[i])return false;return true;}
    function tap(i){if(g.dead||over)return;C.sfx('pick');
      if(flagMode){if(!open[i]){flag[i]=!flag[i];ref();}return;}
      if(open[i]||flag[i])return;if(!placed)place(i);open[i]=1;
      if(mine[i]){over=true;ref();info.textContent='מלכודת! הלוח מתאפס.';C.sfx('bad');blip(180,120,.15);g.later(fresh,900);return;}
      ref();blip(400+cnt(i)*100,0,.06);
      if(won()){over=true;info.textContent='הכספת פתוחה!';g.later(function(){g.win('המלכודות נעקפו.');},400);}}
    for(var i=0;i<N*N;i++){(function(i){var b=el('button',BTN+'width:70px;height:70px;font-size:24px',null,grid);bt.push(b);b.onclick=function(){tap(i);};})(i);}
    fb.onclick=function(){if(g.dead)return;C.sfx('pick');flagMode=!flagMode;ref();};
    fresh();
    g.solve=function(){if(flagMode)fb.click();if(!placed)bt[0].click();for(var i=0;i<N*N;i++)if(!mine[i]&&!open[i])bt[i].click();};
  });
  /* יקב: "ערבוב צבעי יין" - מערבבים טיפות אדום/צהוב/כחול להתאים לצבע היעד */
  variant('b_cellar','winemix',function(box,g){
    head(box,'🍷 ערבוב היין','הוסיפו בדיוק 4 טיפות מאדום, צהוב וכחול כך שצבע הכוס יהיה זהה לצבע היעד.');
    var P=[[220,40,50],[240,205,40],[40,90,220]],NM=['🔴 אדום','🟡 צהוב','🔵 כחול'];
    var tgt,cur;
    function col(c){var t=c[0]+c[1]+c[2];if(!t)return 'rgb(60,60,60)';var r=0,gg=0,b=0;for(var i=0;i<3;i++){r+=P[i][0]*c[i];gg+=P[i][1]*c[i];b+=P[i][2]*c[i];}return 'rgb('+Math.round(r/t)+','+Math.round(gg/t)+','+Math.round(b/t)+')';}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var sw=el('div','display:flex;gap:16px;justify-content:center;align-items:center;margin:8px 0',null,box);
    function glass(lbl){var w=el('div','text-align:center;font-size:14px',null,sw);var d=el('div','width:90px;height:70px;border-radius:6px 6px 40px 40px;border:3px solid rgba(255,255,255,.6)',null,w);el('div','margin-top:4px',lbl,w);return d;}
    var gt=glass('יעד'),gc=glass('הכוס שלכם');
    var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0',null,box),bt=[];
    var rs=el('button',BTN+'width:120px;height:48px;font-size:15px','↺ ריקון',box);rs.style.display='block';rs.style.margin='6px auto';
    function ref(){gc.style.background=col(cur);gt.style.background=col(tgt);var n=cur[0]+cur[1]+cur[2];for(var i=0;i<3;i++)bt[i].textContent=NM[i]+' ('+cur[i]+')';info.textContent='טיפות: '+n+' מתוך 4';}
    function fresh(){var a,b,c;do{a=Math.floor(Math.random()*5);b=Math.floor(Math.random()*(5-a));c=4-a-b;}while(a===4||b===4||c===4);tgt=[a,b,c];cur=[0,0,0];ref();}
    for(var i=0;i<3;i++){(function(i){var b=el('button',BTN+'width:104px;height:56px;font-size:15px',null,row);bt.push(b);
      b.onclick=function(){if(g.dead)return;var n=cur[0]+cur[1]+cur[2];if(n>=4){info.textContent='הכוס מלאה. רוקנו ונסו שוב.';C.sfx('bad');return;}
        cur[i]++;C.sfx('pick');blip(300+i*150,0,.06);ref();
        if(cur[0]+cur[1]+cur[2]===4){if(cur[0]===tgt[0]&&cur[1]===tgt[1]&&cur[2]===tgt[2]){info.textContent='הצבע מושלם!';blip(600,900,.15);g.later(function(){g.win('הצבע הותאם.');},400);}else{info.textContent='הצבע לא זהה. רוקנו ונסו שוב.';C.sfx('bad');}}};})(i);}
    rs.onclick=function(){if(g.dead)return;C.sfx('pick');cur=[0,0,0];ref();};
    fresh();
    g.solve=function(){cur=[0,0,0];for(var i=0;i<3;i++)for(var k=0;k<tgt[i];k++)bt[i].click();};
  });

  /* ===== חפצים ===== */
  /* דוודים: נורת אזעקה מהבהבת על הקיר */
  try{var q1=gp(-4.7,0,27.2,PI/2),sl=new T.MeshBasicMaterial({color:0xff2a1a}),sa;
    ad(q1,gC,sm(0x444444,.6,.4),.12,.03,.12,0,2.25,.02).rotation.x=PI/2;ad(q1,gS,sl,.09,.09,.09,0,2.25,.08);
    sa=ad(q1,gB,sm(0xffffff,.5),.2,.012,.012,0,2.25,.08);
    anims.push(function(t){if(!inRoom('b_boiler'))return;var on=Math.sin(t*5)>0;sl.color.setHex(on?0xff3a2a:0x501008);sa.rotation.z=t*5;});
    item('b43_siren',-4.5,2.25,27.2,.8,['נורת אזעקה 🚨 מהבהבת. היא מתריעה שהדוד חם. כולם כבר יודעים.','הנורה מהבהבת באדום. היא מאמינה שהיא המגדלור של המרתף.','אל תיגעו! ... טוב, נגעתם. כלום לא קרה.'],function(){blip(800,500,.08);});
    F('siren','b_boiler');}catch(e){}
  /* כביסה: דלי עם ברווז גומי מתנדנד */
  try{var q2=gp(-10.4,0,31.0,0),dk;
    ad(q2,gC,sm(0x3a6a9a,.6,.2),.22,.22,.22,0,.14,0);ad(q2,gC,sm(0x6fb3e8,.2,.1),.19,.01,.19,0,.26,0);
    dk=new T.Group();q2.add(dk);dk.position.set(0,.29,0);
    ad(dk,gS,sm(0xffd21a,.5),.07,.05,.06,0,.03,0);ad(dk,gS,sm(0xffd21a,.5),.04,.04,.04,.04,.09,0);ad(dk,gK,sm(0xff8a1a,.5),.02,.03,.02,.085,.09,0).rotation.z=-PI/2;
    anims.push(function(t){if(!inRoom('b_laundry'))return;dk.position.y=.29+Math.sin(t*2)*.012;dk.rotation.z=Math.sin(t*1.6)*.12;dk.rotation.y=t*.4;});
    item('b43_duck',-10.4,.3,31.0,.7,['ברווז גומי 🦆 בדלי כביסה. הוא מוביל את צי הכביסה.','קוואק! הברווז מדווח שהמים בדלי קצת קרים.','הברווז מתנדנד. הוא חולם על אמבטיה אמיתית.'],function(){blip(900,700,.08);});
    F('duck','b_laundry');}catch(e){}
  /* מסדרון: שלט יציאה ירוק זוהר */
  try{var q3=gp(8.3,0,18.35,0),gm=new T.MeshBasicMaterial({color:0x40e070});
    ad(q3,gB,sm(0x1a3a22,.6),.5,.2,.04,0,2.3,0);ad(q3,gB,gm,.42,.12,.01,0,2.3,.025);ad(q3,gK,sm(0x1a3a22,.6),.05,.08,.01,.14,2.3,.03).rotation.z=-PI/2;
    anims.push(function(t){if(!inRoom('basement_hall'))return;gm.color.setRGB(.2,.8+Math.sin(t*2)*.1,.4);});
    item('b43_exit',8.3,2.3,18.5,.8,['שלט "יציאה" 🏃 ירוק וזוהר. הוא מצביע על קיר. אולי חכם מאיתנו.','השלט מבטיח יציאה. הוא לא מבטיח באיזו קומה.','יציאה ימינה, ואז עוד יציאה, ואז שוב שלט. אל תאבדו תקווה.'],function(){blip(600,800,.06);});
    F('exit','basement_hall');}catch(e){}
  /* כספת: שק מטבעות עם מטבע קופץ */
  try{var q4=gp(-1.2,0,37.1,0),cn;
    ad(q4,gS,sm(0x8a6a3a,.9),.22,.26,.22,0,.2,0);ad(q4,gC,sm(0x6a4a22,.9),.08,.06,.08,0,.42,0);ad(q4,gS,sm(0xb02020,.7),.03,.03,.03,0,.34,.2).scale.z=.01;
    cn=ad(q4,gC,sm(0xffd24a,.3,.8),.06,.008,.06,0,.5,0);cn.rotation.x=PI/2;
    anims.push(function(t){if(!inRoom('b_vault'))return;var k=(t*1.4)%1;cn.position.y=.46+Math.sin(k*PI)*.28;cn.rotation.z=t*9;});
    item('b43_sack',-1.2,.3,37.1,.7,['שק מטבעות 💰 עם מטבע שקופץ מעצמו. כספת עם חוש הומור.','המטבע קפץ שוב. הוא אוהב להפריע לספירה.','בשק יש מטבעות שוקולד של חנוכה, וגם אחד אמיתי.'],function(){blip(1000,1300,.06);});
    F('sack','b_vault');}catch(e){}
  }catch(e){console.error('r43_basement',e);}
});
