addWing('r59_basement',function(C){
  /* ריצה 59: מרתף. שני משחקים חדשים (50/50; CASTLE.r59force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r59_'+k]=room;C.feats.push('r59:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r59=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y<-1&&cam.position.z>17&&cam.position.z<39;if(on!==on2){on2=on;root.visible=on;}};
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
      if(old&&!C.r59force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r59games=C.r59games||{};C.r59games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* דוד: "חמשת השסתומים" - 5 שסתומים על רשת 5x5, בלי שניים באותה שורה, עמודה או אלכסון */
  variant('b_boiler','valvequeens',function(box,g){
    head(box,'♨️ חמשת השסתומים','הציבו חמישה שסתומים על הרשת. אסור ששני שסתומים יהיו באותה שורה, באותה עמודה או על אותו אלכסון. לחיצה על משבצת מניחה שסתום, לחיצה נוספת מסירה אותו.');
    var N=5,on=[],over=false;
    var info=el('div','text-align:center;font-size:16px;min-height:44px;color:#bfe3ff;margin:4px 0;line-height:1.4','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    for(var i=0;i<N*N;i++)(function(i){var b=el('button',BTN+'width:52px;height:52px;font-size:26px',null,grid);cells.push(b);b.onclick=function(){tap(i);};})(i);
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px;height:48px','🔄 ניקוי',box);
    function bad(a,b){var r1=Math.floor(a/N),c1=a%N,r2=Math.floor(b/N),c2=b%N;return r1===r2||c1===c2||Math.abs(r1-r2)===Math.abs(c1-c2);}
    function draw(){var cf={};for(var i=0;i<on.length;i++)for(var j=i+1;j<on.length;j++)if(bad(on[i],on[j])){cf[on[i]]=1;cf[on[j]]=1;}
      for(var k=0;k<N*N;k++){var has=on.indexOf(k)>=0;cells[k].textContent=has?'♨️':'';cells[k].style.background=has?(cf[k]?'rgba(220,60,50,.55)':'rgba(240,170,60,.4)'):((Math.floor(k/N)+k%N)%2?'rgba(255,255,255,.12)':'rgba(255,255,255,.05)');}
      return Object.keys(cf).length;}
    function tap(i){if(g.dead||over)return;var p=on.indexOf(i);if(p>=0)on.splice(p,1);else if(on.length<N){on.push(i);C.sfx('pick');}else{info.textContent='כבר יש חמישה שסתומים. הסירו אחד קודם.';return;}
      var c=draw();info.textContent=c?'שני שסתומים מאיימים זה על זה (באדום).':'שסתומים על הרשת: '+on.length+' מתוך '+N+'.';
      if(on.length===N&&!c){over=true;info.textContent='כל הלחצים מאוזנים!';blip(600,900,.15);g.later(function(){g.win('הקיטור זורם בשלום.');},450);}}
    rs.onclick=function(){if(over)return;on=[];info.textContent='נקו. מתחילים שוב.';draw();};
    info.textContent='שסתומים על הרשת: 0 מתוך '+N+'.';draw();
    g.solve=function(){over=false;on=[];[[0,0],[1,2],[2,4],[3,1],[4,3]].forEach(function(rc){tap(rc[0]*N+rc[1]);});};
  });
  /* מרתף היין: "מסלול החולדה" - עוברים על כל המשבצות הפתוחות בדיוק פעם אחת, החל מהחולדה */
  variant('b_cellar','ratpath',function(box,g){
    head(box,'🐀 מסלול החולדה','החולדה צריכה לעבור על כל המשבצות הפנויות בדיוק פעם אחת, בצעדים למשבצת סמוכה (לא באלכסון). החביות חוסמות. לחצו על משבצת סמוכה כדי להתקדם, או על המשבצת האחרונה כדי לחזור צעד.');
    var N=4,LEN=11,walk,open,path,over=false;
    var info=el('div','text-align:center;font-size:16px;min-height:44px;color:#bfe3ff;margin:4px 0;line-height:1.4','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,60px);gap:4px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    for(var i=0;i<N*N;i++)(function(i){var b=el('button',BTN+'width:60px;height:60px;font-size:28px',null,grid);cells.push(b);b.onclick=function(){tap(i);};})(i);
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px;height:48px','🔄 מההתחלה',box);
    function nb(a){var r=Math.floor(a/N),c=a%N,o=[];if(r>0)o.push(a-N);if(r<N-1)o.push(a+N);if(c>0)o.push(a-1);if(c<N-1)o.push(a+1);return o;}
    function gen(){for(var tries=0;tries<400;tries++){var w=[ri(0,N*N-1)];var seen={};seen[w[0]]=1;
      while(w.length<LEN){var c=nb(w[w.length-1]).filter(function(x){return!seen[x];});if(!c.length)break;var x=c[ri(0,c.length-1)];seen[x]=1;w.push(x);}
      if(w.length===LEN)return w;}
      return [0,1,2,3,7,6,5,4,8,9,10];}
    function draw(){for(var k=0;k<N*N;k++){var b=cells[k],op=open[k],pi=path.indexOf(k);
      b.textContent=!op?'🛢️':(pi===path.length-1?'🐀':(pi>=0?'·':''));
      b.style.background=!op?'rgba(120,70,30,.45)':(pi>=0?'rgba(240,170,60,.35)':'rgba(255,255,255,.1)');}}
    function fresh(){walk=gen();open={};walk.forEach(function(x){open[x]=1;});path=[walk[0]];over=false;info.textContent='משבצות שנותרו: '+(LEN-1)+'.';draw();}
    function tap(i){if(g.dead||over||!open[i])return;var last=path[path.length-1];
      if(i===last&&path.length>1){path.pop();C.sfx('pick');}
      else if(path.indexOf(i)<0&&nb(last).indexOf(i)>=0){path.push(i);C.sfx('pick');}
      else return;
      draw();var left=LEN-path.length;info.textContent=left?'משבצות שנותרו: '+left+'.':'';
      if(!left){over=true;info.textContent='החולדה עברה בכל המסלול!';blip(600,900,.15);g.later(function(){g.win('החולדה הגיעה לגבינה.');},450);}}
    rs.onclick=function(){if(over)return;path=[walk[0]];info.textContent='משבצות שנותרו: '+(LEN-1)+'.';draw();};
    fresh();
    g.solve=function(){path=[walk[0]];for(var k=1;k<walk.length;k++)tap(walk[k]);};
  });

  /* ===== חפצים ===== */
  /* מסדרון: ברומטר קיר עם מחוג */
  try{var q1=gp(-2.6,0,21.2,PI),bn=new T.Group(),bv=0;
    ad(q1,gC,sm(0x4a2c18,.7),.27,.05,.27,0,1.75,.03).rotation.x=PI/2;
    var fc=new T.Mesh(new T.CircleGeometry(.23,24),new T.MeshBasicMaterial({map:C.canvasTex(256,256,function(x,w,h){x.fillStyle='#efe3c4';x.fillRect(0,0,w,h);x.strokeStyle='#3a2a18';x.lineWidth=3;x.beginPath();x.arc(128,128,118,0,6.3);x.stroke();
      for(var i=0;i<=20;i++){var a=-2.3+i*(4.6/20),l=i%5?10:20;x.beginPath();x.moveTo(128+Math.sin(a)*100,128-Math.cos(a)*100);x.lineTo(128+Math.sin(a)*(100-l),128-Math.cos(a)*(100-l));x.stroke();}
      x.fillStyle='#3a2a18';x.font='bold 24px sans-serif';x.textAlign='center';var L=[['סערה',-1.7],['גשם',-.85],['שינוי',0],['יפה',.85],['יבש',1.7]];L.forEach(function(p){x.fillText(p[0],128+Math.sin(p[1])*62,136-Math.cos(p[1])*62);});})}));
    fc.position.set(0,1.75,.06);q1.add(fc);
    q1.add(bn);bn.position.set(0,1.75,.075);ad(bn,gB,sm(0x8a1818,.4),.012,.17,.004,0,.07,0);ad(bn,gS,sm(0x222222,.4),.02,.02,.006,0,0,0);
    var ds=new T.Group();ds.position.set(0,1.75,.075);q1.add(ds);ad(ds,gB,sm(0xc8a040,.3,.6),.008,.12,.003,0,-.05,0).rotation.z=0;ds.rotation.z=.9;
    anims.push(function(t){bv=Math.max(0,bv-.01);bn.rotation.z=Math.sin(t*.25)*.9+Math.sin(t*1.7)*.03+Math.sin(t*14)*bv*.12;});
    item('b59_barometer',-2.6,1.75,21.0,.8,['ברומטר קיר 🌡️ המחוג האדום זז לאט בין "יבש" ל"סערה".','הלחץ במרתף יציב. תמיד. זה מה שנוח כאן.','המחוג הזהב הוא "מחוג הזיכרון". מישהו עזב אותו על "גשם" מאז חנוכה שעבר.'],function(){bv=1;blip(900,1100,.06);});
    F('barometer','basement_hall');}catch(e){}
  /* מחסן: גלגלת עם ארגז ושק */
  try{var q2=gp(6.5,0,28.7,0),cA,cB,wh=new T.Group(),rA,rB,ps=0,pv=0;
    ad(q2,gB,sm(0x4a2c18,.8),.1,.08,.5,0,3.14,0);ad(q2,gB,sm(0x3a3a3a,.5,.6),.02,.2,.02,-.07,3.04,0);ad(q2,gB,sm(0x3a3a3a,.5,.6),.02,.2,.02,.07,3.04,0);
    q2.add(wh);wh.position.set(0,2.95,0);var rm=ad(wh,gC,sm(0x3a3a3a,.5,.6),.13,.04,.13,0,0,0);rm.rotation.z=PI/2;ad(wh,gB,sm(0x8a8a8a,.4,.6),.05,.02,.2,0,0,0);ad(wh,gB,sm(0x8a8a8a,.4,.6),.05,.2,.02,0,0,0);
    ad(q2,gC,sm(0x3a3a3a,.5,.6),.015,.1,.015,0,2.95,0).rotation.z=PI/2;
    rA=ad(q2,gC,sm(0x9a7a4a,.9),.008,1,.008,0,1.5,-.13);rB=ad(q2,gC,sm(0x9a7a4a,.9),.008,1,.008,0,1.5,.13);
    cA=ad(q2,gB,sm(0x8a5a2a,.8),.28,.24,.28,0,1,-.13);ad(cA,gB,sm(0x5a3a1a,.8),1.05,.12,.12,0,0,.5);
    cB=ad(q2,gS,sm(0xb89a6a,.95),.16,.2,.16,0,1,.13);
    anims.push(function(t){pv=Math.max(0,pv-.01);ps+=.005+pv*.03;var s=Math.sin(ps)*.5,ya=1.5+s,yb=1.5-s,top=2.95;
      cA.position.y=ya;cB.position.y=yb;wh.rotation.x=s*3.5;
      rA.scale.y=top-ya-.12;rA.position.y=(top+ya+.12)/2;rB.scale.y=top-yb-.18;rB.position.y=(top+yb+.18)/2;});
    item('b59_pulley',6.5,1.6,28.7,.9,['גלגלת הרמה 🪢 ארגז ושק מאזנים זה את זה, אחד עולה ואחד יורד.','שני משקלים, חבל אחד, ואף אחד לא מתלונן על המעליות.','הגלגלת חורקת בשקט. לפי הצליל, מישהו שכח לשמן אותה לפני שנתיים.'],function(){pv=1;blip(300,350,.08);});
    F('pulley','b_storage');}catch(e){}
  /* מסדרון: מטרונום על כן */
  try{var q3=gp(-0.8,0,20.8,PI),mp=new T.Group(),mk=0,ml=0,mg=new T.Group();
    ad(q3,gB,sm(0x3a2a1a,.8),.4,.5,.36,0,.25,0);
    q3.add(mg);mg.position.set(0,.5,0);mg.scale.set(1.5,1.5,1.5);
    ad(mg,gK,sm(0x9a6228,.5),.13,.3,.1,0,.15,0).scale.z=.07;ad(mg,gB,sm(0xe8c860,.3,.6),.05,.2,.005,0,.16,.045);ad(mg,gB,sm(0x5a3418,.6),.2,.025,.16,0,.01,0);
    mg.add(mp);mp.position.set(0,.06,.05);ad(mp,gB,sm(0xdddddd,.3,.7),.008,.26,.004,0,.12,0);ad(mp,gS,sm(0xe8c860,.3,.7),.03,.022,.012,0,.2,0);
    anims.push(function(t){mk=Math.max(0,mk-.006);var a=Math.sin(t*(mk>0?4.2:1.3))*(mk>0?.55:.1);mp.rotation.z=a;if(mk>0){var s=a>0?1:-1;if(s!==ml){ml=s;blip(s>0?1400:1100,0,.03);}}});
    item('b59_metronome',-0.8,.9,20.6,.7,['מטרונום 🎼 המטוטלת מתנדנדת וממתינה לפסנתרן.','טיק, טוק. הוא מנגן בדיוק בקצב, כי אין מי שיתווכח.','לא לשמור ליד הכסף. הקצב עלול להוריד לך את הריבית.'],function(){mk=1;blip(1200,0,.03);});
    F('metronome','basement_hall');}catch(e){}
  /* מרתף היין: צרצר קופץ */
  try{var q4=gp(-12.3,0,23.2,0),ck=new T.Group(),cq=0,cm=new T.MeshStandardMaterial({color:0x4a5a20,roughness:.7});
    q4.add(ck);ck.scale.set(1.5,1.5,1.5);ad(ck,gS,cm,.05,.04,.11,0,.05,0);ad(ck,gS,cm,.04,.035,.04,0,.07,-.1);ad(ck,gS,sm(0x2a3010,.6),.04,.04,.07,0,.08,.04);
    ad(ck,gC,sm(0x222222,.6),.004,.2,.004,.02,.18,-.18).rotation.x=1.3;ad(ck,gC,sm(0x222222,.6),.004,.2,.004,-.02,.18,-.18).rotation.x=1.3;
    ad(ck,gB,cm,.012,.012,.14,.06,.07,.04);ad(ck,gB,cm,.012,.012,.14,-.06,.07,.04);
    anims.push(function(t){cq=Math.max(0,cq-.01);var sp=1+cq*2.5,tt=t*sp,n=Math.floor(tt/3),m=n%16,u=Math.min(1,(tt%3)/.6),d=m<8?m+u:16-m-u;
      ck.position.x=d*.25;ck.position.y=Math.sin(u*PI)*.14*(u<1?1:0);ck.rotation.y=m<8?-PI/2:PI/2;});
    item('b59_cricket',-12.0,.1,23.2,.9,['צרצר 🦗 מדלג שניים-שלושה צעדים ועוצר להקשיב.','הוא לא מצייץ כשמסתכלים. עצלן ביישן.','אולי הוא מחפש את החור שמוביל לגן. הוא טועה בקומה.'],function(){cq=1;blip(2400,2600,.04);blip(2500,2700,.04);});
    F('cricket','b_cellar');}catch(e){}
  }catch(e){console.error('r59_basement',e);}
});
