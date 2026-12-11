addWing('r56_floor2',function(C){
  /* ריצה 56: קומה שנייה. שני משחקים (צנצנות בתוויות שגויות, מגדלי ספרים) וארבעה חפצים (שביל נמלים, מקל גשם, ציור שביט, חמניה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r56_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r56_'+k]=room;C.feats=C.feats||[];C.feats.push('r56:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r56=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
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
      if(old&&!C.r56force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR55=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r56games=C.r56games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],camX=0,camZ=0;
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;camX=cam.position.x;camZ=cam.position.z;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});


  /* ===== משחקים ===== */
  /* סדנה: שלוש צנצנות כפתורים, כל התוויות שגויות. שולפים כפתור אחד ומסיקים */
  try{variant('f2_work','jars3',function(box,g){
    head(box,'🫙 תוויות שגויות','בשלוש הצנצנות יש כפתורים: כחולים, אדומים ומעורבים. כל התוויות על הצנצנות שגויות! שלפו כפתור אחד מצנצנת לבחירתכם, ואז קבעו מה באמת בכל צנצנת.');
    var NM=['🔵 כחולים','🔴 אדומים','🎨 מעורבים'],cont=[],pick=[-1,-1,-1],drew=false;
    var info=el('div','text-align:center;font-size:15px;min-height:40px;color:#bfe3ff;margin-bottom:6px;line-height:1.4',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:6px 0',null,box),jb=[],rows=[];
    function gen(){var p=Math.random()<.5?[1,2,0]:[2,0,1];cont=p;}
    function paint(){rows.forEach(function(r,i){r.forEach(function(b,k){b.style.background=pick[i]===k?'rgba(255,212,90,.55)':'rgba(255,255,255,.1)';});});}
    gen();
    [0,1,2].forEach(function(i){var b=el('button',BTN+'width:96px;height:72px;font-size:13px;line-height:1.3','צנצנת '+(i+1)+'\nתווית: '+NM[i],row);b.style.whiteSpace='pre-line';jb.push(b);
      b.onclick=function(){if(g.dead)return;draw(i);};});
    function draw(i){if(drew){C.toast('כבר שלפתם כפתור. עכשיו קבעו מה בכל צנצנת.');return;}
      drew=true;var c=cont[i],col=c===2?Math.floor(Math.random()*2):c;C.sfx('pick');snd(420,0,.08);
      info.textContent='שלפתם מצנצנת '+(i+1)+' כפתור '+(col===0?'כחול 🔵':'אדום 🔴')+'.';}
    el('div','font-size:14px;color:#ffe9b0;margin:8px 0 2px;text-align:center','מה באמת בכל צנצנת?',box);
    [0,1,2].forEach(function(i){var r=el('div','display:flex;gap:6px;justify-content:center;align-items:center;margin:4px 0',null,box),bs=[];
      el('div','width:70px;font-size:14px;text-align:right','צנצנת '+(i+1),r);
      [0,1,2].forEach(function(k){var b=el('button',BTN+'width:72px;font-size:20px',['🔵','🔴','🎨'][k],r);bs.push(b);b.onclick=function(){if(g.dead)return;pick[i]=k;snd(300+k*60,0,.05);paint();};});rows.push(bs);});
    var ck=el('button',BTN+'display:block;margin:10px auto;width:160px','✔ בדיקה',box);
    function check(){if(pick.some(function(x){return x<0;})){C.toast('קבעו תוכן לכל שלוש הצנצנות.');return;}
      var ok=pick.every(function(x,i){return x===cont[i];});
      if(!ok){C.sfx('bad');C.toast('זה לא מסתדר עם התוויות השגויות. נסו שוב, אפשר לשלוף שוב.');pick=[-1,-1,-1];drew=false;info.textContent='';paint();return;}
      C.sfx('ok');g.fin(function(){g.win('הצנצנות מסודרות. הארגז נפתח.');},300);}
    ck.onclick=function(){if(g.dead)return;check();};
    paint();
    g.solve=function(){g.fast=true;pick=cont.slice();paint();check();};
  });}catch(e){ERR('jars3',e);}
  /* הספרייה: מגדלי ספרים בגבהים 1 עד 4, כמה נראים מכל צד */
  try{variant('f2_lib','towers4',function(box,g){
    head(box,'📚 מגדלי ספרים','בכל שורה ובכל עמודה ארבעה מגדלים בגבהים 1 עד 4, בלי חזרות. המספר בשוליים הוא כמה מגדלים נראים מאותו צד (מגדל גבוה מסתיר נמוכים ממנו). הקישו על משבצת כדי להחליף מספר.');
    function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
    var rp=sh([0,1,2,3]),cp=sh([0,1,2,3]),sp=sh([1,2,3,4]),S=[];
    for(var i=0;i<4;i++){S.push([]);for(var j=0;j<4;j++)S[i].push(sp[(rp[i]+cp[j])%4]);}
    function vis(a){var m=0,c=0;a.forEach(function(v){if(v>m){m=v;c++;}});return c;}
    var tc=[],bc=[],lc=[],rc=[];
    for(var k=0;k<4;k++){var col=S.map(function(r){return r[k];});tc.push(vis(col));bc.push(vis(col.slice().reverse()));lc.push(vis(S[k]));rc.push(vis(S[k].slice().reverse()));}
    var V=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],cells=[];
    var grid=el('div','display:grid;grid-template-columns:repeat(6,44px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
    var CL='height:44px;display:flex;align-items:center;justify-content:center;font-size:16px;color:#ffd45a;';
    for(var r=0;r<6;r++)for(var c=0;c<6;c++){
      if((r===0||r===5)&&(c===0||c===5)){el('div',CL,'',grid);continue;}
      if(r===0){el('div',CL,'↓'+tc[c-1],grid);continue;}
      if(r===5){el('div',CL,'↑'+bc[c-1],grid);continue;}
      if(c===0){el('div',CL,'→'+lc[r-1],grid);continue;}
      if(c===5){el('div',CL,'←'+rc[r-1],grid);continue;}
      (function(i,j){var b=el('button',BTN+'min-width:0;min-height:44px;width:44px;height:44px;font-size:22px','',grid);cells.push(b);b.onclick=function(){if(g.dead)return;V[i][j]=(V[i][j]+1)%5;paint();snd(280+V[i][j]*70,0,.05);test();};})(r-1,c-1);}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    function paint(){for(var i=0;i<4;i++)for(var j=0;j<4;j++)cells[i*4+j].textContent=V[i][j]?String(V[i][j]):'';}
    function test(){var full=V.every(function(r){return r.every(function(x){return x>0;});});if(!full){info.textContent='';return;}
      function perm(a){return a.slice().sort().join('')==='1234';}
      var ok=true;for(var k=0;k<4;k++){var col=V.map(function(r){return r[k];});
        if(!perm(V[k])||!perm(col)||vis(col)!==tc[k]||vis(col.slice().reverse())!==bc[k]||vis(V[k])!==lc[k]||vis(V[k].slice().reverse())!==rc[k])ok=false;}
      if(!ok){info.textContent='משהו עדיין לא מסתדר.';return;}
      C.sfx('ok');g.fin(function(){g.win('המגדלים מסודרים. הארגז נפתח.');},300);}
    el('button',BTN+'display:block;margin:6px auto;width:160px','↺ ניקוי',box).onclick=function(){if(g.dead)return;V=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];paint();test();};
    g.solve=function(){g.fast=true;V=S.map(function(r){return r.slice();});paint();test();};
  });}catch(e){ERR('towers4',e);}

  /* ===== חפצים ===== */
  var gP=new T.PlaneGeometry(1,1),gR=new T.CylinderGeometry(1,1,1,12);
  /* גלריית האבות: שביל נמלים צועד על הרצפה אל פירור עוגיה */
  try{var o1=gp(-1.8,0,-26.6,0),an=[],aw=0,ab=sm(0x2a1a14,.6),ac=sm(0xd9a860,.7);
    ad(o1,gS,ac,.05,.02,.04,1.25,.06,0);ad(o1,gS,sm(0x6b3a1c,.7),.012,.012,.012,1.22,.08,.01);ad(o1,gS,sm(0x6b3a1c,.7),.012,.012,.012,1.28,.08,-.01);
    for(var i=0;i<6;i++){var ag=new T.Group();ag.scale.setScalar(1.8);o1.add(ag);ad(ag,gS,ab,.03,.011,.014,0,.012,0);ad(ag,gS,ab,.015,.01,.012,.035,.013,0);ad(ag,gS,ab,.02,.009,.012,-.035,.011,0);an.push(ag);}
    anims.push(function(t){aw=Math.max(0,aw-.01);var sp=.06+aw*.1;for(var i=0;i<6;i++){var ph=(t*sp+i/6*1.0)%1,back=i%2;var x=back?1.2-ph*1.9:-.7+ph*1.9;
      an[i].position.set(x,.05,(back?.07:-.07)+Math.sin(t*3+i*1.7)*.02+(i%3-1)*.02);an[i].rotation.y=back?PI:0;an[i].rotation.z=Math.sin(t*14+i)*.04;}});
    item('f56_ants',-1.4,.1,-26.6,.6,['שביל נמלים 🐜 צועד אל פירור עוגיה. חלק הולכות לשם וחלק חוזרות עם משא.','הן מיהרו! נמלה אחת נשאה פירור גדול יותר ממנה.','אף נמלה לא הלכה לאיבוד. הן יודעות את הדרך בריח.'],function(){aw=3;snd(1100,1300,.04,'square');});
    F('ants','f2_hall');}catch(e){ERR('ants',e);}
  /* חדר המוזיקה: מקל גשם תלוי על הקיר, מתהפך בלחיצה */
  try{var o2=gp(8.7,2.35,-30.1,0),rg=new T.Group(),fa=0,ft=0,tw2=0;o2.add(rg);
    var rw=sm(0xc9a05a,.6),rb=sm(0x8a2a1c,.6),rb2=sm(0x1f5a8a,.6);
    ad(rg,gR,rw,.035,.9,.035,0,0,0);for(var i=-2;i<=2;i++)ad(rg,gR,i%2?rb2:rb,.04,.05,.04,0,i*.17,0);
    ad(rg,gS,sm(0x5a3a1a,.7),.045,.03,.045,0,.45,0);ad(rg,gS,sm(0x5a3a1a,.7),.045,.03,.045,0,-.45,0);
    ad(o2,gS,sm(0x444444,.4,.7),.02,.02,.02,-.13,.45,.02);ad(o2,gS,sm(0x444444,.4,.7),.02,.02,.02,.13,-.4,.02);
    anims.push(function(t){fa+=(ft-fa)*.07;tw2=Math.max(0,tw2-.012);rg.rotation.z=.32+fa+Math.sin(t*.8)*.02+Math.sin(t*20)*.012*tw2;});
    item('f56_rainstick',8.7,2.35,-30.0,.55,['מקל גשם 🌧️ מקושט תלוי על הקיר. בפנים גרגירים קטנים.','הוא התהפך! נשמע רחש גשם דק, כמו טפטוף על גג.','מקל גשם טוב נשמע כמו גשם גם בלי עננים.'],function(){ft+=PI;tw2=3;var n=0;(function rain(){if(n++>7)return;snd(1800-n*120,0,.05,'triangle');setTimeout(rain,70+Math.random()*60);})();});
    F('rainstick','f2_music');}catch(e){ERR('rainstick',e);}
  /* חדר השינה: ציור שביט חולף בשמי לילה */
  try{var o3=gp(-6.1,1.6,-21.57,0),cm=null,k3=0,t3=0,ck3=0;
    var sky=C.canvasTex(128,96,function(c,w,h){var gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0a1230');gr.addColorStop(1,'#2a2c60');c.fillStyle=gr;c.fillRect(0,0,w,h);
      for(var i=0;i<40;i++){c.fillStyle='rgba(255,255,255,'+(.3+.6*((i*37)%10)/10)+')';c.fillRect((i*53)%w,(i*29)%(h-18),1+(i%3===0?1:0),1+(i%3===0?1:0));}
      c.fillStyle='#10143a';c.beginPath();c.moveTo(0,h);c.lineTo(0,h-16);c.lineTo(28,h-26);c.lineTo(56,h-14);c.lineTo(92,h-30);c.lineTo(w,h-12);c.lineTo(w,h);c.fill();});
    var tail=C.canvasTex(64,16,function(c,w,h){var gr=c.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(180,220,255,0)');gr.addColorStop(.85,'rgba(200,230,255,.8)');gr.addColorStop(1,'rgba(255,255,255,1)');c.fillStyle=gr;c.beginPath();c.moveTo(0,h/2);c.lineTo(w-6,2);c.lineTo(w,h/2);c.lineTo(w-6,h-2);c.fill();});
    ad(o3,gB,sm(0x4a2c14,.6),.84,.64,.04,0,0,0);
    var pm=ad(o3,gP,new T.MeshBasicMaterial({map:sky}),.72,.52,1,0,0,.025);
    cm=new T.Mesh(gP,new T.MeshBasicMaterial({map:tail,transparent:true,depthWrite:false,opacity:0}));cm.userData.r56=1;cm.scale.set(.22,.055,1);cm.position.z=.03;cm.rotation.z=-.5;o3.add(cm);
    anims.push(function(t){if(ck3){t3=t;ck3=0;}var ph=((t-t3)%8)/2.4;if(ph>1){cm.material.opacity=0;return;}cm.position.x=-.4+ph*.8;cm.position.y=.2-ph*.4;cm.material.opacity=Math.sin(ph*PI);});
    item('f56_comet',-6.1,1.6,-21.5,.5,['ציור לילה 🌠 ובו שביט קטן שחולף בשמיים כל כמה רגעים.','השביט חלף שוב! מי שרואה אותו יכול לבקש משאלה.','הציור קטן, אבל השמיים בו נראים אינסופיים.'],function(){ck3=1;snd(1500,700,.18,'sine');});
    F('comet','f2_master');}catch(e){ERR('comet',e);}
  /* המרפסת: חמניה בעציץ שמסובבת את הראש אחרי השחקן */
  try{var o4=gp(-5.6,0,-31.3,0),hd=new T.Group(),nd=0;o4.add(hd);hd.position.set(0,1.12,0);hd.rotation.order='YXZ';
    ad(o4,gR,sm(0xb5532a,.8),.15,.24,.15,0,.12,0);ad(o4,gR,sm(0x3b2a1a,.9),.13,.02,.13,0,.24,0);
    ad(o4,gR,sm(0x3a7a2c,.7),.02,.9,.02,0,.7,0);
    ad(o4,gS,sm(0x3a7a2c,.7),.1,.015,.05,.1,.5,0).rotation.z=.4;ad(o4,gS,sm(0x3a7a2c,.7),.1,.015,.05,-.1,.62,0).rotation.z=-.4;
    var pt=C.canvasTex(128,128,function(c,w,h){c.translate(w/2,h/2);for(var i=0;i<16;i++){c.rotate(PI/8);c.fillStyle=i%2?'#f2b81d':'#ffd23a';c.beginPath();c.ellipse(0,40,11,22,0,0,7);c.fill();}c.rotate(0);});
    var pm2=new T.MeshBasicMaterial({map:pt,transparent:true,alphaTest:.3,side:T.DoubleSide});
    ad(hd,gP,pm2,.4,.4,1,0,0,0);ad(hd,gR,sm(0x4a2c12,.9),.09,.03,.09,0,0,.02).rotation.x=PI/2;
    anims.push(function(t){var dx=camX-(-5.6),dz=camZ-(-31.3),a=Math.atan2(dx,dz);a=Math.max(-1.2,Math.min(1.2,a));hd.rotation.y+=(a-hd.rotation.y)*.05;nd=Math.max(0,nd-.015);hd.rotation.x=-.12+Math.sin(nd*PI*3)*.35*nd+Math.sin(t*.9)*.03;});
    item('f56_sunflower',-5.6,1.1,-31.3,.5,['חמניה 🌻 בעציץ על המרפסת. היא מסובבת את הראש אחריכם.','היא הנהנה! חמניות אוהבות להביט בשמש, ובאור הנרות גם.','בלילה חמניה מחכה לבוקר ולא מפסיקה להביט.'],function(){nd=1;snd(520,620,.1,'sine');});
    F('sunflower','f2_balc');}catch(e){ERR('sunflower',e);}
});
