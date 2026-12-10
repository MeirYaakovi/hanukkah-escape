addWing('r36_floor2',function(C){
  /* ריצה 33: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r36force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r36_'+k]=room;C.feats.push('r36:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r36force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR36=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המוזיקה: "תבנית התופים" - זוכרים אילו תופים הבהבו ומשחזרים */
  variant('f2_music','drumpat',function(box,g){
    head(box,'🥁 תבנית התופים','תופים מהבהבים לכמה רגעים. זכרו אילו, ואז לחצו עליהם. שני סבבים, וטעות מראה שוב את התבנית.');
    var rnd=0,need=[],got=[],show=true,bs=[];
    var grid=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    function paint(lit){for(var i=0;i<9;i++){var on=lit?need.indexOf(i)>=0:got.indexOf(i)>=0;bs[i].style.background=on?'#e8b84a':'rgba(255,255,255,.1)';}}
    function start(){got=[];show=true;var cnt=rnd?5:4;need=shuf([0,1,2,3,4,5,6,7,8]).slice(0,cnt);info.textContent='סבב '+(rnd+1)+' מתוך 2. מסתכלים...';paint(true);
      g.later(function(){show=false;paint(false);info.textContent='עכשיו אתם: לחצו על '+cnt+' תופים.';},1500+rnd*300);}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:56px;height:56px;font-size:26px','🥁',grid);bs.push(b);
      b.onclick=function(){if(g.dead||show||got.indexOf(i)>=0)return;
        if(need.indexOf(i)<0){C.sfx('bad');info.textContent='לא נכון. מסתכלים שוב.';show=true;g.later(start,700);return;}
        got.push(i);paint(false);C.sfx('pick');snd(260+i*40,0,.08,'triangle');
        if(got.length===need.length){rnd++;if(rnd>=2){C.sfx('ok');g.later(function(){g.win('זכרתם את התבנית.');},300);}else{show=true;g.later(start,600);}}};})(i);
    start();
    g.solve=function(){(function s(){if(g.dead)return;show=false;var nd=need.slice();for(var k=0;k<nd.length;k++)bs[nd[k]].click();if(!g.dead&&rnd<2)g.later(s,800);})();};
  });
  /* חדר המשחקים: "גשר הזכוכית" - בכל שורה אריח בטוח אחד, טעות מחזירה לתחילת הגשר אבל המסלול נשמר */
  variant('f2_games','glassbridge',function(box,g){
    head(box,'🌉 גשר הזכוכית','בכל שורה אריח אחד יציב והשני נסדק. טעות מחזירה אתכם להתחלה, אבל המסלול נשאר זהה. זכרו מה למדתם.');
    var R=5,safe=[],pos=0,rows=[];
    for(var i=0;i<R;i++)safe.push(ri(0,1));
    var wrap=el('div','display:flex;flex-direction:column-reverse;gap:6px;align-items:center;direction:ltr;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','שורה 1 מתוך '+R,box);
    for(var r=0;r<R;r++){(function(r){var row=el('div','display:flex;gap:10px',null,wrap),pr=[];rows.push(pr);
      for(var c=0;c<2;c++)(function(c){var b=el('button',BTN+'width:70px;height:44px;background:rgba(150,210,240,.25)','🔷',row);pr.push(b);
        b.onclick=function(){if(g.dead||r!==pos)return;
          if(safe[r]===c){b.textContent='🧍';C.sfx('pick');snd(400+r*60,0,.08);pos++;info.textContent='שורה '+Math.min(pos+1,R)+' מתוך '+R;
            if(pos>=R){C.sfx('ok');g.later(function(){g.win('חציתם את הגשר.');},300);}}
          else{b.textContent='💥';b.disabled=true;C.sfx('bad');info.textContent='נסדק! חוזרים להתחלה.';pos=0;g.later(function(){if(g.dead)return;info.textContent='שורה 1 מתוך '+R;rows.forEach(function(p,ri2){p.forEach(function(x,ci){if(!x.disabled)x.textContent='🔷';});});},700);}};})(c);})(r);}
    g.solve=function(){var n=0;while(!g.dead&&pos<R&&n++<10){rows[pos][safe[pos]].click();}};
  });

  /* ===== חפצים ===== */
  /* מרפסת: רוח סיבובית צבעונית */
  try{var c1=gp(-4.4,0,-33.2,0),pw=new T.Group(),ps=0,pa=0;
    ad(c1,gC,sm(0x8a6a3a,.8),.012,.5,.012,0,.5,0);ad(c1,gC,sm(0x6a4a2a,.8),.07,.03,.07,0,.03,0);
    c1.add(pw);pw.position.set(0,1.02,.02);
    [0xe84a4a,0x4a9ae8,0xf0c840,0x4ac85a].forEach(function(h,i){var b=ad(pw,gB,sm(h,.7),.1,.1,.006,0,0,0);b.position.set(Math.cos(i*PI/2+.8)*.07,Math.sin(i*PI/2+.8)*.07,0);b.rotation.z=i*PI/2+.8+.6;});
    ad(pw,gS,sm(0xffd24a,.4,.4),.02,.02,.02,0,0,.02);
    anims.push(function(t){ps=Math.max(0,ps-.01);pa-=.03+.05*Math.sin(t*.7)*Math.sin(t*.7)+ps*.4;pw.rotation.z=pa;});
    item("f36_pinwheel",-4.4,1.0,-33.2,.6,['רוח סיבובית 🌀. היא מסתובבת מכל נשיפה.','ארבעה צבעים, רוח אחת. הילדים התחרו מי מסובב מהר.','הרוח מהמרפסת מביאה ריח גשם.'],function(){ps=1;snd(700,900,.08,'triangle');});
    F('pinwheel','f2_balc');}catch(e){}
  /* סדנה: מכונת תפירה עם מחט עולה ויורדת */
  try{var c2=gp(-7.0,0,-29.2,0),nd=new T.Group(),sw2=0,sp=0;
    ad(c2,gB,sm(0x5a3a1c,.7),.7,.05,.4,0,.75,0);ad(c2,gB,sm(0x4a2e14,.7),.05,.75,.05,-.3,.37,-.15);ad(c2,gB,sm(0x4a2e14,.7),.05,.75,.05,.3,.37,-.15);ad(c2,gB,sm(0x4a2e14,.7),.05,.75,.05,-.3,.37,.15);ad(c2,gB,sm(0x4a2e14,.7),.05,.75,.05,.3,.37,.15);
    ad(c2,gB,sm(0x222228,.4,.5),.28,.05,.14,0,.83,0);ad(c2,gB,sm(0x222228,.4,.5),.06,.28,.1,-.1,.99,0);ad(c2,gB,sm(0x222228,.4,.5),.2,.05,.1,0,1.14,0);
    ad(c2,gC,sm(0x888888,.4,.6),.04,.03,.04,.1,1.1,0).rotation.x=PI/2;
    c2.add(nd);nd.position.set(.1,1.07,0);ad(nd,gB,sm(0xcccccc,.3,.8),.006,.08,.006,0,-.04,0);
    anims.push(function(t){sw2=Math.max(0,sw2-.01);var f=6+sw2*14;sp+=f*.016;nd.position.y=1.07-Math.abs(Math.sin(sp))*.06*(sw2>0?1:.35);});
    item("f36_sewmachine",-7.0,.95,-29.2,.7,['מכונת תפירה 🧵. המחט רוקדת למעלה ולמטה.','תפר ישר הוא אומנות. תפר עקום הוא סיפור.','מי שדורך על הדוושה מקבל חולצה לחג.'],function(){sw2=1;snd(250,300,.05,'square');});
    F('sewmachine','f2_work');}catch(e){}
  /* חדר הילדים: סביבון צעצוע מסתובב על הרצפה */
  try{var c3=gp(8.6,0,-17.4,0),tp=new T.Group(),ts=0,ta=0;
    c3.add(tp);tp.position.set(0,.02,0);
    ad(tp,gC,sm(0xe8c030,.5),.04,.08,.04,0,.08,0);ad(tp,gC,sm(0x3a7ae0,.5),.12,.035,.12,0,.15,0);ad(tp,gC,sm(0xd8403a,.5),.1,.02,.1,0,.18,0);ad(tp,gC,sm(0x8a6a3a,.6),.012,.1,.012,0,.26,0);ad(tp,gS,sm(0x222222,.5),.012,.012,.012,0,.02,0);
    anims.push(function(t){ts=Math.max(0,ts-.008);ta+=.25+ts*.7;tp.rotation.y=ta;tp.rotation.z=Math.sin(t*2)*.06*(.5+ts);tp.position.x=Math.sin(t*.6)*.25*(.3+ts);tp.position.z=Math.cos(t*.5)*.2*(.3+ts);});
    item('f36_toptoy',8.6,.15,-17.4,.7,['סביבון צעצוע 🪀. הוא מסתובב ומתנדנד על הרצפה.','אל תעמדו בדרכו. הוא נוסע לאן שבא לו.','סביבון חג נופל על אות, סביבון צעצוע נופל על אצבע.'],function(){ts=1;snd(500,640,.08,'sine');});
    F('toptoy','f2_nurs');}catch(e){}
  /* גלריה: כדור שלג על כן עם פתיתים */
  try{var c4=gp(2.2,0,-27.0,0),fl=[],sg=0;
    ad(c4,gC,sm(0x5a3a1c,.7),.18,.7,.18,0,.35,0);ad(c4,gC,sm(0x4a2e14,.7),.26,.03,.26,0,.72,0);
    ad(c4,gC,sm(0xc8a24a,.4,.6),.12,.03,.12,0,.78,0);ad(c4,gS,glassM,.14,.14,.14,0,.9,0);
    ad(c4,gC,sm(0xe8e8f0,.9),.012,.05,.012,0,.82,0);ad(c4,gS,sm(0xe8e8f0,.9),.03,.03,.03,0,.88,0);ad(c4,gC,sm(0xb02a2a,.8),.01,.02,.01,0,.95,0);
    for(var q=0;q<7;q++){fl.push({m:ad(c4,gS,sm(0xffffff,.6,0,0x666666),.007,.007,.007,0,.9,0),ph:q*1.3,r:.04+(q%3)*.02});}
    anims.push(function(t){sg=Math.max(0,sg-.01);for(var i=0;i<fl.length;i++){var f=fl[i],p=(t*(.15+sg*.7)+f.ph)%1;f.m.position.set(Math.sin(t*1.7+f.ph*5)*f.r,.97-p*.12,Math.cos(t*1.3+f.ph*3)*f.r);}});
    item('f36_snowglobe',2.2,.9,-27.0,.6,['כדור שלג ❄️. בפנים הטירה, ובחוץ סתיו.','מנערים וחוכים: השלג יורד בדיוק כמו בסיפורים.','המסורת אומרת: מי שמנער שלוש פעמים מבקש משאלה.'],function(){sg=1;snd(900,1100,.1,'sine');});
    F('snowglobe','f2_hall');}catch(e){}
});
