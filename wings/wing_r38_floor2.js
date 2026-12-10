addWing('r38_floor2',function(C){
  /* ריצה 36: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r38force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r38_'+k]=room;C.feats.push('r38:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;g.userData.r38=true;C.scene.add(g);return g;}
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
      if(old&&!C.r38force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r38games=C.r38games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מסדרון: "עכברים בחורים" - תפסו 6 עכברים */
  variant('f2_hall','mousehole',function(box,g){
    head(box,'🐭 עכברים בחורים','עכברים מציצים מהחורים. לחצו על עכבר כדי לתפוס אותו. לחיצה על חור ריק מורידה נקודה. תפסו 6 עכברים.');
    var hits=0,cur=-1,hs=[];
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff','נתפסו: 0 מתוך 6',box);
    function paint(){hs.forEach(function(b,i){b.textContent=i===cur?'🐭':'🕳️';});info.textContent='נתפסו: '+hits+' מתוך 6';}
    function pop(){if(g.dead)return;cur=ri(0,8);paint();g.later(function(){cur=-1;paint();g.later(pop,350);},950-hits*60);}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:30px','🕳️',grid);hs.push(b);
      b.onclick=function(){if(g.dead)return;
        if(i===cur){hits++;cur=-1;C.sfx('pick');snd(600+hits*90,0,.08);paint();if(hits>=6){C.sfx('ok');g.later(function(){g.win('העכברים נתפסו.');},300);}}
        else{hits=Math.max(0,hits-1);C.sfx('bad');paint();}};})(i);
    pop();
    g.solve=function(){var n=0;while(!g.dead&&!g.won&&n++<8){cur=0;hs[0].click();}};
  });
  /* אמבטיה: "בועות לפי סדר" */
  variant('f2_bath','bubblepop',function(box,g){
    head(box,'🫧 בועות לפי סדר','פוצצו את הבועות לפי המספרים, מ-1 עד 6. טעות מחזירה את כל הבועות.');
    var nx=1,bs=[];
    var area=el('div','position:relative;width:280px;height:200px;margin:8px auto;background:linear-gradient(#bfe6f5,#7fb8d8);border-radius:14px;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff','הבא: 1',box);
    var pos=shuf([[10,10],[100,20],[190,8],[20,110],[110,120],[200,105]]);
    function reset(){nx=1;bs.forEach(function(b){b.style.visibility='visible';});info.textContent='הבא: 1';}
    for(var i=1;i<=6;i++)(function(n){var p=pos[n-1];
      var b=el('button','position:absolute;left:'+p[0]+'px;top:'+p[1]+'px;width:72px;height:72px;border-radius:50%;border:2px solid #fff;background:rgba(255,255,255,.45);color:#144;font-size:24px;font-weight:bold;cursor:pointer;touch-action:manipulation',String(n),area);bs.push(b);
      b.onclick=function(){if(g.dead)return;
        if(n===nx){b.style.visibility='hidden';C.sfx('pick');snd(400+n*90,0,.07);nx++;info.textContent=nx>6?'כל הבועות התפוצצו!':'הבא: '+nx;if(nx>6){C.sfx('ok');g.later(function(){g.win('הבועות התפוצצו.');},300);}}
        else{C.sfx('bad');info.textContent='טעות. מתחילים מ-1.';reset();}};})(i);
    g.solve=function(){for(var n=0;n<6&&!g.dead;n++)bs[n].click();};
  });

  /* ===== חפצים ===== */
  /* מרפסת: פעמון רוח תלוי */
  try{var c1=gp(-7.4,0,-32.0,0),ch=new T.Group(),cw=0,tb=[];
    ad(c1,gC,sm(0x3a3a46,.5,.6),.006,.4,.006,0,2.8,0);
    c1.add(ch);ch.position.set(0,2.6,0);ad(ch,gC,sm(0x8a6a3a,.7),.1,.015,.1,0,0,0);
    for(var k=0;k<5;k++){var an=k/5*PI*2;var t=ad(ch,gC,sm(0xc0c8d0,.3,.8),.008,.2+k%3*.05,.008,Math.cos(an)*.07,-.15-k%3*.025,Math.sin(an)*.07);tb.push(t);}
    ad(ch,gB,sm(0x8a6a3a,.7),.005,.2,.005,0,-.1,0);ad(ch,gS,sm(0x8a6a3a,.7),.03,.03,.03,0,-.22,0);
    anims.push(function(t){cw=Math.max(0,cw-.01);ch.rotation.z=Math.sin(t*1.3)*.04*(1+cw*6);ch.rotation.x=Math.sin(t*1.7+1)*.04*(1+cw*6);for(var i=0;i<5;i++)tb[i].rotation.z=Math.sin(t*3+i)*.06*(1+cw*5);});
    item('f38_windchime',-7.4,2.2,-32.0,.7,['פעמון רוח 🎐 תלוי במרפסת. הוא מצלצל ברוח הלילה.','צלצול עדין של צינורות מתכת. הרוח מביאה ריח של חנוכה.','הצינורות מתנדנדים זה אל זה.'],function(){cw=1;snd(1500,1900,.15,'sine');snd(1250,1650,.12,'sine');});
    F('windchime','f2_balc');}catch(e){}
  /* חדר משחקים: כדור דיסקו מסתובב */
  try{var c2=gp(10.0,0,-32.6,0),db=new T.Group(),dv=0,dc=[];
    ad(c2,gC,sm(0x3a3a46,.5,.6),.006,.4,.006,0,2.8,0);
    c2.add(db);db.position.set(0,2.45,0);
    ad(db,gS,sm(0xb8c0c8,.3,.5,0x383c44),.2,.2,.2,0,0,0);
    var cols=[0xff4060,0x40c0ff,0xffd040,0x60ff80];
    for(var q=0;q<8;q++){var a2=q/8*PI*2,m=new T.MeshBasicMaterial({color:cols[q%4]});dc.push(ad(db,gB,m,.05,.05,.01,Math.cos(a2)*.2,(q%2?.08:-.06),Math.sin(a2)*.2));dc[q].lookAt(Math.cos(a2)*2,db.position.y,Math.sin(a2)*2);}
    anims.push(function(t){dv=Math.max(0,dv-.01);db.rotation.y=t*(.6+dv*4);for(var i=0;i<8;i++)dc[i].material.color.setHex(cols[(Math.floor(t*(2+dv*4))+i)%4]);});
    item('f38_discoball',10.0,2.45,-32.6,.7,['כדור דיסקו 🪩 מסתובב מהתקרה וזורק צבעים.','ריקוד חנוכה בחדר המשחקים! הכדור מנצנץ.','הכדור מסתובב מהר יותר כשנוגעים בו.'],function(){dv=1;snd(800,1200,.08,'triangle');snd(1000,1500,.08,'triangle');});
    F('discoball','f2_games');}catch(e){}
  /* חדר שינה ראשי: מובייל עננים */
  try{var c3=gp(-10.0,0,-20.4,0),cm=new T.Group(),cv=0,cls=[];
    ad(c3,gC,sm(0x3a3a46,.5,.6),.006,.35,.006,0,2.85,0);
    c3.add(cm);cm.position.set(0,2.5,0);ad(cm,gB,sm(0x8a6a3a,.7),.3,.01,.01,0,0,0);ad(cm,gB,sm(0x8a6a3a,.7),.01,.01,.3,0,0,0);
    var cmat=sm(0xf4f6fa,.9,0,0x303038);
    for(var j=0;j<4;j++){var an2=j/4*PI*2,gg=new T.Group();gg.position.set(Math.cos(an2)*.3,-.18,Math.sin(an2)*.3);cm.add(gg);
      ad(gg,gB,sm(0xaaaaaa,.8),.003,.15,.003,0,.09,0);ad(gg,gS,cmat,.06,.035,.04,0,0,0);ad(gg,gS,cmat,.035,.03,.03,.04,.02,0);cls.push(gg);}
    anims.push(function(t){cv=Math.max(0,cv-.01);cm.rotation.y=t*(.25+cv*2);for(var i=0;i<4;i++)cls[i].rotation.z=Math.sin(t*1.5+i)*.12;});
    item('f38_cloudmobile',-10.0,2.35,-20.4,.7,['מובייל עננים ☁️ מעל המיטה. הם מסתובבים לאט.','ענן קטן מתנדנד לכל כיוון. אפשר להירדם מזה.','"לילה טוב", ממלמלת הרוח.'],function(){cv=1;snd(600,800,.12,'sine');});
    F('cloudmobile','f2_master');}catch(e){}
  /* סדנה: גור חתולים עם כדור צמר */
  try{var c4=gp(-10.1,0,-27.5,PI/4),kt=new T.Group(),yb=new T.Group(),kv=0;
    ad(c4,gS,sm(0xe8a050,.9),.11,.08,.07,0,.08,0);
    c4.add(kt);kt.position.set(.1,.14,0);ad(kt,gS,sm(0xe8a050,.9),.05,.05,.05,0,0,0);ad(kt,gB,sm(0xe8a050,.9),.015,.03,.01,-.025,.05,0);ad(kt,gB,sm(0xe8a050,.9),.015,.03,.01,.025,.05,0);
    ad(kt,gS,sm(0x101010,.5),.008,.008,.008,-.02,.01,.04);ad(kt,gS,sm(0x101010,.5),.008,.008,.008,.02,.01,.04);
    var tail=ad(c4,gB,sm(0xe8a050,.9),.15,.015,.015,-.15,.1,0);
    c4.add(yb);yb.position.set(.28,.06,.12);ad(yb,gS,sm(0xc03050,.9),.06,.06,.06,0,0,0);
    anims.push(function(t){kv=Math.max(0,kv-.012);yb.position.x=.28+Math.sin(t*(1.5+kv*5))*.04;yb.rotation.z=t*2*(1+kv*3);kt.rotation.y=Math.sin(t*1.5)*.5;tail.rotation.z=Math.sin(t*3+kv)*.35;});
    item('f38_kitten',-10.1,.2,-27.5,.6,['גור חתולים 🐱 משחק בכדור צמר אדום.','הוא רודף אחרי הצמר בין סלילי החוטים.','מיאו קטן. הוא חושב שהסדנה שלו.'],function(){kv=1;snd(900,1200,.08,'sine');});
    F('kitten','f2_work');}catch(e){}
});
