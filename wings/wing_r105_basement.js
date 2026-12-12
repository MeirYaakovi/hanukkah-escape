addWing('r105_basement',function(C){
  /* ריצה 105: מרתף. שני משחקים חדשים (50/50; CASTLE.r105force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r105_'+k]=room;C.feats.push('r105:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r105=1;root.userData.r105root=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[],cxz=[0,0];function near(x,z,r){var dx=cxz[0]-x,dz=cxz[1]-z;return dx*dx+dz*dz<(r||10)*(r||10);}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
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
      if(old&&!C.r105force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r105games=C.r105games||{};C.r105games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=ri(0,i),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  /* חדר הכביסה: "מדחומי מייבש" - ממלאים מדחומים מהנורה כלפי מעלה, כך שמספר המשבצות החמות בכל שורה ועמודה יתאים למספרים בשוליים */
  variant('b_laundry','dryertherm',function(box,g){
    head(box,'🌡️ מדחומי מייבש','בלוח יש מדחומים בצבעים שונים. כל מדחום מתמלא ברצף מהנורה (העיגול) ואילך. לחצו על משבצת כדי למלא את המדחום עד אליה, ולחיצה על המשבצת האחרונה המלאה מורידה אותה. המספרים בשוליים אומרים כמה משבצות חמות צריכות להיות בכל שורה ובכל עמודה.');
    var N=5,th,lv,rc,cc,sol,over=false,PAL=['#e07a5f','#3d9be9','#81b29a','#d4a017','#b57edc','#e58fb0','#6fc7c7','#a0a0a0'];
    var wrap=el('div','display:grid;grid-template-columns:repeat('+(N+1)+',46px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function gen(){var own=[],i,j;for(i=0;i<N;i++){own.push([]);for(j=0;j<N;j++)own[i].push(-1);}
      th=[];
      for(i=0;i<N;i++)for(j=0;j<N;j++){if(own[i][j]>=0)continue;
        var hz=Math.random()<.5,tries=2,cells=null;
        while(tries--&&!cells){var di=hz?0:1,dj=hz?1:0,L=ri(2,4),cs=[],a=i,b=j;
          while(cs.length<L&&a<N&&b<N&&own[a][b]<0){cs.push([a,b]);a+=di;b+=dj;}
          if(cs.length>=2)cells=cs;hz=!hz;}
        if(!cells)cells=[[i,j]];
        cells.forEach(function(c){own[c[0]][c[1]]=th.length;});
        if(Math.random()<.5)cells.reverse();th.push(cells);}
      lv=th.map(function(){return 0;});sol=th.map(function(c){return ri(0,c.length);});
      var tot=sol.reduce(function(s,x){return s+x;},0);if(tot<6||tot>17)return gen();
      rc=[];cc=[];for(i=0;i<N;i++){rc.push(0);cc.push(0);}
      th.forEach(function(c,t){for(var k=0;k<sol[t];k++){rc[c[k][0]]++;cc[c[k][1]]++;}});
      own.forEach(function(r,a){});th.own=own;}
    function cnt(){var r=[],c=[],i;for(i=0;i<N;i++){r.push(0);c.push(0);}
      th.forEach(function(cs,t){for(var k=0;k<lv[t];k++){r[cs[k][0]]++;c[cs[k][1]]++;}});return [r,c];}
    function okAll(){var x=cnt(),i;for(i=0;i<N;i++)if(x[0][i]!==rc[i]||x[1][i]!==cc[i])return false;return true;}
    function draw(){wrap.textContent='';var x=cnt(),i,j,B='width:46px;height:46px;';
      el('div',B,null,wrap);for(j=0;j<N;j++)el('div',B+'display:flex;align-items:center;justify-content:center;font-size:18px;color:'+(x[1][j]===cc[j]?'#7be08a':'#ffd470'),String(cc[j]),wrap);
      var idx={};th.forEach(function(cs,t){cs.forEach(function(c,k){idx[c[0]+','+c[1]]=[t,k];});});
      for(i=0;i<N;i++){el('div',B+'display:flex;align-items:center;justify-content:center;font-size:18px;color:'+(x[0][i]===rc[i]?'#7be08a':'#ffd470'),String(rc[i]),wrap);
        for(j=0;j<N;j++)(function(a,b){var p=idx[a+','+b],t=p[0],k=p[1],hot=k<lv[t],col=PAL[t%PAL.length];
          var c=el('button',BTN+B+'border-color:'+col+';border-width:3px;background:'+(hot?'#e8532b':'rgba(255,255,255,.07)')+';font-size:14px;'+(k===0?'border-radius:50%;':''),k===0?'●':'',wrap);
          c.onclick=function(){if(g.dead||over)return;lv[t]=(lv[t]===k+1)?k:k+1;C.sfx('pick');blip(240+lv[t]*60,0,.05);draw();if(okAll())fin();};})(i,j);}
      info.textContent=over?'המייבש חם בדיוק כמו שצריך!':'';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('כל המדחומים מכוילים.');},500);}
    gen();draw();
    g.solve=function(){lv=sol.slice();draw();if(okAll())fin();};
  });
  /* מחסן חנוכה: "הצפת ארגזים" - צובעים את האזור שמתחיל בפינה העליונה בצבע אחר, והוא בולע שכנים בצבע הזה. צריך לצבוע את כל הלוח בצבע אחד במספר מהלכים מוגבל */
  variant('b_storage','crateflood',function(box,g){
    head(box,'🎨 הצפת ארגזים','האזור שבפינה הימנית העליונה צובע את עצמו: לחצו על צבע, והאזור כולו יהפוך אליו ויבלע כל ארגז צמוד בצבע הזה. צבעו את כל המחסן בצבע אחד לפני שנגמרים המהלכים.');
    var N=6,K=5,CO=['#e5484d','#3e8ef0','#f2c230','#43b86a','#a86be0'],SY=['●','▲','■','◆','★'],s0,v,left,max,over=false,gr0,gr,bar,info;
    gr=el('div','display:grid;grid-template-columns:repeat('+N+',42px);gap:2px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    bar=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:6px 0',null,box);
    info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff;margin:4px 0',null,box);
    function reg(a){var seen={},st=[[0,N-1]],c=a[0][N-1],r=[];seen['0,'+(N-1)]=1;
      while(st.length){var p=st.pop();r.push(p);[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var i=p[0]+d[0],j=p[1]+d[1];if(i<0||j<0||i>=N||j>=N||seen[i+','+j]||a[i][j]!==c)return;seen[i+','+j]=1;st.push([i,j]);});}
      return r;}
    function apply(a,c){var r=reg(a);r.forEach(function(p){a[p[0]][p[1]]=c;});}
    function cp(a){return a.map(function(r){return r.slice();});}
    function done(a){for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(a[i][j]!==a[0][N-1])return false;return true;}
    function greedy(a){var n=0;while(!done(a)&&n<60){var best=-1,bs=-1;for(var c=0;c<K;c++){if(c===a[0][N-1])continue;var t=cp(a);apply(t,c);var s=reg(t).length;if(s>bs){bs=s;best=c;}}apply(a,best);n++;}return n;}
    function draw(){gr.textContent='';var i,j;for(i=0;i<N;i++)for(j=0;j<N;j++)el('div','width:42px;height:42px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:16px;color:rgba(0,0,0,.45);background:'+CO[v[i][j]],SY[v[i][j]],gr);
      bar.textContent='';for(var c=0;c<K;c++)(function(c){var b=el('button',BTN+'width:52px;height:52px;background:'+CO[c]+';color:rgba(0,0,0,.55);font-size:20px',SY[c],bar);
        b.onclick=function(){if(g.dead||over)return;pick(c);};})(c);
      info.textContent=over?'כל המחסן באותו צבע!':'מהלכים שנותרו: '+left;}
    function pick(c){if(c===v[0][N-1]||left<=0)return;apply(v,c);left--;C.sfx('pick');blip(300+c*80,0,.05);
      if(done(v)){over=true;draw();blip(600,900,.15);g.later(function(){g.win('המחסן נצבע כולו.');},500);return;}
      draw();if(left<=0){info.textContent='נגמרו המהלכים. מתחילים מחדש...';g.later(function(){v=cp(s0);left=max;draw();},1100);}}
    function gen(){do{s0=[];for(var i=0;i<N;i++){s0.push([]);for(var j=0;j<N;j++)s0[i].push(ri(0,K-1));}}while(done(s0));
      max=greedy(cp(s0))+2;v=cp(s0);left=max;draw();}
    gen();
    g.solve=function(){v=cp(s0);var n=0;while(!done(v)&&n<60){var best=-1,bs=-1;for(var c=0;c<K;c++){if(c===v[0][N-1])continue;var t=cp(v);apply(t,c);var s=reg(t).length;if(s>bs){bs=s;best=c;}}apply(v,best);n++;}
      over=true;draw();g.later(function(){g.win('המחסן נצבע כולו.');},300);};
  });

  /* ===== חפצים ===== */
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  /* חדר הכביסה: מכונת כביסה עם תוף מסתובב וכביסה צבעונית */
  try{var q1=gp(-13.25,0,36.5,PI/2),drum=new T.Group(),l1=0,sp1=1,ang=0;
    ad(q1,gB,sm(0xe8eaee,.4,.2),.62,.85,.6,0,.43,0);ad(q1,gB,sm(0x9aa4b4,.4,.3),.62,.1,.02,0,.78,.31);
    ad(q1,gC,sm(0x445,.5,.5),.2,.02,.2,0,.09,.31).rotation.x=PI/2;
    ad(q1,gC,sm(0x88a0c0,.3,.6),.23,.03,.23,0,.45,.3).rotation.x=PI/2;
    drum.position.set(0,.45,.3);q1.add(drum);
    var cl=[0xe05a5a,0x5a8ae0,0xf0d050,0x60c070];
    for(var i=0;i<4;i++){ad(drum,gS,sm(cl[i],.9),.06,.05,.03,Math.cos(i*1.57+.5)*.1,Math.sin(i*1.57+.5)*.1,.02);}
    ad(q1,gC,glass(0xaaccee,.35),.22,.02,.22,0,.45,.325).rotation.x=PI/2;
    var knob=ad(q1,gC,sm(0xdd5533,.5),.025,.02,.025,.2,.78,.32);knob.rotation.x=PI/2;
    anims.push(function(t){if(!near(-13.25,36.5,9))return;var dt=Math.min(.1,t-l1);l1=t;sp1=Math.max(1,sp1-dt*1.2);ang+=dt*1.6*sp1;drum.rotation.z=ang;q1.position.x=-13.25+(sp1>1.5?.004*Math.sin(t*50):0);});
    item('b105_washer',-13.25,.45,36.5,.8,['מכונת כביסה 🧺 מסובבת תוף של גרביים צבעוניים. מישהו שכח אותה דלוקה.','סחיטה! המכונה רועדת ומסתובבת מהר.','כל כביסה בטירה נגמרת בגרב אחד חסר.'],function(){sp1=5;blip(200,320,.1);});
    F('obj_washer','b_laundry');}catch(e){console.error('r105 washer',e);}
  /* מחסן חנוכה: ג'ק בקופסה שקופץ כשלוחצים */
  try{var q2=gp(12.9,0,26.0,-PI/2),jk=new T.Group(),l2=0,pop=0,lid,jb=0;
    ad(q2,gB,sm(0x8a3a2a,.8),.7,.5,.7,0,.25,0);ad(q2,gB,sm(0x3a6ac0,.7),.5,.3,.5,0,.65,0);
    ad(q2,gB,sm(0xe0b030,.6),.52,.04,.52,0,.5,0);
    jk.position.set(0,.8,0);q2.add(jk);var sp=ad(jk,gC,sm(0xaaaaaa,.4,.6),.015,.15,.015,0,.05,0);
    ad(jk,gS,sm(0xf4c8a0,.6),.09,.09,.09,0,.22,0);ad(jk,gK,sm(0xd04040,.6),.07,.14,.07,0,.37,0);
    ad(jk,gS,sm(0xffffff,.5),.02,.02,.02,0,.5,0);ad(jk,gS,sm(0x222222,.5),.012,.012,.012,-.03,.24,.08);ad(jk,gS,sm(0x222222,.5),.012,.012,.012,.03,.24,.08);ad(jk,gS,sm(0xd03030,.5),.02,.01,.01,0,.19,.085);
    lid=new T.Group();lid.position.set(-.26,.5,0);q2.add(lid);ad(lid,gB,sm(0xe0b030,.6),.52,.04,.52,.26,0,0);
    function setP(p){jk.scale.y=.2+p*.8;jk.position.y=.55+p*.25;lid.rotation.z=p*1.4;}setP(0);
    anims.push(function(t){if(!near(12.9,26,9))return;var dt=Math.min(.1,t-l2);l2=t;
      if(pop>0){pop=Math.max(0,pop-dt);setP(Math.min(1,pop*3)*(1+.12*Math.sin(t*18)));jb=1;}else if(jb){jb=Math.max(0,jb-dt*3);setP(jb*.0);if(jb<=0)setP(0);}});
    item('b105_jackbox',12.9,.7,26.0,.8,['ג\'ק בקופסה 🤡 סגור היטב. הידית נראית מפתה.','פיצוץ! הליצן קפץ והקפיץ קפץ אחריו.','הוא חוזר לקופסה בעצמו. מנומס.'],function(){pop=1.6;blip(700,1000,.08);});
    F('obj_jackbox','b_storage');}catch(e){console.error('r105 jackbox',e);}
  /* היקב: אוגר בגלגל ריצה */
  try{var q3=gp(-13.1,0,25.2,PI/2),wh=new T.Group(),l3=0,ham,sp3=1,wa=0;
    ad(q3,gB,sm(0x6a4a2a,.9),.7,.5,.5,0,.25,0);
    ad(q3,gB,glass(0xddeeff,.07),.64,.4,.44,0,.72,0);ad(q3,gB,sm(0x666,.5,.5),.66,.02,.46,0,.93,0);
    wh.position.set(.0,.72,0);q3.add(wh);var tr=new T.Mesh(new T.TorusGeometry(.17,.012,4,18),sm(0xaa9988,.5,.4));wh.add(tr);
    for(var wi=0;wi<4;wi++){var sk=ad(wh,gB,sm(0xaa9988,.5,.4),.01,.34,.01,0,0,0);sk.rotation.z=wi*PI/4;}
    ham=new T.Group();ham.position.set(0,.6,0);q3.add(ham);ad(ham,gS,sm(0xe0b070,.9),.07,.05,.05,0,.04,0);ad(ham,gS,sm(0xe0b070,.9),.04,.04,.04,.07,.07,0);ad(ham,gS,sm(0xffffff,.9),.03,.02,.02,-.01,.04,.04);
    ad(ham,gS,sm(0x222222,.5),.007,.007,.007,.1,.08,.02);
    ad(q3,gS,sm(0xd8b878,.9),.1,.03,.06,-.22,.52,0);
    anims.push(function(t){if(!near(-13.1,25.2,9))return;var dt=Math.min(.1,t-l3);l3=t;sp3=Math.max(1,sp3-dt*.8);wa+=dt*2.2*sp3;wh.rotation.z=-wa;ham.position.y=.6+.01*Math.abs(Math.sin(wa*3));ham.rotation.z=.12*Math.sin(wa*3);});
    item('b105_hamster',-13.1,.7,25.2,.8,['אוגר 🐹 רץ בגלגל כל הלילה. הוא לא מתקדם, אבל הוא מאושר.','הוא האיץ! הגלגל מזמזם.','אוגר אחד, גלגל אחד, אפס בעיות.'],function(){sp3=4;blip(900,1200,.07);});
    F('obj_hamster','b_cellar');}catch(e){console.error('r105 hamster',e);}
  /* הכספת: שעון מטוטלת על הקיר */
  try{var q4=gp(4.35,0,34.0,-PI/2),pen=new T.Group(),l4=0,ks=0;
    ad(q4,gB,sm(0x4a2e1a,.7),.4,1.3,.14,0,1.5,0);ad(q4,gB,sm(0x2a1a10,.8),.3,.9,.02,0,1.3,.075);
    ad(q4,gC,sm(0xf4ecd0,.6),.15,.02,.15,0,1.95,.075).rotation.x=PI/2;
    var hh=ad(q4,gB,sm(0x111111,.5),.01,.07,.005,0,1.95,.09),mh=ad(q4,gB,sm(0x111111,.5),.008,.1,.005,0,1.95,.09);
    pen.position.set(0,1.62,.09);q4.add(pen);ad(pen,gC,sm(0xd4a82a,.3,.8),.006,.35,.006,0,-.17,0);ad(pen,gC,sm(0xd4a82a,.3,.8),.07,.012,.07,0,-.36,0).rotation.x=PI/2;
    anims.push(function(t){if(!near(4.35,34,9))return;var dt=Math.min(.1,t-l4);l4=t;ks=Math.max(0,ks-dt*.5);pen.rotation.z=(.35+ks*.5)*Math.sin(t*3.1);mh.rotation.z=-t*.1;hh.rotation.z=-t*.01;});
    item('b105_clock',4.35,1.5,34.0,.8,['שעון מטוטלת 🕰️ מתקתק בכספת. הזמן כאן הולך לאט, כמו בכל מקום עם זהב.','המטוטלת התנדנדה הרבה יותר. גם הזמן נבהל.','תק, תק, תק. אף אחד לא סידר אותו מאז החנוכה הקודמת.'],function(){ks=1;blip(500,400,.06);});
    F('obj_clock','b_vault');}catch(e){console.error('r105 clock',e);}
  }catch(e){console.error('r105_basement',e);}
});
