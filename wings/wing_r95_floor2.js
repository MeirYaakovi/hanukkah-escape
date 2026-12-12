addWing('r95_floor2',function(C){
  /* ריצה 95: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r95force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var FBX=-2.35,FBZ=-21.8,TPX=-5.3,TPZ=-23.6,PGX=-1.95,PGZ=-25.8,CRX=6.8,CRZ=-23.7;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r95_'+k]=room;C.feats.push('r95:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r95=1;C.scene.add(root);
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
      if(old&&!C.r95force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR95=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r95games=C.r95games||{};C.r95games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});



  /* ===== משחקים ===== */
  /* חדר המשחקים: ריבוע קסם 3x3, כל שורה עמודה ואלכסון מסתכמים ל-15 */
  variant('f2_games','magicsq',function(box,g){
    head(box,'🔢 ריבוע הקסם','הציבו את המספרים 1 עד 9 במשבצות כך שכל שורה, כל עמודה ושני האלכסונים יסתכמו ל-15. לחיצה על משבצת מחליפה את המספר שבה.');
    var base=[2,7,6,9,5,1,4,3,8],sol=base.slice(),i,k;
    function rot(a){var r=[];for(var y=0;y<3;y++)for(var x=0;x<3;x++)r[y*3+x]=a[(2-x)*3+y];return r;}
    k=ri(0,3);while(k--)sol=rot(sol);
    if(Math.random()<.5){sol=[sol[2],sol[1],sol[0],sol[5],sol[4],sol[3],sol[8],sol[7],sol[6]];}
    var fixed=[],cur=[],cells=[],pool=[0,1,2,3,4,5,6,7,8];
    for(i=0;i<9;i++){fixed.push(false);cur.push(0);}
    for(i=0;i<3;i++){var q=pool.splice(ri(0,pool.length-1),1)[0];fixed[q]=true;cur[q]=sol[q];}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,60px);gap:4px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],sumEls=[];
    function sum(l){var s=0,all=true;l.forEach(function(q){if(!cur[q])all=false;s+=cur[q];});return {s:s,all:all};}
    function lab(par){return el('div','font-size:14px;color:#ffe9b0;text-align:center;line-height:60px',null,par);}
    for(var y=0;y<3;y++){for(var x=0;x<3;x++)(function(q){var b=el('button',BTN+'width:60px;height:60px;font-size:28px;color:#fff',null,grid);cells[q]=b;
        b.onclick=function(){if(g.dead||fixed[q])return;var v=cur[q];do{v=(v+1)%10;}while(v&&cur.indexOf(v)>=0);cur[q]=v;snd(300+v*60,0,.06,'triangle');draw();};})(y*3+x);
      sumEls[y]=lab(grid);}
    for(i=3;i<6;i++)sumEls[i]=lab(grid);sumEls[6]=lab(grid);
    function draw(){var ok=true,j,s;
      for(j=0;j<9;j++){cells[j].textContent=cur[j]||'';cells[j].style.background=fixed[j]?'rgba(255,214,90,.3)':'rgba(255,255,255,.1)';}
      for(j=0;j<6;j++){s=sum(L[j]);sumEls[j].textContent=s.all?s.s:'';sumEls[j].style.color=s.all&&s.s===15?'#8f8':'#ffe9b0';if(!(s.all&&s.s===15))ok=false;}
      var d1=sum(L[6]),d2=sum(L[7]);sumEls[6].textContent=d1.all?'↘'+d1.s:'';sumEls[6].style.color=d1.all&&d1.s===15?'#8f8':'#ffe9b0';
      if(!(d1.all&&d1.s===15&&d2.all&&d2.s===15))ok=false;
      if(ok&&!g.dead){C.sfx('ok');info.textContent='הכול מסתכם ל-15!';g.later(function(){g.win('ריבוע הקסם הושלם.');},450);}
      else info.textContent='מלאו את כל התשע. הצד והתחתית מציגים סכומים.';}
    draw();
    g.solve=function(){for(var j=0;j<9;j++)cur[j]=sol[j];draw();};
  });
  /* המרפסת: שביל הנרות. מחברים את 1 עד 16 בשביל רציף, כל צעד לתא סמוך (גם באלכסון) */
  variant('f2_balc','candlepath',function(box,g){
    head(box,'🕯️ שביל הנרות','התחילו מ-1 ופסעו לתא סמוך, גם באלכסון, כדי למלא את כל התאים לפי הסדר עד 16. מספרים שכבר מסומנים מראש נמצאים בתא שלהם.');
    var N=4,M=16,adj=[],i,j,sol=null,tries=0;
    for(i=0;i<M;i++){adj[i]=[];for(j=0;j<M;j++){var dx=Math.abs(i%N-j%N),dy=Math.abs((i/N|0)-(j/N|0));if(i!==j&&dx<=1&&dy<=1)adj[i].push(j);}}
    function dfs(p,u){if(p.length===M)return p;var a=adj[p[p.length-1]].filter(function(q){return !u[q];}),r;
      a.sort(function(){return Math.random()-.5;});
      for(var t=0;t<a.length;t++){u[a[t]]=1;p.push(a[t]);r=dfs(p,u);if(r)return r;p.pop();u[a[t]]=0;}return null;}
    while(!sol&&tries<50){var st=ri(0,M-1),u={};u[st]=1;sol=dfs([st],u);tries++;}
    if(!sol){sol=[0,1,2,3,7,6,5,4,8,9,10,11,15,14,13,12];}
    var gv={},pos=[2,3,4,5,6,7,8,9,10,11,12,13,14,15],kk=4;gv[sol[0]]=1;gv[sol[M-1]]=16;
    while(kk--){var n=pos.splice(ri(0,pos.length-1),1)[0];gv[sol[n-1]]=n;}
    var givenNum={};Object.keys(gv).forEach(function(c){givenNum[gv[c]]=+c;});
    var path=[sol[0]],cells=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:5px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    for(i=0;i<M;i++)(function(c){var b=el('button',BTN+'width:64px;height:64px;font-size:26px;color:#fff',null,grid);cells[c]=b;b.onclick=function(){step(c);};})(i);
    var row=el('div','display:flex;gap:10px;justify-content:center;margin-top:6px',null,box);
    var bu=el('button',BTN+'padding:0 16px','↩ צעד אחורה',row),br=el('button',BTN+'padding:0 16px','🔄 מחדש',row);
    bu.onclick=function(){if(g.dead||path.length<=1)return;path.pop();snd(260,0,.06,'triangle');draw();};
    br.onclick=function(){if(g.dead)return;path=[sol[0]];draw();};
    function step(c){if(g.dead||path.length>=M)return;var n=path.length+1,last=path[path.length-1];
      if(path.indexOf(c)>=0||adj[last].indexOf(c)<0){C.sfx('bad');return;}
      if(gv[c]&&gv[c]!==n){C.sfx('bad');info.textContent='בתא הזה כבר מסומן מספר אחר.';return;}
      if(!gv[c]&&givenNum[n]!=null){C.sfx('bad');info.textContent='המספר '+n+' מסומן מראש בתא אחר.';return;}
      path.push(c);snd(300+n*40,0,.06,'triangle');draw();}
    function draw(){var n=path.length,last=path[n-1],lm={};path.forEach(function(c,ix){lm[c]=ix+1;});
      for(var c=0;c<M;c++){var b=cells[c],p=lm[c];b.textContent=p||(gv[c]||'');
        b.style.background=p?(c===last?'rgba(255,214,90,.55)':'rgba(255,170,60,.32)'):gv[c]?'rgba(120,160,255,.28)':(n<M&&adj[last].indexOf(c)>=0?'rgba(255,255,255,.2)':'rgba(255,255,255,.08)');
        b.style.opacity=(!p&&gv[c])?.8:1;}
      if(n===M&&!g.dead){C.sfx('ok');info.textContent='השביל הושלם!';g.later(function(){g.win('שביל הנרות הושלם.');},450);}
      else info.textContent='הגעתם ל-'+n+' מתוך 16.';}
    draw();
    g.solve=function(){path=sol.slice();draw();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8);
  /* חדר המשחקים: שולחן כדורגל קטן עם מוטות נעים */
  try{var fb=gp(FBX,0,FBZ,PI/2),rods=[],ball,fsp=0,flt=0;
    for(var q=0;q<4;q++){var lx=-.36+q*.24;ad(fb,gC,wood,.025,.5,.025,(q%2?1:-1)*.45,.25,(q<2?-1:1)*.25);}
    ad(fb,gB,sm(0x3a2412,.6),1.0,.1,.62,0,.55,0);
    ad(fb,gB,sm(0x2f8a3c,.9),.9,.012,.52,0,.606,0);
    ad(fb,gB,sm(0xf4f4ee,.8),.002,.002,.5,0,.614,0).scale.set(.004,.002,.5);
    for(var r=0;r<4;r++){var rg=new T.Group();fb.add(rg);rg.position.set(-.3+r*.2,.7,0);rods.push(rg);
      var col=sm(r%2?0x2a62c8:0xd8283a,.6);
      ad(rg,gC,metal,.01,.82,.01,0,0,0).rotation.x=PI/2;
      ad(rg,gB,col,.03,.07,.025,0,-.04,-.1);ad(rg,gB,col,.03,.07,.025,0,-.04,.1);
      ad(rg,gS,sm(0x222222,.7),.025,.025,.04,0,0,.43);}
    ball=ad(fb,gS,sm(0xffffff,.4),.022,.022,.022,0,.628,0);
    anims.push(function(t){if(!near(FBX,FBZ,6))return;fsp=Math.max(0,fsp-.012);
      for(var k=0;k<4;k++){rods[k].position.z=Math.sin(t*(1.2+k*.3)+k*2)*.1;rods[k].rotation.z=fsp*Math.sin(t*20+k)*.9;}
      ball.position.x=Math.sin(t*1.1)*.38;ball.position.z=Math.sin(t*1.7+1)*.2;});
    item('f95_foosball',FBX,.65,FBZ,.5,['שולחן כדורגל ⚽ קטן. השחקנים האדומים והכחולים לא יודעים מי מוביל.','המוטות מסתובבים. הכדור מתעקש להיכנס לשער של עצמו.','תיקו שמתארך כבר שלוש חנוכות.'],function(){fsp=1;[500,420,560,640].forEach(function(q,i){setTimeout(function(){snd(q,0,.05,'square');},i*80);});});
    F('foosball','f2_hall');}catch(e){}
  /* חדר המוזיקה: תוף טימפני עם שני מקלות מתופפים */
  try{var tp=gp(TPX,0,TPZ,-.3),mk=[],skin,tpb=0,gH=new T.SphereGeometry(1,12,6,0,PI*2,PI/2,PI/2);
    for(var l=0;l<3;l++){var an=l*2.094;var lg=ad(tp,gC,sm(0x3a2a1a,.7),.018,.4,.018,Math.cos(an)*.2,.2,Math.sin(an)*.2);lg.rotation.z=-Math.cos(an)*.12;lg.rotation.x=Math.sin(an)*.12;}
    ad(tp,gH,sm(0xc87838,.35,.7),.27,.24,.27,0,.62,0);
    ad(tp,gC,sm(0xe0b040,.35,.8),.285,.02,.285,0,.62,0);
    skin=ad(tp,gC,sm(0xf4ecd4,.8),.26,.008,.26,0,.628,0);
    for(var m=0;m<2;m++){var mg=new T.Group();tp.add(mg);mg.position.set(m?.1:-.1,.9,.0);mk.push(mg);
      ad(mg,gC,sm(0x8a5a2a,.7),.008,.3,.008,0,-.15,0).rotation.x=0;ad(mg,gS,sm(0xe8d8b8,.9),.03,.03,.03,0,-.31,0);mg.rotation.z=m?-.2:.2;}
    anims.push(function(t){if(!near(TPX,TPZ,6))return;tpb=Math.max(0,tpb-.01);var sp=2.2+tpb*6;
      for(var k=0;k<2;k++){var ph=Math.sin(t*sp+k*PI);mk[k].position.y=.91+Math.max(0,ph)*.12;mk[k].rotation.x=-.15+Math.max(0,ph)*.45;}
      var hit=Math.max(0,-Math.sin(t*sp))*.5+tpb*.3;skin.scale.set(.26,.008+Math.sin(t*40)*.006*hit,.26);});
    item('f95_timpani',TPX,.7,TPZ,.45,['תוף טימפני 🥁 נחושת, עם שני מקלות רכים. הוא מתופף לבד באמבטיה, האקוסטיקה כאן מעולה.','בום עמוק. הרצפה רטטה קצת.','התוף מבקש רק דבר אחד: מעט כבוד.'],function(){tpb=1;[110,100,120,95,130].forEach(function(q,i){setTimeout(function(){snd(q,0,.18,'triangle');},i*110);});});
    F('timpani','f2_bath');}catch(e){}
  /* חדר השינה הראשי: קופת חיסכון חזיר, מטבע נופל בחריץ */
  try{var pg=gp(PGX,0,PGZ,.8),pb,coin,pwb=0,pct=0;
    ad(pg,gC,wood,.2,.04,.2,0,.42,0);for(var s=0;s<3;s++){ad(pg,gC,wood,.015,.4,.015,Math.cos(s*2.094)*.15,.2,Math.sin(s*2.094)*.15);}
    pb=new T.Group();pg.add(pb);pb.position.set(0,.6,0);
    var pk=sm(0xf0a0b0,.55);
    ad(pb,gS,pk,.17,.13,.12,0,0,0);ad(pb,gC,sm(0xe88aa0,.55),.04,.03,.04,.17,0,0).rotation.z=PI/2;
    ad(pb,gS,sm(0x222222,.5),.007,.007,.007,.145,.035,.045);ad(pb,gS,sm(0x222222,.5),.007,.007,.007,.145,.035,-.045);
    ad(pb,gK,pk,.03,.05,.03,.1,.14,.05);ad(pb,gK,pk,.03,.05,.03,.1,.14,-.05);
    for(var lg2=0;lg2<4;lg2++)ad(pb,gC,pk,.03,.06,.03,(lg2<2?.07:-.08),-.12,(lg2%2?.06:-.06));
    ad(pb,gB,sm(0x401020,.7),.06,.008,.012,-.02,.125,0);
    ad(pb,gS,pk,.02,.02,.02,-.18,.02,0);
    coin=ad(pg,gC,sm(0xe0b030,.3,.8),.025,.004,.025,-.02,1,0);coin.rotation.z=PI/2;coin.rotation.y=0;
    anims.push(function(t){if(!near(PGX,PGZ,6))return;pwb=Math.max(0,pwb-.012);pb.rotation.z=pwb*Math.sin(t*16)*.15;pb.position.y=.6+Math.abs(pwb*Math.sin(t*12))*.03;
      var p=((t*.3+pct)%1.0);var d=p*1.7;
      if(d<1){coin.visible=true;coin.position.set(-.02,.6+.125+.5*(1-d)*(1-d)*.9,0);coin.rotation.x=t*6;if(coin.position.y<.74)coin.visible=false;}else coin.visible=false;});
    item('f95_piggy',PGX,.65,PGZ,.35,['קופת חיסכון 🐷 על שרפרף. מדי פעם מטבע נופל פנימה בקול פעוט.','היא כבר כבדה. כל המטבעות שמורים לדמי חנוכה.','החזיר מבטיח: אף אחד לא יוצא עם יותר מדי.'],function(){pwb=1;pct=Math.random();[1500,1900].forEach(function(q,i){setTimeout(function(){snd(q,0,.06,'sine');},i*90);});});
    F('piggy','f2_hall');}catch(e){}
  /* ספריית העיון: ציפור נייר אוריגמי תלויה מהתקרה */
  try{var cr=gp(CRX,0,CRZ,0),cg=new T.Group(),wl,wr,crf=0,cpp=sm(0xf4f0e6,.9),cpr=sm(0xd8283a,.8);
    ad(cr,gC,sm(0xdddddd,.9),.003,.72,.003,0,2.75,0);cr.add(cg);cg.position.set(0,2.35,0);
    ad(cg,gS,cpp,.1,.035,.03,0,0,0);
    var nk=ad(cg,gK,cpp,.012,.12,.012,.1,.06,0);nk.rotation.z=-.5;
    ad(cg,gK,cpr,.012,.05,.012,.2,.12,0).rotation.z=-1.6;
    ad(cg,gK,cpp,.012,.09,.012,-.12,.02,0).rotation.z=1.8;
    wl=new T.Group();wr=new T.Group();cg.add(wl);cg.add(wr);
    var wg=new T.BoxGeometry(1,1,1);
    ad(wl,wg,cpp,.1,.004,.14,0,0,.07);ad(wr,wg,cpp,.1,.004,.14,0,0,-.07);
    anims.push(function(t){if(!near(CRX,CRZ,7))return;crf=Math.max(0,crf-.01);var f=Math.sin(t*(1.3+crf*5))*(.25+crf*.4);wl.rotation.x=.12+f;wr.rotation.x=-.12-f;cg.position.y=2.35+Math.sin(t*1.3)*.03;cg.rotation.y=t*.4;});
    item('f95_crane',CRX,2.35,CRZ,.5,['עגור נייר 🕊️ מקופל אוריגמי ותלוי מהתקרה. כנפיו נעות לאט.','אומרים שאלף עגורים מגשימים משאלה. כאן יש אחד, והוא מתחיל בקטן.','הוא נשאר באוויר בלי שום מאמץ. הספרנית מקנאה.'],function(){crf=1;snd(900,1200,.08,'sine');});
    F('crane','f2_lib');}catch(e){}
});
