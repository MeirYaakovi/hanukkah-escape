addWing('r22_basement',function(C){
  /* ריצה 15: מרתף. שני משחקי חדר חדשים (50/50 עם הקיים; CASTLE.r22force=true כופה) וחמישה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r22_'+k]=room;C.feats.push('r22:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r22=1;scene.add(g);return g;}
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
      if(old&&!C.r22force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR22=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR22?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מחסן: "נרות בינאריים" - ארבעה נרות בעלי ערך 8,4,2,1; מדליקים כך שהסכום יהיה המספר שעל השלט */
  variant('b_storage','binarycandles',function(box,g){
    head(box,'🕯️ נרות הערכים','לכל נר ערך קבוע. הדליקו נרות כך שסכום הערכים יהיה בדיוק המספר שעל השלט.');
    var vals=[8,4,2,1],on=[0,0,0,0],target=3+Math.floor(Math.random()*12);
    var sign=el('div','text-align:center;font-size:30px;font-weight:bold;color:#ffd36a;margin:4px 0',null,box);
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box),bs=[];
    function sum(){var s=0;for(var i=0;i<4;i++)s+=on[i]*vals[i];return s;}
    function draw(){sign.textContent='🎯 '+target;info.textContent='סכום נוכחי: '+sum();
      bs.forEach(function(b,i){b.textContent=(on[i]?'🔥':'🕯️')+'\n'+vals[i];b.style.background=on[i]?'rgba(255,170,40,.45)':'rgba(255,255,255,.1)';});}
    function tap(i){if(g.dead)return;on[i]^=1;C.sfx('pick');blip(400+vals[i]*60,0,.08);draw();
      if(sum()===target)g.later(function(){g.win('הסכום '+target+' נשרף בדיוק.');},350);}
    for(var q=0;q<4;q++)(function(q){var b=el('button',BTN+'width:64px;height:92px;font-size:20px;white-space:pre-line',null,row);bs.push(b);b.onclick=function(){tap(q);};})(q);
    draw();
    g.solve=function(){for(var i=0;i<4;i++){if(on[i])bs[i].click();}for(i=0;i<4;i++){if((target&vals[i])&&!on[i])bs[i].click();}};
  });
  /* חדר הדוודים: "נים הפחם" - לוקחים 1-3 גושי פחם בתורות; מי שלוקח את האחרון מנצח */
  variant('b_boiler','coalnim',function(box,g){
    head(box,'🪨 משחק הפחם','בתורות עם הדוד: כל אחד לוקח 1 עד 3 גושי פחם. מי שלוקח את הגוש האחרון מנצח. אתם פותחים.');
    var N=[14,15,17,18][Math.floor(Math.random()*4)],left=N;
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff;min-height:22px',null,box);
    var pile=el('div','text-align:center;font-size:22px;letter-spacing:2px;margin:6px 0;min-height:60px;line-height:1.3',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box),bs=[];
    function draw(){pile.textContent=left>0?new Array(left+1).join('🪨'):'—';info.textContent='נשארו '+left+' גושים';bs.forEach(function(b,i){b.disabled=g.dead||left<i+1;b.style.opacity=b.disabled?.4:1;});}
    function reset(){left=N;info.textContent='הדוד ניצח בסיבוב. מתחילים מחדש.';draw();}
    function take(k){if(g.dead||k>left)return;left-=k;C.sfx('pick');blip(200+k*60,0,.08);
      if(left===0){draw();g.later(function(){g.win('הגוש האחרון שלכם. הדוד נדלק.');},300);return;}
      var r=left%4,m=r?r:1+Math.floor(Math.random()*Math.min(3,left));left-=m;draw();info.textContent='הדוד לקח '+m+'. נשארו '+left;
      if(left===0){C.sfx('bad');g.later(function(){if(!g.dead)reset();},900);}}
    for(var q=1;q<=3;q++)(function(q){var b=el('button',BTN+'width:80px;height:56px;font-size:20px','קח '+q,row);bs.push(b);b.onclick=function(){take(q);};})(q);
    draw();
    g.solve=function(){var guard=0;while(!g.dead&&left>0&&guard++<30){var r=left%4;take(r?r:1);}};
  });

  /* ===== חפצים ===== */
  /* מסדרון: מראָה עתיקה עם נצנוץ שעובר */
  try{var a1=gp(3.2,0,18.4,0),gl;
    ad(a1,gB,sm(0x6a4a22,.6,.4),.8,1.3,.05,0,1.35,0);ad(a1,gB,sm(0xa8c8d8,.1,.9,0x10202a),.66,1.16,.02,0,1.35,.03);
    gl=ad(a1,gB,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.28,depthWrite:false}),.07,1.1,.005,0,1.35,.045);gl.rotation.z=.4;
    ad(a1,gS,sm(0xe0b030,.3,.8),.05,.05,.05,0,2.03,.02);
    anims.push(function(t){if(!inRoom('basement_hall'))return;var u=(t*.35)%1.6;gl.position.x=-.4+u*.6;gl.visible=u<1.3;});
    item('b22_mirror',3.2,1.35,18.6,.8,['מראה עתיקה 🪞. בבבואה אתם נראים עייפים, אבל נחושים.','הזכוכית מנצנצת כשהאור עובר. מישהו צחצח אותה לאחרונה.','בפינת המסגרת חרוט: "הסתכל פנימה, ותמצא את עצמך".'],function(){blip(1800,2400,.08);});
    F('mirror','basement_hall');}catch(e){}
  /* יקב: חלון עגול בקיר עם ירח וכוכבים */
  try{var a2=gp(-13.7,0,25.3,PI/2),mo;
    ad(a2,gC,sm(0x4a3a2a,.9),.5,.06,.5,0,2.15,0).rotation.x=PI/2;
    ad(a2,gC,new T.MeshBasicMaterial({color:0x0c1a38}),.42,.07,.42,0,2.15,.002).rotation.x=PI/2;
    mo=ad(a2,gS,new T.MeshBasicMaterial({color:0xfff2c0}),.09,.09,.02,.08,2.2,.035);
    var stm=new T.MeshBasicMaterial({color:0xffffff});ad(a2,gS,stm,.012,.012,.005,-.12,2.28,.04);ad(a2,gS,stm,.01,.01,.005,-.05,2.06,.04);ad(a2,gS,stm,.01,.01,.005,-.14,2.12,.04);
    ad(a2,gB,sm(0x4a3a2a,.9),.5,.04,.08,0,1.88,.03);ad(a2,gB,sm(0x4a3a2a,.9),.03,.46,.03,0,2.15,.03);ad(a2,gB,sm(0x4a3a2a,.9),.46,.03,.03,0,2.15,.03);
    anims.push(function(t){if(!inRoom('b_cellar'))return;mo.scale.set(.09+Math.sin(t*.8)*.004,.09+Math.sin(t*.8)*.004,.02);});
    item('b22_moonwin',-13.4,2.1,25.3,.8,['חלון עגול קטן 🌙. דרכו רואים ירח וכוכבים, למרות שאנחנו מתחת לאדמה.','אור הירח שנכנס מספיק לראות את הבקבוקים. כמעט.','"אפילו במרתף יש שמיים", כתב מישהו על הסף.'],function(){blip(1200,900,.15);});
    F('moonwin','b_cellar');}catch(e){}
  /* חדר הכביסה: צפרדע על הרצפה שקופצת בלחיצה */
  try{var a3=gp(-11.0,0,36.6,.6),fr=new T.Group(),jmp=0;
    a3.add(fr);var gm=sm(0x4aa04a,.6);
    ad(fr,gS,gm,.1,.06,.12,0,.07,0);ad(fr,gS,gm,.07,.05,.07,0,.1,.1);ad(fr,gS,sm(0xf0f0c0,.5),.02,.02,.02,-.04,.15,.1);ad(fr,gS,sm(0xf0f0c0,.5),.02,.02,.02,.04,.15,.1);
    ad(fr,gS,sm(0x101010,.5),.01,.01,.01,-.04,.16,.11);ad(fr,gS,sm(0x101010,.5),.01,.01,.01,.04,.16,.11);ad(fr,gB,sm(0x3a7a3a,.6),.2,.015,.1,0,.025,-.06);
    anims.push(function(t){if(!inRoom('b_laundry'))return;jmp=Math.max(0,jmp-.02);fr.position.y=Math.abs(Math.sin(jmp*PI*2))*.35*jmp;fr.position.z=-(1-jmp)*0+(jmp>0?(1-jmp)*.6:0);fr.scale.y=1+Math.sin(t*2)*.03;});
    item('b22_frog',-11.0,.15,36.6,.6,['צפרדע ירוקה 🐸 ישבה ליד האמבט. "קוואק"? לא, זה בכלל ברווז.','הצפרדע קפצה ונחתה. היא כבר מכירה את החדר הזה.','אולי היא נסיכה. אל תנשקו, יש מספיק בעיות.'],function(){jmp=1;blip(300,600,.1);});
    F('frog','b_laundry');}catch(e){}
  /* מחסן: סוס נדנדה מעץ שמתנדנד */
  try{var a4=gp(10.4,0,24.0,-PI/2),hs=new T.Group();
    a4.add(hs);var wd=sm(0xa87a3c,.8);
    ad(hs,gB,wd,.5,.12,.14,0,.18,0);ad(hs,gB,wd,.1,.18,.1,.2,.3,0);ad(hs,gS,wd,.07,.07,.07,.26,.43,0);ad(hs,gB,sm(0xc04040,.7),.04,.1,.03,.21,.38,0);
    ad(hs,gB,sm(0x201810,.9),.04,.04,.02,.27,.45,.04);ad(hs,gB,wd,.03,.12,.03,-.22,.3,0);
    ad(hs,gB,sm(0x3a2a18,.9),.6,.02,.03,0,.04,.08).rotation.z=0;ad(hs,gB,sm(0x3a2a18,.9),.6,.02,.03,0,.04,-.08);
    var rk=0;anims.push(function(t){if(!inRoom('b_storage'))return;rk=Math.max(0,rk-.006);hs.rotation.z=Math.sin(t*3)*(.04+rk*.25);});
    item('b22_horse',10.4,.3,24.0,.6,['סוס נדנדה מעץ 🐴. הוא התנדנד לבד, או שזו רוח.','"היי-הו!" לא, הוא סוס של ילדים. סוס שקט.','נשארה עליו כתובת בטוש: "של דני".'],function(){rk=1;blip(330,260,.2);});
    F('horse','b_storage');}catch(e){}
  /* המעבר הסודי: גביש כחול זוהר שפועם */
  try{var a5=gp(12.8,0,32.6,0),cm=[];
    var cc=[[0,0,.1,.5],[.14,.05,.07,.35],[-.12,.07,.06,.3],[.04,-.12,.05,.25]];
    ad(a5,gS,sm(0x3a3a44,.95),.28,.07,.22,0,.03,0);
    cc.forEach(function(c,i){var m=new T.MeshStandardMaterial({color:0x2a5ac8,emissive:0x3a8aff,emissiveIntensity:.8,roughness:.2,transparent:true,opacity:.9});cm.push(m);var k=ad(a5,gK,m,c[2],c[3],c[2],c[0],.06+c[3]/2,c[1]);k.rotation.z=(i-1.5)*.1;});
    anims.push(function(t){if(!inRoom('b_secret'))return;for(var i=0;i<4;i++)cm[i].emissiveIntensity=.5+.4*Math.sin(t*1.7+i*1.3);});
    item('b22_crystal',12.8,.3,32.6,.6,['גבישים כחולים 💎. הם פועמים בקצב איטי, כמו לב של הר.','קר למגע, ומשהו מזמזם בתוכם. אולי מים, אולי סוד.','כל גביש משקף אור אחר. תסתכלו מקרוב.'],function(){blip(1400,1900,.2);});
    F('crystal','b_secret');}catch(e){}
  }catch(e){console.error('r22_basement',e);}
});
