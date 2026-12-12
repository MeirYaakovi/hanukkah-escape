addWing('r106_basement',function(C){
  /* ריצה 106: מרתף. שני משחקים חדשים (50/50; CASTLE.r106force=true כופה) ושלושה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r106_'+k]=room;C.feats.push('r106:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gT=new T.TorusGeometry(1,.035,5,22);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r106=1;root.userData.r106root=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[],cxz=[0,0];function near(x,z,r){var dx=cxz[0]-x,dz=cxz[1]-z;return dx*dx+dz*dz<(r||10)*(r||10);}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;trk.userData.noCull=true;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cxz[0]=cam.position.x;cxz[1]=cam.position.z;var on=cam.position.y<-1&&cam.position.z>17&&cam.position.z<39;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r106force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r106games=C.r106games||{};C.r106games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,260);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* הכספת: "גורדי הכספת" - גורדי שחקים 4x4, המספרים בשוליים אומרים כמה מגדלים נראים מהכיוון הזה */
  variant('b_vault','skyscrapers',function(box,g){
    head(box,'🏙️ גורדי הכספת','בכל משבצת עומד מגדל בגובה 1 עד 4. בכל שורה ובכל עמודה כל גובה מופיע פעם אחת בדיוק. המספר בשוליים אומר כמה מגדלים רואים כשמסתכלים מאותו צד: מגדל גבוה מסתיר את כל המגדלים הנמוכים ממנו שמאחוריו. לחצו על משבצת כדי להחליף את גובה המגדל.');
    var N=4,sol,v,top,bot,lef,rig,over=false;
    var gr=el('div','display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px;max-width:100%;width:300px;box-sizing:border-box;margin:8px auto;direction:ltr',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function vis(a){var m=0,c=0;for(var i=0;i<a.length;i++){if(a[i]>m){m=a[i];c++;}}return c;}
    function row(i){return v[i].slice();}
    function col(j){var a=[];for(var i=0;i<N;i++)a.push(v[i][j]);return a;}
    function rev(a){return a.slice().reverse();}
    function full(a){for(var i=0;i<a.length;i++)if(!a[i])return false;return true;}
    function latin(a){if(!full(a))return false;var s={};for(var i=0;i<a.length;i++)s[a[i]]=1;return Object.keys(s).length===N;}
    function dup(a){var s={};for(var i=0;i<a.length;i++){if(a[i]){if(s[a[i]])return true;s[a[i]]=1;}}return false;}
    function okLine(a,c1,c2){return latin(a)&&vis(a)===c1&&vis(rev(a))===c2;}
    function ok(){for(var i=0;i<N;i++){if(!okLine(row(i),lef[i],rig[i])||!okLine(col(i),top[i],bot[i]))return false;}return true;}
    function cl(t,good){return el('div','width:100%;min-width:0;box-sizing:border-box;height:44px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold;color:'+(good?'#7aff9a':'#ffd470'),t==null?'':String(t),gr);}
    function draw(){gr.textContent='';var i,j;
      for(i=0;i<N+2;i++)for(j=0;j<N+2;j++){
        if((i===0||i===N+1)&&(j===0||j===N+1)){cl(null,0);continue;}
        if(i===0){cl(top[j-1],okLine(col(j-1),top[j-1],bot[j-1]));continue;}
        if(i===N+1){cl(bot[j-1],okLine(col(j-1),top[j-1],bot[j-1]));continue;}
        if(j===0){cl(lef[i-1],okLine(row(i-1),lef[i-1],rig[i-1]));continue;}
        if(j===N+1){cl(rig[i-1],okLine(row(i-1),lef[i-1],rig[i-1]));continue;}
        (function(a,b){var x=v[a][b];var bad=dup(row(a))||dup(col(b));
          var cb=el('button',BTN+'width:100%;min-width:0;box-sizing:border-box;height:44px;font-size:20px;font-weight:bold;'+(x?'background:rgba(120,160,255,.3);':'')+(bad&&x?'border-color:#ff6a5a;color:#ff9a8a;':''),x?String(x):'',gr);
          cb.onclick=function(){if(g.dead||over)return;v[a][b]=(v[a][b]+1)%(N+1);C.sfx('pick');blip(300+v[a][b]*90,0,.05);draw();if(ok())fin();};})(i-1,j-1);}
      info.textContent=over?'קו הרקיע מסודר!':'מספר ירוק: הכיוון הזה כבר מתאים. משבצת אדומה: גובה שחוזר באותה שורה או עמודה.';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('כל המגדלים נראים בדיוק כמו שהכספת דורשת.');},500);}
    function gen(){var p=[1,2,3,4],q=[0,1,2,3],s=[0,1,2,3],t,i,j;
      function sh(a){for(var k=a.length-1;k>0;k--){var r=ri(0,k);t=a[k];a[k]=a[r];a[r]=t;}}
      sh(p);sh(q);sh(s);sol=[];for(i=0;i<N;i++){sol.push([]);for(j=0;j<N;j++)sol[i].push(p[(q[i]+s[j])%N]);}
      v=sol;top=[];bot=[];lef=[];rig=[];for(i=0;i<N;i++){lef.push(vis(row(i)));rig.push(vis(rev(row(i))));top.push(vis(col(i)));bot.push(vis(rev(col(i))));}
      v=[];for(i=0;i<N;i++)v.push([0,0,0,0]);draw();}
    gen();
    g.solve=function(){for(var i=0;i<N;i++)v[i]=sol[i].slice();draw();if(ok())fin();};
  });
  /* המעבר הסודי: "ארבע בשורה" נגד שומר המעבר */
  variant('b_secret','connect4',function(box,g){
    head(box,'🔴 ארבע בשורה','אתם הזהב ושומר המעבר הכחול. בתורכם לחצו על עמודה כדי להפיל אליה אסימון, והוא נופל עד למטה. מי שמצליח לסדר ארבעה אסימונים ברצף, לרוחב, לאורך או באלכסון, מנצח. אם השומר ניצח, או שהלוח התמלא, מתחילים סיבוב חדש.');
    var R=6,Cn=7,b,over=false,busy=false;
    var gr=el('div','display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;max-width:100%;width:300px;box-sizing:border-box;margin:8px auto;direction:ltr;background:rgba(40,60,140,.35);padding:4px;border-radius:10px',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function win(p){var d=[[0,1],[1,0],[1,1],[1,-1]];for(var r=0;r<R;r++)for(var c=0;c<Cn;c++){if(b[r][c]!==p)continue;for(var k=0;k<4;k++){var n=1;while(n<4){var rr=r+d[k][0]*n,cc=c+d[k][1]*n;if(rr<0||rr>=R||cc<0||cc>=Cn||b[rr][cc]!==p)break;n++;}if(n===4)return true;}}return false;}
    function drop(c,p){for(var r=R-1;r>=0;r--)if(!b[r][c]){b[r][c]=p;return r;}return -1;}
    function undo(c,r){b[r][c]=0;}
    function isFull(){for(var c=0;c<Cn;c++)if(!b[0][c])return false;return true;}
    function draw(){gr.textContent='';
      for(var r=0;r<R;r++)for(var c=0;c<Cn;c++)(function(rr,cc){var x=b[rr][cc];
        var cb=el('button',BTN+'width:100%;min-width:0;box-sizing:border-box;height:42px;border-radius:50%;font-size:22px;padding:0;'+(x===1?'background:#e8b83a;border-color:#fff3b0;':x===2?'background:#3a6ae8;border-color:#b0c8ff;':'background:rgba(0,0,20,.45);'),'',gr);
        cb.onclick=function(){turn(cc);};})(r,c);}
    function reset(){b=[];for(var r=0;r<R;r++)b.push([0,0,0,0,0,0,0]);over=false;busy=false;draw();info.textContent='התור שלכם.';}
    function turn(c){if(g.dead||over||busy)return;var r=drop(c,1);if(r<0){C.sfx('bad');return;}C.sfx('pick');blip(400+c*50,0,.05);draw();
      if(win(1)){fin();return;}
      if(isFull()){over=true;info.textContent='הלוח התמלא. מסדרים מחדש.';g.later(reset,1300);return;}
      busy=true;info.textContent='השומר חושב...';g.later(ai,500);}
    function ai(){var c,r,pick=-1,cand=[];
      for(c=0;c<Cn;c++){r=drop(c,2);if(r>=0){var w=win(2);undo(c,r);if(w){pick=c;break;}}}
      if(pick<0&&Math.random()<.6)for(c=0;c<Cn;c++){r=drop(c,1);if(r>=0){var w2=win(1);undo(c,r);if(w2){pick=c;break;}}}
      if(pick<0){for(c=0;c<Cn;c++)if(!b[0][c])cand.push(c);pick=cand[ri(0,cand.length-1)];}
      drop(pick,2);blip(220,0,.08);draw();busy=false;
      if(win(2)){over=true;info.textContent='השומר ניצח הפעם. מסדרים מחדש.';g.later(reset,1500);return;}
      if(isFull()){over=true;info.textContent='הלוח התמלא. מסדרים מחדש.';g.later(reset,1300);return;}
      info.textContent='התור שלכם.';}
    function fin(){over=true;info.textContent='ארבע בשורה! ניצחתם את השומר.';blip(600,900,.15);g.later(function(){g.win('ארבעה אסימונים זהובים ברצף. השומר פותח את המעבר.');},600);}
    reset();
    g.solve=function(){b=[];for(var r=0;r<R;r++)b.push([0,0,0,0,0,0,0]);for(var c=0;c<4;c++)b[R-1][c]=1;over=false;busy=false;draw();if(win(1))fin();};
  });

  /* ===== חפצים ===== */
  var CX1=6.6,CZ1=32.2,CX2=10.4,CZ2=26.5,CX3=-11,CZ3=33.2,CR3=PI;
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  /* המעבר הסודי: כדור בדולח על כן */
  try{var q1=gp(CX1,0,CZ1,0),l1=0,sp1=1,orb=[],om=[0x6ad0ff,0xc06aff,0xffe04a].map(function(h){return sm(h,.3,0,(h&0xfcfcfc)>>2);});
    var gold=sm(0xc9a24a,.3,.9),vel=sm(0x4a1a5a,.9);
    ad(q1,gC,sm(0x3a2a1a,.8),.2,.04,.2,0,.02,0);ad(q1,gC,sm(0x3a2a1a,.8),.1,.4,.1,0,.22,0);ad(q1,gC,gold,.17,.03,.17,0,.44,0);
    for(var ci=0;ci<4;ci++)ad(q1,gK,gold,.03,.09,.03,Math.cos(ci*1.571)*.14,.47,Math.sin(ci*1.571)*.14);
    ad(q1,gB,vel,.5,.012,.5,0,.006,0);
    ad(q1,gS,glass(0xb8d8ff,.28),.17,.17,.17,0,.62,0);
    var cg=new T.Group();cg.position.set(0,.62,0);q1.add(cg);
    for(var oi=0;oi<3;oi++)orb.push(ad(cg,gS,om[oi],.035,.035,.035,0,0,0));
    anims.push(function(t){if(!near(CX1,CZ1,9))return;var dt=Math.min(.1,t-l1);l1=t;sp1=Math.max(1,sp1-dt*1.2);
      for(var i=0;i<3;i++){var a=t*1.1*sp1+i*2.094;orb[i].position.set(Math.cos(a)*.09,Math.sin(a*1.3+i)*.07,Math.sin(a)*.09);}
      var s=.035*(1+.25*Math.sin(t*3*sp1));orb[0].scale.setScalar(s);});
    item('b106_crystal',CX1,.62,CZ1,.8,['כדור בדולח 🔮 על כן. בתוכו מסתובבים שלושה אורות קטנים. לפי המסלולים שלהם אפשר כמעט לנחש את העתיד.','נגעתם בכדור והאורות האיצו! הם מראים כמה נרות עוד נשארו להדליק.','בכדור רואים רק את ההשתקפות שלכם. אבל לרגע היא נראתה מחייכת יותר מדי.'],function(){sp1=6;blip(660,990,.1);});
    F('obj_crystal','b_secret');}catch(e){console.error('r106 crystal',e);}
  /* מחסן חנוכה: קרוסלה זעירה */
  try{var q2=gp(CX2,0,CZ2,0),l2=0,sp2=1,rot=new T.Group(),hs=[],cm=sm(0xb02a3a,.5),wm=sm(0xe8e0c8,.6);
    ad(q2,gC,sm(0x5a3a1a,.8),.3,.06,.3,0,.03,0);ad(q2,gC,sm(0xc9a24a,.3,.9),.03,.5,.03,0,.31,0);
    q2.add(rot);rot.position.y=.07;
    ad(rot,gC,sm(0x8a5a2a,.7),.27,.02,.27,0,.01,0);ad(rot,gK,cm,.32,.14,.32,0,.58,0);ad(rot,gC,sm(0xc9a24a,.3,.9),.025,.025,.025,0,.66,0);
    for(var hi=0;hi<4;hi++){var hg=new T.Group();hg.position.set(Math.cos(hi*1.571)*.2,0,Math.sin(hi*1.571)*.2);hg.rotation.y=-hi*1.571;rot.add(hg);
      ad(hg,gC,sm(0xc9a24a,.3,.9),.008,.5,.008,0,.26,0);var hb=new T.Group();hg.add(hb);
      ad(hb,gB,wm,.1,.06,.04,0,.2,0);ad(hb,gB,wm,.03,.07,.03,.045,.26,0);ad(hb,gB,sm(0x4a2a14,.8),.025,.03,.035,.065,.29,0);ad(hb,gB,wm,.012,.06,.012,-.03,.14,.01);ad(hb,gB,wm,.012,.06,.012,.03,.14,.01);ad(hb,gB,cm,.06,.015,.045,0,.235,0);hs.push(hb);}
    anims.push(function(t){if(!near(CX2,CZ2,9))return;var dt=Math.min(.1,t-l2);l2=t;sp2=Math.max(1,sp2-dt*.8);rot.rotation.y+=dt*.6*sp2;
      for(var i=0;i<4;i++)hs[i].position.y=Math.sin(t*2*sp2+i*1.571)*.05;});
    item('b106_carousel',CX2,.3,CZ2,.7,['קרוסלה 🎠 זעירה עם ארבעה סוסי חג. הם עולים ויורדים בלי סוף, והמנגינה כבר פסקה מזמן.','הקרוסלה קיבלה דחיפה! הסוסים דוהרים כמעט כמו אמיתיים.','פעם הילדים התקוטטו על הסוס האדום. עכשיו כל ארבעתם בדיוק אותו דבר, ושקטים.'],function(){sp2=6;blip(500,750,.08);setTimeout(function(){blip(600,900,.08);},180);});
    F('obj_carousel','b_storage');}catch(e){console.error('r106 carousel',e);}
  /* חדר הכביסה: פסנתר צעצוע, המקשים יורדים בנגינה */
  try{var q3=gp(CX3,0,CZ3,CR3),q3p=new T.Group(),l3=0,pk=[],pt=-9,rq=0,wk=sm(0xf4f0e0,.5),bk=sm(0x151515,.4);
    ad(q3,gB,sm(0x6a4a2a,.9),.5,.24,.2,0,.12,0);q3.add(q3p);q3p.position.y=.24;q3=q3p;
    ad(q3,gB,sm(0xb02a5a,.6),.5,.05,.2,0,.3,0);ad(q3,gB,sm(0xb02a5a,.6),.5,.16,.05,0,.38,-.075);
    for(var ki=0;ki<8;ki++){var kg=new T.Group();kg.position.set(-.21+ki*.06,.33,.03);q3.add(kg);ad(kg,gB,wk,.052,.02,.14,0,0,0);pk.push(kg);}
    for(var bi=0;bi<7;bi++){if(bi===2||bi===6)continue;ad(q3,gB,bk,.03,.025,.08,-.18+bi*.06,.355,.0);}
    var mel2=[523,659,784,659,523,784,1046,784];
    anims.push(function(t){if(!near(CX3,CZ3,9))return;if(rq){pt=t;rq=0;}var e=t-pt;for(var i=0;i<8;i++){var d=e-i*.19;pk[i].position.y=.33-(d>0&&d<.18?.012:0);}});
    item('b106_piano',CX3,.65,CZ3,.7,['פסנתר צעצוע 🎹 עם שמונה מקשים. מישהו הדביק עליו מדבקות כוכב, ורוב המקשים עדיין מתנגנים.','הפסנתר ניגן מנגינה קצרה וחגיגית. המקשים ירדו אחד אחרי השני.','יש בו רק מנגינה אחת, אבל היא מתאימה לכל מצב רוח.'],function(){rq=1;for(var i=0;i<mel2.length;i++)(function(k){setTimeout(function(){blip(mel2[k],0,.18);},k*190);})(i);});
    F('obj_piano','b_laundry');}catch(e){console.error('r106 piano',e);}
  }catch(e){console.error('r106_basement',e);}
});
