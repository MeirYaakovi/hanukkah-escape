addWing('r8_garden', function(C){
  var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0,anims=[];
  var grp=new T.Group();grp.visible=false;C.scene.add(grp);
  function feat(id){(C.feats=C.feats||[]).push('r8:garden:'+id);}
  var MC={};
  function M(c,r,e){var k=c+'|'+r+'|'+(e||0);if(MC[k])return MC[k];return MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,emissive:e||0x000000});}
  var gS=new T.SphereGeometry(1,8,6),gC=new T.CylinderGeometry(1,1,1,8),gB=new T.BoxGeometry(1,1,1);
  function mesh(par,geo,mat,x,y,z,sx,sy,sz){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);par.add(m);return m;}
  function Cy(par,r,h,mat,x,y,z){return mesh(par,gC,mat,x,y,z,r,h,r);}
  function El(par,rx,ry,rz,mat,x,y,z){return mesh(par,gS,mat,x,y,z,rx,ry,rz);}
  function Bx(par,w,h,d,mat,x,y,z){return mesh(par,gB,mat,x,y,z,w,h,d);}
  function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
  function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
  function anim(f){anims.push(f);}
  C.winAnim.push(function(t){gt=t;if(inG)for(var i=0;i<anims.length;i++)anims[i](t);});
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function btn(par,txt,css){return el('button','min-height:56px;min-width:56px;border-radius:14px;border:2px solid rgba(255,255,255,.3);font-size:26px;cursor:pointer;touch-action:manipulation;color:#fff;background:rgba(60,70,90,.7);'+(css||''),txt,par);}
  function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',sub,box);}

  /* 1. g_veg: משחק "ערוגות הגזר" - 4 גזרים בלי שניים באותה שורה, עמודה או אלכסון */
  (function(){try{var last=null;
    var f=function(box,done){if(last)last.dead=true;var g=last={dead:false,won:false};
      head(box,'🥕 ערוגות הגזר','שתלו 4 גזרים בערוגה. אסור ששני גזרים יהיו באותה שורה, באותה עמודה או באותו אלכסון, כי הם יתחרו על המים.');
      var N=4,cells=[],pl=[],info=el('div','text-align:center;font-size:15px;min-height:22px;margin-top:8px',null,box),grid=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:6px;justify-content:center;margin:6px 0',null,box);
      function bad(i){var r=Math.floor(i/N),c=i%N;for(var j=0;j<N*N;j++){if(j===i||!pl[j])continue;var r2=Math.floor(j/N),c2=j%N;if(r2===r||c2===c||Math.abs(r2-r)===Math.abs(c2-c))return true;}return false;}
      function draw(){var cnt=0,anyBad=false,i;for(i=0;i<N*N;i++){cells[i].textContent=pl[i]?'🥕':'🟫';var b=pl[i]&&bad(i);if(b)anyBad=true;if(pl[i])cnt++;cells[i].style.borderColor=b?'#ff6a5a':'rgba(255,255,255,.3)';}
        if(anyBad)info.textContent='שני גזרים מתחרים על המים, הזיזו אחד';else info.textContent='גזרים בערוגה: '+cnt+'/4';
        if(cnt===N&&!anyBad&&!g.won){g.won=true;C.sfx('ok');setTimeout(function(){done('כל הגזרים צומחים בשקט. החקלאי מרוצה.');},350);}}
      for(var i=0;i<N*N;i++)(function(i){var b=btn(grid,'🟫','font-size:30px;min-width:64px;min-height:64px;padding:0');cells.push(b);b.onclick=function(){if(g.won||g.dead)return;if(!pl[i]){var c=0;for(var k=0;k<N*N;k++)if(pl[k])c++;if(c>=N){info.textContent='יש כבר 4 גזרים, הוציאו אחד';C.sfx('bad');return;}}pl[i]=!pl[i];C.sfx('pick');draw();};})(i);
      draw();
      g.solve=function(){if(g.won)return;g.won=true;done('כל הגזרים צומחים בשקט. החקלאי מרוצה.');};};
    f.roomId='g_veg';f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
    C.r8mix('g_veg',f);feat('veg-carrot-queens-game');}catch(e){console.error('r8g1',e);}})();

  /* 2. g_orchard: משחק "מכבש הזיתים" - עוצרים את המחוון באזור הירוק, 3 פעמים ברצף, האזור מצטמצם */
  (function(){try{var last=null;
    var f=function(box,done){if(last)last.dead=true;var g=last={dead:false,won:false};
      head(box,'🫒 מכבש הזיתים','המחוון רץ הלוך ושוב. לחצו "לחצו!" כשהוא באזור הירוק כדי לסחוט שמן. שלוש סחיטות טובות ברצף, והאזור מצטמצם בכל פעם.');
      var bar=el('div','position:relative;height:34px;margin:10px 8px;border-radius:17px;background:#4a3a2a;border:2px solid rgba(255,255,255,.3);overflow:hidden',null,box),
          zone=el('div','position:absolute;top:0;bottom:0;background:#49b04a;opacity:.85',null,bar),ptr=el('div','position:absolute;top:0;bottom:0;width:8px;background:#ffe9b0;border-radius:4px',null,bar),
          info=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box),row=el('div','text-align:center',null,box),b=btn(row,'🫒 לחצו!','font-size:22px;padding:0 24px');
      var ok=0,pos=0,dir=1,zw=[.34,.26,.2],zl=0,iv;
      function setZone(){var w=zw[ok];zl=.1+Math.random()*(.8-w);zone.style.left=(zl*100)+'%';zone.style.width=(w*100)+'%';}
      setZone();info.textContent='סחיטות טובות: 0/3';
      iv=setInterval(function(){if(g.dead||g.won||!box.isConnected){clearInterval(iv);return;}pos+=dir*.022;if(pos>=1){pos=1;dir=-1;}if(pos<=0){pos=0;dir=1;}ptr.style.left=(pos*(100-3)) +'%';},30);
      g.pos=function(){return pos;};
      b.onclick=function(){if(g.won||g.dead)return;var w=zw[ok];
        if(pos>=zl&&pos<=zl+w){ok++;C.sfx('pick');info.textContent='שמן זך! סחיטות טובות: '+ok+'/3';if(ok===3){g.won=true;clearInterval(iv);setTimeout(function(){done('המכבש מלא בשמן זית זך. אפשר להדליק.');},350);}else setZone();}
        else{ok=0;C.sfx('bad');info.textContent='החמצתם, מתחילים מחדש';setZone();}};
      g.solve=function(){if(g.won)return;g.won=true;clearInterval(iv);done('המכבש מלא בשמן זית זך. אפשר להדליק.');};};
    f.roomId='g_orchard';f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
    C.r8mix('g_orchard',f);feat('orchard-oil-press-game');}catch(e){console.error('r8g2',e);}})();

  /* 3. g_court: ערימת עלים ומגרפה, לחיצה מעיפה עלים */
  (function(){try{var X=20.4,Z=12.4,g=G(X,0,Z,.4),lf=[M(0xc8742a,.9),M(0xb0482a,.9),M(0xd8a030,.9)],i,ls=[],ht=-9;
    El(g,.45,.16,.4,lf[0],0,.08,0);El(g,.3,.12,.28,lf[1],.12,.2,.05);El(g,.22,.09,.2,lf[2],-.1,.26,-.04);
    Cy(g,.012,1.3,M(0x6a4a2b,.9),.62,.68,.1).rotation.z=-.22;Bx(g,.34,.02,.04,M(0x555555,.5),.74,.04,.1);for(i=0;i<5;i++)Bx(g,.015,.05,.015,M(0x555555,.5),.6+i*.065,.02,.1);
    for(i=0;i<6;i++){var l=El(g,.05,.008,.035,lf[i%3],0,.3,0);ls.push(l);}
    var MS=['🍂 עלי שלכת עפים לכל כיוון. המגרפה נשענת וממתינה למתנדבים.','🍂 מישהו כבר גרף כאן שלוש פעמים. הרוח סירבה לשתף פעולה.','🍂 תחת העלים מצאתם רק עוד עלים.'],n=0;
    C.items.r8g_leaves=function(){C.toast(MS[(n++)%3]);C.sfx('chat');ht=gt;};hit('r8g_leaves',X,.35,Z,.6);
    anim(function(t){var q=t-ht,a=q>=0&&q<2.2;for(var j=0;j<6;j++){var l=ls[j];if(a){var p=q/2.2;l.position.set(Math.cos(j*1.05+p*3)*.55*p+.0,.3+Math.sin(p*PI)*.9-p*.25,Math.sin(j*1.05+p*3)*.55*p);l.rotation.set(q*5+j,q*3,j);}else l.position.set(0,.2,0);}});
    feat('court-leaves');}catch(e){console.error('r8g3',e);}})();

  /* 4. g_orchard: סביבון רוח צבעוני על מוט */
  (function(){try{var X=27.5,Z=8.0,g=G(X,0,Z,0),pw=new T.Group(),i,cols=[0xe03a3a,0x3a7ae0,0xf0c030,0x3ab050],ht=-9,sp=0;
    pw.position.set(0,1.5,.04);g.add(pw);Cy(g,.015,1.5,M(0x6a4a2b,.9),0,.75,0);
    for(i=0;i<4;i++){var bl=Bx(pw,.2,.2,.01,M(cols[i],.6),0,0,0);bl.position.set(Math.cos(i*PI/2+.8)*.11,Math.sin(i*PI/2+.8)*.11,0);bl.rotation.z=i*PI/2+.8+.78;}
    El(pw,.03,.03,.03,M(0xf2e8c8,.5),0,0,.02);
    var MS=['🎡 סביבון הרוח מסתובב כמו משוגע. אין שם רוח, רק אתם ונשימה.','🎡 הילדים השאירו אותו כאן אחרי המסיבה. הוא עדיין חוגג.','🎡 ג׳ירי ג׳ירי ג׳ירי! הוא סובב כל כך מהר שהצבעים התערבבו.'],n=0;
    C.items.r8g_pinwheel=function(){C.toast(MS[(n++)%3]);C.sfx('chat');ht=gt;};hit('r8g_pinwheel',X,1.5,Z,.5);
    anim(function(t){var q=t-ht<2.5;sp+=q?.45:.03+Math.sin(t*.4)*.015;pw.rotation.z=sp;});
    feat('orchard-pinwheel');}catch(e){console.error('r8g4',e);}})();

  /* 5. g_stable: גלגל עגלה עתיק נשען על הקיר, מסתובב בלחיצה */
  (function(){try{var X=26.2,Z=33.2,g=G(X,0,Z,PI),w=G(0,.55,0),wd=M(0x7a5232,.9),i,ht=-9,sp=0,v=0;
    g.add(w);var rim=new T.Mesh(new T.TorusGeometry(.5,.035,6,16),wd);w.add(rim);var hub=Cy(w,.06,.12,wd,0,0,0);hub.rotation.x=PI/2;
    for(i=0;i<6;i++){var s=Bx(w,.03,.46,.03,wd,0,0,0);s.rotation.z=i*PI/6;}
    var ring=new T.Mesh(new T.TorusGeometry(.5,.012,4,16),M(0x333333,.5));w.add(ring);
    Bx(g,.1,.1,.1,M(0x5a3a22,.9),0,.05,-.2);
    var MS=['🛞 גלגל העגלה חורק ומסתובב. הוא זוכר ימים של שיירות חנוכה.','🛞 "חרררר", אומר הגלגל, ומוסיף: "תשמנו אותי כבר".','🛞 אין עגלה. יש רק גלגל אופטימי.'],n=0;
    C.items.r8g_wheel=function(){C.toast(MS[(n++)%3]);C.sfx('chat');v=.25;};hit('r8g_wheel',X,.55,Z,.55);
    anim(function(t){if(v>.002){sp+=v;v*=.97;w.rotation.z=sp;}});
    feat('stable-wheel');}catch(e){console.error('r8g5',e);}})();

  /* 6. g_green: תרנגולת עם אפרוחים שמנקרים */
  (function(){try{var X=19.5,Z=27.2,g=G(X,0,Z,.8),fe=M(0xf4efe0,.9),rd=M(0xd02a2a,.7),yl=M(0xf0b020,.7),bk=M(0x111111),ck=[],i,ht=-9;
    var hen=G(0,0,0);g.add(hen);El(hen,.14,.12,.2,fe,0,.2,0);El(hen,.06,.08,.06,fe,0,.34,.15);El(hen,.015,.03,.02,rd,0,.42,.15);Bx(hen,.015,.015,.04,yl,0,.34,.22);El(hen,.07,.09,.04,fe,0,.27,-.2);Bx(hen,.02,.1,.02,yl,-.05,.05,0);Bx(hen,.02,.1,.02,yl,.05,.05,0);
    var hd=hen;
    for(i=0;i<3;i++){var c=G(-.3+i*.25,0,.35+(i%2)*.12);g.add(c);El(c,.05,.05,.055,M(0xf5d84a,.9),0,.06,0);El(c,.03,.03,.03,M(0xf5d84a,.9),0,.12,.04);Bx(c,.012,.012,.025,M(0xf0802a,.7),0,.12,.075);ck.push(c);}
    var MS=['🐔 "בוק בוק!" התרנגולת מנקרת בזהירות. האפרוחים מחקים אותה בדיוק.','🐔 שלושה אפרוחים צהובים עוקבים אחרי אמא. אף אחד לא טועה בדרך.','🐔 היא הטילה ביצה אחת וקוראת לה "פרויקט החנוכה".'],n=0;
    C.items.r8g_hen=function(){C.toast(MS[(n++)%3]);C.sfx('chat');setTimeout(function(){C.sfx('chat');},160);ht=gt;};hit('r8g_hen',X,.25,Z+.2,.6);
    anim(function(t){var q=t-ht<1;for(var j=0;j<3;j++){var k=Math.max(0,Math.sin(t*5+j*2.1));ck[j].rotation.x=(q?.5:0)+k*.6;ck[j].position.y=q?Math.abs(Math.sin((t-ht)*12+j))*.08:0;}hen.rotation.x=Math.max(0,Math.sin(t*1.7))*.35;});
    feat('green-hen');}catch(e){console.error('r8g6',e);}})();
});
