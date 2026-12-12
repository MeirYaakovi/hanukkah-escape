addWing('r110_floor2',function(C){
  /* ריצה 110: קומה שנייה. שני משחקי חדר (f2_lib, f2_bath) וארבעה חפצים בגלריה (CASTLE.r110force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var TGX=1.1,TGZ=-20.8,SBX=-1.0,SBZ=-22.6,HXX=1.1,HXZ=-24.7,HCX=-0.9,HCZ=-27.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r110_'+k]=room;C.feats.push('r110:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r110=1;C.scene.add(root);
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
      if(old&&!C.r110force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR110=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r110games=C.r110games||{};C.r110games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* ספריית העיון: היפוך הערימה. הקישו על ספר כדי להפוך אותו ואת כל מה שמעליו, עד שהערימה מסודרת לפי עובי */
  variant('f2_lib','stackflip',function(box,g){
    head(box,'📚 היפוך הערימה','ערימת ספרים בגדלים שונים. הקישו על ספר כדי להפוך את הסדר שלו ושל כל הספרים שמעליו. סדרו את הערימה כך שהעבה יושב למטה והדק למעלה.');
    var N=5,st=[],btns=[],info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box),moves=0,i,CO=['#b04a3a','#3a7ab0','#4a9a5a','#c09a30','#8a5ab0'];
    function sorted(a){for(var k=0;k<a.length-1;k++)if(a[k]>a[k+1])return false;return true;}
    function flip(a,p){var h=a.slice(0,p+1).reverse();for(var k=0;k<=p;k++)a[k]=h[k];}
    do{st=[1,2,3,4,5];for(i=4;i>0;i--){var j=ri(0,i),t=st[i];st[i]=st[j];st[j]=t;}}while(sorted(st));
    var stack=el('div','display:flex;flex-direction:column;gap:6px;align-items:center;margin:10px auto;width:280px;direction:ltr',null,box);
    for(i=0;i<N;i++)(function(p){var b=el('button',BTN+'height:40px;font-size:15px;font-weight:bold;transition:width .2s,background .2s;',null,stack);b.setAttribute('aria-label','ספר '+(p+1));btns.push(b);
      b.onclick=function(){if(g.dead)return;flip(st,p);moves++;snd(300+p*60,0,.07,'triangle');draw();};})(i);
    function draw(){for(var k=0;k<N;k++){var v=st[k];btns[k].style.width=(70+v*38)+'px';btns[k].style.background=CO[v-1];btns[k].textContent='📖';}
      info.textContent='הפיכות: '+moves;
      if(sorted(st)&&!g.dead){C.sfx('ok');info.textContent='הערימה מסודרת!';g.later(function(){g.win('הערימה סודרה.');},500);}}
    draw();
    g.solve=function(){var step=function(){if(g.dead||g.won||sorted(st))return;var tgt=-1,k;
      for(k=N-1;k>=0;k--){if(st[k]!==k+1){tgt=k;break;}}
      if(tgt<0)return;var pos=st.indexOf(tgt+1);
      if(pos!==0)btns[pos].click();else btns[tgt].click();
      g.later(step,300);};step();};
  });
  /* חדר האמבטיה: הצפת האריחים. צובעים את האזור שמהפינה בצבע חדש, בכמות מהלכים מוגבלת, עד שכל הלוח בצבע אחד */
  variant('f2_bath','tileflood',function(box,g){
    head(box,'🛁 הצפת האריחים','הקישו על צבע כדי לצבוע בו את כל האזור שמתחיל בפינה השמאלית העליונה. הוא יבלע כל אריח סמוך באותו צבע. צבעו את כל הלוח בצבע אחד לפני שנגמרים המהלכים.');
    var N=6,K=5,CO=['#e0564a','#e8b030','#4aa86a','#3a8ad8','#9a5ad0'],bd=[],lim=0,used=0,cells=[],btns=[],i,j;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(6,40px);gap:3px;justify-content:center;margin:8px auto;direction:ltr',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function fl(a,c){var o=a[0],n,q=[[0,0]],seen={'0,0':1};if(o===c)return;a[0]=c;
      while(q.length){var p=q.pop(),x=p[0],y=p[1];[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var X=x+d[0],Y=y+d[1],k=Y*N+X;if(X<0||Y<0||X>=N||Y>=N||seen[X+','+Y])return;if(a[k]===o){seen[X+','+Y]=1;a[k]=c;q.push([X,Y]);}});}
      a[0]=c;}
    function flood2(a,c){var o=a[0];if(o===c)return;var q=[0],seen={0:1};a[0]=c;while(q.length){var p=q.pop(),x=p%N,y=(p-x)/N;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var X=x+d[0],Y=y+d[1],k=Y*N+X;if(X<0||Y<0||X>=N||Y>=N||seen[k])return;if(a[k]===o){seen[k]=1;a[k]=c;q.push(k);}});}}
    function done(a){for(var k=1;k<a.length;k++)if(a[k]!==a[0])return false;return true;}
    function region(a){var c=a[0],q=[0],seen={0:1},n=1;while(q.length){var p=q.pop(),x=p%N,y=(p-x)/N;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var X=x+d[0],Y=y+d[1],k=Y*N+X;if(X<0||Y<0||X>=N||Y>=N||seen[k])return;if(a[k]===c){seen[k]=1;n++;q.push(k);}});}return n;}
    function greedy(a,out){var n=0,b=a.slice(),guard=0;while(!done(b)&&guard++<40){var best=-1,bs=-1,c;for(c=0;c<K;c++){if(c===b[0])continue;var t=b.slice();flood2(t,c);var s=region(t);if(s>bs){bs=s;best=c;}}flood2(b,best);if(out)out.push(best);n++;}return n;}
    var tries=0,seq;
    do{bd=[];for(i=0;i<N*N;i++)bd.push(ri(0,K-1));seq=[];var gn=greedy(bd,seq);lim=gn+2;tries++;}while((gn<6||gn>9)&&tries<300);
    var init=bd.slice();
    for(i=0;i<N*N;i++){cells.push(el('div','width:40px;height:40px;border-radius:6px;transition:background .25s',null,grid));}
    for(j=0;j<K;j++)(function(c){var b=el('button',BTN+'width:50px;height:50px;border-radius:25px;background:'+CO[c]+';border-width:3px',null,row);b.setAttribute('aria-label','צבע '+(c+1));btns.push(b);
      b.onclick=function(){if(g.dead||g.won)return;if(c===bd[0])return;flood2(bd,c);used++;snd(360+c*70,0,.06,'triangle');draw();};})(j);
    el('button',BTN+'width:auto;padding:0 14px;display:block;margin:4px auto;font-size:15px;min-height:44px','התחלה מחדש',box).onclick=function(){if(g.dead||g.won)return;bd=init.slice();used=0;draw();};
    function draw(){var k;for(k=0;k<N*N;k++)cells[k].style.background=CO[bd[k]];
      info.textContent='מהלכים: '+used+' מתוך '+lim;
      if(done(bd)&&!g.dead){g.won||C.sfx('ok');info.textContent='כל הלוח באותו צבע!';g.later(function(){g.win('האריחים הוצפו.');},500);}
      else if(used>=lim&&!g.dead){C.sfx('bad');info.textContent='נגמרו המהלכים, מתחילים מחדש.';g.later(function(){bd=init.slice();used=0;draw();},900);}}
    draw();
    g.solve=function(){if(bd.join()!==init.join()||used){bd=init.slice();used=0;draw();}var s=[];greedy(bd,s);var k=0;var step=function(){if(g.dead||g.won||k>=s.length)return;btns[s[k++]].click();g.later(step,250);};step();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8);
  /* גלריית האבות: נמר צעצוע עם זנב מתנדנד וראש מהנהן */
  try{var tg=gp(TGX,0,TGZ,-PI/2),tgh=new T.Group(),tgt=new T.Group(),tgp=0,to=sm(0xe08a28,.7),td=sm(0x2a1a10,.7);
    for(var tl=0;tl<4;tl++)ad(tg,gC,to,.035,.09,.035,(tl<2?.12:-.12),.05,(tl%2?.07:-.07));
    ad(tg,gS,to,.22,.11,.1,0,.14,0);ad(tg,gS,sm(0xf4e8c8,.7),.16,.05,.09,0,.1,0);
    for(var ts=0;ts<4;ts++)ad(tg,gB,td,.012,.1,.11,-.1+ts*.07,.15,0);
    tgh.position.set(.2,.2,0);tg.add(tgh);
    ad(tgh,gS,to,.08,.07,.07,0,0,0);ad(tgh,gS,sm(0xf4e8c8,.7),.04,.03,.045,.06,-.02,0);ad(tgh,gS,td,.012,.012,.012,.1,-.01,0);
    ad(tgh,gS,td,.012,.012,.01,.04,.03,.05);ad(tgh,gS,td,.012,.012,.01,.04,.03,-.05);ad(tgh,gS,to,.02,.025,.012,-.02,.07,.05);ad(tgh,gS,to,.02,.025,.012,-.02,.07,-.05);
    tgt.position.set(-.22,.17,0);tg.add(tgt);ad(tgt,gC,to,.015,.12,.015,-.08,.04,0).rotation.z=1.2;ad(tgt,gS,td,.02,.02,.02,-.16,.08,0);
    tg.scale.set(1.5,1.5,1.5);
    anims.push(function(t){if(!near(TGX,TGZ,7))return;tgp=Math.max(0,tgp-.01);tgt.rotation.y=Math.sin(t*2)*.5*(1+tgp);tgt.rotation.z=Math.sin(t*1.3)*.2;tgh.rotation.z=Math.sin(t*.9)*.08-tgp*.2*Math.abs(Math.sin(t*7));});
    item('f110_tiger',TGX,.4,TGZ,.5,['נמר 🐅 צעצוע עם פסים. הזנב שלו מנופף כשהוא משועמם.','הוא נראה מפחיד, אבל הוא מבד ומלא בקצת צמר גפן.','הפסים של כל נמר שונים, כמו טביעת אצבע.'],function(){tgp=1.5;snd(200,150,.2,'sawtooth');});
    F('tiger','f2_hall');}catch(e){}
  /* גלריית האבות: צוללת צעצוע במיכל מים, פריסקופ מסתובב ובועות עולות */
  try{var sb=gp(SBX,0,SBZ,0),sbs=new T.Group(),sbp=new T.Group(),sbb=[],sbq=0,sy=sm(0xe8c030,.4),sw=new T.MeshStandardMaterial({color:0x6ac0e8,roughness:.1,transparent:true,opacity:.35,depthWrite:false});
    ad(sb,gC,wood,.2,.3,.2,0,.15,0);ad(sb,gC,sw,.2,.14,.2,0,.37,0);ad(sb,gC,sm(0xdce8f0,.4),.21,.01,.21,0,.51,0);
    sbs.position.set(0,.38,0);sb.add(sbs);
    ad(sbs,gS,sy,.1,.045,.045,0,0,0);ad(sbs,gC,sy,.012,.05,.012,.01,.06,0);
    sbp.position.set(.01,.1,0);sbs.add(sbp);ad(sbp,gB,sy,.025,.01,.01,.012,0,0);
    ad(sbs,gS,sm(0x3a78b8,.4),.012,.012,.012,.06,.01,.04);ad(sbs,gS,sm(0x3a78b8,.4),.012,.012,.012,.03,.01,.04);
    ad(sbs,gB,sy,.012,.04,.01,-.1,0,0);var sp=ad(sbs,gS,sm(0x888890,.4),.03,.012,.03,-.11,0,0);
    var sbm=sm(0xe8f6ff,.1,0,0x305060);for(var sbi=0;sbi<4;sbi++)sbb.push(ad(sb,gS,sbm,.012,.012,.012,0,.4,0));
    sb.scale.set(1.4,1.4,1.4);
    anims.push(function(t){if(!near(SBX,SBZ,7))return;sbq=Math.max(0,sbq-.01);sbs.position.y=.38+Math.sin(t*1.2)*.02;sbs.rotation.z=Math.sin(t*.9)*.06;sbs.rotation.y=Math.sin(t*.4)*.5;sbp.rotation.y=t*(.8+sbq*3);sp.rotation.x=t*10;
      for(var i=0;i<4;i++){var ph=(t*(.5+sbq*.5)+i/4)%1;sbb[i].position.set(-.11+Math.sin(i*2.3+ph*6)*.02,.4+ph*.1,Math.cos(i*2)*.02);sbb[i].visible=ph<.95;}});
    item('f110_sub',SBX,.45,SBZ,.45,['צוללת 🚢 צהובה במיכל מים. הפריסקופ מסתובב ומחפש נרות.','בועות עולות מהמדחף. היא עמוקה בים של סנטימטרים.','כל צוללת צריכה קפטן. הקפטן הזה נשאר בחוץ.'],function(){sbq=1.5;snd(260,180,.2,'sine');});
    F('submarine','f2_hall');}catch(e){}
  /* גלריית האבות: שפן סלע על סלע, אף רוטט ואוזן מסתובבת */
  try{var hx=gp(HXX,0,HXZ,-PI/2),hxh=new T.Group(),hxe,hxn,hb=sm(0x8a6a4a,.8);
    ad(hx,gS,sm(0x7a7a80,.9),.2,.07,.15,0,.06,0);ad(hx,gS,sm(0x6a6a70,.9),.1,.06,.09,-.1,.12,.05);
    ad(hx,gS,hb,.1,.08,.075,0,.2,0);ad(hx,gS,sm(0xc8aa88,.8),.07,.05,.06,.02,.18,0);
    hxh.position.set(.08,.25,0);hx.add(hxh);ad(hxh,gS,hb,.05,.045,.045,0,0,0);hxn=ad(hxh,gS,sm(0x2a1a14,.5),.01,.01,.01,.05,-.005,0);
    ad(hxh,gS,sm(0x111111,.4),.008,.01,.008,.03,.015,.04);ad(hxh,gS,sm(0x111111,.4),.008,.01,.008,.03,.015,-.04);
    hxe=ad(hxh,gS,hb,.012,.02,.01,-.015,.045,.03);ad(hxh,gS,hb,.012,.02,.01,-.015,.045,-.03);
    hx.scale.set(1.7,1.7,1.7);var hxp=0;
    anims.push(function(t){if(!near(HXX,HXZ,7))return;hxp=Math.max(0,hxp-.01);hxn.scale.y=.01*(1+.5*Math.sin(t*14));hxh.rotation.y=Math.sin(t*.7)*.5;hxh.rotation.z=Math.sin(t*1.9)*.05+hxp*.2*Math.sin(t*9);hxe.rotation.z=Math.sin(t*3)*.3;});
    item('f110_hyrax',HXX,.4,HXZ,.45,['שפן סלע 🪨 יושב על סלע ומרחרח. הוא הקרוב הכי מפתיע של הפיל.','הוא קטן, חום ושקט. הכי נינוח על סלע חם.','האף רוטט. הוא בטוח שמישהו מביא עלים.'],function(){hxp=1.5;snd(520,620,.1,'triangle');});
    F('hyrax','f2_hall');}catch(e){}
  /* גלריית האבות: מסוק צעצוע תלוי מהתקרה עם מדחף מסתובב */
  try{var hc=gp(HCX,0,HCZ,0),hcr=new T.Group(),hct=new T.Group(),hcq=0,hr=sm(0xc83a3a,.5);
    ad(hc,gC,sm(0x444444,.8),.004,.5,.004,0,.75,0);
    ad(hc,gS,hr,.14,.08,.08,0,.4,0);ad(hc,gS,sm(0xbfe8ff,.1,0,0x203848),.06,.05,.06,.1,.42,0);
    ad(hc,gB,hr,.2,.02,.02,-.2,.42,0);ad(hc,gC,metal,.01,.04,.01,0,.5,0);
    hcr.position.set(0,.53,0);hc.add(hcr);ad(hcr,gB,metal,.5,.006,.03,0,0,0);ad(hcr,gB,metal,.03,.006,.5,0,0,0);
    hct.position.set(-.3,.42,0);hc.add(hct);ad(hct,gB,metal,.005,.12,.02,0,0,0);
    ad(hc,gB,sm(0x444444,.5),.16,.008,.008,0,.34,.05);ad(hc,gB,sm(0x444444,.5),.16,.008,.008,0,.34,-.05);
    hc.position.y=Y0+1.6;
    anims.push(function(t){if(!near(HCX,HCZ,7))return;hcq=Math.max(0,hcq-.008);hcr.rotation.y=t*(6+hcq*10);hct.rotation.z=t*(9+hcq*10);hc.rotation.z=Math.sin(t*.8)*.04;hc.rotation.x=Math.sin(t*.6)*.03;});
    item('f110_heli',HCX,2.0,HCZ,.5,['מסוק 🚁 צעצוע תלוי מהתקרה. המדחף מסתובב בלי לעשות רוח.','הוא טס במקום ולא מגיע לשום מקום. ממש כמו כולנו לפני החג.','הזנב הקטן מסתובב גם הוא, כדי שלא יסתחרר.'],function(){hcq=1.5;snd(220,320,.2,'square');});
    F('helicopter','f2_hall');}catch(e){}
});
