addWing('r63_floor2',function(C){
  /* ריצה 63: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r63force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var FX=-5.1,FZ=-20.15,PX=-5.9,PZ=-28.6,PR=0,BX=10.7,BZ=-32.2,BR=0,LX=9.3,LZ=-18.6,LR=0;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r63_'+k]=room;C.feats.push('r63:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r63=1;C.scene.add(root);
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
      if(old&&!C.r63force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR63=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r63games=C.r63games||{};C.r63games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* גלריית האבות: נונוגרם 4x4. הרמזים הם אורכי רצפים בכל שורה ועמודה */
  variant('f2_hall','nono4',function(box,g){
    head(box,'🖼️ ציור במסגרת','צבעו משבצות כך שהרצפים הצבועים בכל שורה (משמאל לימין) ובכל עמודה (מלמעלה למטה) יתאימו למספרים. כל מספר הוא אורך של רצף אחד, לפי הסדר. 0 = ריק.');
    var sol=[],val=[],cells=[];
    function runs(a){var r=[],n=0;a.forEach(function(v){if(v)n++;else if(n){r.push(n);n=0;}});if(n)r.push(n);return r.length?r:[0];}
    function mk(){var ok=false,a;while(!ok){a=[];for(var i=0;i<16;i++)a.push(Math.random()<.55?1:0);ok=true;for(var k=0;k<4;k++){var rs=0,cs=0;for(var j=0;j<4;j++){rs+=a[k*4+j];cs+=a[j*4+k];}if(!rs||!cs)ok=false;}
      var tot=a.reduce(function(s,v){return s+v;},0);if(tot<6||tot>11)ok=false;}return a;}
    sol=mk();for(var i=0;i<16;i++)val.push(0);
    function rowOf(a,r){return a.slice(r*4,r*4+4);}function colOf(a,c){return [a[c],a[4+c],a[8+c],a[12+c]];}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:46px repeat(4,54px);gap:4px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    el('div','',null,grid);
    for(var c=0;c<4;c++)el('div','display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:17px;font-weight:bold;color:#ffe9b0;line-height:1.15;white-space:pre;text-align:center',runs(colOf(sol,c)).join('\n'),grid);
    for(var r=0;r<4;r++){el('div','display:flex;align-items:center;justify-content:flex-end;font-size:17px;font-weight:bold;color:#ffe9b0;padding-right:6px',runs(rowOf(sol,r)).join(' '),grid);
      for(var c2=0;c2<4;c2++)(function(i){var b=el('button',BTN+'width:54px;height:54px;font-size:24px','',grid);cells.push(b);
        b.onclick=function(){if(g.dead)return;val[i]=val[i]?0:1;b.style.background=val[i]?'#e6b84a':'rgba(255,255,255,.1)';snd(val[i]?420:300,0,.05,'triangle');chk();};})(r*4+c2);}
    function same(a,b){return a.join(',')===b.join(',');}
    function chk(){if(g.dead)return;for(var k=0;k<4;k++){if(!same(runs(rowOf(val,k)),runs(rowOf(sol,k)))||!same(runs(colOf(val,k)),runs(colOf(sol,k)))){info.textContent='';return;}}
      C.sfx('ok');info.textContent='הציור הושלם!';g.later(function(){g.win('הציור במסגרת הושלם.');},400);}
    g.solve=function(){for(var i=0;i<16;i++){val[i]=sol[i];cells[i].style.background=val[i]?'#e6b84a':'rgba(255,255,255,.1)';}chk();};
  });
  /* סדנת התפירה: כפתורי המעיל. לחיצה הופכת כפתור ואת שכניו */
  variant('f2_work','coatbtn',function(box,g){
    head(box,'🧥 כפתורי המעיל','חייט עצלן פתח את כל הכפתורים. לחיצה על כפתור הופכת אותו ואת ארבעת שכניו (למעלה, למטה, ימין, שמאל). סגרו את כולם 🟡.');
    var st=[],cells=[],used=[],moves=0,i;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,70px);gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    for(i=0;i<9;i++){st.push(1);used.push(0);}
    function nb(i){var r=Math.floor(i/3),c=i%3,a=[i];if(r>0)a.push(i-3);if(r<2)a.push(i+3);if(c>0)a.push(i-1);if(c<2)a.push(i+1);return a;}
    function flip(i){nb(i).forEach(function(k){st[k]^=1;});}
    function paint(){for(var k=0;k<9;k++){cells[k].textContent=st[k]?'🟡':'⚪';cells[k].style.background=st[k]?'rgba(230,184,74,.25)':'rgba(255,255,255,.08)';}}
    var tries=0;do{used=[0,0,0,0,0,0,0,0,0];st=[1,1,1,1,1,1,1,1,1];var n=ri(4,6);for(var q=0;q<n;q++){var p=ri(0,8);used[p]^=1;flip(p);}tries++;}while(st.every(function(v){return v;})&&tries<20);
    for(i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:70px;height:70px;font-size:32px','',grid);cells.push(b);
      b.onclick=function(){if(g.dead)return;flip(i);used[i]^=1;moves++;paint();snd(500+(st[i]?100:0),0,.05,'triangle');info.textContent='לחיצות: '+moves;chk();};})(i);
    paint();
    function chk(){if(g.dead)return;if(st.every(function(v){return v;})){C.sfx('ok');info.textContent='כל הכפתורים סגורים!';g.later(function(){g.win('המעיל נסגר.');},400);}}
    g.solve=function(){for(var k=0;k<9;k++)if(used[k]){flip(k);}paint();chk();};
  });

  /* ===== חפצים ===== */
  var stone=sm(0x9a9488,.9),water=sm(0x8fd0ee,.2,.1,0x103040),wood=sm(0x5a3a22,.65),dwood=sm(0x3a2412,.6),brass=sm(0xc8a040,.35,.7);
  /* חדר השינה הראשי: מזרקת שולחן עם טיפות ושני אגנים */
  try{var fo=gp(FX,0,FZ,0),fd=[],fv=0,rg=[];
    ad(fo,gC,stone,.34,.08,.34,0,.04,0);ad(fo,gC,stone,.1,.5,.1,0,.33,0);ad(fo,gC,stone,.3,.07,.3,0,.59,0);ad(fo,gC,water,.27,.01,.27,0,.635,0);
    ad(fo,gC,stone,.05,.28,.05,0,.78,0);ad(fo,gC,stone,.15,.05,.15,0,.94,0);ad(fo,gC,water,.13,.01,.13,0,.97,0);ad(fo,gS,stone,.05,.07,.05,0,1.03,0);
    ad(fo,gC,water,.3,.012,.3,0,.095,0);
    var dm=sm(0xcfeeff,.1,.1,0x204050);for(var i=0;i<8;i++)fd.push(ad(fo,gS,dm,.012,.016,.012,0,1,0));
    anims.push(function(t){if(!near(FX,FZ,6))return;fv=Math.max(0,fv-.004);var sp=.6+fv*1.4;
      for(var k=0;k<8;k++){var u=((t*sp*.5+k/8)%1),a=k*.785+t*.15,rr=.02+u*.17+fv*.03;fd[k].position.set(Math.cos(a)*rr,1.03-u*u*.5+Math.sin(u*3.1)*.06,Math.sin(a)*rr);}
      });
    item('f63_fountain',FX,.8,FZ,.5,['מזרקה 🌊 מים יורדים מאגן לאגן ושרים בשקט.','אין בה דגים. אחד כבר ניסה וברח לבריכה.','אפשר לשמוע בדיוק אחת-עשרה טיפות בשנייה. כמעט.'],function(){fv=1;[880,1175,1320,1760].forEach(function(q,i){setTimeout(function(){snd(q,0,.07,'sine');},i*70);});});
    F('fountain','f2_master');}catch(e){}
  /* סדנת התפירה: גלגל קדר עם כד מסתובב */
  try{var po=gp(PX,0,PZ,PR),pw,pv=0,pph=0,vs;
    ad(po,gB,wood,.55,.5,.5,0,.25,0);ad(po,gB,dwood,.6,.04,.55,0,.52,0);ad(po,gC,sm(0x2a2a30,.5,.3),.17,.03,.17,0,.57,0);
    pw=new T.Group();po.add(pw);pw.position.set(0,.6,0);ad(pw,gC,sm(0x7a7a80,.4,.4),.13,.015,.13,0,0,0);
    vs=ad(pw,gC,sm(0xb8683a,.9),.07,.17,.07,0,.09,0);ad(pw,gC,sm(0x8a4a2a,.9),.09,.03,.09,0,.19,0);
    ad(po,gC,sm(0x6a6a70,.5,.4),.02,.2,.02,.28,.62,.1);ad(po,gB,sm(0x4a2a1a,.8),.18,.08,.14,-.4,.5,.18);
    anims.push(function(t){if(!near(PX,PZ,6))return;pv=Math.max(0,pv-.004);pph+=.04+pv*.25;pw.rotation.y=pph;vs.scale.y=.17+Math.sin(t*.7)*.008+pv*.02;vs.position.y=.09+(vs.scale.y-.17)*.5;});
    item('f63_potter',PX,.6,PZ,.5,['גלגל קדר 🏺 הכד מסתובב ומחכה שמישהו יגמור אותו.','בסדנה יש חוטים וחרוזים, ופתאום גם חימר. זה לא היה בתקציב.','הכד מתעקש להיות חנוכייה. כרגע הוא ספל.'],function(){pv=1;[130,150,170,190,210].forEach(function(q,i){setTimeout(function(){snd(q,0,.18,'sawtooth');},i*110);});});
    F('potter','f2_work');}catch(e){}
  /* חדר המשחקים: פינבול שולחני עם גולה מתגלגלת ופגושים מאירים */
  try{var pb=gp(BX,0,BZ,BR),mb,bph=0,bv=0,bm=[0,1,2].map(function(){return new T.MeshStandardMaterial({color:0xdd3344,roughness:.4,emissive:0x000000});}),pg=new T.Group();
    [[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]].forEach(function(q){ad(pb,gB,wood,.05,.7,.05,q[0],.35,q[1]);});
    pb.add(pg);pg.position.set(0,.72,0);pg.rotation.x=-.2;
    ad(pg,gB,sm(0x1f3a6a,.5),.74,.06,.5,0,0,0);ad(pg,gB,dwood,.78,.1,.03,0,.06,-.26);ad(pg,gB,dwood,.78,.1,.03,0,.06,.26);ad(pg,gB,dwood,.03,.1,.5,-.38,.06,0);ad(pg,gB,dwood,.03,.1,.5,.38,.06,0);
    var pm2=sm(0xdddddd,.3,.8);for(var i2=0;i2<10;i2++)ad(pg,gC,pm2,.01,.03,.01,-.28+(i2%5)*.14+(Math.floor(i2/5)?.07:0),.06,-.06+Math.floor(i2/5)*.12);
    [[-.2,-.14],[.2,-.14],[0,.1]].forEach(function(q,k){ad(pg,gC,bm[k],.045,.03,.045,q[0],.06,q[1]);});
    mb=ad(pg,gS,sm(0xe0e0e8,.15,.9),.016,.016,.016,0,.09,0);
    var wp=[[.32,-.2],[.14,-.14],[.05,-.05],[-.2,-.12],[-.3,.02],[-.1,.1],[.1,.1],[.3,.2],[.1,.22]];
    anims.push(function(t){if(!near(BX,BZ,6))return;bv=Math.max(0,bv-.004);bph+=.006+bv*.012;var p=(bph%1)*wp.length,i0=Math.floor(p),f=p-i0,a=wp[i0%wp.length],b2=wp[(i0+1)%wp.length];
      mb.position.set(a[0]+(b2[0]-a[0])*f,.09,a[1]+(b2[1]-a[1])*f);
      for(var k=0;k<3;k++){var d=Math.abs(mb.position.x-[-.2,.2,0][k])+Math.abs(mb.position.z-[-.14,-.14,.1][k]);bm[k].emissive.setHex(d<.09?0xff4455:0x000000);}});
    item('f63_pinball',BX,.9,BZ,.5,['פינבול 🎯 הגולה מקפצת בין הפגושים והם נדלקים באדום.','שיא השולחן: 4,096 נקודות, על שם מישהו שחתום "ח.".','הידית תקועה. הגולה לא מתלוננת, היא נהנית.'],function(){bv=1;[1046,1318,1568,2093].forEach(function(q,i){setTimeout(function(){snd(q,0,.06,'square');},i*80);});});
    F('pinball','f2_games');}catch(e){}
  /* חדר הילדים: קוביות אותיות שקופצות בתור */
  try{var lb=gp(LX,0,LZ,LR),lk=[],lv=0,lt=0;
    ad(lb,gB,sm(0xb04a3a,.95),.7,.015,.5,0,.008,0);
    ['א','ב','ג','ד'].forEach(function(ch,i){var tx=C.canvasTex(64,64,function(c,w,h){c.fillStyle=['#e8c04a','#5a9ad8','#d8604a','#6ab870'][i];c.fillRect(0,0,w,h);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=4;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#fff';c.font='bold 44px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(ch,w/2,h/2+3);});
      var m=new T.MeshStandardMaterial({map:tx,roughness:.7}),o=ad(lb,gB,m,.15,.15,.15,-.24+i*.16,.09,(i%2)*.06);o.rotation.y=(i-1.5)*.35;lk.push(o);});
    anims.push(function(t){if(!near(LX,LZ,6))return;lv=Math.max(0,lv-.006);for(var k=0;k<4;k++){var u=Math.max(0,Math.sin(t*(1.4+lv*3)-k*.9));var hop=u>.85?(u-.85)*1.4:0;lk[k].position.y=.09+hop;lk[k].rotation.y=(k-1.5)*.35+hop*2.2;lk[k].rotation.z=hop*.6;}});
    item('f63_blocks',LX,.2,LZ,.5,['קוביות 🔤 א, ב, ג, ד. כל קובייה קופצת בתורה כמו בכיתה.','אי אפשר לבנות מהן מילה. ניסו, וזה נגמר ב"אבגד".','הקוביה האדומה תמיד קופצת אחרונה, כי היא ביישנית.'],function(){lv=1;[523,659,784,1047].forEach(function(q,i){setTimeout(function(){snd(q,0,.05,'triangle');},i*110);});});
    F('blocks','f2_nurs');}catch(e){}
});
