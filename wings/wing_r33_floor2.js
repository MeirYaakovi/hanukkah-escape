addWing('r33_floor2',function(C){
  /* ריצה 32: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r33force=true כופה) וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r33_'+k]=room;C.feats.push('r33:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;h.userData.r33=true;hits.push(h);return h;}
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
      if(old&&!C.r33force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הילדים: "נדנדת החיות" - מאזנים את הנדנדה בעזרת חיות במשקלים שונים */
  variant('f2_nurs','seesaw',function(box,g){
    head(box,'⚖️ נדנדת החיות','על הצד השמאלי יושבות חיות. בחרו חיות לצד הימני כך שהנדנדה תתאזן. לכל חיה יש משקל.');
    var A=[['🐭',1],['🐰',2],['🐱',3],['🐻',4],['🐘',5]],T,i,sel=[false,false,false,false,false],lf=[];
    do{lf=[];T=0;shuf([0,1,2,3,4]).slice(0,2).forEach(function(k){lf.push(k);T+=A[k][1];});}while(T<5);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var stage=el('div','position:relative;height:96px;margin:6px auto;width:260px',null,box);
    var beam=el('div','position:absolute;left:10px;right:10px;top:40px;height:8px;border-radius:4px;background:#c8a050;transition:transform .35s;transform-origin:50% 50%',null,stage);
    el('div','position:absolute;left:122px;top:44px;width:16px;height:46px;background:#7a5a30;border-radius:3px',null,stage);
    var pl=el('div','position:absolute;left:0;top:0;width:110px;text-align:center;font-size:24px;transition:transform .35s',null,beam),pr=el('div','position:absolute;right:0;top:0;width:110px;text-align:center;font-size:24px;transition:transform .35s',null,beam);
    pl.style.top=pr.style.top='-34px';
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:rtl;flex-wrap:wrap;margin-top:6px',null,box),bs=[];
    function sum(){var s=0;for(var k=0;k<5;k++)if(sel[k])s+=A[k][1];return s;}
    function draw(){var s=sum(),d=Math.max(-12,Math.min(12,(s-T)*4));beam.style.transform='rotate('+d+'deg)';pl.style.transform=pr.style.transform='rotate('+(-d)+'deg)';
      pl.textContent=lf.map(function(k){return A[k][0];}).join('');pr.textContent=A.filter(function(a,k){return sel[k];}).map(function(a){return a[0];}).join('')||'·';
      info.textContent='שמאל: '+T+' · ימין: '+s;bs.forEach(function(b,k){b.style.background=sel[k]?'rgba(120,200,255,.4)':'rgba(255,255,255,.1)';});}
    A.forEach(function(a,k){var b=el('button',BTN+'width:64px;height:60px;font-size:22px',a[0]+' '+a[1],row);bs.push(b);b.onclick=function(){if(g.dead)return;sel[k]=!sel[k];C.sfx('pick');snd(300+sum()*40,0,.06);draw();if(sum()===T){C.sfx('ok');g.later(function(){g.win('הנדנדה מאוזנת.');},450);}};});
    draw();
    g.solve=function(){var m,k;for(m=1;m<32;m++){var s=0;for(k=0;k<5;k++)if(m&(1<<k))s+=A[k][1];if(s===T){for(k=0;k<5;k++)if(sel[k]!==!!(m&(1<<k)))bs[k].click();return;}}};
  });
  /* חדר המוזיקה: "מגדל התקליטים" - הופכים את המגדל מהראש עד תקליט שנבחר, הקטן למעלה */
  variant('f2_music','recordtower',function(box,g){
    head(box,'💿 מגדל התקליטים','לחיצה על תקליט הופכת אותו ואת כל מה שמעליו. סדרו את הערימה: הקטן למעלה והגדול למטה.');
    var a=[1,2,3,4,5],n=0,rows=[],i;
    function flip(k){for(var x=0,y=k;x<y;x++,y--){var t=a[x];a[x]=a[y];a[y]=t;}}
    function sorted(){for(var q=0;q<4;q++)if(a[q]>a[q+1])return false;return true;}
    do{for(i=0;i<ri(4,7);i++)flip(ri(1,4));}while(sorted());
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','הפיכות: 0',box);
    var st=el('div','display:flex;flex-direction:column;align-items:center;gap:4px;direction:ltr',null,box);
    function draw(){rows.forEach(function(b,k){b.style.width=(60+a[k]*34)+'px';b.textContent='💿 '+a[k];b.style.background='hsl('+(a[k]*55)+',45%,32%)';});info.textContent='הפיכות: '+n;}
    function tap(k){if(g.dead)return;n++;flip(k);C.sfx('pick');snd(260+k*60,0,.07);draw();if(sorted()){C.sfx('ok');g.later(function(){g.win('הערימה מסודרת.');},400);}}
    for(i=0;i<5;i++)(function(k){var b=el('button',BTN+'height:50px;font-size:18px',null,st);rows.push(b);b.onclick=function(){tap(k);};})(i);
    draw();
    g.solve=function(){for(var m=5;m>=2&&!g.dead;m--){var ix=a.indexOf(m);if(ix===m-1)continue;if(ix>0)rows[ix].click();rows[m-1].click();}};
  });

  /* ===== חפצים ===== */
  /* חדר השינה: אגרטל עם סחלב מתנדנד */
  try{var c1=gp(-2.0,0,-21.2,PI/2),ob=new T.Group(),os=0,ocm=[];
    ad(c1,gC,sm(0xe8e0d0,.4),.13,.22,.13,0,.11,0);ad(c1,gC,sm(0x3a2a1a,.9),.11,.02,.11,0,.22,0);c1.add(ob);ob.position.set(0,.22,0);
    ad(ob,gC,sm(0x4a8a3a,.8),.012,.6,.012,0,.3,0);ad(ob,gB,sm(0x4a8a3a,.8),.14,.01,.04,.07,.12,0).rotation.z=.4;ad(ob,gB,sm(0x4a8a3a,.8),.14,.01,.04,-.07,.1,0).rotation.z=-.4;
    for(var i=0;i<3;i++){var fl=new T.Group();fl.position.set(0,.25+i*.15,0);ob.add(fl);fl.rotation.y=i*2;for(var p=0;p<4;p++){var pe=ad(fl,gS,sm(0xf4d8f0,.5,0,0x40203a),.06,.025,.035,Math.cos(p*PI/2)*.06,0,Math.sin(p*PI/2)*.06);pe.rotation.y=-p*PI/2;}ad(fl,gS,sm(0xe8c030,.6),.02,.02,.02,0,.02,0);ocm.push(fl);}
    anims.push(function(t){os=Math.max(0,os-.012);ob.rotation.z=Math.sin(t*.9)*.05+os*Math.sin(t*10)*.07;for(var i=0;i<3;i++)ocm[i].rotation.x=Math.sin(t*1.3+i)*.1;});
    item('f33_orchid',-2.0,.5,-21.2,.55,['סחלב לבן 🌸. עלי הכותרת עדינים כמו נייר דק.','הסחלב מתנדנד בנחת. הוא אוהב את האור שליד החלון.','"מים פעם בשבוע", כתבה סבתא על פתק. עדיין עובד.'],function(){os=1;snd(880,1100,.15,'sine');});
    F('orchid','f2_hall');}catch(e){}
  /* חדר המשחקים: קוף צעצוע עם מצלתיים */
  try{var c2=gp(10.6,0,-31.3,PI),mk=new T.Group(),ml,mr,ms=0,mh;
    ad(c2,gB,sm(0x8a5a2a,.9),.3,.04,.3,0,.02,0);c2.add(mk);mk.position.set(0,.04,0);
    ad(mk,gS,sm(0x7a4a22,.9),.1,.12,.08,0,.15,0);mh=ad(mk,gS,sm(0x7a4a22,.9),.075,.075,.075,0,.31,0);ad(mk,gS,sm(0xe8c8a0,.9),.045,.04,.03,0,.3,.05);
    ad(mk,gS,sm(0xffffff,.5),.014,.014,.014,-.025,.33,.06);ad(mk,gS,sm(0xffffff,.5),.014,.014,.014,.025,.33,.06);ad(mk,gB,sm(0xc02020,.7),.14,.1,.09,0,.14,.01);
    ml=new T.Group();mr=new T.Group();ml.position.set(-.09,.2,.04);mr.position.set(.09,.2,.04);mk.add(ml);mk.add(mr);
    ad(ml,gB,sm(0x7a4a22,.9),.03,.03,.11,0,0,.05);ad(mr,gB,sm(0x7a4a22,.9),.03,.03,.11,0,0,.05);
    ad(ml,gC,sm(0xe0b830,.3,.9),.06,.008,.06,0,0,.11).rotation.z=PI/2;ad(mr,gC,sm(0xe0b830,.3,.9),.06,.008,.06,0,0,.11).rotation.z=PI/2;
    anims.push(function(t){ms=Math.max(0,ms-.01);var k=Math.abs(Math.sin(t*(3+ms*8)));ml.rotation.y=.2+k*.5;mr.rotation.y=-.2-k*.5;mh.position.y=.31+k*.01;});
    item('f33_monkey',10.6,.3,-31.3,.5,['קוף צעצוע 🐒. מכה במצלתיים בלי להתעייף.','צ׳ינג, צ׳ינג. הוא מתעקש שזה קצב נכון.','הסוללה נגמרה לפני שנה. הוא לא שמע.'],function(){ms=1;snd(1500,1900,.1,'triangle');});
    F('monkey','f2_games');}catch(e){}
  /* חדר הילדים: תרנגולת עץ מנקרת */
  try{var c3=gp(4.5,0,-17.2,0),hn=new T.Group(),hs=0;
    ad(c3,gB,sm(0x9a6a3a,.9),.34,.03,.2,0,.015,0);ad(c3,gB,sm(0x5a3a1c,.9),.01,.18,.01,-.1,.12,0);c3.add(hn);hn.position.set(0,.2,0);
    ad(hn,gS,sm(0xd04020,.7),.12,.09,.07,0,0,0);ad(hn,gB,sm(0xd04020,.7),.05,.05,.02,-.12,.05,0).rotation.z=.5;
    var hd=new T.Group();hd.position.set(.09,.05,0);hn.add(hd);ad(hd,gS,sm(0xd04020,.7),.045,.045,.04,0,0,0);ad(hd,gB,sm(0xf0b020,.6),.03,.015,.015,.05,-.005,0);ad(hd,gB,sm(0xc01010,.7),.015,.025,.012,0,.04,0);
    anims.push(function(t){hs=Math.max(0,hs-.01);var k=Math.pow(Math.max(0,Math.sin(t*(2.2+hs*4))),3);hd.rotation.z=-k*.7;hn.rotation.z=-k*.12;});
    item('f33_hen',4.5,.3,-17.2,.5,['תרנגולת עץ 🐔. מנקרת גרגרים שאין שם.','נק, נק, נק. היא בטוחה שיש גרגר.','צעצוע על קרש, וחוט שמושך את הראש. פשוט וקסום.'],function(){hs=1;snd(700,500,.08,'square');});
    F('hen','f2_nurs');}catch(e){}
  /* הספרייה: חלון עגול עם כוכבים מנצנצים */
  try{var c4=gp(-7.3,.95,-29.72,0),sk=new T.MeshBasicMaterial({color:0x10204a}),stm=new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.9,depthWrite:false}),sts=[],ws=0;
    ad(c4,gC,sm(0x4a2e18,.8),.5,.06,.5,0,1.7,0).rotation.x=PI/2;var dsk=ad(c4,gC,sk,.42,.02,.42,0,1.7,.025);dsk.rotation.x=PI/2;
    ad(c4,gB,sm(0x4a2e18,.8),.84,.04,.05,0,1.7,.07);ad(c4,gB,sm(0x4a2e18,.8),.04,.84,.05,0,1.7,.07);
    var sp=[[-.2,.15],[.1,.25],[.22,-.05],[-.1,-.18],[.15,-.25],[-.28,-.1]];
    sp.forEach(function(q,k){sts.push(ad(c4,gS,stm,.02,.02,.01,q[0],1.7+q[1],.06));});
    ad(c4,gS,new T.MeshBasicMaterial({color:0xfff8d8}),.05,.05,.01,.17,1.88,.055);
    anims.push(function(t){ws=Math.max(0,ws-.01);for(var i=0;i<6;i++){var s=.016+.01*Math.sin(t*(1.5+i*.4)+i*2)+ws*.01;sts[i].scale.set(s,s,.01);}stm.opacity=.7+.3*Math.sin(t*2);});
    item('f33_starwin',-7.3,2.65,-29.72,.6,['חלון עגול 🌙. כוכבים קטנים מנצנצים מעל הגג.','הלילה בהיר. אפשר לספור שישה כוכבים, ועוד ירח.','החלון הזה רק תמונה, אבל השמיים בו תמיד בהירים.'],function(){ws=1;snd(1200,1500,.12,'sine');});
    F('starwin','f2_work');}catch(e){}
});
