addWing('r72_floor2',function(C){
  /* ריצה 72: קומה שנייה. שני משחקים (קוביות על המדף בחדר הילדים, החלפת הפרשים בחדר המשחקים) וארבעה חפצים (אשנב ירח, כבשת גלגלים, מחמם גחלים, שולחן פינג פונג). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r72_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r72_'+k]=room;C.feats=C.feats||[];C.feats.push('r72:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r72=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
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
      if(old&&!C.r72force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR72=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r72games=C.r72games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

  var PX1=-7.6,PZ1=-26.03,PX2=7.7,PZ2=-16.55,PR2=0,PX3=-6.3,PZ3=-30.55,PX4=5.0,PZ4=-23.2;
  /* ===== משחקים ===== */
  /* חדר הילדים: קוביות על המדף (קקוראסו 4x4). משקל תא = מספר העמודה בשורה, ומספר השורה בעמודה */
  try{variant('f2_nurs','shelfblocks',function(box,g){
    head(box,'🧱 קוביות על המדף','שמים קוביות על מדף של ארבע שורות וארבע עמודות. בשורה, כל קובייה שווה למספר העמודה שלה (1 עד 4 משמאל). בעמודה, כל קובייה שווה למספר השורה שלה (1 עד 4 מלמעלה). הסכום בסוף כל שורה ומתחת לכל עמודה חייב להתאים בדיוק.');
    var N=4,pl=[],R=[],Cc=[],sols=[];
    function sums(m){var r=[0,0,0,0],c=[0,0,0,0];for(var i=0;i<16;i++)if(m>>i&1){var rr=(i/4)|0,cc=i%4;r[rr]+=cc+1;c[cc]+=rr+1;}return [r,c];}
    function gen(){var best=null;for(var tr=0;tr<60;tr++){var m=1+Math.floor(Math.random()*65534),s=sums(m),cnt=0,first=-1;
        for(var k=0;k<65536;k++){var t=sums(k);if(t[0].join()===s[0].join()&&t[1].join()===s[1].join()){cnt++;if(first<0)first=k;if(cnt>1)break;}}
        if(cnt===1&&s[0].every(function(v){return v>0;})&&s[1].every(function(v){return v>0;})){best=[m,s];break;}if(!best)best=[m,s];}
      var m0=best[0];R=best[1][0];Cc=best[1][1];sols=[];for(var i=0;i<16;i++)sols[i]=!!(m0>>i&1);}
    gen();for(var q=0;q<16;q++)pl[q]=false;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:4px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,52px) 44px;gap:5px;justify-content:center;margin:8px auto;direction:ltr',null,box),bs=[],rl=[],cl=[];
    for(var r=0;r<5;r++)for(var c=0;c<5;c++){(function(r,c){
      if(r<4&&c<4){var i=r*4+c,b=el('button',BTN+'width:52px;height:52px;font-size:24px;background:#5a4630',null,grid);bs[i]=b;
        b.onclick=function(){if(g.dead)return;pl[i]=!pl[i];snd(pl[i]?520:400,0,.05,'triangle');paint();};}
      else if(c===4&&r<4){rl[r]=el('div','width:44px;height:52px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold;color:#ffe9b0',null,grid);}
      else if(r===4&&c<4){cl[c]=el('div','width:52px;height:34px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold;color:#ffe9b0',null,grid);}
      else el('div','',null,grid);})(r,c);}
    function paint(){var s=sums(pl.reduce(function(a,v,i){return a|(v?1<<i:0);},0));
      for(var i=0;i<16;i++){bs[i].textContent=pl[i]?'🧱':'';bs[i].style.background=pl[i]?'#a2562c':'#5a4630';}
      var ok=true;for(var k=0;k<4;k++){var a=s[0][k]===R[k],b=s[1][k]===Cc[k];if(!a||!b)ok=false;
        rl[k].textContent=R[k];rl[k].style.color=a?'#8cf08c':'#ffe9b0';cl[k].textContent=Cc[k];cl[k].style.color=b?'#8cf08c':'#ffe9b0';}
      info.textContent='שורות: '+s[0].join(' ')+'   עמודות: '+s[1].join(' ');
      if(ok&&!g.won){C.sfx('ok');g.fin(function(){g.win('הקוביות על המדף במקום. כל הסכומים מתאימים.');},400);}}
    g.solve=function(){g.fast=true;pl=sols.slice();paint();};
    paint();
  });}catch(e){ERR('shelfblocks',e);}
  /* חדר המשחקים: החלפת הפרשים. 3x3, ארבעה פרשים, מחליפים בין הלבנים לשחורים */
  try{variant('f2_games','knights',function(box,g){
    head(box,'♞ החלפת הפרשים','שני פרשים לבנים למעלה ושני שחורים למטה. הפרשים זזים רק בקפיצת פרש (שניים לצד ואחד הצידה) למשבצת ריקה. העבירו את הלבנים למקום השחורים ואת השחורים למקום הלבנים. כמה מהלכים תצטרכו?');
    var ST=[1,0,1,0,0,0,2,0,2],sel=-1,mv=0,DS=[[-1,-2],[-2,-1],[-2,1],[-1,2],[1,-2],[2,-1],[2,1],[1,2]];
    function legal(a,b){var ar=(a/3)|0,ac=a%3,br=(b/3)|0,bc=b%3;if(ST[b])return false;var dr=Math.abs(ar-br),dc=Math.abs(ac-bc);return dr*dc===2;}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:4px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,70px);gap:4px;justify-content:center;margin:8px auto;direction:ltr',null,box),bs=[];
    for(var i=0;i<9;i++){(function(i){var b=el('button',BTN+'width:70px;height:70px;font-size:44px;border-radius:6px',null,grid);bs[i]=b;
      b.onclick=function(){if(g.dead)return;
        if(sel>=0&&legal(sel,i)){ST[i]=ST[sel];ST[sel]=0;sel=-1;mv++;snd(460,0,.06,'triangle');paint();chk();}
        else if(ST[i]){sel=(sel===i)?-1:i;snd(340,0,.04,'sine');paint();}else{sel=-1;paint();}};})(i);}
    function paint(){for(var i=0;i<9;i++){var b=bs[i],lt=((i/3|0)+i%3)%2;b.style.background=i===sel?'#c89a2c':(lt?'#6a4c2a':'#caa86a');
        b.textContent=ST[i]?'♞':'';b.style.color=ST[i]===1?'#fff':'#111';b.style.textShadow=ST[i]===1?'0 0 3px #000,0 0 3px #000':'0 0 3px #fff';
        if(sel>=0&&legal(sel,i)&&!ST[i]){b.style.boxShadow='inset 0 0 0 3px #7cf07c';}else b.style.boxShadow='none';}
      info.textContent='מהלכים: '+mv;}
    function chk(){if(ST[0]===2&&ST[2]===2&&ST[6]===1&&ST[8]===1&&!g.won){C.sfx('ok');g.fin(function(){g.win('הפרשים הוחלפו ב-'+mv+' מהלכים.');},400);}}
    function bfs(){var key=function(s){return s.join('');},st0=ST.slice(),q=[[st0,[]]],seen={};seen[key(st0)]=1;
      while(q.length){var cur=q.shift(),s=cur[0];if(s[0]===2&&s[2]===2&&s[6]===1&&s[8]===1)return cur[1];
        for(var a=0;a<9;a++){if(!s[a])continue;for(var b=0;b<9;b++){var ar=(a/3)|0,ac=a%3,br=(b/3)|0,bc=b%3;if(s[b]||Math.abs(ar-br)*Math.abs(ac-bc)!==2)continue;
          var n=s.slice();n[b]=n[a];n[a]=0;var k=key(n);if(!seen[k]){seen[k]=1;q.push([n,cur[1].concat([[a,b]])]);}}}}return [];}
    g.solve=function(){g.fast=true;bfs().forEach(function(m){ST[m[1]]=ST[m[0]];ST[m[0]]=0;mv++;});sel=-1;paint();chk();};
    paint();
  });}catch(e){ERR('knights',e);}

  /* ===== חפצים ===== */
  /* סדנת התפירה: אשנב עגול בקיר הדרומי, ירח וכוכבים ועננים שנסחפים */
  try{var o1=gp(PX1,0,PZ1,PI);
    var brass=sm(0xb08a3a,.35,.8);
    var sky=C.canvasTex(256,256,function(c,w,h){var gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0a1230');gr.addColorStop(1,'#26407a');c.fillStyle=gr;c.fillRect(0,0,w,h);
      for(var i=0;i<60;i++){c.fillStyle='rgba(255,255,255,'+(.3+Math.random()*.7)+')';c.fillRect(Math.random()*w,Math.random()*h*.8,1+Math.random()*1.5,1+Math.random()*1.5);}
      c.fillStyle='#f6efc8';c.beginPath();c.arc(170,90,34,0,PI*2);c.fill();c.fillStyle='#26407a';c.beginPath();c.arc(184,82,30,0,PI*2);c.fill();
      c.fillStyle='#10223f';c.beginPath();c.moveTo(0,h);c.lineTo(0,205);c.lineTo(60,185);c.lineTo(120,212);c.lineTo(190,190);c.lineTo(256,208);c.lineTo(w,h);c.fill();});
    var cl=C.canvasTex(512,256,function(c,w,h){c.clearRect(0,0,w,h);c.fillStyle='rgba(200,215,240,.55)';[[60,70,50,22],[170,110,70,26],[300,60,60,20],[420,120,55,22],[250,170,45,18]].forEach(function(p){for(var k=0;k<5;k++){c.beginPath();c.ellipse(p[0]+k*p[3]*.7-p[3],p[1]+(k%2)*5,p[2]*.5,p[3]*.7,0,0,PI*2);c.fill();}});});
    cl.wrapS=T.RepeatWrapping;cl.repeat.set(.5,1);
    var disc=new T.Mesh(new T.CircleGeometry(.31,28),new T.MeshBasicMaterial({map:sky}));disc.position.set(0,1.75,.04);disc.userData.r72=1;o1.add(disc);
    var cm=new T.MeshBasicMaterial({map:cl,transparent:true,depthWrite:false});var cld=new T.Mesh(new T.CircleGeometry(.31,28),cm);cld.position.set(0,1.75,.045);cld.userData.r72=1;o1.add(cld);
    var ring=new T.Mesh(new T.TorusGeometry(.34,.04,8,28),brass);ring.position.set(0,1.75,.04);ring.userData.r72=1;o1.add(ring);
    for(var i=0;i<8;i++){var a=i/8*PI*2;ad(o1,gS,brass,.022,.022,.022,Math.cos(a)*.34,1.75+Math.sin(a)*.34,.085);}
    var gl=0;
    anims.push(function(t){cl.offset.x=(t*.02)%1;if(gl>0){gl=Math.max(0,gl-.02);var b=.8+gl*.2;disc.material.color.setRGB(b+.2,b+.2,b+.3);}else disc.material.color.setRGB(1,1,1);});
    item('f72_porthole',PX1,1.75,PZ1+.2,.5,['אשנב עגול 🌙 עם מסגרת פליז ובורגים. מבעדו נראים ירח דק וכוכבים.','העננים עוברים לאט מול הירח. מישהו צייר את זה בקפידה.','האשנב לא נפתח. אבל האור שמסביבו נוח לעיניים.'],function(){gl=1;snd(1175,1568,.3,'sine');});
    F('porthole','f2_work');}catch(e){ERR('porthole',e);}

  /* חדר הילדים: כבשת צעצוע על גלגלים. לחיצה: מתגלגלת הצידה ובה בלה */
  try{var o2=gp(PX2,0,PZ2,PR2),lamb=new T.Group(),wh=[],lx=0,lt=0;o2.add(lamb);
    var wool=sm(0xf4efe4,1),dk=sm(0x2a2420,.8),wdm=sm(0xb9834a,.6),red=sm(0xc0302a,.5);
    ad(lamb,gB,wdm,.5,.03,.22,0,.1,0);
    [[-.18,-.1],[.18,-.1],[-.18,.1],[.18,.1]].forEach(function(p){var w=ad(lamb,gC,red,.05,.02,.05,p[0],.06,p[1]*1.3);w.rotation.x=PI/2;wh.push(w);});
    for(var i=0;i<7;i++){var a=i*2.1;ad(lamb,gS,wool,.1,.09,.1,Math.cos(a)*.09-.02,.27+(i%3)*.03,Math.sin(a)*.07);}
    ad(lamb,gS,wool,.17,.12,.12,0,.27,0);
    [[-.1,-.05],[.1,-.05],[-.1,.05],[.1,.05]].forEach(function(p){ad(lamb,gC,dk,.012,.08,.012,p[0],.17,p[1]);});
    var hd=new T.Group();hd.position.set(.2,.32,0);lamb.add(hd);ad(hd,gS,dk,.065,.06,.055,.03,0,0);ad(hd,gS,wool,.05,.03,.05,0,.06,0);
    ad(hd,gS,dk,.03,.015,.025,.04,.0,.06);ad(hd,gS,dk,.03,.015,.025,.04,.0,-.06);ad(hd,gS,sm(0xffffff,.5),.012,.012,.012,.08,.015,.025);ad(hd,gS,sm(0xffffff,.5),.012,.012,.012,.08,.015,-.025);
    ad(lamb,gB,sm(0xd8c8a0,1),.01,.01,.3,.3,.08,0);
    anims.push(function(t){lx+=((lt)-lx)*.05;lamb.position.x=lx;for(var i=0;i<4;i++)wh[i].rotation.y=-lx/.05;hd.rotation.z=Math.sin(t*1.3)*.08+(Math.abs(lt-lx)>.02?.15:0);});
    item('f72_lamb',PX2,.3,PZ2,.45,['כבשת צעצוע לבנה על גלגלים 🐑 עם חוט למשיכה. הצמר רך כמו של אמיתית.','היא התגלגלה הצידה. נראה שהיא מרוצה מהטיול.','בה! מישהו מאחורי הדלת ענה לה.'],function(){lt=lt>0?-.3:.3;snd(330,300,.3,'sawtooth');setTimeout(function(){snd(310,280,.25,'sawtooth');},180);});
    F('lamb','f2_nurs');}catch(e){ERR('lamb',e);}
  /* המרפסת: מחמם גחלים מפליז על שלוש רגליים. גחלים זוהרות ופיצי ניצוצות עולים */
  try{var o3=gp(PX3,0,PZ3,0),sp=[],em=sm(0xff5a14,.6,0,0x802000),bm=sm(0x3a3028,.5,.7),burst=0;
    [0,1,2].forEach(function(i){var a=i*2.094+.5,l=ad(o3,gC,bm,.012,.34,.012,Math.cos(a)*.15,.17,Math.sin(a)*.15);l.rotation.z=Math.cos(a)*.12;l.rotation.x=-Math.sin(a)*.12;});
    ad(o3,gC,bm,.24,.1,.24,0,.4,0);ad(o3,gC,sm(0x2a2018,1),.22,.02,.22,0,.455,0);
    var co=[];for(var i=0;i<9;i++){var a=i*2.4,rr=.02+(i%4)*.045;co.push(ad(o3,gS,em,.04,.025,.04,Math.cos(a)*rr,.465,Math.sin(a)*rr));}
    for(var i=0;i<8;i++){sp.push(ad(o3,gS,sm(0xffb040,.3,0,0xffa030),.008,.008,.008,0,.5,0));}
    var ph=[];for(i=0;i<8;i++)ph.push(Math.random());
    anims.push(function(t){var f=.5+.5*Math.sin(t*5)*Math.sin(t*3.1);em.emissive.setRGB(.45+f*.35,.12+f*.1,.0);burst=Math.max(0,burst-.01);
      for(var i=0;i<8;i++){var u=(t*(.35+burst*.8)+ph[i])%1;sp[i].position.set(Math.sin(i*2.3+u*3)*.07*(1+u),.5+u*(.6+burst*.5),Math.cos(i*1.7+u*2)*.07*(1+u));sp[i].scale.setScalar(.008*(1-u));}});
    item('f72_brazier',PX3,.45,PZ3,.5,['מחמם גחלים מפליז 🔥 על שלוש רגליים. הגחלים זוהרות והניצוצות עולים אל הלילה.','הוא נותן חום נעים גם בערב קר במרפסת.','הניצוצות נעלמים לפני שהם מגיעים לירח.'],function(){burst=1;snd(180,90,.3,'sawtooth');setTimeout(function(){snd(1200,800,.08,'square');},100);});
    F('brazier','f2_balc');}catch(e){ERR('brazier',e);}
  /* הספרייה: מובייל ספרים קטנים תלוי מהתקרה, מסתובב לאט. לחיצה: מסתובב מהר */
  try{var o4=gp(PX4,0,PZ4,0),spin=0,bkm=[],cols=[0x9a2a2a,0x2a5a9a,0x2a7a4a,0xc89a2a,0x6a3a8a];
    ad(o4,gC,sm(0x3a2a1a,.7),.04,.012,.04,0,3.19,0);ad(o4,gC,sm(0x3a2a1a,.7),.004,.5,.004,0,2.95,0);
    var rg=new T.Mesh(new T.TorusGeometry(.24,.008,6,24),sm(0xb08a3a,.35,.8));rg.rotation.x=PI/2;rg.position.y=2.7;rg.userData.r72=1;o4.add(rg);
    var arm=new T.Group();arm.position.y=0;o4.add(arm);
    for(var i=0;i<5;i++){var a=i/5*PI*2,bx=Math.cos(a)*.24,bz=Math.sin(a)*.24;var pv=new T.Group();pv.position.set(bx,2.7,bz);pv.rotation.y=-a;arm.add(pv);bkm.push(pv);
      ad(pv,gB,sm(0xdddddd,.9),.002,.3,.002,0,-.15,0);ad(pv,gB,sm(cols[i],.6),.1,.14,.03,0,-.36,0);ad(pv,gB,sm(0xf2ead2,.9),.09,.13,.026,.0,-.36,.0);ad(pv,gB,sm(cols[i],.6),.01,.14,.03,-.05,-.36,0);ad(pv,gB,sm(0xc8a84a,.4,.6),.06,.01,.032,.0,-.34,0);}
    anims.push(function(t){spin=Math.max(0,spin-.008);arm.rotation.y=t*.35+spin*spin*6;for(var i=0;i<5;i++){bkm[i].rotation.z=Math.sin(t*1.3+i*1.7)*.06+spin*.15;}});
    item('f72_bookmobile',PX4,2.4,PZ4,.5,['מובייל ספרים 📚 קטנים תלויים מטבעת פליז. הם מסתובבים לאט תחת התקרה.','נתתם דחיפה. הספרים הסתובבו מהר ואז נרגעו.','כל ספר בצבע אחר. אף אחד מהם לא נפתח, והם לא מספרים סודות.'],function(){spin=1;snd(880,1100,.2,'triangle');setTimeout(function(){snd(1320,0,.2,'triangle');},110);});
    F('bookmobile','f2_lib');}catch(e){ERR('bookmobile',e);}
  C.r72force=C.r72force||false;
});
