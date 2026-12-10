addWing('r43_floor2',function(C){
  /* ריצה 40: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r43force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r43_'+k]=room;C.feats.push('r43:floor2-'+k);}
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
      if(old&&!C.r43force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR43=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המוזיקה: "כוונון המיתרים" - שלושה מחוונים מצומדים, מכווננים כל מיתר לאזור הירוק */
  variant('f2_music','tunestrings',function(box,g){
    head(box,'🎻 כוונון המיתרים','הזיזו כל מחוון עד שהמיתר מכוון. שימו לב: מיתר אחד מושך אחריו את שכניו. כוונו את שלושתם יחד.');
    var N=3,tg=[],cur=[],sl=[],st=[],tol=4;
    do{tg=[ri(20,80),ri(20,80),ri(20,80)];}while(Math.abs(tg[0]-tg[1])<15||Math.abs(tg[1]-tg[2])<15);
    for(var i=0;i<N;i++)cur.push(ri(10,90));
    var wrap=el('div','display:flex;flex-direction:column;gap:10px;align-items:center;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    function cl(v){return Math.max(0,Math.min(100,v));}
    function ok(i){return Math.abs(cur[i]-tg[i])<=tol;}
    function paint(){var all=true;for(var i=0;i<N;i++){sl[i].value=Math.round(cur[i]);var d=cur[i]-tg[i];all=all&&ok(i);
      st[i].textContent=ok(i)?'מכוון ✓':(d>0?'גבוה מדי ▼':'נמוך מדי ▲');st[i].style.color=ok(i)?'#7fe08a':'#ffcf80';}return all;}
    function setv(i,v){v=cl(v);var d=v-cur[i];cur[i]=v;if(i>0)cur[i-1]=cl(cur[i-1]+d*.35);if(i<N-1)cur[i+1]=cl(cur[i+1]+d*.35);}
    function chk(){if(g.dead)return;var all=paint();if(all){C.sfx('ok');snd(523,659,.12,'triangle');info.textContent='כל המיתרים מכוונים.';g.later(function(){g.win('כיוונתם את כל המיתרים.');},350);}}
    for(var i=0;i<N;i++)(function(i){var r=el('div','display:flex;align-items:center;gap:8px;width:100%;max-width:310px;direction:ltr',null,wrap);
      el('div','font-size:20px;width:28px;text-align:center','🎼',r);
      var s=el('input','flex:1;min-width:0;height:48px;touch-action:manipulation;accent-color:#e8b84a',null,r);s.type='range';s.min=0;s.max=100;s.step=1;sl.push(s);
      var t=el('div','font-size:13px;width:84px;text-align:center;direction:rtl','',r);st.push(t);
      s.oninput=function(){if(g.dead)return;setv(i,+s.value);snd(260+cur[i]*4,0,.05,'triangle');chk();};})(i);
    paint();
    g.solve=function(){for(var n=0;n<80&&!g.dead;n++){var done=true;for(var i=0;i<N;i++)if(!ok(i)){done=false;setv(i,cur[i]+(tg[i]-cur[i]));}if(done)break;}
      if(!g.dead){for(var i=0;i<N;i++)cur[i]=tg[i];}chk();};
  });
  /* מרפסת: "סידור הפנסים" - לחיצה על פנס מחליפה אותו עם הפנס שמימינו, ממיינים מהקטן לגדול */
  variant('f2_balc','lanternsort',function(box,g){
    head(box,'🏮 סידור הפנסים','לחיצה על פנס מחליפה אותו עם הפנס שמימינו. סדרו אותם מהקטן (1) לגדול (6), משמאל לימין. יש לכם 25 החלפות.');
    var N=6,ord,mv=0,bs=[];
    function sorted(a){for(var i=0;i<N-1;i++)if(a[i]>a[i+1])return false;return true;}
    function fresh(){do{ord=shuf([1,2,3,4,5,6]);}while(sorted(ord));mv=0;}
    fresh();
    var grid=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:300px;margin:8px auto;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    var cols=['#e8b84a','#e0884a','#d8604a','#c0507a','#8a60c0','#5a8ae0'];
    function paint(){for(var i=0;i<N;i++){var n=ord[i];bs[i].textContent='🏮'+n;bs[i].style.background=cols[n-1];bs[i].style.color='#222';bs[i].style.fontSize=(16+n*2)+'px';}
      info.textContent='החלפות: '+mv+' מתוך 25';}
    for(var i=0;i<N;i++)(function(i){var b=el('button',BTN+'height:56px;font-weight:bold','',grid);bs.push(b);
      b.onclick=function(){if(g.dead)return;var j=i+1;if(j>=N){C.sfx('bad');info.textContent='לפנס הימני אין שכן מימין.';return;}
        var t=ord[i];ord[i]=ord[j];ord[j]=t;mv++;C.sfx('pick');snd(400+ord[i]*40,0,.06,'triangle');
        if(sorted(ord)){paint();C.sfx('ok');g.later(function(){g.win('סידרתם את כל הפנסים.');},300);return;}
        if(mv>=25){fresh();paint();info.textContent='נגמרו ההחלפות. הפנסים התערבבו מחדש.';C.sfx('bad');return;}
        paint();};})(i);
    paint();
    g.solve=function(){var n=0;while(!g.dead&&!sorted(ord)&&n++<200){for(var i=0;i<N-1;i++)if(ord[i]>ord[i+1]){bs[i].click();break;}}};
  });

  /* ===== חפצים (כולם תלויים מהתקרה, בלי מגע ברהיטים) ===== */
  var CH=3.2,strM=sm(0x3a2a18,.6);
  /* חדר המוזיקה: מובייל תווים */
  try{var m1=gp(6.0,0,-29.4,0),mb=new T.Group(),mv2=0,nt=[];
    ad(m1,gC,strM,.006,.55,.006,0,CH-.27,0);m1.add(mb);mb.position.set(0,CH-.55,0);
    ad(mb,gB,sm(0xd4a830,.3,.8),.8,.012,.012,0,0,0);ad(mb,gB,sm(0xd4a830,.3,.8),.012,.012,.8,0,0,0);
    var ncol=[0x101018,0xb02030,0x2a5ab0,0x1a7a3a];
    for(var q=0;q<4;q++){var an=q*PI/2,nx=Math.cos(an)*.38,nz=Math.sin(an)*.38,ln=.18+q*.06;
      ad(mb,gC,strM,.003,ln,.003,nx,-ln/2,nz);var nn=new T.Group();nn.position.set(nx,-ln,nz);mb.add(nn);
      ad(nn,gS,sm(ncol[q],.4),.04,.03,.03,0,-.02,0);ad(nn,gB,sm(ncol[q],.4),.006,.09,.006,.035,.03,0);nt.push(nn);}
    anims.push(function(t){mv2=Math.max(0,mv2-.01);mb.rotation.y=t*(.35+mv2*2.2);for(var i=0;i<nt.length;i++)nt[i].rotation.z=Math.sin(t*1.6+i*1.5)*.18;});
    item('f43_notesmobile',6.0,2.4,-29.4,.7,['מובייל תווים תלוי מהתקרה 🎵. ארבעה תווים מסתובבים לאט.','כל תו מנגן שיר אחר, אבל רק בראש.','סיבוב קטן, והמנגינה מתחילה מחדש.'],function(){mv2=1;snd(523,784,.1,'triangle');});
    F('notesmobile','f2_music');}catch(e){}
  /* ספרייה: פנס נפט תלוי */
  try{var l1=gp(5.6,0,-24.9,0),lf=null,lv=0;
    ad(l1,gC,strM,.005,.45,.005,0,CH-.22,0);var lg=new T.Group();l1.add(lg);lg.position.set(0,CH-.5,0);
    ad(lg,gC,sm(0x2a2a2a,.4,.7),.07,.025,.07,0,.17,0);ad(lg,gC,sm(0x2a2a2a,.4,.7),.075,.02,.075,0,-.14,0);
    for(var u=0;u<4;u++)ad(lg,gB,sm(0x2a2a2a,.4,.7),.008,.3,.008,Math.cos(u*PI/2+PI/4)*.055,.015,Math.sin(u*PI/2+PI/4)*.055);
    ad(lg,gC,glassM,.05,.3,.05,0,.015,0);ad(lg,gC,sm(0xd8c890,.8),.012,.05,.012,0,-.09,0);
    lf=ad(lg,gS,new T.MeshBasicMaterial({color:0xffb030}),.014,.03,.014,0,-.04,0);
    anims.push(function(t){lv=Math.max(0,lv-.012);lg.rotation.z=Math.sin(t*.9)*.04+lv*Math.sin(t*9)*.12;var s=1+Math.sin(t*11)*.15+Math.sin(t*17)*.1+lv*.5;lf.scale.y=.03*s;lf.scale.x=.014*(1.1-(s-1)*.3);});
    item('f43_hangoil',5.6,2.5,-24.9,.7,['פנס נפט תלוי 🏮. הלהבה זזה קצת עם כל נשימה.','נפט, פתיל וקצת סבלנות, וגם הספרייה מאירה.','הפנס מתנדנד קלות, כאילו מישהו הרגע עבר.'],function(){lv=1;snd(330,440,.1,'sine');});
    F('hangoil','f2_lib');}catch(e){}
  /* חדר הילדים: מטוס עץ מסתובב */
  try{var p1=gp(10.3,0,-17.4,0),pa=new T.Group(),pv=0,pl=new T.Group();
    ad(p1,gC,strM,.006,.5,.006,0,CH-.25,0);p1.add(pa);pa.position.set(0,CH-.5,0);
    ad(pa,gB,strM,.5,.01,.01,.25,0,0);ad(pa,gC,strM,.003,.15,.003,.5,-.075,0);pa.add(pl);pl.position.set(.5,-.2,0);
    ad(pl,gC,sm(0xd84a3a,.5),.025,.11,.025,0,0,0).rotation.z=PI/2;ad(pl,gB,sm(0xf0d040,.5),.012,.004,.13,0,0,0);ad(pl,gB,sm(0xf0d040,.5),.004,.03,.05,-.05,.015,0);
    ad(pl,gB,sm(0xf0d040,.5),.012,.004,.05,-.05,.005,0);ad(pl,gC,sm(0x303030,.5),.003,.045,.003,.06,0,0).rotation.x=0;
    anims.push(function(t){pv=Math.max(0,pv-.01);pa.rotation.y=t*(.5+pv*2.5);pl.rotation.x=.25+Math.sin(t*2)*.08;});
    item('f43_planemobile',10.8,2.4,-17.4,.7,['מטוס עץ אדום תלוי 🛩️. הוא סובב סביב החדר כל הלילה.','טייס קטן בחלום, ושמיים שלמים מעל המיטה.','עוד סיבוב, ועוד, ועדיין לא נחת.'],function(){pv=1;snd(440,330,.1,'sawtooth');});
    F('planemobile','f2_nurs');}catch(e){}
  /* סדנה: שלוש ציפורי נייר תלויות */
  try{var b1=gp(-8.6,0,-28.6,0),bd=[],bv=0,bcol=[0xf4f0e0,0xe8b830,0x3a6ae0],blen=[.35,.55,.25],bof=[[-.25,.1],[.2,-.15],[.05,.25]];
    for(var k=0;k<3;k++){var bg=new T.Group();bg.position.set(bof[k][0],CH-blen[k],bof[k][1]);b1.add(bg);
      ad(b1,gC,strM,.003,blen[k],.003,bof[k][0],CH-blen[k]/2,bof[k][1]);
      ad(bg,gS,sm(bcol[k],.7),.055,.02,.025,0,0,0);var wl=ad(bg,gB,sm(bcol[k],.7),.07,.004,.045,0,.01,.04),wr=ad(bg,gB,sm(bcol[k],.7),.07,.004,.045,0,.01,-.04);
      ad(bg,gB,sm(bcol[k],.7),.04,.004,.012,.055,.015,0);bd.push({g:bg,l:wl,r:wr,ph:k*2.1});}
    anims.push(function(t){bv=Math.max(0,bv-.012);for(var i=0;i<bd.length;i++){var o=bd[i],f=Math.sin(t*(2.5+bv*8)+o.ph)*(.3+bv*.3);o.l.rotation.x=f;o.r.rotation.x=-f;o.g.rotation.y=Math.sin(t*.7+o.ph)*.6;o.g.position.y=CH-blen[i]+Math.sin(t*1.3+o.ph)*.02;}});
    item('f43_paperbirds',-8.6,2.6,-28.6,.8,['שלוש ציפורי נייר תלויות 🕊️. הן מנפנפות בכנפיים לאט.','קיפלו אותן בסדנה מדפי תבניות ישנים.','ציפור אחת מנופפת חזק יותר, כנראה היא רוצה לעוף החוצה.'],function(){bv=1;snd(700,900,.1,'triangle');});
    F('paperbirds','f2_work');}catch(e){}
});
