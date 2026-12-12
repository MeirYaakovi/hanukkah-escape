addWing('r105_floor2',function(C){
  /* ריצה 105: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r105force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var OSX=9.9,OSZ=-19.1,DPX=-10.4,DPZ=-24.2,ABX=6.4,ABZ=-33.0,BLX=-6.4,BLZ=-18.2;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r105_'+k]=room;C.feats.push('r105:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r105=1;C.scene.add(root);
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
      if(old&&!C.r105force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR105=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r105games=C.r105games||{};C.r105games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});



  /* ===== משחקים ===== */
  /* ספריית העיון: גלילת המדפים. מגלגלים שורות ועמודות של ספרים עד שכל מדף בצבע אחד */
  variant('f2_lib','shelfroll',function(box,g){
    head(box,'📚 גלילת המדפים','כל לחיצה על חץ מגלגלת שורה ימינה או עמודה למטה, והספר שיוצא מהקצה חוזר מהצד השני. סדרו שכל מדף יכיל ספרים בצבע אחד.');
    var COL=['#c0392b','#2e7dd1','#2f9e5a'],SYM=['●','▲','■'],G=[],i,mv=0;
    for(i=0;i<9;i++)G.push((i/3)|0);
    function rowS(a,r){var b=a.slice(),t=a[r*3+2];b[r*3+2]=a[r*3+1];b[r*3+1]=a[r*3];b[r*3]=t;return b;}
    function colS(a,c){var b=a.slice(),t=a[6+c];b[6+c]=a[3+c];b[3+c]=a[c];b[c]=t;return b;}
    function mvs(a,m){return m<3?rowS(a,m):colS(a,m-3);}
    function done(a){for(var r=0;r<3;r++)if(a[r*3]!==a[r*3+1]||a[r*3]!==a[r*3+2])return false;return true;}
    function key(a){return a.join('');}
    function plan(a){var q=[[a,[]]],seen={};seen[key(a)]=1;
      while(q.length){var c=q.shift();if(done(c[0]))return c[1];
        if(c[1].length>=10)continue;
        for(var m=0;m<6;m++){var n=mvs(c[0],m),k=key(n);if(!seen[k]){seen[k]=1;q.push([n,c[1].concat(m)]);}}}
      return [];}
    var tries=0;do{G=[];for(i=0;i<9;i++)G.push((i/3)|0);var k=ri(6,9);while(k--)G=mvs(G,ri(0,5));tries++;}while((done(G)||plan(G).length<4)&&tries<40);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,62px) 52px;gap:5px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    var cells=[];
    for(var r=0;r<3;r++){for(var c=0;c<3;c++)cells[r*3+c]=el('div','width:62px;height:62px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:28px;color:#fff;border:2px solid rgba(255,255,255,.35);transition:background .15s',null,grid);
      (function(rr){var b=el('button',BTN+'width:52px;height:62px','▶',grid);b.setAttribute('aria-label','גלגלו שורה '+(rr+1));b.onclick=function(){go(rr);};})(r);}
    for(var c2=0;c2<3;c2++)(function(cc){var b=el('button',BTN+'width:62px;height:52px','▼',grid);b.setAttribute('aria-label','גלגלו עמודה '+(cc+1));b.onclick=function(){go(3+cc);};})(c2);
    function go(m){if(g.dead)return;G=mvs(G,m);mv++;snd(300+m*70,0,.07,'triangle');draw();}
    function draw(){for(var j=0;j<9;j++){cells[j].style.background=COL[G[j]];cells[j].textContent=SYM[G[j]];}
      if(done(G)&&!g.dead){C.sfx('ok');info.textContent='כל מדף בצבע אחד!';g.later(function(){g.win('המדפים סודרו.');},450);}
      else info.textContent='גלגולים: '+mv;}
    draw();
    g.solve=function(){var p=plan(G);p.forEach(function(m){G=mvs(G,m);});draw();};
  });
  /* סדנת היודאיקה: משקולות הנול. הכללים של קקוראסו, שורה ועמודה לפי משקל המקום */
  variant('f2_work','loomweights',function(box,g){
    head(box,'🧶 משקולות הנול','סמנו חוטים בטבלה. לכל תא יש משקל לפי מספר העמודה שלו והשורה שלו. סכום המשקלים המסומנים בכל שורה ובכל עמודה חייב להיות כמו המספר הצמוד אליה.');
    var N=4,sol=[],i,rs=[],cs=[],cur=[],cells=[],rc=[],cc=[];
    do{sol=[];for(i=0;i<16;i++)sol.push(Math.random()<.5?1:0);rs=[0,0,0,0];cs=[0,0,0,0];
      for(i=0;i<16;i++)if(sol[i]){rs[(i/4)|0]+=i%4+1;cs[i%4]+=((i/4)|0)+1;}
    }while(sol.reduce(function(a,b){return a+b;},0)<6||rs.some(function(v){return !v;})||cs.some(function(v){return !v;}));
    for(i=0;i<16;i++)cur.push(0);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:30px repeat(4,52px) 38px;gap:4px;justify-content:center;margin:10px auto;direction:ltr;align-items:center',null,box);
    var lbl='font-size:15px;color:#ffe9b0;text-align:center;';
    el('div','',null,grid);for(i=1;i<=4;i++)el('div',lbl,String(i),grid);el('div','',null,grid);
    for(var r=0;r<4;r++){el('div',lbl,String(r+1),grid);
      for(var c=0;c<4;c++)(function(q){var b=el('button',BTN+'width:52px;height:52px;font-size:22px;color:#fff',null,grid);cells[q]=b;b.onclick=function(){if(g.dead)return;cur[q]=cur[q]?0:1;snd(cur[q]?420:300,0,.05,'triangle');draw();};})(r*4+c);
      rc[r]=el('div',lbl+'font-weight:bold;font-size:18px',null,grid);}
    el('div','',null,grid);for(i=0;i<4;i++)cc[i]=el('div',lbl+'font-weight:bold;font-size:18px',null,grid);el('div','',null,grid);
    function draw(){var ok=true,a,b,sr=[0,0,0,0],sc=[0,0,0,0];
      for(i=0;i<16;i++){cells[i].textContent=cur[i]?'🧵':'';cells[i].style.background=cur[i]?'rgba(255,170,60,.4)':'rgba(255,255,255,.1)';if(cur[i]){sr[(i/4)|0]+=i%4+1;sc[i%4]+=((i/4)|0)+1;}}
      for(a=0;a<4;a++){rc[a].textContent=rs[a];rc[a].style.color=sr[a]===rs[a]?'#8f8':sr[a]>rs[a]?'#f99':'#ffe9b0';if(sr[a]!==rs[a])ok=false;
        cc[a].textContent=cs[a];cc[a].style.color=sc[a]===cs[a]?'#8f8':sc[a]>cs[a]?'#f99':'#ffe9b0';if(sc[a]!==cs[a])ok=false;}
      if(ok&&!g.dead){C.sfx('ok');info.textContent='כל הסכומים מתאימים!';g.later(function(){g.win('משקולות הנול מאוזנות.');},450);}
      else info.textContent='ירוק: הסכום מתאים. אדום: עברתם אותו.';}
    draw();
    g.solve=function(){cur=sol.slice();draw();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8);
  /* חדר הילדים: יען צעצוע שמנקר */
  try{var os=gp(OSX,0,OSZ,-PI/2),oh=new T.Group(),ob=new T.Group(),osp=0,gr=sm(0x2a2a30,.9),wh=sm(0xf4f0e6,.9),ye=sm(0xe8b840,.7);
    ad(os,gC,wood,.2,.03,.2,0,.015,0);
    ad(os,gC,ye,.015,.34,.015,.05,.2,.06);ad(os,gC,ye,.015,.34,.015,.05,.2,-.06);
    ad(os,gB,ye,.07,.015,.03,.08,.03,.06);ad(os,gB,ye,.07,.015,.03,.08,.03,-.06);
    ob.position.set(0,.4,0);os.add(ob);
    ad(ob,gS,gr,.17,.12,.11,0,0,0);ad(ob,gS,wh,.07,.07,.06,-.17,.04,0);ad(ob,gS,wh,.06,.06,.05,-.2,.0,.04);
    oh.position.set(.13,.05,0);ob.add(oh);
    ad(oh,gC,sm(0xe8b0a0,.8),.012,.22,.012,0,.11,0);
    var ohd=new T.Group();ohd.position.set(0,.23,0);oh.add(ohd);
    ad(ohd,gS,sm(0xe8b0a0,.8),.035,.03,.03,0,0,0);ad(ohd,gK,ye,.012,.05,.012,.06,-.005,0).rotation.z=-PI/2;
    ad(ohd,gS,sm(0x111111,.4),.006,.006,.006,.02,.012,.027);ad(ohd,gS,sm(0x111111,.4),.006,.006,.006,.02,.012,-.027);
    anims.push(function(t){if(!near(OSX,OSZ,6))return;osp=Math.max(0,osp-.008);
      var p=Math.max(0,Math.sin(t*.9)-.55)*2.2+osp;oh.rotation.z=-p*1.1;ohd.rotation.z=-p*.5;ob.rotation.z=Math.sin(t*1.4)*.03;});
    item('f105_ostrich',OSX,.45,OSZ,.45,['יען צעצוע 🪶 בגובה ילד. הוא ננקר באדמה כאילו מצא שם חנוכייה.','הצוואר ארוך מאוד, והראש נשאר בחלוקת העבודה של הרצפה.','ממש לא תקוע בחול. הוא רק מחפש סופגנייה.'],function(){osp=1.2;snd(380,260,.1,'square');});
    F('ostrich','f2_nurs');}catch(e){}
  /* חדר האמבטיה: דולפין צעצוע קופץ מעל אגן */
  try{var dp=gp(DPX,0,DPZ,.4),dh=new T.Group(),dc=new T.Group(),ring,dk=0,dsl=sm(0x6a8aa8,.4),dwh=sm(0xe8eef4,.5);
    ad(dp,gC,wood,.03,.35,.03,0,.2,0);ad(dp,gC,sm(0x3a6a98,.2,.1),.34,.1,.34,0,.4,0);
    ring=ad(dp,gC,sm(0x8fd0f0,.1,0,0x103040),.31,.006,.31,0,.455,0);
    dp.add(dh);dh.position.set(0,.46,0);dh.add(dc);dc.position.set(.2,0,0);dc.rotation.z=-PI/2;
    dc.scale.set(1.4,1.4,1.4);ad(dc,gS,dsl,.115,.04,.04,0,0,0);ad(dc,gS,dwh,.09,.025,.03,.01,-.015,0);
    ad(dc,gK,dsl,.014,.05,.014,.15,-.005,0).rotation.z=-PI/2;
    ad(dc,gK,dsl,.012,.04,.01,-.01,.05,0);
    var dt=ad(dc,gB,dsl,.01,.04,.07,-.13,0,0);dt.rotation.z=.3;
    ad(dc,gS,sm(0x111111,.4),.006,.006,.006,.1,.015,.03);
    anims.push(function(t){if(!near(DPX,DPZ,6))return;dk=Math.max(0,dk-.01);
      var p=(t*(.35+dk*.3))%1.6;if(p<1){dh.visible=true;dh.rotation.z=PI*(1-p);dc.rotation.x=Math.sin(p*PI)*.3;}else dh.visible=false;
      var rp=p<1?(1-Math.abs(p-.5)*2)*0.15:Math.max(0,1.2-p)*.4;ring.scale.set(.31+rp*.2,.006,.31+rp*.2);});
    item('f105_dolphin',DPX,.7,DPZ,.45,['דולפין 🐬 קופץ מעל אגן קטן, וחוזר ללא כל נטפים. אף אחד לא נרטב.','הוא קופץ בקשת מושלמת ולא מבקש גם דג.','דולפינים מפורסמים בחכמה. הוא קפץ מעל השאלה.'],function(){dk=1;snd(1200,1700,.08,'sine');});
    F('dolphin','f2_bath');}catch(e){}
  /* חדר המשחקים: אבקוס עץ עם חרוזים שמחליקים */
  try{var ab=gp(ABX,0,ABZ,PI/2),bds=[],abt=0,abn=0,tgt=[];
    ad(ab,gB,wood,.7,.04,.4,0,.55,0);for(var s=0;s<4;s++)ad(ab,gC,wood,.025,.55,.025,(s%2?.3:-.3),.275,(s<2?.16:-.16));
    var fr=sm(0x7a4a22,.6);
    ad(ab,gB,fr,.5,.02,.05,0,.58,0);ad(ab,gB,fr,.5,.02,.05,0,.97,0);ad(ab,gB,fr,.02,.4,.05,-.25,.775,0);ad(ab,gB,fr,.02,.4,.05,.25,.775,0);
    ad(ab,gB,sm(0x7a4a22,.6),.5,.02,.05,0,.6,0);
    var bc=[0xd8283a,0x2a62c8,0xe8b030,0x2f9e5a,0xf4f4ee];
    for(var rr=0;rr<5;rr++){var ry=.65+rr*.07;ad(ab,gC,metal,.004,.46,.004,0,ry,0).rotation.z=PI/2;
      for(var bi=0;bi<5;bi++){var bd=ad(ab,gS,sm(bc[rr],.4),.026,.026,.026,-.2+bi*.054,ry,0);bd.scale.set(.02,.028,.028);bds.push({o:bd,r:rr,i:bi,x:-.2+bi*.054});tgt.push(-.2+bi*.054);}}
    function setT(){for(var q=0;q<bds.length;q++){var b=bds[q],k=(abn+b.r*2)%6;b.t=b.i<k?-.21+b.i*.045:.21-(4-b.i)*.045;}}
    setT();
    anims.push(function(t){if(!near(ABX,ABZ,6))return;abt=Math.max(0,abt-.01);var tk=Math.floor(t*(.18+abt*.5));if(tk!==abn){abn=tk;setT();}
      for(var q=0;q<bds.length;q++){var b=bds[q];b.x+=(b.t-b.x)*.08;b.o.position.x=b.x;}});
    item('f105_abacus',ABX,.82,ABZ,.4,['אבקוס עץ 🧮 עם חמש שורות חרוזים צבעוניים. החרוזים מחליקים מעצמם.','אולי הם סופרים סופגניות. חשבון קשה כשאין עדיין תשובה.','כל חרוז הוא נר אחד, בדרך לשמונה.'],function(){abt=1;[700,780,860,940].forEach(function(q,i){setTimeout(function(){snd(q,0,.04,'square');},i*70);});});
    F('abacus','f2_games');}catch(e){}
  /* חדר השינה הראשי: כדור פורח תלוי מהתקרה */
  try{var bl=gp(BLX,0,BLZ,0),bg=new T.Group(),blp=0;
    ad(bl,gC,sm(0xdddddd,.9),.003,.3,.003,0,3.05,0);bl.add(bg);bg.position.set(0,2.9,0);
    ad(bg,gS,sm(0xd8283a,.6),.22,.26,.22,0,-.3,0);
    ad(bg,gC,sm(0xf4d040,.6),.2,.04,.2,0,-.3,0).scale.set(.222,.05,.222);
    ad(bg,gK,sm(0x2a62c8,.6),.12,.16,.12,0,-.58,0).rotation.x=PI;
    ad(bg,gB,sm(0x9a6a3a,.8),.1,.07,.1,0,-.88,0);
    for(var rp2=0;rp2<4;rp2++)ad(bg,gC,sm(0x444444,.8),.003,.15,.003,(rp2%2?.04:-.04),-.76,(rp2<2?.04:-.04));
    anims.push(function(t){if(!near(BLX,BLZ,7))return;blp=Math.max(0,blp-.01);bg.rotation.z=Math.sin(t*.8)*(.05+blp*.1);bg.rotation.x=Math.cos(t*.6)*(.04+blp*.08);bg.rotation.y=t*.15+blp*Math.sin(t*5)*.2;bg.position.y=2.9+Math.sin(t*1.1)*.03;});
    item('f105_hotair',BLX,2.4,BLZ,.5,['כדור פורח 🎈 קטן תלוי מהתקרה. הסל צנוע, אבל האוויר חם.','הוא מנסה לברוח דרך הארובה כבר שנים.','נוסע יחיד: דוב ממולא. הוא ביקש מושב ליד החלון.'],function(){blp=1;snd(300,560,.12,'sine');});
    F('hotair','f2_master');}catch(e){}
});
