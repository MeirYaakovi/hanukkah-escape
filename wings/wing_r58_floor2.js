addWing('r58_floor2',function(C){
  /* ריצה 58: קומה שנייה. שני משחקים (אמבטיה, מרפסת) וחמישה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r58_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r58_'+k]=room;C.feats=C.feats||[];C.feats.push('r58:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r58=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r58force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR58=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r58games=C.r58games||{})[id]=nf;F('game_'+slug,id);}
  /* שער מצלמה: מונפש רק כשהשחקן בקומה השנייה */
  var on2=false,anims=[],lastT=0;
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){on2=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;};
  C.winAnim.push(function(t){var dt=Math.min(.1,Math.max(0,t-lastT));lastT=t;if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t,dt);});

  /* ===== משחקים ===== */
  /* האמבטיה: חיבור צינורות 3x3 */
  try{variant('f2_bath','pipes',function(box,g){
    head(box,'🔧 צינורות האמבטיה','לחצו על משבצת כדי לסובב את הצינור שבה. חברו את המים מהכניסה בשמאל למעלה אל הניקוז בימין למטה.');
    var N=3,CS=68;
    /* צלעות: 0 צפון, 1 מזרח, 2 דרום, 3 מערב */
    var mv=['R','R','D','D'].sort(function(){return Math.random()-.5;});
    var cells=[],i;for(i=0;i<9;i++)cells.push({t:Math.random()<.5?0:1,r:Math.floor(Math.random()*4)});
    var x=0,y=0,inS=3,sol={};
    function base(c){return c.t===0?[0,2]:[0,1];}
    function opens(c){var b=base(c);return [(b[0]+c.r)%4,(b[1]+c.r)%4];}
    for(i=0;i<5;i++){var outS=i===4?1:(mv[i]==='R'?1:2),c=cells[y*N+x];
      c.t=(outS===(inS+2)%4)?0:1;
      for(var r=0;r<4;r++){var b=base(c),a=[(b[0]+r)%4,(b[1]+r)%4];if(a.indexOf(inS)>=0&&a.indexOf(outS)>=0){sol[y*N+x]=r;break;}}
      if(i<4){if(mv[i]==='R')x++;else y++;inS=(outS+2)%4;}}
    function trace(){var cx=0,cy=0,ins=3,seen=[];for(var k=0;k<12;k++){var c=cells[cy*N+cx],o=opens(c),ix=o.indexOf(ins);if(ix<0)return {ok:false,seen:seen};seen.push(cy*N+cx);var out=o[1-ix];
        if(cx===2&&cy===2&&out===1)return {ok:true,seen:seen};
        var nx=cx+(out===1?1:out===3?-1:0),ny=cy+(out===2?1:out===0?-1:0);if(nx<0||ny<0||nx>2||ny>2)return {ok:false,seen:seen};cx=nx;cy=ny;ins=(out+2)%4;}return {ok:false,seen:seen};}
    var guard=0;do{cells.forEach(function(c){c.r=Math.floor(Math.random()*4);});guard++;}while(trace().ok&&guard<50);
    var wrap=el('div','position:relative;width:'+(N*CS+8*(N-1)+56)+'px;margin:6px auto;direction:ltr',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat('+N+','+CS+'px);gap:8px;margin:0 28px',null,wrap);
    var inl=el('div','position:absolute;left:0;top:'+(CS/2-8)+'px;width:30px;height:16px;background:#4aa8e8;border-radius:4px 0 0 4px',null,wrap);
    var outl=el('div','position:absolute;right:0;top:'+(2*(CS+8)+CS/2-8)+'px;width:30px;height:16px;background:#4aa8e8;border-radius:0 4px 4px 0;opacity:.35',null,wrap);
    var NS='http://www.w3.org/2000/svg',pt=[[50,0],[100,50],[50,100],[0,50]],btns=[],paths=[];
    for(i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:'+CS+'px;height:'+CS+'px;padding:0;background:rgba(20,40,60,.7)',null,grid),sv=document.createElementNS(NS,'svg');
      sv.setAttribute('viewBox','0 0 100 100');sv.style.cssText='width:100%;height:100%;pointer-events:none';var p=document.createElementNS(NS,'path');p.setAttribute('fill','none');p.setAttribute('stroke-width','18');p.setAttribute('stroke-linejoin','round');sv.appendChild(p);b.appendChild(sv);btns.push(b);paths.push(p);
      b.onclick=function(){if(g.dead)return;cells[i].r=(cells[i].r+1)%4;snd(300+cells[i].r*50,0,.05);paint(true);};})(i);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;direction:rtl',null,box);
    function paint(chk){var tr=trace();for(var k=0;k<9;k++){var o=opens(cells[k]),a=pt[o[0]],b=pt[o[1]];paths[k].setAttribute('d','M'+a[0]+' '+a[1]+' L50 50 L'+b[0]+' '+b[1]);paths[k].setAttribute('stroke',tr.seen.indexOf(k)>=0?'#4aa8e8':'#8a9099');}
      outl.style.opacity=tr.ok?1:.35;info.textContent=tr.ok?'המים זורמים!':'המים עוצרים אחרי '+tr.seen.length+' צינורות';
      if(chk&&tr.ok){C.sfx('ok');g.fin(function(){g.win('הצינורות מחוברים והמים זורמים. הארגז נפתח.');},500);}}
    paint(false);
    g.solve=function(){g.fast=true;for(var k in sol)cells[k].r=sol[k];paint(true);};
  });}catch(e){ERR('pipes',e);}
  /* המרפסת: ארבעה פנסים בלי סינוור */
  try{variant('f2_balc','lanterns4',function(box,g){
    head(box,'🏮 ארבעה פנסים','הציבו ארבעה פנסים על רצפת המרפסת, אחד בכל שורה. אסור ששני פנסים יהיו באותה עמודה או על אותו אלכסון, כי האור שלהם מסנוור. פנס אחד כבר נעול במקומו.');
    var sols=[[1,3,0,2],[2,0,3,1]],sol=sols[Math.floor(Math.random()*2)],lock=Math.floor(Math.random()*4);
    var pl=[-1,-1,-1,-1];pl[lock]=sol[lock];
    var grid=el('div','display:grid;grid-template-columns:repeat(4,68px);gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box),bs=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    function bad(r){if(pl[r]<0)return false;for(var k=0;k<4;k++){if(k!==r&&pl[k]>=0&&(pl[k]===pl[r]||Math.abs(pl[k]-pl[r])===Math.abs(k-r)))return true;}return false;}
    function paint(chk){var n=0,anyBad=false;for(var r=0;r<4;r++)for(var c=0;c<4;c++){var b=bs[r*4+c],has=pl[r]===c;b.textContent=has?(r===lock?'🔒':'🏮'):'';
        var bd=has&&bad(r);if(bd)anyBad=true;b.style.background=bd?'rgba(220,60,40,.55)':has?'rgba(240,190,60,.35)':((r+c)%2?'rgba(255,255,255,.07)':'rgba(255,255,255,.15)');}
      for(r=0;r<4;r++)if(pl[r]>=0)n++;
      info.textContent=anyBad?'יש פנסים שמסנוורים זה את זה.':'פנסים: '+n+' מתוך 4';
      if(chk&&n===4&&!anyBad){C.sfx('ok');g.fin(function(){g.win('הפנסים מסודרים בלי סינוור. הארגז נפתח.');},500);}}
    for(var r0=0;r0<4;r0++)for(var c0=0;c0<4;c0++)(function(r,c){var b=el('button',BTN+'width:68px;height:68px;font-size:28px',null,grid);bs.push(b);
      b.onclick=function(){if(g.dead||r===lock)return;if(pl[r]===c){pl[r]=-1;snd(260,0,.05);}else{pl[r]=c;snd(380+c*60,0,.06);}paint(true);};})(r0,c0);
    paint(false);
    g.solve=function(){g.fast=true;pl=sol.slice();paint(true);};
  });}catch(e){ERR('lanterns4',e);}

  /* ===== חפצים ===== */

  /* המרפסת: סביבון רוח (פינווילר) על מוט */
  try{var o1=gp(-10.3,0,-31.55,PI/2),pw=new T.Group(),pwv=1,blades=[];
    ad(o1,gC,sm(0x6b4a2a,.8),.018,1.1,.018,0,.55,0);ad(o1,gC,sm(0x6b4a2a,.8),.07,.04,.07,0,.02,0);
    o1.add(pw);pw.position.set(0,1.15,.03);ad(pw,gS,sm(0xe8c040,.4,.5),.03,.03,.03,0,0,0);
    [0xd8433a,0x2a6ab8,0xf2c41d,0x2f8a4a].forEach(function(c,i){var b=new T.Group();b.rotation.z=i*PI/2;pw.add(b);ad(b,gB,sm(c,.6),.14,.14,.006,.08,.08,0);blades.push(b);});
    anims.push(function(t,dt){pwv=Math.max(1,pwv-dt*2);pw.rotation.z-=dt*pwv*(1.6+Math.sin(t*.7)*.8);});
    item('f58_pinwheel',-10.3,1.1,-31.55,.5,['סביבון רוח 🎡 מסתובב לאט במרפסת. הרוח קרה הלילה.','הסתובב מהר! הרוח התחזקה.','ארבעה צבעים, ורוח אחת.'],function(){pwv=7;snd(500,650,.1,'triangle');});
    F('pinwheel','f2_balc');}catch(e){ERR('pinwheel',e);}
  /* חדר השינה: כדור קריסטל מהבהב על כן */
  try{var o2=gp(-4.5,0,-20.7,0),crm=sm(0x9fd0ff,.1,0,0x335577);var ball=new T.Mesh(gS,crm),orb=new T.Group();
    ad(o2,gC,sm(0x5a3a1a,.7),.14,.6,.14,0,.3,0);ad(o2,gC,sm(0x7a5a2a,.7),.2,.05,.2,0,.03,0);ad(o2,gC,sm(0xc9a24a,.4,.6),.15,.04,.15,0,.62,0);
    ball.scale.set(.15,.15,.15);ball.position.set(0,.8,0);o2.add(ball);crm.transparent=true;crm.opacity=.75;
    o2.add(orb);orb.position.set(0,.8,0);var sp=sm(0xfff2a0,.3,0,0xffe070);
    for(var s=0;s<3;s++)ad(orb,gS,sp,.018,.018,.018,Math.cos(s*2.09)*.07,Math.sin(s*2.09)*.04,Math.sin(s*2.09)*.07);
    var cry=0;
    anims.push(function(t,dt){cry=Math.max(0,cry-dt);orb.rotation.y=t*(1.2+cry*4);orb.rotation.z=Math.sin(t*.9)*.4;var e=.35+.25*Math.sin(t*2)+cry*.4;crm.emissive.setRGB(.2*e*2,.33*e*2,.5*e*2);});
    item('f58_crystal',-4.5,.8,-20.7,.45,['כדור קריסטל 🔮 עם כוכבים שחגים בתוכו. הוא רואה נרות בעתיד.','הכוכבים האיצו. הוא מרגיש משהו.','"ימים טובים בפניך," אומר הכדור.'],function(){cry=2.5;snd(660,880,.15,'sine');});
    F('crystal','f2_master');}catch(e){ERR('crystal',e);}
  /* חדר האמבטיה: חבל כביסה עם גרביים מתנדנדות */
  try{var o3=gp(-9.6,0,-25.3,0),socks=[];
    ad(o3,gC,sm(0x8a8a8a,.4,.6),.015,.1,.015,-1.2,2.15,0);ad(o3,gC,sm(0x8a8a8a,.4,.6),.015,.1,.015,1.2,2.15,0);
    ad(o3,gB,sm(0xdddddd,.9),2.4,.008,.008,0,2.15,0);
    [[-.7,0xd8433a],[-.1,0x2a6ab8],[.5,0xf2c41d],[.95,0x2f8a4a]].forEach(function(d,i){var pv=new T.Group();pv.position.set(d[0],2.14,0);o3.add(pv);
      ad(pv,gB,sm(d[1],.9),.07,.2,.03,0,-.1,0);ad(pv,gB,sm(d[1],.9),.12,.07,.03,.025,-.2,0);ad(pv,gB,sm(0xf5f5f5,.9),.07,.03,.032,0,-.015,0);socks.push(pv);});
    var swy=0;
    anims.push(function(t,dt){swy=Math.max(0,swy-dt*.6);for(var i=0;i<socks.length;i++)socks[i].rotation.z=Math.sin(t*(1.4+i*.2)+i)*(.1+swy*.25);});
    item('f58_socks',-9.6,1.95,-25.3,.7,['חבל כביסה 🧦 עם ארבע גרביים צבעוניות. תמיד חסרה אחת.','הגרביים מתנדנדות. הכול כמעט יבש.','גרב אחת בלי זוג: חוק הטבע.'],function(){swy=3;snd(320,260,.1,'sine');});
    F('socks','f2_bath');}catch(e){ERR('socks',e);}
  /* חדר הילדים: צב צעצוע הולך במעגל */
  try{var o4=gp(10.4,0,-19.9,0),tt=new T.Group(),legs=[],hd;
    o4.add(tt);var tg=sm(0x4a8a3a,.7),ts=sm(0x7a5a2a,.7);
    ad(tt,gS,ts,.16,.09,.2,0,.12,0);ad(tt,gS,tg,.17,.03,.21,0,.06,0);
    hd=new T.Group();hd.position.set(0,.1,-.2);tt.add(hd);ad(hd,gS,tg,.05,.05,.06,0,0,-.02);ad(hd,gS,sm(0x111111,.4),.008,.008,.008,.025,.012,-.07);ad(hd,gS,sm(0x111111,.4),.008,.008,.008,-.025,.012,-.07);
    [[.11,-.12],[-.11,-.12],[.11,.12],[-.11,.12]].forEach(function(p){var lg=new T.Group();lg.position.set(p[0],.05,p[1]);tt.add(lg);ad(lg,gS,tg,.035,.04,.05,0,0,0);legs.push(lg);});
    var tsp=1;
    anims.push(function(t,dt){tsp=Math.max(1,tsp-dt);var a=t*.35*tsp;tt.position.set(Math.cos(a)*.35,0,Math.sin(a)*.35);tt.rotation.y=-a;hd.position.z=-.2-Math.sin(t*2)*.015;
      for(var i=0;i<4;i++)legs[i].rotation.x=Math.sin(t*5*tsp+(i%2?PI:0)+(i>1?PI:0))*.5;});
    item('f58_turtle',10.4,.15,-19.9,.5,['צב צעצוע 🐢 הולך במעגל איטי על השטיח.','הוא מזדרז! עד כמה שצב יכול.','לאט ובטוח, כמו חג של שמונה ימים.'],function(){tsp=4;snd(220,260,.1,'square');});
    F('turtle','f2_nurs');}catch(e){ERR('turtle',e);}
  /* הסדנה: תוכי על מוט */
  try{var o5=gp(-9.1,0,-29.0,PI/2),par=new T.Group(),phd=new T.Group(),pk=0;
    ad(o5,gC,sm(0x5a3a1a,.7),.02,.9,.02,0,.45,0);ad(o5,gC,sm(0x5a3a1a,.7),.14,.03,.14,0,.015,0);ad(o5,gB,sm(0x7a5a2a,.7),.3,.02,.02,0,.92,0);
    o5.add(par);par.position.set(0,1.1,0);
    ad(par,gS,sm(0x2f9a4a,.6),.08,.14,.07,0,0,0);ad(par,gS,sm(0xd8433a,.6),.04,.1,.03,0,.02,.04);ad(par,gB,sm(0x2a6ab8,.6),.04,.2,.012,0,-.17,-.06).rotation.x=.25;
    par.add(phd);phd.position.set(0,.15,.01);ad(phd,gS,sm(0xf2c41d,.6),.06,.06,.06,0,.03,0);ad(phd,gS,sm(0x222222,.5),.012,.012,.012,.04,.05,.04);ad(phd,gS,sm(0x222222,.5),.012,.012,.012,-.04,.05,.04);ad(phd,gS,sm(0x333333,.4),.02,.025,.02,0,.02,.06);
    anims.push(function(t,dt){pk=Math.max(0,pk-dt);phd.rotation.y=Math.sin(t*.8)*.5;phd.rotation.x=Math.sin(t*1.7)*.1+(pk>0?Math.sin(t*20)*.2:0);par.rotation.z=Math.sin(t*.5)*.05;});
    item('f58_parrot',-9.1,1.1,-29.0,.5,['תוכי 🦜 על מוט, מסובב את הראש ובוחן את המחטים.','"חג שמח!" הוא צועק, ואחר כך שותק.','הוא חוזר אחריכם. נסו לא להגיד דברים מביכים.'],function(){pk=1.2;snd(900,1100,.08,'square');});
    F('parrot','f2_work');}catch(e){ERR('parrot',e);}
});
