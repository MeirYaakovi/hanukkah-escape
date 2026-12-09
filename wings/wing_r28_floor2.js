addWing('r28_floor2',function(C){
  /* ריצה 26: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r28force=true כופה) וחמישה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r28_'+k]=room;C.feats.push('r28:floor2-'+k);}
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
      if(old&&!C.r28force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הילדים: "מצאו את השונה" - במשבצות של צעצועים אחד שונה; שלושה סיבובים */
  variant('f2_nurs','oddtoy',function(box,g){
    head(box,'🧸 מצאו את השונה','בין הצעצועים מסתתר אחד שונה. לחצו עליו. שלוש מציאות ברצף, וטעות מחזירה להתחלה.');
    var sets=[['🧸','🐻'],['🚂','🚃'],['⚽','🏀'],['🪁','🎈'],['🦆','🐤'],['🎲','🎯']],ok=0,odd=-1,N=16,cells=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:6px;justify-content:center;direction:ltr',null,box);
    function mk(){var s=sets[ri(0,sets.length-1)],f=ri(0,1);odd=ri(0,N-1);cells.forEach(function(b,i){b.textContent=s[i===odd?1-f:f];});info.textContent='נמצאו '+ok+' מתוך 3';}
    function pick(i){if(g.dead)return;if(i===odd){ok++;C.sfx('pick');if(ok>=3){C.sfx('ok');g.later(function(){g.win('כל הצעצועים השונים נמצאו.');},300);return;}mk();}else{ok=0;C.sfx('bad');mk();info.textContent='לא זה. מתחילים מחדש.';}}
    for(var i=0;i<N;i++)(function(i){var b=el('button',BTN+'width:56px;height:56px;font-size:28px',null,grid);cells.push(b);b.onclick=function(){pick(i);};})(i);
    mk();
    g.solve=function(){var n=0;while(!g.dead&&n++<4)cells[odd].click();};
  });
  /* חדר השינה: "השעון המעורר" - מעבירים את השעון לפי הוראה: שעה התחלה ועוד זמן */
  variant('f2_master','alarmset',function(box,g){
    head(box,'⏰ השעון המעורר','השעון מראה שעה. חשבו מה תהיה השעה אחרי הזמן שכתוב, וכוונו את השעון בעזרת הכפתורים.');
    var h0=ri(1,9),m0=ri(0,3)*15,ah=ri(1,3),am=ri(1,3)*15,t0=h0*60+m0,tg=(t0+ah*60+am)%720,cur=t0;
    function fmt(t){var h=Math.floor(t/60)%12||12,m=t%60;return h+':'+(m<10?'0':'')+m;}
    var q=el('div','text-align:center;font-size:16px;color:#ffe9b0;margin:4px 0','השעה עכשיו '+fmt(t0)+'. כוונו את השעון לשעה שאחרי '+ah+' שעות ו-'+am+' דקות.',box);
    var disp=el('div','text-align:center;font-size:42px;font-family:monospace;color:#ff8a70;background:rgba(0,0,0,.4);border-radius:10px;margin:6px auto;padding:4px 18px;width:150px;direction:ltr',fmt(cur),box);
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;flex-wrap:wrap',null,box),bs=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:6px 0','',box);
    function upd(){cur=((cur%720)+720)%720;disp.textContent=fmt(cur);if(cur===tg)g.later(function(){g.win('השעון כוון נכון.');},350);}
    [['−שעה',-60],['−15',-15],['+15',15],['+שעה',60]].forEach(function(d){var b=el('button',BTN+'width:70px;height:54px;font-size:16px',d[0],row);bs.push(b);b.onclick=function(){if(g.dead)return;cur+=d[1];C.sfx('pick');snd(400+(cur%60),0,.06);upd();};});
    g.solve=function(){var diff=(((tg-cur)%720)+720)%720;while(diff>=60&&!g.dead){bs[3].click();diff-=60;}while(diff>=15&&!g.dead){bs[2].click();diff-=15;}};
  });

  /* ===== חפצים ===== */
  /* גלריית האבות: תיבת דואר עם מכתב מציץ */
  try{var c1=gp(-3.0,0,-20.3,PI/2),lt=new T.Group();
    ad(c1,gB,sm(0x3a3a46,.5,.6),.04,.9,.04,0,.45,0);ad(c1,gB,sm(0xb02828,.5),.3,.2,.14,0,.95,0);ad(c1,gB,sm(0x8a1a1a,.5),.31,.02,.15,0,1.06,0);ad(c1,gB,sm(0x101010,.5),.2,.025,.01,0,.95,.075);
    c1.add(lt);lt.position.set(0,1.05,0);ad(lt,gB,sm(0xf4ecd0,.9),.1,.08,.01,0,.04,0);ad(lt,gB,sm(0xc03030,.7),.02,.02,.012,0,.04,0);
    var lw=0;anims.push(function(t){lw=Math.max(0,lw-.01);lt.position.y=1.05+Math.max(0,Math.sin(t*1.4))*.03+lw*.05;lt.rotation.z=Math.sin(t*2)*.04+lw*Math.sin(t*20)*.1;});
    item('f28_mailbox',-3.0,1.0,-20.3,.7,['תיבת דואר ✉️. מישהו שולח מכתב אל האבות. כתוב עליו "חג שמח".','בתיבה מכתב אחד שחוזר כל פעם. הדוור הרוח עוד לא הבין.','על המעטפה חותמת חנוכה. אין כתובת.'],function(){lw=1;snd(700,520,.1,'triangle');});
    F('mailbox','f2_hall');}catch(e){}
  /* חדר השינה: קופסת תכשיטים עם טבעת נוצצת */
  try{var c2=gp(-11.2,0,-17.8,PI/2),rg=new T.Group(),sp=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false});
    ad(c2,gB,sm(0x4a2a1a,.6),.3,.5,.2,0,.25,0);ad(c2,gB,sm(0x7a1a2a,.5),.26,.1,.2,0,.55,0);ad(c2,gB,sm(0xc8a850,.3,.8),.28,.02,.02,0,.51,.1);
    c2.add(rg);rg.position.set(0,.68,0);ad(rg,gC,sm(0xe0b030,.2,.9),.035,.008,.035,0,0,0).scale.set(.035,.008,.035);ad(rg,gS,sm(0x60c0ff,.1,.2,0x2060a0),.015,.015,.015,0,.02,.03);
    var st=ad(c2,gS,sp,.02,.02,.02,0,.72,.04),rv=0;
    anims.push(function(t){rv=Math.max(0,rv-.01);rg.rotation.y=t*(.6+rv*5);rg.position.y=.68+Math.sin(t*1.6)*.015;var s=Math.max(0,Math.sin(t*3));sp.opacity=s*s;st.scale.setScalar(.01+sp.opacity*.02);});
    item('f28_ring',-11.2,.65,-17.8,.7,['קופסת תכשיטים 💍. טבעת זהב עם אבן כחולה מסתובבת בתוכה.','הטבעת נוצצת כל כמה שניות, כאילו מקרצצת בעין.','תכשיטי המשפחה. הסבתא אמרה: "תתנו לדור הבא, אבל לא עכשיו".'],function(){rv=1;snd(1500,2000,.2,'sine');});
    F('ring','f2_master');}catch(e){}
  /* האמבטיה: נר ריחני עם להבה מרצדת */
  try{var c3=gp(-4.0,0,-24.9,0),fl=new T.Group(),fmat=new T.MeshBasicMaterial({color:0xffc050,transparent:true,opacity:.9,depthWrite:false});
    ad(c3,gB,sm(0xe8e0d0,.8),.3,.04,.16,0,.78,0);ad(c3,gC,sm(0xd8c0e8,.8),.05,.1,.05,0,.85,0);ad(c3,gC,sm(0x2a2a2a,.9),.003,.015,.003,0,.92,0);
    c3.add(fl);fl.position.set(0,.96,0);ad(fl,gS,fmat,.014,.03,.014,0,0,0);
    var fw=0;anims.push(function(t){fw=Math.max(0,fw-.02);fl.scale.set(1+Math.sin(t*9)*.15,1+Math.sin(t*13)*.2-fw*.8,1);fl.rotation.z=Math.sin(t*5)*.15+fw*.4;fmat.opacity=.7+.3*Math.sin(t*11);});
    item('f28_candle',-4.0,.9,-24.9,.6,['נר ריחני 🕯️. ריח לבנדר ושמן זית.','הלהבה מרצדת. הצללים באמבטיה מתכופפים אליה.','נר לאמבטיה. כי גם לחנוכה מגיע רגע של רוגע.'],function(){fw=1;snd(300,0,.1,'sine');});
    F('candle','f2_bath');}catch(e){}
  /* סדנת התפירה: גליל בד מתגלגל */
  try{var c4=gp(-9.4,0,-26.5,PI/2),bt=new T.Group(),br=0;
    ad(c4,gB,sm(0x3a2a1a,.9),.5,.04,.3,0,.02,0);c4.add(bt);bt.position.set(0,.14,0);
    ad(bt,gC,sm(0x2a50a0,.9),.12,.18,.12,0,0,0).rotation.z=PI/2;ad(bt,gC,sm(0xc8a850,.6),.04,.2,.04,0,0,0).rotation.z=PI/2;ad(bt,gB,sm(0x2a50a0,.9),.18,.005,.1,.2,-.1,0);
    anims.push(function(t){br=Math.max(0,br-.01);bt.rotation.x=Math.sin(t*.8)*.03;bt.position.z=Math.sin(t*1.2)*.04*(1+br*3);bt.children[0].rotation.x=t*.4*(1+br*5);});
    item('f28_fabric',-9.4,.2,-26.5,.7,['גליל בד כחול 🧵. מספיק לשתי מפות חג ולעוד קצת.','הבד מתגלגל לאט. "חצי מטר", הוא ממלמל.','תפרו, מדדו, גזרו, וקוו שהמספריים לא נעלמו שוב.'],function(){br=1;snd(250,320,.1,'triangle');});
    F('fabric','f2_work');}catch(e){}
  /* המרפסת: צנצנת גחליליות */
  try{var c5=gp(-5.0,0,-33.2,0),ff=[],fm=new T.MeshBasicMaterial({color:0xd8ff60,transparent:true,opacity:.9,depthWrite:false});
    ad(c5,gB,sm(0x5a3a1c,.9),.3,.5,.3,0,.25,0);ad(c5,gC,new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.25,depthWrite:false}),.08,.18,.08,0,.59,0);ad(c5,gC,sm(0xc8a060,.6,.3),.085,.02,.085,0,.7,0);
    for(var i=0;i<4;i++)ff.push(ad(c5,gS,fm,.012,.012,.012,0,.6,0));
    var fg=0;anims.push(function(t){fg=Math.max(0,fg-.01);for(var i=0;i<4;i++){var a=t*(1.1+i*.35+fg*3)+i*1.7;ff[i].position.set(Math.cos(a)*.05,.6+Math.sin(t*1.5+i*2)*.06,Math.sin(a)*.05);}fm.opacity=.6+.4*Math.sin(t*4.5);});
    item('f28_jar',-5.0,.6,-33.2,.6,['צנצנת גחליליות ✨. ירח קטן בכל צנצנת.','הגחליליות מהבהבות לפי הקצב של הלב. אפשר לספור איתן.','תפתחו אותה בחוץ אחרי החג, ותנו להן לחזור הביתה.'],function(){fg=1;snd(1300,1700,.15,'sine');});
    F('jar','f2_balc');}catch(e){}
});
