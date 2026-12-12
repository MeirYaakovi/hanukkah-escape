addWing('r97_floor2',function(C){
  /* ריצה 97: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r97force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var BSX=6.1,BSZ=-19.4,SHX=10.9,SHZ=-28.4,FRX=-4.8,FRZ=-19.15,FDX=-4.95,FDZ=-31.55;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r97_'+k]=room;C.feats.push('r97:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r97=1;C.scene.add(root);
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
      if(old&&!C.r97force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR95=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r97games=C.r97games||{};C.r97games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});



  /* ===== משחקים ===== */
  /* סדנת התפירה: שורות הבד. מסובבים שורות ועמודות של 3x3 עד שהצבעים מסודרים כמו בדוגמה */
  variant('f2_work','clothrows',function(box,g){
    head(box,'🧵 שורות הבד','הזיזו שורה או עמודה של הבד בחצים (הקצה חוזר מהצד השני) עד שהסדר זהה לדוגמה הקטנה.');
    var COL=['#d8283a','#f08a24','#f0d028','#38a048','#2a62c8','#8a3ab8','#8a5a32','#2a2a30','#f4f4ee'];
    var a=[0,1,2,3,4,5,6,7,8],hist=[],i,k;
    function mv(t,ix,s){var b=a.slice(),j;for(j=0;j<3;j++){if(t==='r')b[ix*3+(j+s+3)%3]=a[ix*3+j];else b[((j+s+3)%3)*3+ix]=a[j*3+ix];}a=b;}
    for(i=0;i<8||a.every(function(v,j){return v===j;});i++){var t=ri(0,1)?'r':'c',ix=ri(0,2),s=ri(0,1)?1:-1;mv(t,ix,s);hist.push([t,ix,-s]);}
    var moves=0,info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    el('div','font-size:13px;opacity:.8;text-align:center','הדוגמה:',box);
    var ref=el('div','display:grid;grid-template-columns:repeat(3,22px);gap:2px;justify-content:center;margin:2px auto 6px;direction:ltr',null,box);
    for(i=0;i<9;i++){var rc=el('div','width:22px;height:22px;border-radius:4px;background:'+COL[i],null,ref);}
    var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;margin:6px auto;direction:ltr',null,box),cells=[];
    var SB=BTN+'width:52px;height:52px;font-size:20px;';
    function mk(txt,f){var b=el('button',SB,txt,grid);b.onclick=function(){if(g.dead)return;f();};return b;}
    function press(t,ix,s){mv(t,ix,s);moves++;snd(330+ix*60+(t==='c'?90:0),0,.06,'triangle');draw();}
    var r;
    for(r=0;r<3;r++)(function(r){mk('◀',function(){press('r',r,-1);});for(var c=0;c<3;c++){var d=el('div','width:52px;height:52px;border-radius:8px;border:2px solid rgba(255,255,255,.3)',null,grid);cells[r*3+c]=d;}mk('▶',function(){press('r',r,1);});})(r);
    for(i=0;i<5;i++)(function(i){if(i>=1&&i<=3)mk('▲',function(){press('c',i-1,-1);});else el('div','',null,grid);})(i);
    for(i=0;i<5;i++)(function(i){if(i>=1&&i<=3)mk('▼',function(){press('c',i-1,1);});else el('div','',null,grid);})(i);
    function draw(){var ok=true;for(var j=0;j<9;j++){cells[j].style.background=COL[a[j]];if(a[j]!==j)ok=false;}
      if(ok&&!g.dead){C.sfx('ok');info.textContent='הבד מסודר!';g.later(function(){g.win('שורות הבד סודרו.');},450);}
      else info.textContent='מהלכים: '+moves;}
    draw();
    g.solve=function(){for(var j=hist.length-1;j>=0;j--)mv(hist[j][0],hist[j][1],hist[j][2]);draw();};
  });
  /* ספריית העיון: ספרני האמת. כל אחד אומר משפט על חברו; דובר אמת תמיד אומר אמת ושקרן תמיד משקר */
  variant('f2_lib','truthkeepers',function(box,g){
    head(box,'📚 ספרני האמת','שלושה ספרנים: דובר אמת תמיד אומר אמת, שקרן תמיד משקר. לפי מה שהם אומרים זה על זה, קבעו מי מהם מי. בשני סבבים.');
    var NM=['אבי','דני','רון','גיל','עומר','נדב'],round=0,names,sayT,truth,ans,btns,info,area;
    var KIND=[
      function(n,p,q,r){return n[q]+' הוא דובר אמת';},function(n,p,q,r){return n[q]+' הוא שקרן';},
      function(n,p,q,r){return n[q]+' ו'+n[r]+' שניהם דוברי אמת';},function(n,p,q,r){return 'לפחות אחד מ'+n[q]+' ו'+n[r]+' הוא שקרן';},
      function(n,p,q,r){return n[q]+' ואני מאותו סוג';},function(n,p,q,r){return n[q]+' ו'+n[r]+' שונים זה מזה';}];
    var KF=[function(v,p,q,r){return v[q];},function(v,p,q,r){return !v[q];},function(v,p,q,r){return v[q]&&v[r];},function(v,p,q,r){return !v[q]||!v[r];},function(v,p,q,r){return v[q]===v[p];},function(v,p,q,r){return v[q]!==v[r];}];
    function solvesFor(st){var out=[],m;for(m=0;m<8;m++){var v=[m&1,(m>>1)&1,(m>>2)&1],ok=true;
      for(var p=0;p<3;p++){if(!!v[p]!==!!KF[st[p].k](v,p,st[p].q,st[p].r))ok=false;}if(ok)out.push(v);}return out;}
    function gen(){var tries=0,pool,st,s;do{pool=NM.slice().sort(function(){return Math.random()-.5;});names=pool.slice(0,3);st=[];
        for(var p=0;p<3;p++){var o=[0,1,2].filter(function(q){return q!==p;});if(ri(0,1))o.reverse();st[p]={k:ri(0,5),q:o[0],r:o[1]};}
        s=solvesFor(st);tries++;}while(s.length!==1&&tries<2000);
      if(s.length!==1){names=['אבי','דני','רון'];st=[{k:1,q:1,r:2},{k:0,q:2,r:0},{k:3,q:0,r:1}];s=solvesFor(st);}
      sayT=st;truth=s[0];}
    function build(){gen();ans=[-1,-1,-1];box.querySelectorAll('.r97q').forEach(function(e){e.remove();});
      area=el('div','',null,box);area.className='r97q';
      info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','סבב '+(round+1)+' מתוך 2',area);
      btns=[];
      for(var p=0;p<3;p++)(function(p){var row=el('div','display:flex;align-items:center;gap:8px;margin:8px 0;justify-content:center',null,area);
        el('div','flex:1;font-size:15px;line-height:1.35;text-align:right','📖 '+names[p]+': "'+KIND[sayT[p].k](names,p,sayT[p].q,sayT[p].r)+'."',row);
        var b=el('button',BTN+'padding:0 12px;width:104px;font-size:16px','?',row);btns[p]=b;
        b.onclick=function(){if(g.dead)return;ans[p]=ans[p]===1?0:1;snd(400+ans[p]*200,0,.05,'triangle');draw();};})(p);
      var ck=el('button',BTN+'padding:0 20px;display:block;margin:10px auto','🔎 בדיקה',area);ck.onclick=function(){check();};
      draw();}
    function draw(){for(var p=0;p<3;p++){btns[p].textContent=ans[p]<0?'?':ans[p]?'דובר אמת':'שקרן';btns[p].style.background=ans[p]<0?'rgba(255,255,255,.1)':ans[p]?'rgba(80,200,110,.35)':'rgba(220,90,90,.35)';}}
    function check(){if(g.dead)return;if(ans.some(function(v){return v<0;})){info.textContent='קבעו לכל ספרן אמת או שקר.';C.sfx('bad');return;}
      if(ans.every(function(v,p){return v===truth[p];})){round++;C.sfx('ok');if(round>=2){info.textContent='נכון!';g.later(function(){g.win('הספרנים פוענחו.');},450);}else build();}
      else{C.sfx('bad');info.textContent='יש סתירה במה שהם אומרים. נסו שוב.';}}
    build();
    g.solve=function(){var n=0,r0=round;while(!g.dead&&round<2&&n++<3){for(var p=0;p<3;p++)ans[p]=truth[p];draw();check();}};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8);
  /* חדר הילדים: אוטובוס צעצוע צהוב נוסע הלוך וחזור על הרצפה */
  try{var bs=gp(BSX,0,BSZ,0),bb=new T.Group(),wh=[],bhorn=0,bye=sm(0xf4c820,.5),bblk=sm(0x222222,.7);bs.add(bb);
    ad(bb,gB,bye,.62,.2,.22,0,.15,0);ad(bb,gB,bye,.48,.06,.2,-.04,.28,0);
    for(var w=0;w<4;w++)ad(bb,gB,sm(0x9ad4f0,.2,.1),.08,.07,.225,-.2+w*.12,.2,0);
    ad(bb,gB,sm(0xd8283a,.6),.62,.02,.225,0,.12,0);
    ad(bb,gS,sm(0xfff2b0,.4,0,0x886600),.025,.025,.025,.31,.12,.07);ad(bb,gS,sm(0xfff2b0,.4,0,0x886600),.025,.025,.025,.31,.12,-.07);
    for(var q=0;q<4;q++){var wg=new T.Group();wg.position.set(q<2?.19:-.19,.06,q%2?.115:-.115);bb.add(wg);ad(wg,gC,bblk,.06,.03,.06,0,0,0).rotation.x=PI/2;ad(wg,gB,sm(0xdddddd,.5),.012,.06,.032,0,0,0);wh.push(wg);}
    anims.push(function(t){if(!near(BSX,BSZ,6))return;bhorn=Math.max(0,bhorn-.012);var p=Math.sin(t*.35+1),sp=1+bhorn*3;
      bs.position.x=BSX+p*.35;bb.rotation.y=Math.cos(t*.35+1)>0?0:PI;bb.position.y=Math.abs(Math.sin(t*9*sp))*.006+bhorn*Math.abs(Math.sin(t*20))*.03;
      for(var k=0;k<4;k++)wh[k].rotation.z=-t*8*(Math.cos(t*.35+1)>0?-1:1)*sp;});
    item('f97_bus',BSX,.25,BSZ,.5,['אוטובוס צעצוע צהוב 🚌 נוסע הלוך וחזור על השטיח. הנהג אומר שהוא מכיר רק קו אחד.','ביפ ביפ! כל הילדים עולים, אבל התחנה הבאה היא אותה תחנה.','הוא תמיד בזמן, כי הוא תמיד באותו מקום.'],function(){bhorn=1;[420,420,520].forEach(function(q,i){setTimeout(function(){snd(q,0,.12,'square');},i*130);});});
    F('bus','f2_nurs');}catch(e){}
  /* חדר המוזיקה: שופר על כן, לחיצה משמיעה תקיעה וטבעות קול */
  try{var sh=gp(SHX,0,SHZ,-PI/2),rings=[],shb=0,shg=new T.Group(),hrn=sm(0xb89050,.55);
    for(var l=0;l<3;l++){var an=l*2.094;ad(sh,gC,wood,.015,.55,.015,Math.cos(an)*.12,.28,Math.sin(an)*.12).rotation.z=-Math.cos(an)*.1;}
    ad(sh,gC,sm(0x7a4a28,.6),.16,.025,.16,0,.56,0);sh.add(shg);shg.position.set(0,.66,0);
    for(var s=0;s<6;s++){var ph=s/5,rr=.035+ph*.04;var sg=ad(shg,gC,hrn,rr,.1,rr,-.2+ph*.38,Math.sin(ph*PI*.9)*.07-ph*.02,0);sg.rotation.z=PI/2-Math.sin(ph*PI*.9)*.28*(1-ph*.6)+ph*.25;}
    ad(shg,gC,sm(0x2a1a0c,.8),.03,.01,.03,.2,-.005,0).rotation.z=PI/2;
    var rgG=new T.TorusGeometry(1,.05,6,18);
    for(var rg=0;rg<3;rg++){var rm=new T.MeshBasicMaterial({color:0xffe9b0,transparent:true,opacity:0,depthWrite:false}),rmesh=new T.Mesh(rgG,rm);rmesh.rotation.y=PI/2;rmesh.position.set(.22,0,0);rmesh.visible=false;shg.add(rmesh);rings.push(rmesh);}
    anims.push(function(t){if(!near(SHX,SHZ,6))return;shb=Math.max(0,shb-.008);shg.rotation.z=Math.sin(t*1.1)*.02+shb*Math.sin(t*30)*.03;
      for(var k=0;k<3;k++){var p=shb>0?((1-shb)*1.4-k*.2):-1,m=rings[k];if(p>0&&p<1){m.visible=true;m.scale.setScalar(.04+p*.35);m.position.x=.22+p*.3;m.material.opacity=(1-p)*.7;}else m.visible=false;}});
    item('f97_shofar',SHX,.7,SHZ,.45,['שופר איל 🎺 על כן עץ. הוא מחכה לתקיעה הגדולה של ראש השנה, אבל בחנוכה הוא קצת מצונן.','תקיעה! נשמע בכל הקומה, ועכשיו כל הנרות הזדקפו.','הוא מזכיר שחנוכה אינו חג שופר, אבל הוא בא לבקר.'],function(){shb=1;[196,196,262].forEach(function(q,i){setTimeout(function(){snd(q,0,.3,'sawtooth');},i*260);});});
    F('shofar','f2_music');}catch(e){}
  /* חדר השינה הראשי: קערת פירות עם זבוב מזמזם */
  try{var fr=gp(FRX,0,FRZ,0),fly,fzz=0,fbl;
    ad(fr,gC,wood,.2,.02,.2,0,.74,0);ad(fr,gC,wood,.03,.36,.03,0,.56,0);ad(fr,gC,wood,.12,.02,.12,0,.38,0);
    ad(fr,new T.SphereGeometry(1,12,6,0,PI*2,PI/2,PI/2),sm(0x2a62a8,.3,.2),.17,.09,.17,0,.92,0);
    fbl=[];[[.0,.01,0xd8283a,.06],[.07,.0,0xf08a24,.06],[-.07,-.01,0x78b830,.055],[.02,.0,0xf0d028,.05]].forEach(function(f,i){fbl.push(ad(fr,gS,sm(f[2],.5),f[3],f[3],f[3],f[0],.94+(i%2)*.06,f[1]+(i>1?.05:-.04)));});
    ad(fr,gC,sm(0x4a2a12,.8),.006,.03,.006,0,1.07,-.03);
    fly=new T.Group();fr.add(fly);ad(fly,gS,sm(0x1a1a1a,.6),.012,.01,.016,0,0,0);ad(fly,gB,sm(0xdde8f0,.2),.02,.001,.012,.012,.01,0);ad(fly,gB,sm(0xdde8f0,.2),.02,.001,.012,-.012,.01,0);
    anims.push(function(t){if(!near(FRX,FRZ,5))return;fzz=Math.max(0,fzz-.01);var w=1.6+fzz*2.5,a=t*w;
      fly.position.set(Math.cos(a)*.25+Math.sin(a*2.3)*.04,1.18+Math.sin(a*1.7)*.07,Math.sin(a)*.25);fly.rotation.y=-a+PI/2;fly.children[1].rotation.z=Math.sin(t*90)*.6;fly.children[2].rotation.z=-Math.sin(t*90)*.6;
      for(var k=0;k<4;k++)fbl[k].rotation.z=fzz*Math.sin(t*14+k)*.3;});
    item('f97_fruitbowl',FRX,.95,FRZ,.35,['קערת פירות 🍎 על עמוד. זבוב אחד כבר חגג כאן שלוש חנוכות.','ז-זזזזז. הזבוב טוען שהוא רק בא לבדוק את התפוח.','בחנוכה אוכלים סופגניות, אבל התפוח מקווה לנס קטן.'],function(){fzz=1;snd(520,560,.25,'sawtooth');});
    F('fruitbowl','f2_master');}catch(e){}
  /* המרפסת: מזין ציפורים על עמוד עם ציפור מנקרת */
  try{var fd=gp(FDX,0,FDZ,0),brd=new T.Group(),bfl=0,bwl,bwr,seeds=[];
    ad(fd,gC,wood,.025,.9,.025,0,.45,0);ad(fd,gB,sm(0x8a5a2a,.7),.3,.12,.22,0,.95,0);
    ad(fd,gB,sm(0x3a6a8a,.5),.34,.02,.26,0,1.04,0).rotation.z=.18;ad(fd,gB,sm(0x3a6a8a,.5),.34,.02,.26,0,1.04,0).rotation.z=-.18;
    ad(fd,gB,sm(0xc8a850,.9),.26,.02,.18,0,1.02,0);
    for(var sd=0;sd<3;sd++){var sdm=ad(fd,gS,sm(0xe8c860,.7),.01,.01,.01,0,0,0);sdm.visible=false;seeds.push(sdm);}
    fd.add(brd);brd.position.set(.2,1.0,0);
    ad(brd,gS,sm(0xd85030,.7),.05,.045,.04,0,.04,0);ad(brd,gS,sm(0xd85030,.7),.028,.028,.028,.045,.08,0);ad(brd,gK,sm(0xf0b020,.5),.008,.025,.008,.08,.08,0).rotation.z=-PI/2;
    ad(brd,gK,sm(0xb04020,.7),.01,.05,.01,-.07,.03,0).rotation.z=PI/2+.3;
    bwl=ad(brd,gB,sm(0xb04020,.7),.04,.004,.05,0,.06,.04);bwr=ad(brd,gB,sm(0xb04020,.7),.04,.004,.05,0,.06,-.04);
    anims.push(function(t){if(!near(FDX,FDZ,6))return;bfl=Math.max(0,bfl-.01);var pk=Math.max(0,Math.sin(t*2.2));brd.rotation.z=-pk*.5;brd.position.y=1.02+bfl*Math.abs(Math.sin(t*14))*.12;
      bwl.rotation.x=bfl*Math.sin(t*40)*.9;bwr.rotation.x=-bfl*Math.sin(t*40)*.9;
      for(var k=0;k<3;k++){var p=((t*.7+k*.33)%1);seeds[k].visible=pk>.5&&p<.8;seeds[k].position.set(.1-k*.04,1.0-p*.9,(k-1)*.03);}});
    item('f97_feeder',FDX,1.0,FDZ,.4,['מזין ציפורים 🐦 על עמוד. אדום החזה מגיע בכל בוקר ומנקר בשקט.','ציף ציף! הוא אומר שהזרעים הכי טובים בחנוכה.','הציפור מנקרת בקצב קבוע, כמו מטרונום עם כנפיים.'],function(){bfl=1;snd(1800,2200,.06,'sine');setTimeout(function(){snd(2100,1700,.06,'sine');},160);});
    F('feeder','f2_balc');}catch(e){}
});
