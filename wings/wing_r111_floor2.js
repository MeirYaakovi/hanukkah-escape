addWing('r111_floor2',function(C){
  /* ריצה 111: קומה שנייה. שני משחקי חדר וחמישה חפצים (CASTLE.r111force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var CKX=-10.6,CKY=2.2,CKZ=-29.74,SKX=10.0,SKZ=-28.6,HGX=-8.0,HGZ=-31.0,HGR=.5,LVX=8.05,LVZ=-33.45,SPX=-10.8,SPZ=-20.9;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r111_'+k]=room;C.feats.push('r111:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r111=1;C.scene.add(root);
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
      if(old&&!C.r111force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR111=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r111games=C.r111games||{};C.r111games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* גלריית האבות: כתרי הגלריה. כתר אחד בכל שורה, עמודה ואזור צבע, בלי שני כתרים צמודים */
  variant('f2_hall','crowns',function(box,g){
    head(box,'👑 כתרי הגלריה','הניחו כתר אחד בכל שורה, בכל עמודה ובכל אזור צבע. שני כתרים לא יכולים לגעת זה בזה, גם באלכסון. לחיצה על משבצת מניחה או מסירה כתר.');
    var N=5,i,j,sol,reg,cur=[],cells=[],tries=0;
    var COL=['#b5483a','#3f7fbf','#4a9a5c','#c9a23a','#8a5ab0'];
    function genSol(){var c=[],ok=false,t=0;while(!ok&&t++<200){c=[];for(var r=0;r<N;r++){var o=[];for(var k=0;k<N;k++)if(c.indexOf(k)<0&&(r===0||Math.abs(k-c[r-1])>=2))o.push(k);if(!o.length){c=null;break;}c.push(o[ri(0,o.length-1)]);}if(c)ok=true;}
      return ok?c:[0,2,4,1,3];}
    function genReg(s){var m=[],q=[],r,k;for(i=0;i<N*N;i++)m.push(-1);
      for(r=0;r<N;r++){m[r*N+s[r]]=r;}
      var left=N*N-N,guard=0;
      while(left>0&&guard++<2000){var p=ri(0,N*N-1);if(m[p]>=0)continue;var x=p%N,y=(p/N)|0,nb=[];
        if(x>0&&m[p-1]>=0)nb.push(m[p-1]);if(x<N-1&&m[p+1]>=0)nb.push(m[p+1]);if(y>0&&m[p-N]>=0)nb.push(m[p-N]);if(y<N-1&&m[p+N]>=0)nb.push(m[p+N]);
        if(nb.length){m[p]=nb[ri(0,nb.length-1)];left--;}}
      for(i=0;i<N*N;i++)if(m[i]<0)m[i]=0;
      return m;}
    sol=genSol();reg=genReg(sol);
    for(i=0;i<N*N;i++)cur.push(0);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,54px);gap:4px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    for(i=0;i<N*N;i++)(function(q){var b=el('button',BTN+'width:54px;height:54px;font-size:28px;color:#fff;border-radius:8px',null,grid);b.style.background=COL[reg[q]];b.setAttribute('aria-label','משבצת '+((q/N|0)+1)+','+(q%N+1));cells[q]=b;
      b.onclick=function(){if(g.dead)return;cur[q]=cur[q]?0:1;snd(cur[q]?520:330,0,.06,'triangle');draw();};})(i);
    function check(){var rows=[0,0,0,0,0],cols=[0,0,0,0,0],rg=[0,0,0,0,0],n=0,bad=false,a,b;
      for(a=0;a<N*N;a++)if(cur[a]){n++;rows[(a/N)|0]++;cols[a%N]++;rg[reg[a]]++;
        for(b=a+1;b<N*N;b++)if(cur[b]&&Math.abs((a/N|0)-(b/N|0))<=1&&Math.abs(a%N-b%N)<=1)bad=true;}
      for(a=0;a<N;a++)if(rows[a]!==1||cols[a]!==1||rg[a]!==1)bad=true;
      return n===N&&!bad;}
    function draw(){for(var a=0;a<N*N;a++){cells[a].textContent=cur[a]?'👑':'';cells[a].style.outline=cur[a]?'3px solid #fff':'none';}
      var n=0;for(var b=0;b<N*N;b++)n+=cur[b];
      if(check()&&!g.dead){C.sfx('ok');info.textContent='כל הכתרים במקומם!';g.later(function(){g.win('הכתרים הונחו.');},450);}
      else info.textContent='כתרים שהונחו: '+n+' מתוך '+N;}
    draw();
    g.solve=function(){for(var a=0;a<N*N;a++)cur[a]=0;for(var r=0;r<N;r++)cur[r*N+sol[r]]=1;draw();};
  });
  /* חדר האמבטיה: הברווז החלקלק. מחליקים עד שנתקעים באבן או בקצה ועוצרים בדיוק מעל הניקוז */
  variant('f2_bath','slideduck',function(box,g){
    head(box,'🦆 הברווז החלקלק','הרצפה רטובה. ברווז שמוחלק בכיוון מסוים ממשיך עד שהוא פוגע באבן או בקצה האריחים. עצרו אותו בדיוק מעל הניקוז.');
    var N=5,DX=[0,0,-1,1],DY=[-1,1,0,0],AR=['▲','▼','◀','▶'],NM=['למעלה','למטה','שמאלה','ימינה'],rocks,st,dr,pos,plan=[],i;
    function slide(p,d,rk){var x=p%N,y=(p/N)|0;while(true){var nx=x+DX[d],ny=y+DY[d];if(nx<0||ny<0||nx>=N||ny>=N||rk[ny*N+nx])break;x=nx;y=ny;}return y*N+x;}
    function bfs(s,rk){var dist={},prev={},q=[s],h=0;dist[s]=0;
      while(h<q.length){var c=q[h++];for(var d=0;d<4;d++){var n=slide(c,d,rk);if(dist[n]==null){dist[n]=dist[c]+1;prev[n]=[c,d];q.push(n);}}}
      return {dist:dist,prev:prev,list:q};}
    var ok=false,t=0;
    while(!ok&&t++<300){rocks=[];for(i=0;i<N*N;i++)rocks.push(0);var k=ri(5,8);while(k--)rocks[ri(0,N*N-1)]=1;
      var fr=[];for(i=0;i<N*N;i++)if(!rocks[i])fr.push(i);st=fr[ri(0,fr.length-1)];
      var r=bfs(st,rocks),c=r.list.filter(function(p){return r.dist[p]>=3&&r.dist[p]<=6;});
      if(c.length){dr=c[ri(0,c.length-1)];plan=[];var p=dr;while(p!==st){var pv=r.prev[p];plan.unshift(pv[1]);p=pv[0];}ok=true;}}
    if(!ok){rocks=[0,0,0,0,0, 0,1,0,0,0, 0,0,0,1,0, 0,0,0,0,0, 1,0,0,0,0];st=0;var r2=bfs(st,rocks);dr=r2.list[r2.list.length-1];plan=[];var p2=dr;while(p2!==st){var pv2=r2.prev[p2];plan.unshift(pv2[1]);p2=pv2[0];}}
    pos=st;var mv=0;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;margin:8px auto;direction:ltr',null,box);
    var cells=[];for(i=0;i<N*N;i++)cells.push(el('div','width:52px;height:52px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:28px;border:1px solid rgba(255,255,255,.25)',null,grid));
    var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:4px;justify-content:center;margin:6px auto;direction:ltr',null,box);
    function pb(d,col,row){var b=el('button',BTN+'width:56px;height:52px;grid-column:'+col+';grid-row:'+row,AR[d],pad);b.setAttribute('aria-label','החליקו '+NM[d]);b.onclick=function(){go(d);};}
    pb(0,2,1);pb(2,1,2);pb(1,2,2);pb(3,3,2);
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px','התחילו מחדש',box);rs.onclick=function(){if(g.dead)return;pos=st;mv=0;draw();};
    function draw(){for(var a=0;a<N*N;a++){var c=cells[a];c.textContent=a===pos?'🦆':rocks[a]?'🪨':a===dr?'🕳️':'';c.style.background=rocks[a]?'#5a5f66':a===dr?'#1c2a38':((a%N+(a/N|0))%2?'#d6e6ee':'#bcd6e4');}
      if(pos===dr&&!g.dead){C.sfx('ok');info.textContent='הברווז עצר מעל הניקוז!';g.later(function(){g.win('הברווז בניקוז.');},450);}
      else info.textContent='החלקות: '+mv;}
    function go(d){if(g.dead)return;var n=slide(pos,d,rocks);if(n!==pos){pos=n;mv++;snd(500+d*40,300,.08,'sine');}draw();}
    draw();
    g.solve=function(){pos=st;plan.forEach(function(d){pos=slide(pos,d,rocks);});draw();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8);
  /* סדנת היודאיקה: שעון קוקיה על הקיר, מטוטלת והציפור יוצאת */
  try{var ck=gp(CKX,CKY,CKZ,0),ckb=new T.Group(),cpd=new T.Group(),ckp=0,bird=new T.Group(),bdoor=new T.Group(),dk2=sm(0x4a2c18,.7),lt=sm(0xc89a5a,.7);
    ad(ck,gB,dk2,.34,.36,.1,0,0,0);ad(ck,gK,dk2,.26,.2,.26,0,.28,0).scale.set(.26,.2,.1);ad(ck,gB,sm(0xf0e6c8,.8),.2,.2,.02,0,.02,.052);
    ad(ck,gC,sm(0x222222,.6),.012,.008,.012,0,.02,.066).rotation.x=PI/2;
    var mh=ad(ck,gB,sm(0x222222,.6),.006,.07,.004,0,.055,.064);
    ad(ck,gB,dk2,.12,.08,.04,0,.2,.04);bdoor.position.set(0,.2,.062);ck.add(bdoor);ad(bdoor,gB,lt,.11,.07,.006,0,0,0);
    bird.position.set(0,.2,.03);ck.add(bird);ad(bird,gS,sm(0xe8c030,.6),.025,.02,.02,0,0,0);ad(bird,gS,sm(0xe8c030,.6),.012,.012,.012,.02,.015,0);ad(bird,gK,sm(0xe07020,.6),.006,.015,.006,.035,.015,0).rotation.z=-PI/2;
    ad(ck,gC,sm(0x6a8a4a,.6),.018,.07,.018,-.09,-.3,0);ad(ck,gC,sm(0x6a8a4a,.6),.018,.07,.018,.09,-.3,0);
    cpd.position.set(0,-.2,.03);ck.add(cpd);ad(cpd,gC,metal,.004,.2,.004,0,-.1,0);ad(cpd,gC,sm(0xd4a830,.3,.8),.04,.008,.04,0,-.2,0).rotation.x=PI/2;
    var ckAt=0;
    anims.push(function(t){if(!near(CKX,CKZ,6))return;ckp=Math.max(0,ckp-.012);cpd.rotation.z=Math.sin(t*3.1)*.25;
      var c=(t%6)/6,out=Math.max(ckp,c<.12?Math.sin(c/.12*PI):0);bird.position.z=.03+out*.07;bdoor.rotation.x=-out*1.2;bdoor.position.y=.2;mh.rotation.z=-t*.4;});
    item('f111_cuckoo',CKX,CKY,CKZ+.25,.4,['שעון קוקיה 🐦 על הקיר. הציפור יוצאת מהדלת ומודיעה מה השעה.','קוקיה! קוקיה! היא תמיד בטוחה שהיא דייקנית.','המטוטלת מתנדנדת בשקט. הזמן חולף, והנרות ממתינים.'],function(){ckp=1.2;snd(880,660,.14,'sine');});
    F('cuckoo','f2_work');}catch(e){}
  /* חדר המוזיקה: מובייל כוכבים תלוי מהתקרה */
  try{var sk=gp(SKX,0,SKZ,0),sa=new T.Group(),stars=[];
    ad(sk,gC,sm(0xdddddd,.9),.003,.4,.003,0,3.0,0);sa.position.set(0,2.8,0);sk.add(sa);
    ad(sa,gC,sm(0xc9a24a,.4,.7),.4,.008,.008,0,0,0);ad(sa,gC,sm(0xc9a24a,.4,.7),.008,.008,.4,0,0,0);
    var sc=[0xf4d046,0xd8283a,0x4a8ad8,0x7ac87a];
    for(var si=0;si<4;si++){var a4=si*PI/2,sx=Math.cos(a4)*.2,sz=Math.sin(a4)*.2,pv=new T.Group();pv.position.set(sx,0,sz);sa.add(pv);
      ad(pv,gC,sm(0xdddddd,.9),.002,.09,.002,0,-.09,0);ad(pv,gB,sm(sc[si],.4,.2,0x221800),.09,.09,.012,0,-.2,0);
      ad(pv,gB,sm(sc[si],.4,.2,0x221800),.09,.09,.012,0,-.2,0).rotation.z=PI/4;stars.push(pv);}
    var skp=0;
    anims.push(function(t){if(!near(SKX,SKZ,7))return;skp=Math.max(0,skp-.01);sa.rotation.y=t*(.3+skp*1.5);for(var q=0;q<stars.length;q++){stars[q].rotation.z=Math.sin(t*1.3+q)*.12;stars[q].rotation.x=Math.cos(t*1.1+q)*.1;}});
    item('f111_starmobile',SKX,2.45,SKZ,.45,['מובייל כוכבים ⭐ תלוי מהתקרה. הוא מסתובב לאט, כמו שעון של לילה.','ארבעה כוכבים בארבעה צבעים. אף אחד מהם לא מכוון לנגינה.','הכוכבים מנגנים רק כשאף אחד לא מקשיב.'],function(){skp=1;snd(1000,1400,.1,'triangle');});
    F('starmobile','f2_music');}catch(e){}
  /* המרפסת: קיפוד מרחרח על הרצפה */
  try{var hg=gp(HGX,0,HGZ,HGR),hgs=hg.scale.set(1.4,1.4,1.4),hb=new T.Group(),hn=new T.Group(),hcur=0,spk=sm(0x4a3a2a,.9),fur=sm(0xc9a27a,.9);
    hg.add(hb);hb.position.y=.1;
    ad(hb,gS,spk,.13,.09,.1,0,0,0);ad(hb,gS,fur,.07,.06,.065,.1,-.02,0);
    for(var hi=0;hi<14;hi++){var ha=hi*.45,sp=ad(hb,gK,spk,.012,.05,.012,-.04+Math.cos(ha)*.05,.03+Math.sin(ha)*.05,Math.sin(hi*2.3)*.07);sp.rotation.z=ha-PI/2;}
    hn.position.set(.16,-.03,0);hb.add(hn);ad(hn,gS,sm(0x111111,.4),.012,.012,.012,0,0,0);
    ad(hb,gS,sm(0x111111,.4),.008,.008,.008,.12,.015,.03);ad(hb,gS,sm(0x111111,.4),.008,.008,.008,.12,.015,-.03);
    ad(hg,gC,sm(0x4a7a3a,.9),.002,.07,.002,.04,.04,.12);
    anims.push(function(t){if(!near(HGX,HGZ,6))return;hcur=Math.max(0,hcur-.012);var k=Math.min(1,hcur);hb.scale.set(1-.15*k,1-.25*k+Math.sin(t*5)*.015*(1-k),1-.15*k);hn.position.x=.16-.06*k+Math.sin(t*6)*.008*(1-k);hn.rotation.z=Math.sin(t*5)*.1*(1-k);hb.rotation.z=Math.sin(t*1.7)*.03;});
    item('f111_hedgehog',HGX,.2,HGZ,.35,['קיפוד 🦔 קטן מרחרח בין הפסים. האף שלו לא מפסיק לנוע.','הקוצים רק למראה. בפנים הוא ממש רך.','הוא מחפש תפוח. החנוכייה כבר נמצאת בבית.'],function(){hcur=1.5;snd(280,220,.1,'triangle');});
    F('hedgehog','f2_balc');}catch(e){}
  /* חדר המשחקים: מנורת לבה עם בועות עולות */
  try{var lvs0=gp(LVX,0,LVZ,0),lv=gp(LVX,.85,LVZ,0),blobs=[],lvm=sm(0xff5a2a,.3,0,0x66180a),lvg=sm(0x7a1a3a,.4,0,0x300818);
    ad(lvs0,gC,wood,.2,.03,.2,0,.015,0);ad(lvs0,gC,wood,.025,.82,.025,0,.43,0);ad(lvs0,gC,wood,.17,.03,.17,0,.835,0);ad(lv,gC,wood,.12,.02,.12,0,.01,0);ad(lv,gC,sm(0xc9a24a,.4,.7),.09,.1,.09,0,.08,0);
    var glass=new T.MeshStandardMaterial({color:0xff7a8a,roughness:.2,emissive:0x401820,transparent:true,opacity:.38,depthWrite:false});ad(lv,gK,glass,.07,.34,.07,0,.3,0).scale.set(.07,.34,.07);
    ad(lv,gC,sm(0xc9a24a,.4,.7),.02,.03,.02,0,.49,0);
    for(var li=0;li<3;li++)blobs.push(ad(lv,gS,lvm,.028,.028,.028,0,.2,0));
    var lvp=0;
    anims.push(function(t){if(!near(LVX,LVZ,6))return;lvp=Math.max(0,lvp-.01);for(var q=0;q<3;q++){var u=((t*(.08+lvp*.15)+q/3)%1),r=.008+.012*Math.sin(u*PI);blobs[q].position.set(Math.sin(t*.5+q*2)*.008,.19+u*.13,0);blobs[q].scale.set(r+.006,r+.008+Math.sin(u*PI)*.01,r+.006);}});
    item('f111_lava',LVX,1.15,LVZ,.35,['מנורת לבה 🌋 עם בועות שעולות ויורדות. היפנוט מובטח.','הבועה הכתומה כבר עשר דקות מחליטה אם לעלות.','נר חנוכה חשמלי ללא להבה. אבל עדיין חם.'],function(){lvp=1.2;snd(220,330,.16,'sine');});
    F('lava','f2_games');}catch(e){}
  /* חדר השינה הראשי: עציץ עכביש תלוי מהתקרה עם עלים מתנדנדים */
  try{var sp2=gp(SPX,0,SPZ,0),sg=new T.Group(),lvs=[],gp2=sm(0x3e8a46,.8),gp3=sm(0xb8d8a0,.8);
    ad(sp2,gC,sm(0x999999,.9),.003,.5,.003,0,2.95,0);sg.position.set(0,2.7,0);sp2.add(sg);
    ad(sg,gC,sm(0xb0623a,.7),.11,.1,.11,0,0,0).scale.set(.11,.09,.11);ad(sg,gC,sm(0x3a2a1a,.9),.095,.005,.095,0,.046,0);
    for(var pi=0;pi<9;pi++){var pg=new T.Group();pg.rotation.y=pi*.7;sg.add(pg);var lf=ad(pg,gS,pi%3===0?gp3:gp2,.012,.15,.02,.05,-.05,0);lf.rotation.z=.9+(pi%3)*.15;lvs.push(pg);}
    var spp=0;
    anims.push(function(t){if(!near(SPX,SPZ,7))return;spp=Math.max(0,spp-.01);sg.rotation.z=Math.sin(t*.9)*(.04+spp*.1);sg.rotation.x=Math.cos(t*.7)*(.04+spp*.08);for(var q=0;q<lvs.length;q++)lvs[q].rotation.z=Math.sin(t*1.5+q)*.06*(1+spp);});
    item('f111_spider',SPX,2.5,SPZ,.45,['עציץ עכביש 🌿 תלוי מהתקרה. העלים מתנדנדים כשאף אחד לא נושף.','הוא מגדל תינוקות על חוטים. ממש צמח משפחתי.','אין עכבישים אמיתיים. רק עלים וקצת נדנוד.'],function(){spp=1.5;snd(420,360,.1,'sine');});
    F('spider','f2_master');}catch(e){}
});
