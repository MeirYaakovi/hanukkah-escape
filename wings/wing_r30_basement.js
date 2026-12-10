addWing('r30_basement',function(C){
  /* ריצה 24: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r30force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r30_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r30_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r30:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r30=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r30force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r30games=C.r30games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הכביסה: "אטבי הכביסה" - סימון זיכרון (סיימון) עם 4 אטבים צבעוניים, רצף של 5 */
  try{variant('b_laundry','pegs',function(box,g){
    head(box,'🧷 אטבי הכביסה','האטבים נדלקים בסדר מסוים. חזרו על הסדר בדיוק. רצף של חמישה.');
    var COL=['#e04040','#40a0e0','#e0c030','#40c060'],seq=[],pos=0,busy=true,btns=[];
    for(var i=0;i<5;i++)seq.push(Math.floor(Math.random()*4));
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(2,84px);gap:10px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function lit(i,on){btns[i].style.background=on?COL[i]:'rgba(255,255,255,.1)';btns[i].style.opacity=on?'1':'.8';}
    for(var k=0;k<4;k++)(function(k){var b=el('button',BTN+'width:84px;height:64px;font-size:26px','🧷',grid);btns.push(b);
      b.onclick=function(){if(g.dead||busy)return;lit(k,true);g.later(function(){lit(k,false);},180);
        if(seq[pos]===k){pos++;C.sfx('pick');blip(400+k*120,0,.1);info.textContent='נכון: '+pos+' מתוך 5';
          if(pos>=5)g.later(function(){g.win('כל האטבים בסדר. הכביסה יבשה.');},300);}
        else{C.sfx('bad');pos=0;info.textContent='טעות. צפו שוב ברצף.';play();}};})(k);
    function play(){busy=true;var t=500;seq.forEach(function(s){g.later(function(){lit(s,true);blip(400+s*120,0,.12);},t);g.later(function(){lit(s,false);},t+350);t+=600;});
      g.later(function(){busy=false;info.textContent='עכשיו אתם. חזרו על הרצף.';},t);}
    info.textContent='צפו ברצף...';play();
    g.solve=function(){busy=false;pos=0;for(var i=0;i<5;i++)btns[seq[i]].click();};
  });}catch(e){ERR('pegs',e);}
  /* המעבר הסודי: "סדר הגבישים" - מספרים מוצגים לרגע ואז מוסתרים, לוחצים בסדר עולה */
  try{variant('b_secret','crystalorder',function(box,g){
    head(box,'💎 סדר הגבישים','בכל גביש מספר שנראה לרגע. לחצו על הגבישים מהמספר הנמוך לגבוה. שישה גבישים.');
    var nums=shuf([1,2,3,4,5,6,7,8,9]).slice(0,6),want=nums.slice().sort(function(a,b){return a-b;}),pos=0,hidden=false,cells=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:10px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function show(on){cells.forEach(function(b,i){b.textContent=on?String(nums[i]):'💎';b.disabled=false;b.style.opacity='1';});hidden=!on;}
    nums.forEach(function(n,i){var b=el('button',BTN+'width:72px;height:64px;font-size:26px','',grid);cells.push(b);
      b.onclick=function(){if(g.dead||!hidden||b.dataset.done)return;
        if(n===want[pos]){pos++;b.dataset.done='1';b.textContent=String(n);b.style.opacity='.5';C.sfx('pick');blip(400+pos*100,0,.1);info.textContent='נכון: '+pos+' מתוך 6';
          if(pos>=6)g.later(function(){g.win('הגבישים מסודרים. המעבר זוהר.');},300);}
        else{C.sfx('bad');pos=0;cells.forEach(function(c){delete c.dataset.done;});info.textContent='טעות. הנה המספרים שוב.';show(true);g.later(function(){show(false);info.textContent='לחצו לפי הסדר.';},2200);}};});
    show(true);info.textContent='זכרו את המספרים...';
    g.later(function(){show(false);info.textContent='לחצו מהנמוך לגבוה.';},2600);
    g.solve=function(){show(false);pos=0;cells.forEach(function(c){delete c.dataset.done;});want.forEach(function(w){cells[nums.indexOf(w)].click();});};
  });}catch(e){ERR('crystalorder',e);}

  /* ===== חפצים ===== */
  /* חדר הדוודים: מדחום קיר ענק עם כספית עולה ויורדת */
  try{var a1=gp(-4.55,0,25.5,PI/2),hg;
    ad(a1,gB,sm(0x3a3a40,.6,.4),.06,1.5,.18,0,1.1,0);ad(a1,gC,sm(0x3a3a40,.6,.4),.14,.06,.14,0,.32,0);
    ad(a1,gS,sm(0xcc2020,.3,0,0x300404),.1,.1,.1,.03,.32,0);
    hg=ad(a1,gB,sm(0xdd2020,.3,0,0x400808),.02,1,.02,.03,.8,0);hg.scale.y=.1;
    anims.push(function(t){if(!inRoom('b_boiler'))return;var h=.5+Math.sin(t*.4)*.35;hg.scale.y=h;hg.position.y=.34+h/2;});
    item('b30_thermo',-4.4,1.0,25.5,.7,['מדחום ענק 🌡️. הכספית עולה ויורדת עם הדוד.','"אל תעברו את הקו האדום." נראה שהקו הזה כבר נמחק.','החדר חם. המדחום לא מגזים.']);
    F('thermo','b_boiler');}catch(e){ERR('thermo',e);}
  /* יקב: קוף תופף מתקפל על חבית */
  try{var a2=gp(-12.8,0,28.7,.5),ar1,ar2;
    ad(a2,gC,sm(0x6a4020,.8),.3,.5,.3,0,.25,0);ad(a2,gC,sm(0x303030,.5,.6),.31,.03,.31,0,.12,0);
    ad(a2,gS,sm(0x8a5a30,.85),.1,.12,.09,0,.62,0);ad(a2,gS,sm(0x8a5a30,.85),.07,.07,.07,0,.78,0);
    ad(a2,gS,sm(0xe0b080,.85),.04,.03,.02,0,.77,.06);[-.03,.03].forEach(function(x){ad(a2,gS,sm(0x101010,.5),.01,.01,.01,x,.8,.06);});
    ad(a2,gC,sm(0xc03030,.7),.1,.04,.1,0,.54,.14);
    ar1=new T.Group();ar1.position.set(-.1,.66,.04);a2.add(ar1);ad(ar1,gB,sm(0x8a5a30,.85),.04,.04,.14,0,0,.07);
    ar2=new T.Group();ar2.position.set(.1,.66,.04);a2.add(ar2);ad(ar2,gB,sm(0x8a5a30,.85),.04,.04,.14,0,0,.07);
    anims.push(function(t){if(!inRoom('b_cellar'))return;ar1.rotation.x=-.2-Math.abs(Math.sin(t*6))*.5;ar2.rotation.x=-.2-Math.abs(Math.cos(t*6))*.5;});
    item('b30_monkey',-12.7,.7,28.6,.7,['קוף צעצוע מתופף 🥁 על חבית. מישהו הפעיל אותו.','הוא מתופף בלי קצב. אבל בהתלהבות.','על הגב מפתח קפיץ. הוא לא נגמר אף פעם.']);
    F('monkey','b_cellar');}catch(e){ERR('monkey',e);}
  /* חדר הכביסה: בועת סבון גדולה צפה למעלה */
  try{var a3=gp(-7.2,0,36.6,0),bb,bm3=new T.MeshStandardMaterial({color:0xbfe8ff,transparent:true,opacity:.35,roughness:.1,metalness:.2,depthWrite:false});
    ad(a3,gC,sm(0x5a8ab0,.6),.25,.3,.25,0,.15,0);ad(a3,gC,sm(0xdff4ff,.3,0,0x203040),.22,.02,.22,0,.3,0);
    bb=ad(a3,gS,bm3,.18,.18,.18,0,.7,0);
    anims.push(function(t){if(!inRoom('b_laundry'))return;var u=(t*.25)%1;bb.position.set(Math.sin(t*1.1)*.05,.4+u*1.4,0);var s=.06+Math.min(u*2,1)*.14;bb.scale.set(s,s,s);bb.visible=u<.92;});
    item('b30_bubble',-7.2,.9,36.6,.7,['דלי סבון 🫧. בועה גדולה עולה ופורצת.','הבועה צפה עד התקרה ונעלמת. כמו הכביסה בחורף.','קצף בכל מקום. כנראה שמו יותר מדי אבקה.']);
    F('bubble','b_laundry');}catch(e){ERR('bubble',e);}
  /* כספת: קופסת נגינה עם בלרינה מסתובבת */
  try{var a4=gp(3.9,0,31.2,-PI/2),bl;
    ad(a4,gB,sm(0x5a3418,.7),.3,.4,.3,0,.2,0);ad(a4,gB,sm(0xb89030,.4,.7),.32,.03,.32,0,.41,0);
    bl=new T.Group();bl.position.set(0,.43,0);a4.add(bl);
    ad(bl,gC,sm(0xf0a0c0,.7),.06,.1,.06,0,.06,0);ad(bl,gS,sm(0xf0d0b0,.7),.03,.03,.03,0,.17,0);ad(bl,gB,sm(0xf0a0c0,.7),.12,.01,.02,0,.12,0);
    anims.push(function(t){if(!inRoom('b_vault'))return;bl.rotation.y=t*1.8;});
    item('b30_ballerina',3.9,.6,31.2,.6,['קופסת נגינה 🎶 עם בלרינה מסתובבת. הניגון שקט וחלוד.','המנגינה מוכרת. "מעוז צור" בקצב של קופסת נגינה.','היא מסתובבת על הרגל כבר מאה שנה. אין סחרחורת.']);
    F('ballerina','b_vault');}catch(e){ERR('ballerina',e);}
  /* מסדרון: צנצנת גחליליות תלויה בקיר */
  try{var a5=gp(11.0,0,18.5,0),jm=new T.MeshBasicMaterial({color:0xd8ff70,transparent:true,opacity:.6,depthWrite:false}),jar,fl=[];
    ad(a5,gB,sm(0x3a2a18,.8),.04,.04,.12,0,2.3,.04);ad(a5,gC,sm(0xcfe8f0,.2),.1,.05,.1,0,1.9,.14).material=sm(0x8a6a30,.5,.4);
    jar=ad(a5,gC,new T.MeshStandardMaterial({color:0xcfe8f0,transparent:true,opacity:.25,roughness:.1,depthWrite:false}),.1,.2,.1,0,1.75,.14);
    for(var i=0;i<4;i++)fl.push(ad(a5,gS,jm,.012,.012,.012,0,1.75,.14));
    anims.push(function(t){if(!inRoom('basement_hall'))return;for(var i=0;i<4;i++){fl[i].position.set(Math.sin(t*.9+i*1.7)*.06,1.75+Math.sin(t*1.3+i*2.1)*.08,.14+Math.cos(t*.8+i*1.3)*.06);fl[i].visible=Math.sin(t*3+i*1.9)>-.3;}});
    item('b30_jar',11.0,1.8,18.7,.6,['צנצנת גחליליות ✨ תלויה בקיר. אור קטן וירוק.','הגחליליות מהבהבות לפי קצב משלהן.','פנס טבעי. אין צורך בשמן.']);
    F('jar','basement_hall');}catch(e){ERR('jar',e);}
  }catch(e){console.error('r30_basement',e);}
});
