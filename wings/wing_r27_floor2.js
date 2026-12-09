addWing('r27_floor2',function(C){
  /* ריצה 23: קומה שנייה. שני משחקים חדשים (CASTLE.r27force=true כופה) וחמישה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r27_'+k]=room;C.feats.push('r27:floor2-'+k);}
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
      if(old&&!old.isR23&&!C.r27force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR23=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המוזיקה: "כוונון המיתרים" - ארבעה מיתרים, ארבעה רמזים */
  variant('f2_music','tuning',function(box,g){
    head(box,'🎻 כוונון המיתרים','כוונו ארבעה מיתרים (1 עד 9) לפי הרמזים: הצלילים עולים ממיתר למיתר, הסכום והקצוות כפי שכתוב.');
    var t=[],v=ri(1,3);for(var i=0;i<4;i++){t.push(v);v+=ri(1,2);}
    var cur=[5,5,5,5],S=t[0]+t[1]+t[2]+t[3],bs=[],ds=[];
    el('div','text-align:center;font-size:15px;color:#bfe3ff;line-height:1.6;margin-bottom:8px','המיתר הראשון: '+t[0]+' · המיתר האחרון: '+t[3]+' · סכום כל המיתרים: '+S,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#ffe9b0;margin-bottom:6px',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box);
    function ok(){var s=0;for(var i=0;i<4;i++){s+=cur[i];if(i&&cur[i]<=cur[i-1])return false;}return cur[0]==t[0]&&cur[3]==t[3]&&s==S;}
    function draw(){for(var i=0;i<4;i++)ds[i].textContent=cur[i];}
    function chg(i,d){if(g.dead)return;cur[i]=Math.max(1,Math.min(9,cur[i]+d));draw();snd(220+cur[i]*60,0,.12,'triangle');
      if(ok()){C.sfx('ok');info.textContent='המיתרים מכוונים!';g.later(function(){g.win('המיתרים כוונו.');},300);}
      else info.textContent=(cur[0]==t[0]?'':'')+'המשיכו לכוונן.';}
    for(var i=0;i<4;i++)(function(i){var c=el('div','display:flex;flex-direction:column;gap:6px;align-items:center',null,row);
      var u=el('button',BTN,'▲',c);ds[i]=el('div','font-size:30px;color:#fff;min-width:48px;text-align:center','5',c);var d=el('button',BTN,'▼',c);
      u.onclick=function(){chg(i,1);};d.onclick=function(){chg(i,-1);};})(i);
    draw();
    g.solve=function(){for(var i=0;i<4;i++){cur[i]=t[i];}draw();chg(0,0);};
  });
  /* חדר השינה: "מנעול התכשיטים" - שלושה חוגות, כל לחצן מקדם שתיים */
  variant('f2_master','jewellock',function(box,g){
    head(box,'💍 מנעול התכשיטים','על כל חוגה מספר מ-0 עד 5. כל לחצן מקדם שתי חוגות ב-1. הביאו את שלושתן ל-0.');
    var d=[0,0,0],pr=[0,0,0],ds=[],pairs=[[0,1],[1,2],[0,2]];
    for(var k=0;k<3;k++){var n=ri(0,5);pr[k]=n;for(var q=0;q<n;q++){d[pairs[k][0]]=(d[pairs[k][0]]+1)%6;d[pairs[k][1]]=(d[pairs[k][1]]+1)%6;}}
    if(!d[0]&&!d[1]&&!d[2]){d[0]=1;d[1]=1;pr[0]=(pr[0]+1)%6;}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var row=el('div','display:flex;gap:12px;justify-content:center;direction:ltr;margin-bottom:10px',null,box);
    for(var i=0;i<3;i++)ds.push(el('div','width:64px;height:64px;border-radius:50%;border:3px solid #d8a830;background:rgba(255,255,255,.1);color:#fff;font-size:30px;display:flex;align-items:center;justify-content:center',null,row));
    var br=el('div','display:flex;gap:10px;justify-content:center',null,box);
    var nm=['א+ב','ב+ג','א+ג'];
    function draw(){for(var i=0;i<3;i++)ds[i].textContent=d[i];}
    function press(k){if(g.dead)return;d[pairs[k][0]]=(d[pairs[k][0]]+1)%6;d[pairs[k][1]]=(d[pairs[k][1]]+1)%6;draw();C.sfx('pick');
      if(!d[0]&&!d[1]&&!d[2]){C.sfx('ok');info.textContent='המנעול נפתח!';g.later(function(){g.win('המנעול נפתח.');},300);}}
    for(var k=0;k<3;k++)(function(k){el('button',BTN+'padding:0 16px',nm[k],br).onclick=function(){press(k);};})(k);
    draw();
    g.solve=function(){for(var k=0;k<3;k++){var n=(6-pr[k])%6;for(var q=0;q<n;q++)press(k);}};
  });

  /* ===== חפצים ===== */
  /* חדר הילדים: עפיפון תלוי מתנדנד */
  try{var b1=gp(5.2,0,-20.2,0),kt=new T.Group(),kv=0;
    ad(b1,gC,sm(0xcccccc,.8),.004,.35,.004,0,3.0,0);
    kt.position.set(0,2.8,0);b1.add(kt);
    var kd=ad(kt,gB,sm(0xe8403a,.7),.22,.3,.01,0,-.1,0);kd.rotation.z=PI/4;
    ad(kt,gB,sm(0xffd030,.7),.22,.02,.012,0,-.1,0).rotation.z=PI/4;ad(kt,gB,sm(0xffd030,.7),.02,.3,.012,0,-.1,0);
    for(var k=0;k<4;k++)ad(kt,gS,sm(k%2?0x3a8ae8:0xffffff,.7),.05,.03,.01,.01*(k%2?1:-1),-.36-k*.1,0);
    anims.push(function(t){kv=Math.max(0,kv-.01);kt.rotation.z=Math.sin(t*1.3)*(.1+kv*.3);kt.rotation.x=Math.cos(t*.8)*.05;});
    item('f27_kite',5.2,2.5,-20.2,.6,['עפיפון 🪁. התלוי בתקרה הוא היחיד שלא מפחד מגבהים.','זנב צבעוני. הוא מתנדנד כאילו יש רוח בחדר.','עפיפון אדום וצהוב. מחכה ליום סוער בחוץ.'],function(){kv=2.5;snd(500,700,.12,'sine');});
    F('kite','f2_nurs');}catch(e){console.error('r27',e);}
  /* חדר המוזיקה: פטיפון עם דיסק מסתובב */
  try{var b2=gp(11.1,0,-27.3,0),rec,gv=0;
    ad(b2,gB,sm(0x5a3a1c,.6),.4,.7,.34,0,.35,0);
    ad(b2,gB,sm(0x3a2410,.6),.42,.03,.36,0,.715,0);
    rec=ad(b2,gC,sm(0x111111,.4),.15,.008,.15,0,.74,0);
    ad(rec,gC,sm(0xe03030,.5),.35,.5,.35,0,.7,0);
    var hn=ad(b2,gC,sm(0xd8a830,.3,.7),.1,.3,.1,.1,1.0,0);hn.rotation.z=-.5;
    ad(b2,gC,sm(0xb08a40,.4,.7),.02,.2,.02,.05,.82,0);
    anims.push(function(t){gv=Math.max(0,gv-.02);rec.rotation.y=-t*(2.5+gv*5);});
    item('f27_gramo',11.1,.9,-27.3,.5,['פטיפון 🎶. התקליט מסתובב וגם הזיכרונות.','צליל חם וחורק. אפילו הקירות מתנדנדים.','מקליטים מסתובבים: 33 סיבובים של שקט נעים.'],function(){gv=3;snd(440,550,.3,'triangle');snd(660,550,.3,'triangle');});
    F('gramo','f2_music');}catch(e){console.error('r27',e);}
  /* גלריית האבות: פרפר מעופף */
  try{var b3=gp(0,0,-29.5,0),bf=new T.Group(),wl,wr;
    bf.position.set(0,2.0,0);b3.add(bf);
    ad(bf,gB,sm(0x2a1a10,.7),.01,.01,.06,0,0,0);
    wl=new T.Group();wr=new T.Group();bf.add(wl);bf.add(wr);
    ad(wl,gB,sm(0xff8a1a,.6,0,0x331100),.05,.005,.06,-.03,0,0);ad(wr,gB,sm(0xff8a1a,.6,0,0x331100),.05,.005,.06,.03,0,0);
    anims.push(function(t){var a=t*.5;bf.position.set(Math.cos(a)*1.2,2.0+Math.sin(t*1.7)*.15,Math.sin(a*1.3)*1.2);bf.rotation.y=-a;var f=Math.sin(t*20)*.8;wl.rotation.z=f;wr.rotation.z=-f;});
    item('f27_butterfly',0,1.8,-29.5,1.2,['פרפר 🦋. הוא התעורר מוקדם, כנראה מריח לביבות.','כנפיים כתומות. הוא עף בין הדמויות שבציורים.','פרפר בגלריה. גם הוא מאמין שהחג מתחיל בפנים.'],function(){snd(1200,1500,.1,'sine');});
    F('butterfly','f2_hall');}catch(e){console.error('r27',e);}
  /* האמבטיה: מנורת לבה */
  try{var b4=gp(-4.0,0,-22.8,0),lb=[];
    ad(b4,gB,sm(0x4a3a2a,.6),.3,.5,.3,0,.25,0);
    ad(b4,gC,sm(0x777777,.3,.8),.07,.08,.07,0,.54,0);
    ad(b4,gC,new T.MeshStandardMaterial({color:0x8a3ae8,roughness:.2,transparent:true,opacity:.45,emissive:0x3a1060,depthWrite:false}),.05,.18,.05,0,.7,0);
    for(var k=0;k<3;k++)lb.push(ad(b4,gS,sm(0xff5a9a,.3,0,0xff2a6a),.025,.025,.025,0,.6,0));
    ad(b4,gC,sm(0x777777,.3,.8),.03,.04,.03,0,.82,0);
    anims.push(function(t){for(var k=0;k<3;k++){var p=(t*.25+k*.33)%1,y=.6+Math.sin(p*PI)*.2;lb[k].position.y=y;lb[k].position.x=Math.sin(t+k*2)*.015;lb[k].scale.y=.025*(1+Math.sin(p*PI)*.6);}});
    item('f27_lava',-4.0,.7,-22.8,.5,['מנורת לבה 🫧. בועות ורודות עולות ויורדות ללא סיבה.','היא מרגיעה. אפילו לחוקרים הכי לחוצים.','סגול וורוד, בלי טרחה. יופי של מנורת לילה.'],function(){snd(300,400,.2,'sine');});
    F('lava','f2_bath');}catch(e){console.error('r27',e);}
  /* המרפסת: עטלף מעופף */
  try{var b5=gp(-7.5,0,-32.0,0),bt=new T.Group(),bwl,bwr;
    bt.position.set(0,2.6,0);b5.add(bt);
    ad(bt,gS,sm(0x2a2230,.7),.04,.03,.05,0,0,0);
    bwl=new T.Group();bwr=new T.Group();bt.add(bwl);bt.add(bwr);
    ad(bwl,gB,sm(0x1a1420,.7),.12,.005,.05,-.07,0,0);ad(bwr,gB,sm(0x1a1420,.7),.12,.005,.05,.07,0,0);
    anims.push(function(t){var a=t*.9;bt.position.set(Math.cos(a)*1.5,2.6+Math.sin(t*2.3)*.2,Math.sin(a)*.8);bt.rotation.y=-a;var f=Math.sin(t*14)*.7;bwl.rotation.z=f;bwr.rotation.z=-f;});
    item('f27_bat',-7.5,2.4,-32.0,1.2,['עטלף 🦇. בחנוכה? כנראה התבלבל בין הנרות לירח.','כנפיים שחורות מעל המרפסת. הוא רק בא להסתכל.','עטלף ידידותי. הוא אוכל יתושים, לא סופגניות.'],function(){snd(900,1300,.1,'square');});
    F('bat','f2_balc');}catch(e){console.error('r27',e);}
});
