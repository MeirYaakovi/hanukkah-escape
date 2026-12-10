addWing('r32_basement',function(C){
  /* ריצה 29: מרתף. שני משחקים חדשים (50/50; CASTLE.r32force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r32_'+k]=room;C.feats.push('r32:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r32=1;scene.add(g);return g;}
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
      if(old&&!C.r32force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR24?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מסדרון: "אבני הקטקומבות" - ניים: לוקחים 1-3 אבנים בתור, מי שלוקח אחרונה מנצח */
  variant('basement_hall','stonesnim',function(box,g){
    head(box,'🪨 אבני הקטקומבות','תור אתכם ותור הרוח. בכל תור לוקחים 1 עד 3 אבנים מהערימה. מי שלוקח את האבן האחרונה מנצח.');
    var pile=0,busy=false,turn=0;
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var st=el('div','text-align:center;font-size:26px;min-height:70px;letter-spacing:2px;color:#d0c8b8;direction:ltr;word-break:break-all',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;margin-top:8px',null,box),bs=[];
    function draw(){st.textContent=pile>0?'🪨'.repeat(pile):'';}
    function fresh(){do{pile=10+Math.floor(Math.random()*8);}while(pile%4===0);busy=false;info.textContent='ערימה של '+pile+' אבנים. אתם מתחילים.';draw();}
    function ghost(t){if(g.dead||t!==turn)return;turn++;var k=pile%4;if(k===0)k=1+Math.floor(Math.random()*Math.min(3,pile));pile-=k;draw();blip(200,150,.12);
      if(pile<=0){info.textContent='הרוח לקחה את האחרונה. מתחילים מחדש.';C.sfx('bad');g.later(fresh,1000);return;}
      busy=false;info.textContent='נשארו '+pile+'. התור שלכם.';}
    function take(n){if(g.dead||busy||n>pile)return;busy=true;C.sfx('pick');pile-=n;draw();blip(400+n*80,0,.1);
      if(pile<=0){info.textContent='לקחתם את האחרונה!';g.later(function(){g.win('הרוח הפסידה באבנים.');},400);return;}
      info.textContent='הרוח חושבת...';var my=++turn;g.later(function(){ghost(my);},650);}
    [1,2,3].forEach(function(n){var b=el('button',BTN+'width:76px;height:56px;font-size:18px','קחו '+n,row);bs.push(b);b.onclick=function(){take(n);};});
    fresh();
    g.solve=function(){var n=0;while(!g.dead&&n++<30){busy=false;var k=pile%4||1;if(k>pile)k=pile;take(k);if(g.dead)break;if(busy)ghost(turn);}};
  });
  /* יקב: "כדי המדידה" - שני כדים 5 ו-3, מודדים בדיוק 4 */
  variant('b_cellar','jugs',function(box,g){
    head(box,'🏺 כדי המדידה','יש כד של 5 ליטר וכד של 3 ליטר, ואין סימוני מדידה. מדדו בדיוק 4 ליטר בכד הגדול.');
    var cap=[5,3],v=[0,0];
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var jr=el('div','display:flex;gap:30px;justify-content:center;font-size:20px;color:#ffd36a;margin:6px 0',null,box),jl=[el('div','',null,jr),el('div','',null,jr)];
    var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap',null,box),bs=[];
    function ref(){jl[0].textContent='🏺 גדול: '+v[0]+'/5';jl[1].textContent='🏺 קטן: '+v[1]+'/3';}
    function chk(){ref();blip(300+v[0]*60,0,.08);if(v[0]===4){info.textContent='בדיוק 4!';g.later(function(){g.win('נמדדו ארבעה ליטר.');},400);}}
    function pour(a,b){var t=Math.min(v[a],cap[b]-v[b]);v[a]-=t;v[b]+=t;}
    var ops=[['מלאו גדול',function(){v[0]=5;}],['מלאו קטן',function(){v[1]=3;}],['רוקנו גדול',function(){v[0]=0;}],['רוקנו קטן',function(){v[1]=0;}],['שפכו גדול←קטן',function(){pour(0,1);}],['שפכו קטן←גדול',function(){pour(1,0);}]];
    ops.forEach(function(o){var b=el('button',BTN+'min-width:96px;height:48px;font-size:14px;padding:0 6px',o[0],row);bs.push(b);b.onclick=function(){if(g.dead)return;C.sfx('pick');o[1]();chk();};});
    ref();
    g.solve=function(){[0,4,3,4,0,4].forEach(function(i){if(!g.dead)bs[i].click();});if(!g.dead&&v[0]!==4){v=[0,0];[0,4,3,4,0,4].forEach(function(i){if(!g.dead)bs[i].click();});}};
  });

  /* ===== חפצים ===== */
  /* חדר הדוודים: שרשראות חלודות על הקיר */
  try{var q1=gp(4.62,0,22.4,-PI/2),ch=[];
    ad(q1,gB,sm(0x5a5a60,.6,.4),.5,.04,.05,0,1.8,0);
    for(var c=0;c<2;c++){var cg=new T.Group();cg.position.set(-.15+c*.3,1.8,0.03);q1.add(cg);for(var i=0;i<8;i++)ad(cg,i%2?gC:gB,sm(0xa8683a,.7,.6),.025,.025,.012,0,-.05-i*.06,0).rotation.z=0;ch.push(cg);}
    var sg=0;anims.push(function(t){if(!inRoom('b_boiler'))return;sg=Math.max(0,sg-.012);for(var i=0;i<2;i++)ch[i].rotation.z=Math.sin(t*1.2+i*2)*(.03+sg*.25);});
    item('b32_chains',4.55,1.2,22.4,.7,['שרשראות חלודות ⛓️. מישהו קשר פה משהו גדול. או משהו עקשן.','השרשראות מקרקשות קצת. הן מספרות סודות בקוד מורס.','חלודה זה סוג של היסטוריה שמתקלפת.'],function(){sg=1;blip(150,120,.15);});
    F('chains','b_boiler');}catch(e){}
  /* מחסן: לוח מפתחות על הקיר */
  try{var q2=gp(12.3,0,21.9,0),kk=[];
    ad(q2,gB,sm(0x5a3a1a,.8),.7,.45,.04,0,1.5,0);
    for(var i=0;i<6;i++){var kg2=new T.Group();kg2.position.set(-.27+i*.108,1.55,.03);q2.add(kg2);var kc=i%2?0xb0b0b8:0xd0a030;ad(kg2,gC,sm(kc,.3,.8),.022,.008,.022,0,0,0).rotation.x=PI/2;ad(kg2,gB,sm(kc,.3,.8),.008,.12,.008,0,-.07,0);ad(kg2,gB,sm(kc,.3,.8),.03,.014,.008,.015,-.12,0);kk.push(kg2);}
    var kw=0;anims.push(function(t){if(!inRoom('b_storage'))return;kw=Math.max(0,kw-.012);for(var i=0;i<6;i++)kk[i].rotation.z=Math.sin(t*3+i)*kw*.3;});
    item('b32_keys',12.3,1.5,22.0,.7,['לוח מפתחות 🗝️. שישה מפתחות, ואף אחד לא מסומן. מסתדרים.','המפתחות מצלצלים כמו פעמוני רוח קטנים.','כל המפתחות כאן פותחים דלתות שכבר נפתחו.'],function(){kw=1;blip(1500,1100,.1);});
    F('keys','b_storage');}catch(e){}
  /* חדר הכביסה: חתול שחור עם זנב מתנדנד */
  try{var q3=gp(-9.0,0,34.0,PI*.4),tl=new T.Group(),eyes=[];
    ad(q3,gS,sm(0x151518,.9),.14,.12,.2,0,.14,0);ad(q3,gS,sm(0x151518,.9),.09,.09,.09,0,.27,.13);
    ad(q3,gK,sm(0x151518,.9),.025,.05,.025,-.04,.35,.13);ad(q3,gK,sm(0x151518,.9),.025,.05,.025,.04,.35,.13);
    for(var i=0;i<2;i++)eyes.push(ad(q3,gS,sm(0xb0f040,.3,0,0x60a010),.015,.015,.01,-.03+i*.06,.28,.215));
    q3.add(tl);tl.position.set(0,.12,-.18);ad(tl,gC,sm(0x151518,.9),.018,.18,.018,0,.1,0).rotation.x=.4;
    var cw=0;anims.push(function(t){if(!inRoom('b_laundry'))return;cw=Math.max(0,cw-.01);tl.rotation.y=Math.sin(t*(1.6+cw*5))*(.5+cw*.3);var bl=(t%4)<.15?.2:1;eyes[0].scale.y=eyes[1].scale.y=.015*bl;});
    item('b32_cat',-9.0,.25,34.0,.7,['חתול שחור 🐈‍⬛. הוא לא מביא מזל רע. הוא מביא כביסה עם שערות.','החתול מביט בכם בעיניים ירוקות ומחליט שאתם לא מעניינים.','"מיאו", אומר החתול, כלומר: תנו אוכל או צאו.'],function(){cw=1;blip(700,500,.18);});
    F('cat','b_laundry');}catch(e){}
  /* מעבר סודי: גולגולת על כן עם עיניים זוהרות */
  try{var q4=gp(10.2,0,37.1,PI),sk=[];
    ad(q4,gC,sm(0x4a3a2a,.9),.14,.45,.14,0,.22,0);ad(q4,gB,sm(0x3a2a1a,.9),.28,.03,.28,0,.46,0);
    ad(q4,gS,sm(0xe8e0c8,.8),.11,.1,.1,0,.58,0);ad(q4,gB,sm(0xe8e0c8,.8),.07,.05,.07,0,.49,.03);
    for(var i=0;i<2;i++)sk.push(ad(q4,gS,new T.MeshBasicMaterial({color:0xff5020,transparent:true,opacity:.8}),.022,.025,.015,-.04+i*.08,.59,.085));
    var kx=0;anims.push(function(t){if(!inRoom('b_secret'))return;kx=Math.max(0,kx-.01);var o=.35+.45*Math.abs(Math.sin(t*1.5+kx*10));sk[0].material.opacity=o;sk[1].scale.x=sk[0].scale.x*(1+kx*.5);});
    item('b32_skull',10.2,.55,37.1,.7,['גולגולת 💀 על כן. היא חייכה אליכם. בעצם, היא תמיד מחייכת.','העיניים נדלקות ונכבות. זו לא קריצה, זה חיווט.','"אני רק עזר לימודים", אומרת הגולגולת. "ביולוגיה".'],function(){kx=1;blip(120,90,.2);});
    F('skull','b_secret');}catch(e){}
  }catch(e){console.error('r32_basement',e);}
});
