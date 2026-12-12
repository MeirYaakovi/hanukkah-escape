addWing('r112_floor2',function(C){
  /* ריצה 112: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r112force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var IBX=-4.3,IBZ=-33.3,DRX=5.5,DRZ=-32.6,PHX=2.1,PHZ=-28.0,ICX=1.7,ICZ=-24.0;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r112_'+k]=room;C.feats.push('r112:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r112=1;C.scene.add(root);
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
      if(old&&!C.r112force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR112=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r112games=C.r112games||{};C.r112games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר השינה הראשי: גפרורי המשוואה. מזיזים גפרור אחד כדי שהמשוואה תהיה נכונה */
  variant('f2_master','matchsticks',function(box,g){
    head(box,'🔥 גפרורי המשוואה','המשוואה שגויה. הזיזו גפרור אחד בלבד: הקישו על גפרור כדי להרים אותו, ואז הקישו על מקום ריק כדי להניח אותו. אפשר להפוך גם פלוס למינוס.');
    var DG=[63,6,91,79,102,109,125,7,127,111];
    function digOf(m){return DG.indexOf(m);}
    function valid(s){var a=digOf(s[0]),b=digOf(s[1]),c=digOf(s[2]);if(a<0||b<0||c<0)return false;if(s[3]===3)return a+b===c;if(s[3]===1)return a-b===c;return false;}
    function allOk(s){return digOf(s[0])>=0&&digOf(s[1])>=0&&digOf(s[2])>=0&&(s[3]===3||s[3]===1);}
    /* מצב: [ספרה א, ספרה ב, תוצאה, אופרטור]. משבצת 0-20 = ספרות, 21-22 = אופרטור */
    function lit(s,q){if(q<21)return (s[(q/7)|0]>>(q%7))&1;return (s[3]>>(q-21))&1;}
    function flip(s,q){var t=s.slice();if(q<21)t[(q/7)|0]^=(1<<(q%7));else t[3]^=(1<<(q-21));return t;}
    var sol,start=null,tries=0,i,q,p;
    while(!start&&tries++<400){var a=ri(0,9),op=ri(0,1)?3:1,b=ri(0,9),c=op===3?a+b:a-b;if(c<0||c>9)continue;
      sol=[DG[a],DG[b],DG[c],op];var L=[],E=[];for(q=0;q<23;q++){if(lit(sol,q))L.push(q);else E.push(q);}
      var f=L[ri(0,L.length-1)],t=E[ri(0,E.length-1)],s2=flip(flip(sol,f),t);
      if(allOk(s2)&&!valid(s2))start=s2;}
    if(!start){sol=[DG[3],DG[2],DG[5],3];start=[DG[3],DG[3],DG[5],3];}
    var st=start.slice(),held=false,info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var W=56,H=100,wrap=el('div','position:relative;height:'+(H+10)+'px;margin:8px auto;direction:ltr;display:flex;justify-content:center;align-items:flex-start;gap:6px',null,box);
    var slots=[];
    function mkDigit(k){var d=el('div','position:relative;width:'+W+'px;height:'+H+'px',null,wrap),
      R=[[8,0,40,16,1],[36,10,20,40,0],[36,50,20,40,0],[8,84,40,16,1],[0,50,20,40,0],[0,10,20,40,0],[8,42,40,16,1]];
      R.forEach(function(r,s){var b=el('button','position:absolute;padding:0;margin:0;border:0;background:transparent;touch-action:manipulation;cursor:pointer;left:'+r[0]+'px;top:'+r[1]+'px;width:'+r[2]+'px;height:'+r[3]+'px',null,d),
        v=el('div','position:absolute;border-radius:6px;pointer-events:none;'+(r[4]?'left:3px;right:3px;top:'+((r[3]-10)/2)+'px;height:10px':'top:3px;bottom:3px;left:'+((r[2]-10)/2)+'px;width:10px'),null,b);
        b.setAttribute('aria-label','גפרור');var qq=k*7+s;b.onclick=function(){tap(qq);};v._b=v.style.cssText;slots[qq]=v;});}
    function mkEq(){var e=el('div','width:34px;height:'+H+'px;position:relative',null,wrap);el('div','position:absolute;left:4px;right:4px;top:34px;height:10px;border-radius:6px;background:linear-gradient(90deg,#e0a64a,#b9792a);box-shadow:0 0 0 1px rgba(0,0,0,.4)',null,e);el('div','position:absolute;left:4px;right:4px;top:56px;height:10px;border-radius:6px;background:linear-gradient(90deg,#e0a64a,#b9792a);box-shadow:0 0 0 1px rgba(0,0,0,.4)',null,e);}
    function mkOp(){var d=el('div','position:relative;width:48px;height:'+H+'px',null,wrap);
      var h=el('button','position:absolute;padding:0;margin:0;border:0;background:transparent;touch-action:manipulation;left:0;top:34px;width:48px;height:32px',null,d),
          hv=el('div','position:absolute;left:3px;right:3px;top:11px;height:10px;border-radius:6px;pointer-events:none',null,h);h.onclick=function(){tap(21);};h.setAttribute('aria-label','גפרור');
      var v=el('button','position:absolute;padding:0;margin:0;border:0;background:transparent;touch-action:manipulation;left:8px;top:6px;width:32px;height:28px;',null,d),
          vv=el('div','position:absolute;left:11px;width:10px;top:0;bottom:0;border-radius:6px;pointer-events:none',null,v);v.onclick=function(){tap(22);};v.setAttribute('aria-label','גפרור');
      var v2=el('button','position:absolute;padding:0;margin:0;border:0;background:transparent;touch-action:manipulation;left:8px;top:66px;width:32px;height:28px;',null,d);v2.onclick=function(){tap(22);};v2.setAttribute('aria-label','גפרור');
      var vv2=el('div','position:absolute;left:11px;width:10px;top:0;bottom:0;border-radius:6px;pointer-events:none',null,v2);
      [hv,vv,vv2].forEach(function(x){x._b=x.style.cssText;});slots[21]=hv;slots[22]=[vv,vv2];}
    mkDigit(0);mkOp();mkDigit(1);mkEq();mkDigit(2);
    var msg=el('div','text-align:center;font-size:15px;min-height:24px;margin:2px 0;color:#ffe9b0','',box);
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px','התחלה מחדש',box);
    var LIT='background:linear-gradient(90deg,#e8b45a,#b9792a);box-shadow:0 0 0 1px rgba(0,0,0,.45),0 0 8px rgba(255,170,60,.35)';
    var OFF='background:transparent;box-shadow:inset 0 0 0 2px rgba(255,255,255,.18)';
    var HELD='background:linear-gradient(90deg,#fff2b0,#ffb040);box-shadow:0 0 10px 3px rgba(255,200,80,.9)';
    function paint(q,mode){(q===22?slots[22]:[slots[q]]).forEach(function(x){x.style.cssText=x._b+';'+mode;});}
    var heldQ=-1;
    function draw(){for(var q=0;q<23;q++){var l=lit(st,q);var m=l?LIT:OFF;if(held&&!l)m='background:rgba(255,230,140,.16);box-shadow:inset 0 0 0 2px rgba(255,230,140,.7)';paint(q,m);}
      var full=!held&&allOk(st);
      if(held)msg.textContent='גפרור בידך. הקישו על מקום ריק.';else msg.textContent=valid(st)?'':(allOk(st)?'':'כל סימן צריך להיות ספרה או פלוס/מינוס.');
      info.textContent=held?'':(valid(st)?'המשוואה נכונה!':'המשוואה עדיין שגויה');
      if(!held&&valid(st)&&!g.dead){C.sfx('ok');g.later(function(){g.win('המשוואה נפתרה בגפרור אחד.');},450);}}
    function tap(q){if(g.dead)return;
      if(!held){if(lit(st,q)){st=flip(st,q);held=true;heldQ=q;snd(560,0,.05,'triangle');}else{snd(150,0,.08,'square');}}
      else{if(!lit(st,q)){st=flip(st,q);held=false;snd(380,0,.06,'triangle');}else snd(150,0,.08,'square');}
      draw();}
    rs.onclick=function(){if(g.dead)return;st=start.slice();held=false;snd(260,0,.08,'triangle');draw();};
    draw();
    g.solve=function(){st=sol.slice();held=false;draw();};
  });
  /* המרפסת: מסלול הזול. יורדים שורה אחרי שורה ומשלמים מכס, ואסור לעבור את התקציב */
  variant('f2_balc','tollpath',function(box,g){
    head(box,'🪙 מסלול המכסים','התחילו בשורה העליונה, ובכל צעד רדו שורה אחת: ישר למטה או באלכסון. כל משבצת גובה מכס. הגיעו לשורה התחתונה בלי לעבור את התקציב. הקישו על המשבצת האחרונה כדי לחזור צעד.');
    var R=5,Cn=5,v,best,opt,tries=0,i,r,c,bestPath;
    function dp(){var d=[],pt=[];for(r=0;r<R;r++){d.push([]);pt.push([]);for(c=0;c<Cn;c++){d[r][c]=v[r][c];pt[r][c]=-1;
        if(r>0){var m=1e9,mc=-1;for(var k=-1;k<=1;k++){var cc=c+k;if(cc<0||cc>=Cn)continue;if(d[r-1][cc]<m){m=d[r-1][cc];mc=cc;}}d[r][c]+=m;pt[r][c]=mc;}}}
      var bc=0;for(c=1;c<Cn;c++)if(d[R-1][c]<d[R-1][bc])bc=c;var path=[];var cc2=bc;for(r=R-1;r>=0;r--){path.unshift(r*Cn+cc2);cc2=pt[r][cc2];}
      return {opt:d[R-1][bc],path:path};}
    function greedy(){var s=0,cc=-1,m=1e9;for(c=0;c<Cn;c++)if(v[0][c]<m){m=v[0][c];cc=c;}s=m;for(r=1;r<R;r++){var mm=1e9,nc=cc;for(var k=-1;k<=1;k++){var x=cc+k;if(x<0||x>=Cn)continue;if(v[r][x]<mm){mm=v[r][x];nc=x;}}s+=mm;cc=nc;}return s;}
    do{v=[];for(r=0;r<R;r++){v.push([]);for(c=0;c<Cn;c++)v[r].push(ri(1,9));}var res=dp();opt=res.opt;bestPath=res.path;}while(tries++<300&&greedy()===opt);
    var path=[],cells=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,56px);gap:5px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    for(i=0;i<R*Cn;i++)(function(q){var b=el('button',BTN+'width:56px;height:56px;font-size:22px;font-weight:bold',String(v[(q/Cn)|0][q%Cn]),grid);cells[q]=b;b.setAttribute('aria-label','משבצת '+((q/Cn|0)+1)+','+(q%Cn+1)+', מכס '+v[(q/Cn)|0][q%Cn]);b.onclick=function(){tap(q);};})(i);
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px','התחלה מחדש',box);rs.onclick=function(){if(g.dead)return;path=[];snd(260,0,.08,'triangle');draw();};
    function sum(){var s=0;path.forEach(function(q){s+=v[(q/Cn)|0][q%Cn];});return s;}
    function tap(q){if(g.dead)return;var L=path.length,qr=(q/Cn)|0,qc=q%Cn;
      if(L&&path[L-1]===q){path.pop();snd(240,0,.05,'triangle');draw();return;}
      var ok=false;
      if(!L)ok=qr===0;else if(L<R){var pc=path[L-1]%Cn;ok=qr===L&&Math.abs(qc-pc)<=1;}
      if(ok){path.push(q);snd(300+L*45,0,.07,'triangle');}else snd(150,0,.1,'square');
      draw();}
    function draw(){var L=path.length,s=sum(),over=s>opt;
      for(var a=0;a<R*Cn;a++){var idx=path.indexOf(a),b=cells[a];
        b.style.background=idx>=0?(over?'rgba(255,100,100,.45)':(idx===L-1?'rgba(120,220,140,.55)':'rgba(120,170,255,.38)')):'rgba(255,255,255,.1)';
        var nextOk=L&&L<R&&((a/Cn)|0)===L&&Math.abs(a%Cn-path[L-1]%Cn)<=1;if(!L)nextOk=a<Cn;
        b.style.borderColor=nextOk&&idx<0?'rgba(255,226,120,.8)':'rgba(255,255,255,.25)';}
      if(L===R&&!over&&!g.dead){C.sfx('ok');info.textContent='הגעתם בתקציב: '+s+' מתוך '+opt+'!';g.later(function(){g.win('מסלול המכסים הושלם בתקציב.');},450);}
      else info.textContent='תקציב: '+opt+' מטבעות. שולם: '+s+(over?'. עברתם את התקציב, חזרו צעד.':'')+(L===R&&over?'':'');}
    draw();
    g.solve=function(){path=bestPath.slice();draw();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8),brass=sm(0xc9a24a,.35,.8);
  /* המרפסת: יעל הרים על סלע, מזיזה ראש ומרכינה קרניים */
  try{var ib=gp(IBX,0,IBZ,-PI/2),ibd=new T.Group(),ihd=new T.Group(),ibp=0,rock=sm(0x77746c,.95),ibr=sm(0x9a7a56,.9),ibl=sm(0xd8c8a8,.9),ibh=sm(0x4a4038,.8);
    ad(ib,gS,rock,.42,.32,.36,0,.1,0);ad(ib,gS,sm(0x6a675f,.95),.22,.2,.2,.3,.05,.1);
    ibd.position.set(0,.42,0);ib.add(ibd);
    ad(ibd,gS,ibr,.3,.15,.12,0,.2,0);ad(ibd,gS,ibl,.2,.07,.1,0,.14,0);
    [[.2,.07],[.2,-.07],[-.2,.07],[-.2,-.07]].forEach(function(l){ad(ibd,gC,ibh,.018,.16,.018,l[0],.0,l[1]);});
    ihd.position.set(.3,.3,0);ibd.add(ihd);
    ad(ihd,gS,ibr,.07,.065,.055,.06,.07,0).rotation.z=-.5;ad(ihd,gS,ibr,.1,.04,.05,0,0,0).rotation.z=-.6;
    ad(ihd,gS,ibl,.03,.025,.03,.14,.03,0);ad(ihd,gS,ibh,.012,.012,.012,.15,.04,.03);ad(ihd,gS,ibh,.012,.012,.012,.15,.04,-.03);
    for(var hs=-1;hs<=1;hs+=2){for(var hk=0;hk<5;hk++){ad(ihd,gC,ibh,.012,.07,.012,-.04-hk*.035,.13+hk*.04-hk*hk*.004,hs*.035).rotation.z=.8+hk*.12;}}
    ad(ibd,gS,ibr,.03,.04,.02,-.3,.24,0);
    ib.scale.set(1.2,1.2,1.2);
    anims.push(function(t){if(!near(IBX,IBZ,6))return;ibp=Math.max(0,ibp-.012);
      ihd.rotation.y=Math.sin(t*.6)*.45;ihd.rotation.z=Math.sin(t*1.9)*.05-ibp*.35;ibd.position.y=.42+ibp*Math.abs(Math.sin(t*10))*.03;});
    item('f11_ibex',IBX,.55,IBZ,.45,['יעל 🐐 הרים על סלע. היא סוקרת את המרפסת כאילו היא כבר כבשה את הפסגה.','היא מרכינה את הקרניים ובודקת אם עברתם בבדיקה.','היעל לא פוחדת מגבהים, אבל מסרבת לרדת מהסלע.'],function(){ibp=1.4;snd(420,330,.12,'sawtooth');});
    F('ibex','f2_balc');}catch(e){}
  /* חדר המשחקים: רחפן צעצוע מרחף מעל שולחן הקלפים */
  try{var dr=gp(DRX,0,DRZ,0),drb=new T.Group(),drr=[],drp=0,drh=0,dfl=sm(0x2b2f3a,.5,.3),dac=sm(0xe0482e,.5);
    drb.position.set(0,.85,0);dr.add(drb);
    ad(drb,gB,dfl,.1,.035,.1,0,0,0);ad(drb,gS,dac,.045,.025,.045,0,.03,0);ad(drb,gS,sm(0x111418,.2,.6),.02,.02,.02,.05,-.01,0);
    [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(a,k){var ar=ad(drb,gB,dfl,.15,.01,.015,a[0]*.07,0,a[1]*.07);ar.rotation.y=a[0]*a[1]*.785;
      var rp=new T.Group();rp.position.set(a[0]*.13,.02,a[1]*.13);drb.add(rp);ad(rp,gC,dac,.015,.02,.015,0,-.01,0);
      ad(rp,gB,sm(0xcccccc,.4),.14,.004,.012,0,.01,0);ad(rp,gB,sm(0xcccccc,.4),.012,.004,.14,0,.01,0);
      var dsc=ad(rp,gC,sm(0xffffff,.2),.08,.002,.08,0,.012,0);dsc.material=new T.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.14,depthWrite:false});
      drr.push(rp);});
    dr.scale.set(1.6,1.6,1.6);
    anims.push(function(t){if(!near(DRX,DRZ,6))return;drp=Math.max(0,drp-.01);var hv=.85+Math.sin(t*1.3)*.03+drp*.25*Math.min(1,drp);drb.position.y=hv;drb.rotation.z=Math.sin(t*.9)*.05+drp*.25*Math.sin(t*6);drb.rotation.x=Math.cos(t*1.1)*.04;
      for(var q=0;q<4;q++)drr[q].rotation.y=t*(q%2?-1:1)*(30+drp*30);});
    item('f11_drone',DRX,1.35,DRZ,.5,['רחפן 🚁 צעצוע מרחף מעל שולחן הקלפים. ארבעה מדחפים והרבה ביטחון עצמי.','הוא קופץ גבוה יותר כשמלחיצים עליו, ונוטה הצידה כמו טייס מנוסה.','סוללה מלאה, מצלמה כבויה, והוא לא מצלם אף אחד.'],function(){drp=1.5;snd(180,320,.18,'sawtooth');});
    F('drone','f2_games');}catch(e){}
  /* מסדרון הגלריה: חלון עין שור עומד עם כוכב נופל */
  try{var ph=gp(PHX,1.5,PHZ,-PI/2),sky=C.canvasTex(256,256,function(ctx,w,h){var gr=ctx.createRadialGradient(128,200,10,128,128,170);gr.addColorStop(0,'#2a3f7a');gr.addColorStop(1,'#07102a');ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);for(var i=0;i<46;i++){ctx.fillStyle='rgba(255,255,255,'+(.35+Math.random()*.6)+')';var s=Math.random()<.15?3:1.5;ctx.fillRect(Math.random()*w,Math.random()*h*.85,s,s);}ctx.fillStyle='#f4ecc8';ctx.beginPath();ctx.arc(80,86,22,0,7);ctx.fill();ctx.fillStyle='#0b1534';ctx.beginPath();ctx.arc(90,80,20,0,7);ctx.fill();}),shs=null,phk=0,phn=0;
    var gT=new T.TorusGeometry(1,.1,8,26);
    ad(ph,gT,brass,.42,.42,.6,0,0,0).rotation.x=0;
    var pg=new T.Mesh(new T.CircleGeometry(.4,24),new T.MeshBasicMaterial({map:sky,side:T.DoubleSide}));pg.position.z=.005;ph.add(pg);
    var pgl=ad(ph,gC,sm(0x9fd0ff,.05),.4,.004,.4,0,0,.03);pgl.rotation.x=PI/2;pgl.material=new T.MeshBasicMaterial({color:0xaad8ff,transparent:true,opacity:.1,depthWrite:false});
    for(var sp=0;sp<4;sp++)ad(ph,gB,brass,.012,.012,.012,Math.cos(sp*PI/2)*.42,Math.sin(sp*PI/2)*.42,.06);
    ad(ph,gB,brass,.5,.015,.04,0,0,.03);ad(ph,gB,brass,.015,.5,.04,0,0,.03);
    shs=new T.Mesh(new T.PlaneGeometry(.2,.012),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));shs.position.z=.012;shs.rotation.z=-.5;ph.add(shs);
    ad(ph,gB,wood,.7,.04,.1,0,-.52,.04);
    ad(ph,gB,wood,.035,1.5,.035,-.4,-.75,0);ad(ph,gB,wood,.035,1.5,.035,.4,-.75,0);ad(ph,gB,wood,.9,.04,.3,0,-1.46,0);ad(ph,gB,wood,.035,.035,.9,0,.47,0).rotation.y=PI/2;
    anims.push(function(t){if(!near(PHX,PHZ,6))return;var u;if(phk>0){u=phk;phk-=.02;}else{var m=(t%9)/9;u=m<.15?1-m/.15:0;if(m<.15)u=1-m/.15;else u=0;}
      if(u>0){var p=1-u;shs.position.x=.3-p*.55;shs.position.y=.3-p*.5;shs.material.opacity=Math.sin(p*PI);}else shs.material.opacity=0;});
    item('f11_porthole',PHX,1.5+.1,PHZ,.5,['חלון עין שור 🌠 עגול על מעמד עץ, עם מסגרת פליז. מעבר לו לילה נקי, וכוכב אחד חולף.','כוכב נופל! בקשו משאלה, ובלי לספר לאף אחד.','החלון מקשט בלבד, אבל הירח שבו אמיתי מאוד.'],function(){phk=1;phn++;snd(1400,700,.2,'sine');});
    F('porthole','f2_hall');}catch(e){}
  /* מסדרון הגלריה: עגלת גלידה עם שמשייה מסתובבת ופעמון מצלצל */
  try{var ic=gp(ICX,0,ICZ,PI/2),ibl2=new T.Group(),umb=new T.Group(),icp=0,icr=0;
    ad(ic,gB,sm(0xf4f0e6,.6),.9,.5,.5,0,.5,0);ad(ic,gB,sm(0x2a8fb0,.6),.92,.06,.52,0,.78,0);ad(ic,gB,sm(0x2a8fb0,.6),.92,.06,.52,0,.28,0);
    ad(ic,gB,sm(0xcfe8f0,.2,.2),.8,.012,.4,0,.82,0);
    [[-.3,.3],[.3,.3]].forEach(function(w){ad(ic,gC,sm(0x222222,.8),.14,.04,.14,w[0],.14,w[1]).rotation.x=PI/2;ad(ic,gC,sm(0x222222,.8),.14,.04,.14,w[0],.14,-w[1]).rotation.x=PI/2;});
    ad(ic,gB,wood,.5,.03,.03,-.55,.45,0);ad(ic,gB,wood,.03,.03,.45,-.78,.45,0);
    ad(ic,gC,metal,.012,.9,.012,.3,1.25,0);
    umb.position.set(.3,1.7,0);ic.add(umb);
    var uc=ad(umb,gK,sm(0xd8283a,.8),.7,.28,.7,0,0,0);ad(umb,gK,sm(0xf4f0e6,.8),.705,.2,.705,0,.001,0).rotation.y=.4;
    ad(umb,gS,brass,.03,.03,.03,0,.15,0);
    ibl2.position.set(.5,.9,.3);ic.add(ibl2);
    ad(ibl2,gS,brass,.045,.05,.045,0,-.03,0);ad(ibl2,gS,sm(0x111111,.5),.012,.012,.012,0,-.07,0);
    ad(ic,gB,metal,.02,.1,.02,.5,.9+.07,.3);
    [0xff80b0,0xf4d870,0x70c8a0].forEach(function(cl,k){ad(ic,gS,sm(cl,.6),.07,.07,.07,-.25+k*.2,.9,-.1);});
    ic.scale.set(1.15,1.15,1.15);
    anims.push(function(t){if(!near(ICX,ICZ,6))return;icp=Math.max(0,icp-.012);umb.rotation.y=t*(.35+icp*3);ibl2.rotation.z=Math.sin(t*14)*.4*Math.min(1,icp);});
    item('f11_icecart',ICX,.8,ICZ,.6,['עגלת גלידה 🍦 עם שמשייה אדומה. שלוש קוביות טעם: תות, וניל ופיסטוק.','דינג דינג! הפעמון מצלצל וכולם ממהרים אליה.','הגלידה שם כבר הפכה למים, אבל הפעמון עדיין חדש.'],function(){icp=1.4;snd(1500,1900,.16,'triangle');setTimeout(function(){snd(1500,1900,.16,'triangle');},260);});
    F('icecart','f2_hall');}catch(e){}
});
