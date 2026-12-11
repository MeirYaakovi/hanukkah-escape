addWing('r68_floor2',function(C){
  /* ריצה 67: קומה שנייה. שני משחקים (גלריית האבות, חדר השינה) וחמישה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||{};
  function ERR(k,e){try{console.error('r68_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r68_'+k]=room;C.feats=C.feats||[];C.feats.push('r68:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r68=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var grps=[];function gp(x,y,z,ry){var g=new T.Group();g.visible=false;grps.push(g);g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function rnd(n){return Math.floor(Math.random()*n);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r68force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR68=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r68games=C.r68games||{})[id]=nf;F('game_'+slug,id);}
  /* מונפש רק כשהשחקן בקומה השנייה */
  var on2=false,anims=[],lastT=0;
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var n2=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(n2!==on2){on2=n2;for(var i=0;i<grps.length;i++)grps[i].visible=n2;}};
  C.winAnim.push(function(t){var dt=Math.min(.1,Math.max(0,t-lastT));lastT=t;if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t,dt);});


  /* ===== משחקים ===== */
  /* חדר המוזיקה: פעמוני הקסילופון, לחיצה הופכת פעמון ושכנים */
  try{variant('f2_music','xylobells',function(box,g){
    head(box,'🎼 פעמוני הקסילופון','לחיצה על פעמון מחליפה אותו ואת שכניו בין כבוי לדלוק. הדליקו את כל חמשת הפעמונים.');
    var N=5,on=[],mv=0,bs=[],i;
    function flip(s,k){for(var d=-1;d<=1;d++){var j=k+d;if(j>=0&&j<N)s[j]=!s[j];}}
    function fresh(){var s=[true,true,true,true,true],n=3+rnd(3);for(var q=0;q<n;q++)flip(s,rnd(N));if(s.every(function(v){return v;}))flip(s,1+rnd(3));return s;}
    on=fresh();var start=on.slice();
    var row=el('div','display:flex;gap:6px;justify-content:center;margin:10px 0;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    var rb=el('button',BTN+'padding:0 14px;font-size:15px;margin:6px auto;display:block','↺ מההתחלה',box);
    function paint(chk){for(var k=0;k<N;k++){var b=bs[k];b.textContent=on[k]?'🔔':'🔕';b.style.background=on[k]?'rgba(240,190,60,.45)':'rgba(255,255,255,.08)';b.style.height=(70+k*8)+'px';}
      info.textContent='לחיצות: '+mv;
      if(chk&&on.every(function(v){return v;})){C.sfx('ok');g.fin(function(){g.win('כל הפעמונים מצלצלים. הארגז נפתח.');},500);}}
    function tap(k){if(g.dead)return;flip(on,k);mv++;snd(330+k*70,0,.1,'triangle');paint(true);}
    for(var i0=0;i0<N;i0++)(function(k){var b=el('button',BTN+'width:58px;font-size:30px;align-self:flex-end',null,row);bs.push(b);b.onclick=function(){tap(k);};})(i0);
    rb.onclick=function(){if(g.dead)return;on=start.slice();mv=0;paint(false);};
    paint(false);
    g.solve=function(){g.fast=true;for(var m=0;m<32;m++){var s=on.slice();for(var k=0;k<N;k++)if(m>>k&1)flip(s,k);if(s.every(function(v){return v;})){for(k=0;k<N;k++)if(m>>k&1)tap(k);return;}}};
  });}catch(e){ERR('xylobells',e);}
  /* חדר הילדים: כדורי המשקל, השוואה במאזניים וסידור */
  try{variant('f2_nurs','balls5',function(box,g){
    head(box,'⚖️ כדורי המשקל','לכל כדור משקל נסתר. בחרו שני כדורים כדי להשוות במאזניים. אחר כך לחצו על "לסדר" לפי הסדר מהקל אל הכבד.');
    var CL=['🔴','🔵','🟢','🟡','🟣'],w=[1,2,3,4,5],i,j,t;
    for(i=4;i>0;i--){j=rnd(i+1);t=w[i];w[i]=w[j];w[j]=t;}
    var cmp=[],ord=[],cols=[];
    var grid=el('div','display:flex;gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    var res=el('div','text-align:center;font-size:17px;min-height:26px;color:#ffe9b0',null,box);
    var ol=el('div','text-align:center;font-size:24px;min-height:34px;margin:6px 0;direction:ltr',null,box);
    var rb=el('button',BTN+'padding:0 14px;font-size:15px;margin:6px auto;display:block','↺ סדר מחדש',box);
    var cb=[],ab=[];
    function paint(){for(var k=0;k<5;k++){cb[k].style.background=cmp.indexOf(k)>=0?'rgba(240,190,60,.5)':'rgba(255,255,255,.1)';ab[k].style.opacity=ord.indexOf(k)>=0?.3:1;}
      ol.textContent=ord.map(function(k){return CL[k];}).join(' ');}
    function pick(k){if(g.dead)return;var p=cmp.indexOf(k);if(p>=0)cmp.splice(p,1);else{if(cmp.length>=2)cmp.shift();cmp.push(k);}snd(300+k*40,0,.05);
      if(cmp.length===2){var a=cmp[0],b=cmp[1];res.textContent=w[a]===w[b]?'שווים':CL[w[a]>w[b]?a:b]+' כבד יותר מ'+CL[w[a]>w[b]?b:a];}else res.textContent='';paint();}
    function add(k){if(g.dead||ord.indexOf(k)>=0)return;ord.push(k);snd(450+ord.length*50,0,.06);paint();
      if(ord.length===5){var okk=true;for(var q=1;q<5;q++)if(w[ord[q]]<w[ord[q-1]])okk=false;
        if(okk){C.sfx('ok');g.fin(function(){g.win('הסדר נכון. הארגז נפתח.');},500);}else{C.sfx('bad');g.later(function(){ord=[];paint();},700);}}}
    for(var i0=0;i0<5;i0++)(function(k){var c=el('div','display:flex;flex-direction:column;gap:6px',null,grid);
      cb[k]=el('button',BTN+'min-width:0;width:44px;height:44px;font-size:24px',CL[k],c);cb[k].onclick=function(){pick(k);};
      ab[k]=el('button',BTN+'min-width:0;width:44px;font-size:12px','לסדר',c);ab[k].onclick=function(){add(k);};})(i0);
    rb.onclick=function(){if(g.dead)return;ord=[];cmp=[];res.textContent='';paint();};
    paint();
    g.solve=function(){g.fast=true;ord=[];var idx=[0,1,2,3,4].sort(function(a,b){return w[a]-w[b];});idx.forEach(add);};
  });}catch(e){ERR('balls5',e);}

  /* ===== חפצים ===== */
  /* סדנה: גלגל טוויה */
  try{var o1=gp(-11.3,0,-27.6,.9),wh=new T.Group(),wd=sm(0x8a5a2e,.7),wd2=sm(0x5a3a1c,.7);
    ad(o1,gB,wd2,.5,.04,.2,0,.3,0);ad(o1,gC,wd2,.02,.3,.02,-.2,.15,.07);ad(o1,gC,wd2,.02,.3,.02,-.2,.15,-.07);ad(o1,gC,wd2,.02,.3,.02,.2,.15,0);
    ad(o1,gB,wd,.03,.3,.03,-.12,.45,0);ad(o1,gB,wd,.18,.025,.025,.0,.58,0);
    o1.add(wh);wh.position.set(.0,.62,.05);
    var ring=new T.Mesh(new T.TorusGeometry(.2,.012,5,16),wd);ring.userData.r68=1;wh.add(ring);
    for(var q=0;q<6;q++){var sp=ad(wh,gB,wd,.012,.4,.012,0,0,0);sp.rotation.z=q*PI/6;}
    ad(wh,gC,sm(0xc9a24a,.5,.6),.03,.08,.03,0,0,0).rotation.x=PI/2;
    ad(o1,gS,sm(0xf0e8d8,.95),.07,.04,.04,-.15,.35,.08);
    var sw=0;
    anims.push(function(t,dt){sw=Math.max(0,sw-dt);wh.rotation.z+=dt*(.3+(sw>0?5:0));});
    item('f68_spinwheel',-11.3,.5,-27.6,.5,['גלגל טוויה 🧶 עתיק. הצמר הלבן מחכה לחג שיחזור.','הגלגל סובב מהר. הצמר נפרם קצת, וזה בסדר.','"טוויה היא סבלנות," אמרה פעם סבתא. כנראה גם סבתא סבתא.'],function(){sw=2;snd(220,260,.1,'triangle');});
    F('spinwheel','f2_work');}catch(e){ERR('spinwheel',e);}
  /* חדר הילדים: קליידוסקופ על חצובה */
  try{var o2=gp(9.3,0,-20.2,0),kd=new T.Group();
    ad(o2,gC,sm(0x6a4a2a,.7),.012,.6,.012,0,.3,0).rotation.z=.25;ad(o2,gC,sm(0x6a4a2a,.7),.012,.6,.012,0,.3,0).rotation.z=-.25;ad(o2,gC,sm(0x6a4a2a,.7),.012,.6,.012,0,.3,0).rotation.x=.25;
    o2.add(kd);kd.position.set(0,.62,0);kd.rotation.z=PI/2;
    ad(kd,gC,sm(0x2a5a9a,.4,.3),.05,.34,.05,0,0,0);ad(kd,gC,sm(0xc9a24a,.4,.6),.055,.03,.055,0,.17,0);ad(kd,gC,sm(0xc9a24a,.4,.6),.055,.03,.055,0,-.17,0);
    var cg=[0xff4a4a,0x4aff6a,0x4a8aff,0xffe04a],cm=cg.map(function(c){return sm(c,.3,0,c);}),pcs=[];
    for(var q2=0;q2<6;q2++){var pc=ad(o2,gS,cm[q2%4],.012,.012,.012,0,.62,0);pcs.push(pc);}
    var kt=0;
    anims.push(function(t,dt){kt=Math.max(0,kt-dt);var sp=1+(kt>0?4:0);for(var i=0;i<6;i++){var a=t*.6*sp+i*1.05;pcs[i].position.set(-.19+Math.cos(a)*.01,.62+Math.sin(a)*.025,Math.sin(a*1.3)*.025);}});
    item('f68_kaleido',9.3,.6,-20.2,.45,['קליידוסקופ 🔭 על חצובה. בפנים מתערבבים צבעים בלי הפסקה.','סובבתם ונוצר דגם חדש. הוא לא יחזור לעולם.','"כמו כוכבים," אומרת ילדה שעברה כאן. היא צודקת.'],function(){kt=1.5;snd(700,900,.08,'sine');});
    F('kaleido','f2_nurs');}catch(e){ERR('kaleido',e);}
  /* חדר המוזיקה: קסילופון על מעמד */
  try{var o3=gp(10.1,0,-28.35,1.5708),xb=[],xs=[],wx=sm(0x6a3a1a,.7);
    ad(o3,gB,wx,.5,.03,.03,0,.28,.13);ad(o3,gB,wx,.5,.03,.03,0,.28,-.13);
    ad(o3,gB,wx,.03,.28,.03,-.22,.14,.13);ad(o3,gB,wx,.03,.28,.03,.22,.14,.13);ad(o3,gB,wx,.03,.28,.03,-.22,.14,-.13);ad(o3,gB,wx,.03,.28,.03,.22,.14,-.13);
    var xc=[0xe03a3a,0xe08a2a,0xe0d02a,0x3ac04a,0x3a8ae0,0x6a4ad0];
    for(var q3=0;q3<6;q3++){var br=ad(o3,gB,sm(xc[q3],.4),.04,.015,.2-q3*.02,-.22+q3*.088,.31,0);xb.push(br);xs.push(0);}
    var mal=ad(o3,gC,sm(0xd8c8a0,.6),.006,.2,.006,.28,.37,.15);mal.rotation.z=.9;
    anims.push(function(t,dt){for(var i=0;i<6;i++){xs[i]=Math.max(0,xs[i]-dt);xb[i].position.y=.31+(xs[i]>0?Math.sin(xs[i]*30)*.006:0);}});
    var xn=0;
    item('f68_xylophone',10.1,.35,-28.35,.5,['קסילופון 🎶 צבעוני. כל פס מנגן צליל אחר.','סולם עולה: דו רה מי פה סול לה. השכנים שמחים.','הפסים רועדים אחרי המכה. הצליל נשאר עוד רגע באוויר.'],function(){var i=xn%6;xn++;xs[i]=.4;snd(262*Math.pow(2,[0,2,4,5,7,9][i]/12),0,.25,'triangle');});
    F('xylophone','f2_music');}catch(e){ERR('xylophone',e);}
  /* חדר השינה: ספינה בבקבוק */
  try{var o4=gp(-9.6,0,-21.2,0),sh=new T.Group();
    ad(o4,gC,sm(0x5a3a1c,.7),.12,.3,.12,0,.15,0);ad(o4,gC,sm(0x4a2a12,.7),.15,.02,.15,0,.31,0);
    var bg=new T.MeshStandardMaterial({color:0xa8e0d0,roughness:.1,transparent:true,opacity:.5,depthWrite:false});
    ad(o4,gC,bg,.06,.2,.06,0,.42,0).rotation.z=PI/2;ad(o4,gC,bg,.015,.04,.015,.14,.42,0).rotation.z=PI/2;
    ad(o4,gC,sm(0xb8895a,.8),.012,.03,.012,.175,.42,0).rotation.z=PI/2;
    ad(o4,gB,sm(0x2a6a9a,.5),.18,.012,.045,0,.375,0);
    o4.add(sh);sh.position.set(0,.4,0);sh.scale.set(1.8,1.8,1.8);
    ad(sh,gB,sm(0x7a4a22,.7),.07,.02,.025,0,.01,0);ad(sh,gC,wx,.003,.06,.003,0,.05,0);ad(sh,gB,sm(0xf0e8d0,.9),.03,.04,.003,0,.06,0);
    var sk=0;
    anims.push(function(t,dt){sk=Math.max(0,sk-dt);sh.rotation.z=Math.sin(t*1.2)*(.06+(sk>0?.25:0));sh.position.y=.4+Math.sin(t*1.2+1)*.005;});
    item('f68_shipbottle',-9.6,.45,-21.2,.45,['ספינה בבקבוק ⛵. איך היא נכנסה? זו שאלה ותיקה.','הבקבוק התנדנד והספינה איתו. הים נשאר רגוע.','"שלוש תרנים ואפס נוסעים," אומר הקברניט הקטן.'],function(){sk=1.2;snd(300,400,.1,'sine');});
    F('shipbottle','f2_master');}catch(e){ERR('shipbottle',e);}
});
