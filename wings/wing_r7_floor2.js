addWing('r7_floor2',function(C){
  /* ריצה 7: קומה שנייה. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r7force=true כופה) וחמישה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['floor2_r7_'+k]=room;}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!old.isR7&&!C.r7force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR7=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  /* פעיל רק כשהשחקן בקומה השנייה */
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר האמבטיה: "מי אמבט בטמפרטורה הנכונה" - מוצאים את הטמפרטורה לפי רמזי חם/קר */
  variant('f2_bath','temp',function(box,g){
    head(box,'🌡️ המים הנכונים','האמבט צריך טמפרטורה מדויקת. כווננו את המד ולחצו "בדיקה". המים יגידו אם חם מדי או קר מדי.');
    var target=22+Math.floor(Math.random()*56),val=50,tries=0;
    var disp=el('div','text-align:center;font-size:40px;font-weight:bold;color:#ffe9b0;direction:ltr;margin:4px 0',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:40px;color:#bfe3ff;margin:4px 8px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin-bottom:8px',null,box);
    function draw(){disp.textContent=val+'°';disp.style.color=val<35?'#8ad0ff':val>60?'#ff9a7a':'#ffe9b0';}
    [-10,-1,1,10].forEach(function(d){var b=el('button',BTN+'width:64px',(d>0?'+':'')+d,row);b.onclick=function(){if(g.dead)return;val=Math.max(20,Math.min(80,val+d));C.sfx('pick');draw();};});
    var go=el('button',BTN+'display:block;margin:0 auto;padding:0 24px;background:rgba(255,200,80,.25)','בדיקה',box);
    go.onclick=function(){if(g.dead)return;tries++;
      if(val===target){C.sfx('ok');g.win('הטמפרטורה מושלמת. האמבט מוכן.');return;}
      C.sfx('bad');info.textContent=(val>target?'חם מדי! ':'קר מדי! ')+(Math.abs(val-target)>12?'רחוק מאוד.':Math.abs(val-target)>4?'קצת פחות.':'כמעט שם.')+' ניסיון '+tries;};
    draw();
    g.solve=function(){val=target;draw();go.click();};
  });
  /* חדר הילדים: "כוכבים בשמיים" - זוכרים איפה הבהבו הכוכבים (שני סיבובים) */
  variant('f2_nurs','starmem',function(box,g){
    head(box,'⭐ כוכבים בשמיים','כמה כוכבים יידלקו לרגע בשמי הלילה. זכרו איפה, ואחרי שייכבו הקישו על המקומות. שני סיבובים.');
    var N=16,round=0,cnt=[5,6],set=[],got=[],busy=true,cells=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:8px;justify-content:center;direction:ltr',null,box);
    for(var i=0;i<N;i++)(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:28px;background:#14224a',null,grid);cells.push(b);
      b.onclick=function(){if(g.dead||busy||got.indexOf(i)>=0)return;
        if(set.indexOf(i)<0){C.sfx('bad');info.textContent='לא שם. הכוכבים מהבהבים שוב.';busy=true;g.later(show,900);return;}
        got.push(i);b.textContent='⭐';C.sfx('pick');
        if(got.length===set.length){round++;C.sfx('ok');if(round>=2){busy=true;g.later(function(){g.win('זכרתם את כל הכוכבים.');},300);}else{busy=true;g.later(show,900);}}};})(i);
    function show(){busy=true;got=[];cells.forEach(function(c){c.textContent='';});set=shuf(cells.map(function(c,k){return k;})).slice(0,cnt[round]);
      info.textContent='סיבוב '+(round+1)+' מתוך 2: צפו...';set.forEach(function(k){cells[k].textContent='⭐';});
      g.later(function(){cells.forEach(function(c){c.textContent='';});busy=false;info.textContent='עכשיו הקישו על '+set.length+' כוכבים.';},g.fast?10:2200);}
    show();
    g.solve=function(){g.fast=true;var guard=0;while(!g.won&&round<2&&guard++<6){busy=false;got=[];var r0=round;set.slice().forEach(function(k){if(round===r0)cells[k].click();});if(round!==r0&&round<2){g.tm.forEach(clearTimeout);show();}}
      if(round>=2)g.win('זכרתם את כל הכוכבים.');};
  });

  /* ===== חפצים ===== */
  /* גלריית האבות: שריון עומד עם נוצה מתנדנדת */
  try{var a1=gp(-1.9,0,-33.3,0),pl=new T.Group(),sw=0;
    ad(a1,gB,sm(0x5a4a3a,.8),.4,.08,.4,0,.04,0);ad(a1,gC,sm(0x9aa2ac,.35,.8),.07,.45,.07,-.1,.3,0);ad(a1,gC,sm(0x9aa2ac,.35,.8),.07,.45,.07,.1,.3,0);
    ad(a1,gC,sm(0x9aa2ac,.35,.8),.2,.35,.12,0,.9,0);ad(a1,gS,sm(0x9aa2ac,.35,.8),.11,.12,.11,0,1.4,0);ad(a1,gB,sm(0x22262c,.6),.1,.015,.02,0,1.4,.1);
    ad(a1,gC,sm(0x8a929c,.4,.7),.05,.3,.05,-.26,.9,0).rotation.z=.2;ad(a1,gC,sm(0x8a929c,.4,.7),.05,.3,.05,.26,.9,0).rotation.z=-.2;
    ad(a1,gC,sm(0x6a4524,.8),.012,.9,.012,.3,.6,.04);ad(a1,gC,sm(0xd8dce0,.3,.9),.035,.12,.035,.3,1.1,.04);
    pl.position.set(0,1.5,0);a1.add(pl);ad(pl,gS,sm(0xb02a2a,.8),.03,.12,.05,0,.1,-.02);
    anims.push(function(t){pl.rotation.z=Math.sin(t*1.7)*.12+sw*Math.sin(t*9)*.3;sw=Math.max(0,sw-.012);});
    item('f7_armor',-1.9,.9,-33.2,.6,['שריון עומד 🛡️. הוא לא מזיז אצבע, וגם לא נרות.','מתחת לקסדה: חושך. מי שגר שם כנראה יצא לחג.','הנוצה האדומה מתנדנדת. השריון מעולם לא ראה סופגנייה.'],function(){sw=1.5;snd(520,380,.1,'square');});
    F('armor','f2_hall');}catch(e){}
  /* חדר השינה: עציץ קיסוס מטפס */
  try{var a2=gp(-4.0,0,-17.0,0),vs=[];
    ad(a2,gC,sm(0xa8552e,.9),.2,.3,.2,0,.15,0);ad(a2,gC,sm(0x3a2a1a,.9),.17,.02,.17,0,.3,0);
    for(var i=0;i<5;i++){var vn=new T.Group();vn.position.set((i-2)*.05,.3,0);a2.add(vn);
      for(var j=0;j<4;j++)ad(vn,gS,sm(0x2f7a3a,.7),.06,.03,.045,0,.1+j*.12,0);
      ad(vn,gC,sm(0x2a5a2a,.8),.008,.5,.008,0,.25,0);vs.push(vn);vn.rotation.z=(i-2)*.12;}
    anims.push(function(t){for(var i=0;i<5;i++)vs[i].rotation.z=(i-2)*.12+Math.sin(t*1.2+i)*.05;});
    item('f7_ivy',-4.0,.6,-17.0,.5,['קיסוס 🌿. גדל לכיוון החלון, כמו כולנו לכיוון האור.','העלים ירוקים וחלקים. מישהו משקה אותו כל חנוכה.','קיסוס מטפס. הוא כבר הגיע עד לקורה ורוצה עוד.'],function(){snd(700,880,.08);});
    F('ivy','f2_master');}catch(e){}
  /* חדר המוזיקה: כינור על כן עם קשת */
  try{var a3=gp(10.2,0,-29.2,-PI/2),bw=new T.Group(),bk=0;
    ad(a3,gC,sm(0x3a2a1a,.8),.02,.7,.02,-.1,.35,0);ad(a3,gC,sm(0x3a2a1a,.8),.02,.7,.02,.1,.35,0);ad(a3,gB,sm(0x3a2a1a,.8),.22,.02,.04,0,.55,0);
    ad(a3,gS,sm(0x9a4a1a,.45),.1,.14,.03,0,.82,.03);ad(a3,gS,sm(0x9a4a1a,.45),.075,.1,.03,0,.96,.03);ad(a3,gB,sm(0x1a1208,.6),.02,.18,.02,0,1.12,.03);
    ad(a3,gB,sm(0xe8d8a0,.5),.005,.3,.005,0,.9,.055);
    bw.position.set(.22,.7,0);a3.add(bw);ad(bw,gC,sm(0x6a4524,.7),.008,.5,.008,0,0,0).rotation.z=1.2;ad(bw,gB,sm(0xf0e6c8,.6),.004,.004,.2,-.1,.12,0);
    anims.push(function(t){bk=Math.max(0,bk-.012);bw.rotation.z=Math.sin(t*14)*bk*.2;});
    item('f7_violin',10.1,.85,-29.2,.55,['כינור על כן 🎻. הקשת נחה על המיתרים.','נשמע צליל דק. הכינור מעדיף את "מעוז צור".','הכינור מלוטש. מישהו מנגן כאן כל ערב חנוכה.'],function(){bk=1.5;snd(660,880,.35,'sawtooth');});
    F('violin','f2_music');}catch(e){}
  /* הספרייה: תולעת ספרים מציצה מערימת ספרים */
  try{var a4=gp(10.9,0,-22.7,-PI/2),wm=[];
    ad(a4,gB,sm(0x7a2a2a,.8),.3,.07,.22,0,.035,0);ad(a4,gB,sm(0x2a4a7a,.8),.28,.07,.2,.01,.105,0);ad(a4,gB,sm(0x3a6a3a,.8),.26,.07,.2,-.01,.175,0);
    for(var k=0;k<5;k++)wm.push(ad(a4,gS,sm(k?0x9ad04a:0xc8e86a,.6),.035-k*.003,.035-k*.003,.035-k*.003,.12-k*.07,.24,.0));
    anims.push(function(t){for(var k=0;k<5;k++){wm[k].position.y=.24+Math.max(0,Math.sin(t*2.2-k*.8))*.07;wm[k].position.x=.12-k*.07;}});
    item('f7_bookworm',10.8,.4,-22.7,.45,['תולעת ספרים 🐛. היא קוראת רק את ההערות בשוליים.','היא כבר סיימה את הפרק על חנוכה. עכשיו בשולחן.','תולעת ירוקה ועליזה. היא אוהבת ריח של דפים ישנים.'],function(){snd(900,600,.08);});
    F('bookworm','f2_lib');}catch(e){}
  /* המרפסת: עורב על עמוד עץ שמסובב ראש ונוקר */
  try{var a5=gp(-11.0,0,-31.0,PI/2),hd=new T.Group(),pk=0;
    ad(a5,gC,sm(0x4a3220,.9),.05,.9,.05,0,.45,0);ad(a5,gS,sm(0x14141a,.6),.1,.09,.14,0,.98,0);
    hd.position.set(0,1.06,.08);a5.add(hd);ad(hd,gS,sm(0x14141a,.6),.06,.06,.06,0,0,0);ad(hd,gC,sm(0xd8a830,.6),.012,.05,.012,0,-.01,.07).rotation.x=PI/2;
    ad(a5,gB,sm(0x14141a,.6),.04,.02,.12,0,.94,-.14);
    anims.push(function(t){pk=Math.max(0,pk-.015);hd.rotation.y=Math.sin(t*.7)*.5;hd.rotation.x=Math.max(0,Math.sin(t*5))*pk*.5;});
    item('f7_crow',-10.9,1.0,-31.0,.5,['עורב שחור 🐦‍⬛. הוא מביט בכוכבים ומחכה לפירורים.','קרא! קרא! הוא מבקש סופגנייה, לא ברור למה.','העורב מטה ראש. הוא יודע משהו ולא מספר.'],function(){pk=1.5;snd(300,220,.18,'sawtooth');});
    F('crow','f2_balc');}catch(e){}
});
