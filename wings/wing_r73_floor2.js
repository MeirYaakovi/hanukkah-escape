addWing('r73_floor2',function(C){
  /* ריצה 73: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r73force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var CTX=-9.0,CTZ=-16.9,BKX=-9.2,BKZ=-22.45,BNX=-9.2,BNZ=-28.2,JBX=8.6,JBZ=-20.3;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r73_'+k]=room;C.feats.push('r73:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r73=1;C.scene.add(root);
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
      if(old&&!C.r73force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR73=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r73games=C.r73games||{};C.r73games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});


  /* ===== משחקים ===== */
  /* חדר השינה הראשי: קרן המראות. מציבים מראות כדי שקרן הנר תגיע לכוכב */
  variant('f2_master','beammirrors',function(box,g){
    head(box,'🪞 קרן המראות','הנר שמשמאל שולח קרן אור. לחיצה על תא מחליפה בין מראה ╱, מראה ╲ וריק. הובילו את הקרן אל הכוכב שבצד ימין.');
    var N=5,m,er,tr,res,cur=[],cells=[],i;
    function trace(mm,r0){var x=0,y=r0,dx=1,dy=0,path=[],n=0,t;
      while(x>=0&&x<N&&y>=0&&y<N&&n<80){path.push(y*N+x);var c=mm[y*N+x];
        if(c===1){t=dx;dx=-dy;dy=-t;}else if(c===2){t=dx;dx=dy;dy=t;}x+=dx;y+=dy;n++;}
      return {path:path,out:(x>=N&&n<80)?y:-1};}
    function hits(mm,p){var u={};p.forEach(function(k){if(mm[k])u[k]=1;});return Object.keys(u).length;}
    var tries=0;
    do{m=[];for(i=0;i<N*N;i++)m.push(0);var k=ri(4,7);while(k--)m[ri(0,N*N-1)]=ri(1,2);er=ri(0,N-1);res=trace(m,er);tries++;}
    while(!(res.out>=0&&res.out!==er&&hits(m,res.path)>=3)&&tries<4000);
    if(!(res.out>=0&&res.out!==er)){m=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];er=0;m[0]=2;m[N*2]=1;res=trace(m,0);}
    tr=res.out;
    for(i=0;i<N*N;i++)cur.push(0);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(7,36px);gap:3px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    var GL=['','╱','╲'];
    function drawAll(){var r=trace(cur,er),lit={};r.path.forEach(function(q){lit[q]=1;});
      for(var q=0;q<N*N;q++){cells[q].textContent=GL[cur[q]];cells[q].style.background=lit[q]?'rgba(255,214,90,.38)':'rgba(255,255,255,.1)';}
      if(r.out===tr&&!g.dead){C.sfx('ok');info.textContent='הקרן פגעה בכוכב!';g.later(function(){g.win('הקרן הגיעה אל הכוכב.');},450);}
      else info.textContent=r.out<0?'הקרן יצאה מהצד הלא נכון.':'הקרן יצאה בשורה '+(r.out+1)+'. הכוכב בשורה אחרת.';}
    for(var y=0;y<N;y++){
      el('div','font-size:26px;text-align:center;line-height:44px',y===er?'🕯️':'',grid);
      for(var x=0;x<N;x++)(function(q){var b=el('button',BTN+'width:36px;height:36px;min-height:36px;min-width:36px;font-size:24px;line-height:32px;color:#ffe9b0',null,grid);cells[q]=b;
        b.onclick=function(){if(g.dead)return;cur[q]=(cur[q]+1)%3;snd(cur[q]?900:500,0,.05,'triangle');drawAll();};})(y*N+x);
      el('div','font-size:26px;text-align:center;line-height:44px',y===tr?'⭐':'',grid);}
    drawAll();
    g.solve=function(){for(var q=0;q<N*N;q++)cur[q]=m[q];drawAll();};
  });
  /* גלריית האבות: ערימת לביבות. הופכים מהלביבה שנבחרה ומעלה עד שהגדולה למטה */
  variant('f2_hall','latkeflip',function(box,g){
    head(box,'🥞 ערימת הלביבות','חמש לביבות בגדלים שונים. לחיצה על לביבה הופכת אותה ואת כל מה שמעליה, כמו מרית. סדרו: הקטנה למעלה והגדולה למטה.');
    var n=5,arr=[],mv=0,i;
    for(i=1;i<=n;i++)arr.push(i);
    function fl(k){var a=arr.slice(0,k+1).reverse();for(var j=0;j<=k;j++)arr[j]=a[j];}
    function sorted(){for(var j=0;j<n;j++)if(arr[j]!==j+1)return false;return true;}
    do{for(i=0;i<8;i++)fl(ri(1,n-1));}while(sorted());
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var st=el('div','display:flex;flex-direction:column;align-items:center;gap:4px;margin:8px 0',null,box);
    var rows=[];
    var shade=['#d9a24a','#c98b36','#b87a2c','#a96d28','#965e22'];
    for(i=0;i<n;i++)(function(j){var b=el('button',BTN+'height:40px;min-height:40px;border-radius:20px;border:2px solid #6a4116;color:#3a2108;font-size:14px',null,st);rows.push(b);b.onclick=function(){press(j);};})(i);
    el('div','width:260px;height:12px;border-radius:6px;background:#e8e4da;margin-top:-2px',null,st);
    function draw(){for(var j=0;j<n;j++){var s=arr[j];rows[j].style.width=(70+s*34)+'px';rows[j].style.background=shade[s-1];}
      if(sorted()&&!g.dead){C.sfx('ok');info.textContent='הערימה מסודרת!';g.later(function(){g.win('הלביבות סודרו.');},450);}
      else info.textContent='הפיכות: '+mv;}
    function press(j){if(g.dead)return;fl(j);mv++;snd(260+j*40,0,.06,'triangle');draw();}
    draw();
    g.solve=function(){for(var sz=n-1;sz>=1;sz--){var ix=arr.indexOf(sz+1);if(ix===sz)continue;if(ix>0)press(ix);press(sz);}};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),dwood=sm(0x3a2412,.6);
  /* חדר השינה הראשי: חתול ישן על כרית, נושם וזנבו מתעוות */
  try{var ct=gp(CTX,0,CTZ,.5),cb,ctl,tw=0;
    ad(ct,gC,sm(0x8a2a3a,.9),.24,.05,.24,0,.025,0);
    cb=ad(ct,gS,sm(0xc8884a,.95),.17,.09,.12,0,.1,0);
    ad(ct,gS,sm(0xc8884a,.95),.075,.07,.07,.15,.1,.07);
    ad(ct,gK,sm(0xc8884a,.95),.024,.05,.024,.16,.19,.03);ad(ct,gK,sm(0xc8884a,.95),.024,.05,.024,.16,.19,.11);
    ad(ct,gB,sm(0x2a1a10,.9),.02,.004,.006,.205,.115,.045);ad(ct,gB,sm(0x2a1a10,.9),.02,.004,.006,.205,.115,.095);
    ad(ct,gS,sm(0xe8b0a0,.8),.012,.01,.012,.225,.095,.07);
    ctl=new T.Group();ct.add(ctl);ctl.position.set(-.15,.08,.08);ad(ctl,gS,sm(0xb87838,.95),.11,.026,.026,-.1,0,0);
    ad(ct,gS,sm(0xa86a30,.95),.1,.02,.03,.05,.19,.01).rotation.z=.1;
    anims.push(function(t){if(!near(CTX,CTZ,6))return;tw=Math.max(0,tw-.012);cb.scale.y=.09+Math.sin(t*1.6)*.006;ctl.rotation.y=Math.sin(t*.7)*.15+tw*Math.sin(t*14)*.5;});
    item('f73_cat',CTX,.2,CTZ,.4,['חתול 🐈 ישן על כרית אדומה ונושם לאט.','הוא פתח עין אחת, ראה שאין נרות, וחזר לישון.','הזנב מתעוות. כנראה הוא חולם על לביבות.'],function(){tw=1;[420,520,470].forEach(function(q,i){setTimeout(function(){snd(q,0,.12,'sine');},i*140);});});
    F('cat','f2_master');}catch(e){}
  /* חדר האמבטיה: דלי בועות. בועות סבון עולות ומתפוצצות */
  try{var bk=gp(BKX,0,BKZ,0),bbs=[],bph=0,bsp=0,blt=0,bm=new T.MeshStandardMaterial({color:0xcfeaff,roughness:.1,transparent:true,opacity:.6,depthWrite:false});
    ad(bk,gC,sm(0x4a7ab8,.5,.2),.14,.22,.14,0,.11,0);ad(bk,gC,sm(0x2a4a78,.5,.2),.15,.02,.15,0,.22,0);
    ad(bk,gC,sm(0xf4fbff,.3,0,0x405060),.125,.012,.125,0,.215,0);
    ad(bk,gS,sm(0xffffff,.9),.05,.035,.05,.03,.225,.02);ad(bk,gS,sm(0xffffff,.9),.04,.03,.04,-.05,.225,-.03);ad(bk,gS,sm(0xf0f8ff,.9),.035,.03,.035,.0,.24,-.06);
    for(var q=0;q<6;q++){bbs.push(ad(bk,gS,bm,.03,.03,.03,0,.3,0));}
    anims.push(function(t){if(!near(BKX,BKZ,6))return;var dt=Math.min(.1,t-blt);blt=t;bsp=Math.max(0,bsp-.01);bph+=dt*(.15+bsp*.5);
      for(var k=0;k<6;k++){var p=(bph+k/6)%1;var o=bbs[k];o.position.set(Math.sin(t*1.1+k*2)*.09*p,.24+p*1.0,Math.cos(t*.9+k*3)*.07*p);var s=.035+(k%3)*.014+p*.015;o.scale.setScalar(p>.93?.001:s);}});
    item('f73_bubbles',BKX,.35,BKZ,.35,['דלי בועות 🫧 סבון בועות עולות לתקרה ומתפוצצות.','אחת הבועות הגיעה עד לתקרה. היא שמחה על הישג.','מי שמפוצץ בועה מרוויח שנייה של שקט.'],function(){bsp=1;[1300,1700,1500,2000].forEach(function(q,i){setTimeout(function(){snd(q,0,.04,'sine');},i*70);});});
    F('bubbles','f2_bath');}catch(e){}
  /* סדנת היודאיקה והתפירה: עץ זית ננסי על שרפרף */
  try{var bn=gp(BNX,0,BNZ,0),bf,bsw=0;
    ad(bn,gC,wood,.17,.04,.17,0,.02,0);ad(bn,gC,wood,.03,.42,.03,.12,.23,.12);ad(bn,gC,wood,.03,.42,.03,-.12,.23,.12);ad(bn,gC,wood,.03,.42,.03,.12,.23,-.12);ad(bn,gC,wood,.03,.42,.03,-.12,.23,-.12);
    ad(bn,gC,wood,.19,.03,.19,0,.45,0);
    ad(bn,gC,sm(0x9a5a3a,.8),.1,.07,.1,0,.51,0);ad(bn,gC,sm(0x3a2a1a,.95),.088,.01,.088,0,.545,0);
    var tr1=ad(bn,gC,sm(0x4a3a2a,.9),.014,.2,.014,0,.64,0);tr1.rotation.z=.18;
    bf=new T.Group();bn.add(bf);bf.position.set(0,.7,0);
    var lm=sm(0x6a8a4a,.85),lm2=sm(0x587a3c,.85);
    ad(bf,gS,lm,.11,.05,.1,.03,.02,0);ad(bf,gS,lm2,.08,.04,.08,-.07,.07,.03);ad(bf,gS,lm,.07,.035,.07,.06,.09,-.03);ad(bf,gS,lm2,.06,.03,.06,-.02,.12,-.02);
    ad(bf,gS,sm(0x2a2a1a,.5),.012,.015,.012,.08,.045,.07);ad(bf,gS,sm(0x2a2a1a,.5),.012,.015,.012,-.1,.1,.06);
    anims.push(function(t){if(!near(BNX,BNZ,6))return;bsw=Math.max(0,bsw-.008);bf.rotation.z=Math.sin(t*.8)*.02+bsw*Math.sin(t*9)*.07;bf.rotation.x=Math.cos(t*.6)*.015;});
    item('f73_olive',BNX,.75,BNZ,.35,['זית ננסי 🫒 בעציץ קטן על שרפרף, כמו בבונסאי.','מזית אחד מוציאים כף שמן. מעץ כזה, אולי טיפה.','מנורת המקדש נדלקה משמן זית זך. העץ הזה מתאמן.'],function(){bsw=1;snd(500,0,.1,'triangle');});
    F('olive','f2_work');}catch(e){}
  /* חדר הילדים: קופסת קופצת. לחיצה והליצן קופץ על קפיץ */
  try{var jb=gp(JBX,0,JBZ,.15),jl=new T.Group(),jh=new T.Group(),jsp,pop=0,jt0=0;
    ad(jb,gB,sm(0xd8283a,.6),.28,.26,.28,0,.13,0);ad(jb,gB,sm(0xf4d04a,.6),.29,.03,.29,0,.015,0);ad(jb,gB,sm(0x2a62c8,.6),.285,.03,.285,0,.22,0);
    jb.add(jl);jl.position.set(0,.265,-.14);ad(jl,gB,sm(0xf4d04a,.6),.28,.02,.28,0,.01,.14);
    jsp=ad(jb,gC,sm(0xb0b0b8,.3,.8),.018,.01,.018,0,.13,0);
    jb.add(jh);jh.position.set(0,.12,0);
    ad(jh,gS,sm(0xf0c8a0,.7),.065,.065,.065,0,0,0);ad(jh,gK,sm(0xd8283a,.7),.05,.09,.05,0,.1,0);ad(jh,gS,sm(0xe83a3a,.7),.015,.015,.015,0,-.005,.063);
    ad(jh,gS,sm(0x222222,.5),.01,.01,.01,-.025,.02,.06);ad(jh,gS,sm(0x222222,.5),.01,.01,.01,.025,.02,.06);
    anims.push(function(t){if(!near(JBX,JBZ,6))return;if(pop>0){pop=Math.max(0,pop-.008);}var e=pop>0?pop*(1+.12*Math.sin((1-pop)*40)):0;e=Math.max(0,Math.min(1.15,e));var len=e*.3;
      jl.rotation.x=-Math.min(1,e*3)*1.9;jh.position.y=.12+len;jsp.scale.y=Math.max(.001,len);jsp.position.y=.12+len/2;jh.rotation.z=Math.sin(t*5)*.08*e;});
    item('f73_jackbox',JBX,.25,JBZ,.35,['קופסה קופצת 🤡 סובבו את הידית והליצן יוצא על קפיץ.','הליצן קפץ, כולם נבהלו. כולל הליצן.','אומרים שהוא מחייך. בפנים הוא סתם לחוץ.'],function(){pop=1;[300,600,900,500].forEach(function(q,i){setTimeout(function(){snd(q,0,.07,'square');},i*70);});});
    F('jackbox','f2_nurs');}catch(e){}
});
