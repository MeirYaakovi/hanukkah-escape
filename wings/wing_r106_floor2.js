addWing('r106_floor2',function(C){
  /* ריצה 106: קומה שנייה. שני משחקי חדר ושלושה חפצים (CASTLE.r106force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r106_'+k]=room;C.feats.push('r106:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r106=1;C.scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r106force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR106=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r106games=C.r106games||{};C.r106games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;trk.userData.noCull=true;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});





  /* ===== משחקים ===== */
  /* המרפסת: קרן הפנס, סיבוב מראות עד שהקרן יוצאת בשורת היעד */
  variant('f2_balc','beam',function(box,g){
    head(box,'🔦 קרן הפנס','הפנס משמאל שולח קרן ימינה. לחיצה על משבצת מחליפה את כיוון המראה שבה (╱ או ╲). כוונו את הקרן כך שתצא בשורה המסומנת ב-🎯.');
    var N=5,mir={},i,lr,tr,keys=[],btns=[],info;
    function trace(m){var x=0,y=lr,dx=1,dy=0,path=[],hits=0,n=0,hk=[];
      while(x>=0&&x<N&&y>=0&&y<N&&n++<60){path.push(y*N+x);var v=m[y*N+x];if(v){hits++;hk.push(y*N+x);var t=v==='/'?[-dy,-dx]:[dy,dx];dx=t[0];dy=t[1];}x+=dx;y+=dy;}
      return {path:path,hits:hits,hk:hk,exit:(x>=N&&dx===1)?y:-1};}
    var sol,tries=0;
    do{mir={};keys=[];while(keys.length<4){var q=ri(0,N*N-1);if(q%N===0)continue;if(keys.indexOf(q)<0)keys.push(q);}
      lr=ri(0,N-1);keys.forEach(function(k){mir[k]=Math.random()<.5?'/':'\\';});
      var r=trace(mir);sol=r;tr=r.exit;tries++;}
    while((tr<0||tr===lr||r.hits<3)&&tries<400);
    if(tr<0||tr===lr||sol.hits<3){mir={};keys=[8,12,13,17];mir[8]='/';mir[12]='\\';mir[13]='/';mir[17]='\\';lr=0;var rr=trace(mir);tr=rr.exit<0?4:rr.exit;if(rr.exit<0){mir[13]='\\';rr=trace(mir);tr=rr.exit;}}
    var solM={};keys.forEach(function(k){solM[k]=mir[k];});
    var pk=trace(mir).hk,sc=0;do{pk.forEach(function(k){if(Math.random()<.6)mir[k]=mir[k]==='/'?'\\':'/';});sc++;}while(trace(mir).exit===tr&&sc<40);if(trace(mir).exit===tr)pk.forEach(function(k){mir[k]=mir[k]==='/'?'\\':'/';});
    info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var wrap=el('div','display:flex;align-items:center;justify-content:center;gap:4px;direction:ltr;margin:8px 0;max-width:100%;box-sizing:border-box;min-width:0',null,box);
    el('div','font-size:22px;flex:0 0 auto','🔦',wrap);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;flex:1 1 0;min-width:0;max-width:250px',null,wrap);
    for(i=0;i<N*N;i++)(function(q){var b=el('button',BTN+'width:100%;min-width:0;min-height:0;height:44px;padding:0;box-sizing:border-box;font-size:24px;border-radius:6px',null,grid);btns[q]=b;
      b.onclick=function(){if(g.dead||!mir[q])return;mir[q]=mir[q]==='/'?'\\':'/';snd(500+q*20,0,.05,'triangle');draw();};})(i);
    var col=el('div','display:grid;grid-template-rows:repeat(5,44px);gap:3px;font-size:20px;align-items:center;flex:0 0 auto;width:26px;overflow:hidden',null,wrap);
    for(i=0;i<N;i++)el('div','text-align:center;line-height:44px;height:44px',i===tr?'🎯':'',col);
    function draw(){var r=trace(mir),on={};r.path.forEach(function(p){on[p]=1;});
      for(var j=0;j<N*N;j++){var b=btns[j];b.textContent=mir[j]?(mir[j]==='/'?'╱':'╲'):'';b.style.background=mir[j]?(on[j]?'rgba(255,220,90,.7)':'rgba(150,170,200,.35)'):(on[j]?'rgba(255,230,120,.45)':'rgba(20,30,50,.7)');b.style.color=mir[j]?'#fff':'#999';b.style.cursor=mir[j]?'pointer':'default';}
      if(r.exit===tr&&!g.dead){C.sfx('ok');info.textContent='הקרן פגעה ביעד!';g.later(function(){g.win('קרן הפנס הגיעה ליעד.');},450);}
      else info.textContent=r.exit>=0?'הקרן יוצאת בשורה '+(r.exit+1)+'. היעד בשורה '+(tr+1)+'.':'הקרן אינה יוצאת מצד ימין.';}
    draw();
    g.solve=function(){keys.forEach(function(k){mir[k]=solM[k];});draw();};
  });
  /* חדר המשחקים: ארבע בשורה מול הדודה */
  variant('f2_games','four',function(box,g){
    head(box,'🔴 ארבע בשורה','לחצו על עמודה כדי להפיל לתוכה דיסק צהוב 🟡. סדרו ארבעה ברצף (שורה, טור או אלכסון) לפני הדודה האדומה 🔴. אם הלוח מתמלא, מתחילים מחדש.');
    var R=6,Cn=7,bd,cells=[],info,over=false,i,j;
    function reset(){bd=[];for(var a=0;a<R*Cn;a++)bd.push(0);}
    function top(c,b){for(var r=R-1;r>=0;r--)if(!b[r*Cn+c])return r;return -1;}
    function four(b,p){var D=[[1,0],[0,1],[1,1],[1,-1]];for(var r=0;r<R;r++)for(var c=0;c<Cn;c++)for(var d=0;d<4;d++){var k;for(k=0;k<4;k++){var rr=r+D[d][1]*k,cc=c+D[d][0]*k;if(rr<0||rr>=R||cc<0||cc>=Cn||b[rr*Cn+cc]!==p)break;}if(k===4)return true;}return false;}
    function wins(c,p){var r=top(c,bd);if(r<0)return false;bd[r*Cn+c]=p;var w=four(bd,p);bd[r*Cn+c]=0;return w;}
    function ai(){var c,ord=[3,2,4,1,5,0,6],ok=[];
      for(c=0;c<Cn;c++)if(top(c,bd)>=0&&wins(c,2))return c;
      for(c=0;c<Cn;c++)if(top(c,bd)>=0&&wins(c,1))return c;
      for(i=0;i<Cn;i++){c=ord[i];var r=top(c,bd);if(r<0)continue;bd[r*Cn+c]=2;var bad=false;if(r>0){bd[(r-1)*Cn+c]=1;bad=four(bd,1);bd[(r-1)*Cn+c]=0;}bd[r*Cn+c]=0;if(!bad)ok.push(c);}
      if(!ok.length)for(c=0;c<Cn;c++)if(top(c,bd)>=0)ok.push(c);
      return Math.random()<.75?ok[0]:ok[ri(0,ok.length-1)];}
    function full(){return bd.every(function(v){return v;});}
    info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','התור שלכם.',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;margin:8px auto;direction:ltr;background:#1c3a7a;padding:5px;border-radius:10px;width:100%;max-width:330px;box-sizing:border-box',null,box);
    for(j=0;j<Cn;j++){(function(c){var colb=el('div','display:flex;flex-direction:column;gap:3px;cursor:pointer;touch-action:manipulation;min-width:0',null,grid);
      for(var r=0;r<R;r++){cells[r*Cn+c]=el('div','width:100%;aspect-ratio:1/1;box-sizing:border-box;border-radius:50%;background:#0d1a38;display:flex;align-items:center;justify-content:center;font-size:min(26px,5.6vw);overflow:hidden',null,colb);}
      colb.onclick=function(){play(c);};})(j);}
    function draw(){for(var k=0;k<R*Cn;k++)cells[k].textContent=bd[k]===1?'🟡':bd[k]===2?'🔴':'';}
    function play(c){if(g.dead||over)return;var r=top(c,bd);if(r<0)return;bd[r*Cn+c]=1;snd(500+c*40,0,.06,'triangle');draw();
      if(four(bd,1)){over=true;C.sfx('ok');info.textContent='ארבע בשורה! ניצחתם את הדודה.';g.later(function(){g.win('ניצחתם בארבע בשורה.');},500);return;}
      if(full()){again('הלוח התמלא. מתחילים מחדש.');return;}
      over=true;info.textContent='הדודה חושבת...';
      g.later(function(){var cc=ai(),rr=top(cc,bd);bd[rr*Cn+cc]=2;snd(300+cc*30,0,.06,'sine');draw();over=false;
        if(four(bd,2)){over=true;C.sfx('bad');again('הדודה ניצחה. מנסים שוב.');}
        else if(full())again('הלוח התמלא. מתחילים מחדש.');else info.textContent='התור שלכם.';},500);}
    function again(msg){over=true;info.textContent=msg;g.later(function(){reset();draw();over=false;info.textContent='התור שלכם.';},1400);}
    reset();draw();
    g.solve=function(){over=true;reset();for(var k=0;k<4;k++)bd[(R-1)*Cn+k]=1;draw();C.sfx('ok');info.textContent='ארבע בשורה! ניצחתם את הדודה.';g.later(function(){g.win('ניצחתם בארבע בשורה.');},300);};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),brass=sm(0xc9a24a,.3,.8),dkw=sm(0x3a2412,.6),ink=sm(0x0a0a18,.2);
  /* ספריית העיון: כן כתיבה עם קסת דיו וקולמוס כותב */
  try{var qd=gp(10.3,0,-24.45,-PI/2),qp,qtr,qph=0,qb=0,qpg=sm(0xf2ead2,.9);
    ad(qd,gB,wood,.08,.7,.08,-.32,.35,-.24);ad(qd,gB,wood,.08,.7,.08,.32,.35,-.24);ad(qd,gB,wood,.08,.55,.08,-.32,.275,.26);ad(qd,gB,wood,.08,.55,.08,.32,.275,.26);
    qd.scale.setScalar(.8);var sl=ad(qd,gB,dkw,.8,.04,.64,0,.72,0);sl.rotation.x=.12;
    var pg=ad(qd,gB,qpg,.5,.006,.4,0,.748,0);pg.rotation.x=.12;
    ad(qd,gC,sm(0x1a2a4a,.2,.1),.035,.05,.035,.3,.775,-.18);ad(qd,gC,ink,.026,.004,.026,.3,.802,-.18);
    qtr=ad(qd,gB,ink,.003,.002,.014,-.18,.753,.0);qtr.scale.set(.003,.002,.001);
    qp=new T.Group();qd.add(qp);var fe=sm(0xf4f4ee,.7);
    ad(qp,gC,brass,.004,.05,.004,0,0,0).rotation.z=0;ad(qp,gB,fe,.02,.2,.003,.0,.15,0).rotation.z=.35;ad(qp,gK,ink,.004,.02,.004,0,-.03,0).rotation.x=PI;
    anims.push(function(t){if(!near(10.3,-24.45,5))return;qb=Math.max(0,qb-.012);var sp=1+qb*3;var u=(t*.35*sp)%1;
      var x=-.2+u*.3,z=-.12+Math.sin(u*PI*6)*.015+Math.floor((t*.35*sp)%3)*.06;
      qp.position.set(x,.775+Math.abs(Math.sin(t*14*sp))*.006,z);qp.rotation.z=-.2;
      qtr.scale.set(.003+u*.3,.002,.012);qtr.position.set(-.2+u*.15,.753,z);});
    item('f106_quill',10.3,.62,-24.45,.4,['כן כתיבה 🪶 עם קולמוס. השורה על הדף מתארכת בלי הפסקה, אבל מילים עוד אין.','הוא טובל בדיו ונאנח. לכתוב בקולמוס זה עניין של סבלנות.','על הכן נשארה כתם דיו קטן. אף אחד לא מודה.'],function(){qb=1;snd(900,700,.04,'triangle');});
    F('quill','f2_lib');}catch(e){}
  /* גלריית האבות: כן ציור עם מכחול מצייר, לחיצה מחליפה תמונה */
  try{var ez=gp(-1.3,0,-29.0,PI/2),ebr,ep=0,epm=[],ecv,ed=0,ec=0;
    ad(ez,gB,wood,.05,1.75,.05,-.4,.875,0);ad(ez,gB,wood,.05,1.75,.05,.4,.875,0);ad(ez,gB,wood,.04,1.4,.04,0,.7,-.4).rotation.x=-.3;
    ad(ez,gB,wood,.85,.04,.06,0,.6,.06);
    var scn=[function(c,w,h){c.fillStyle='#223a66';c.fillRect(0,0,w,h);c.fillStyle='#ffd25a';c.beginPath();c.arc(w*.7,h*.28,22,0,7);c.fill();c.fillStyle='#2a5a30';c.fillRect(0,h*.7,w,h*.3);},
      function(c,w,h){c.fillStyle='#e8d8b0';c.fillRect(0,0,w,h);c.fillStyle='#c9a24a';c.fillRect(w*.47,h*.3,w*.06,h*.5);for(var q=-3;q<=3;q++){c.fillRect(w*.5+q*14-3,h*.38+Math.abs(q)*3,6,h*.4-Math.abs(q)*3);c.fillStyle='#ff9a20';c.beginPath();c.arc(w*.5+q*14,h*.33+Math.abs(q)*3,5,0,7);c.fill();c.fillStyle='#c9a24a';}c.fillRect(w*.25,h*.8,w*.5,8);},
      function(c,w,h){c.fillStyle='#7a2a3a';c.fillRect(0,0,w,h);c.fillStyle='#f4d46a';for(var q=0;q<7;q++){c.beginPath();c.arc(20+q*28,30+((q*37)%60),6,0,7);c.fill();}c.fillStyle='#f0f0f0';c.beginPath();c.arc(w/2,h*.65,34,0,7);c.fill();}];
    scn.forEach(function(f){epm.push(new T.MeshStandardMaterial({map:C.canvasTex(192,128,f),roughness:.9}));});
    ecv=ad(ez,gB,epm[0],.72,.5,.02,0,1.2,.045);ecv.material=epm[0];
    var emu=[ecv.material];
    ebr=new T.Group();ez.add(ebr);ad(ebr,gC,wood,.008,.18,.008,0,.09,0);ad(ebr,gS,sm(0xd03030,.6),.015,.022,.015,0,0,0);ebr.position.set(0,1.2,.11);
    ebr.rotation.x=-.5;
    anims.push(function(t){if(!near(-1.3,-29.0,6))return;ed=Math.max(0,ed-.012);var sp=1+ed*3;ebr.position.x=Math.sin(t*1.3*sp)*.25;ebr.position.y=1.2+Math.sin(t*2.1*sp)*.12;ebr.rotation.z=Math.sin(t*1.3*sp)*.3;});
    item('f106_easel',-1.3,1.2,-29.0,.55,['כן ציור 🎨 של אחד האבות. המכחול נע מצד לצד, והציור כבר גמור כבר מאה שנה.','התמונה התחלפה. האמן מעולם לא הסכים על נושא.','הוא מצייר, מתחרט, ומצייר מחדש. זה לא רק אצל אמנים.'],function(){ec=(ec+1)%3;ecv.material=epm[ec];ed=1;snd(660,880,.06,'sine');});
    F('easel','f2_hall');}catch(e){}
  /* חדר הילדים: תיבת צעצועים, מכסה נפתח ודובון קופץ */
  try{var tc=gp(11.3,0,-20.1,-PI/2),tl,tb,to=0,tt=0,tcol=sm(0x2a6ab0,.6),trim=sm(0xe8c040,.5,.4);
    ad(tc,gB,tcol,.7,.42,.42,0,.21,0);ad(tc,gB,trim,.72,.04,.44,0,.02,0);ad(tc,gB,trim,.04,.42,.44,-.35,.21,0);ad(tc,gB,trim,.04,.42,.44,.35,.21,0);
    tb=new T.Group();tc.add(tb);tb.position.set(0,.2,0);var br=sm(0xa8703a,.9);
    ad(tb,gS,br,.1,.1,.1,0,0,0);ad(tb,gS,br,.07,.07,.07,0,.13,0);ad(tb,gS,br,.025,.025,.025,-.05,.19,0);ad(tb,gS,br,.025,.025,.025,.05,.19,0);ad(tb,gS,sm(0x111111,.5),.01,.01,.01,-.025,.14,.06);ad(tb,gS,sm(0x111111,.5),.01,.01,.01,.025,.14,.06);ad(tb,gS,sm(0x2a2a2a,.5),.012,.01,.01,0,.12,.068);
    tl=new T.Group();tc.add(tl);tl.position.set(0,.42,-.21);ad(tl,gB,tcol,.7,.04,.44,0,.02,.21);ad(tl,gB,trim,.72,.02,.04,0,.04,.42);
    tb.visible=false;
    anims.push(function(t){if(!near(11.3,-20.1,5))return;if(tt>0){tt=Math.max(0,tt-.016);var p=1-tt;
        to=p<.15?p/.15:p>.75?Math.max(0,(1-p)/.25):1;
        tl.rotation.x=-to*1.9;tb.visible=to>.05;var jump=p>.15&&p<.75?Math.abs(Math.sin((p-.15)*PI*3))*.16:0;tb.position.y=.2+to*.1+jump;tb.scale.setScalar(.2+.8*to);tb.rotation.z=Math.sin(p*30)*.15;}
      else{to=0;tl.rotation.x=0;tb.visible=false;}});
    item('f106_toychest',11.3,.45,-20.1,.45,['תיבת צעצועים 🧸 סגורה בחוזקה. משהו בפנים זז.','פתאום דובון קפץ ממנה ואמר בלי מילים: "הפתעה!". ואז חזר פנימה.','התיבה סגורה שוב. הדובון עושה כאילו לא קרה כלום.'],function(){if(tt===0)tt=1;snd(400,800,.06,'triangle');setTimeout(function(){snd(1000,1200,.05,'sine');},350);});
    F('toychest','f2_nurs');}catch(e){}
});
