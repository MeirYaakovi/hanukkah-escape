addWing('r92_basement',function(C){
  /* ריצה 92: מרתף. שני משחקים חדשים (50/50; CASTLE.r92force=true כופה), ארבעה חפצים וצליל. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r92_'+k]=room;C.feats.push('r92:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,10,8),gP=new T.PlaneGeometry(1,1);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r92=1;scene.add(root);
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
      if(old&&!C.r92force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r92games=C.r92games||{};C.r92games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* מרתף היין: "בקבוקים קופצים" - סוליטר על לוח 5x5. מתחילים מ-7 בקבוקים ונשאר אחד. הלוח נבנה אחורה מפתרון ידוע. */
  variant('b_cellar','pegjump',function(box,g){
    head(box,'🍾 בקבוקים קופצים','לחצו על בקבוק ואז על משבצת ריקה במרחק שתי משבצות, מעל בקבוק סמוך. הבקבוק שקופצים מעליו יוצא מהלוח. השאירו בקבוק אחד.');
    var N=5,P,I0,SOL,sel=-1,over=false,cells=[],info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:8px 0',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;direction:ltr',null,box);
    for(var i=0;i<25;i++)(function(i){var b=el('button',BTN+'width:52px;height:52px;font-size:28px;line-height:48px',null,grid);cells.push(b);b.onclick=function(){tap(i);};})(i);
    var rb=el('button',BTN+'display:block;margin:10px auto 0;padding:0 18px;font-size:15px',"התחלה מחדש",box);rb.onclick=function(){if(!g.dead&&!over)load();};
    function cnt(){var c=0;for(var i=0;i<25;i++)c+=P[i];return c;}
    function gen(){var p=[];for(var i=0;i<25;i++)p.push(0);p[ri(0,24)]=1;var mv=[],tries=0,D=[[1,0],[-1,0],[0,1],[0,-1]];
      while(mv.length<6&&tries++<400){var a=ri(0,24);if(!p[a])continue;var d=D[ri(0,3)],ax=a%5,az=(a-ax)/5,bx=ax+d[0],bz=az+d[1],cx=ax+2*d[0],cz=az+2*d[1];
        if(cx<0||cx>4||cz<0||cz>4)continue;var b=bz*5+bx,c=cz*5+cx;if(p[b]||p[c])continue;p[a]=0;p[b]=1;p[c]=1;mv.unshift([c,b,a]);}
      return mv.length<6?gen():{p:p,mv:mv};}
    function load(){var r=gen();P=r.p.slice();I0=r.p.slice();SOL=r.mv;sel=-1;over=false;info.textContent='בקבוקים על הלוח: '+cnt();draw();}
    function draw(){for(var i=0;i<25;i++){var b=cells[i];b.textContent=P[i]?'🍾':'';b.style.background=i===sel?'rgba(255,210,90,.6)':(P[i]?'rgba(150,100,60,.45)':'rgba(255,255,255,.06)');}}
    function ok(a,c){var ax=a%5,az=(a-ax)/5,cx=c%5,cz=(c-cx)/5,dx=cx-ax,dz=cz-az;if(!((Math.abs(dx)===2&&dz===0)||(Math.abs(dz)===2&&dx===0)))return -1;var m=((az+dz/2)*5)+ax+dx/2;return P[m]?m:-1;}
    function stuck(){for(var a=0;a<25;a++)if(P[a])for(var c=0;c<25;c++)if(!P[c]&&ok(a,c)>=0)return false;return true;}
    function tap(i){if(g.dead||over)return;
      if(P[i]){sel=sel===i?-1:i;draw();return;}
      if(sel<0)return;var m=ok(sel,i);if(m<0){blip(200,150,.12);return;}
      P[sel]=0;P[m]=0;P[i]=1;sel=-1;C.sfx('pick');blip(500,700,.08);info.textContent='בקבוקים על הלוח: '+cnt();draw();
      if(cnt()===1){over=true;blip(600,900,.15);g.later(function(){g.win('נשאר בקבוק אחד על הלוח.');},500);}
      else if(stuck()){info.textContent='אין עוד קפיצות. מתחילים מחדש...';over=true;g.later(function(){load();},1300);}}
    load();
    g.solve=function(){P=I0.slice();over=false;sel=-1;SOL.forEach(function(s){sel=s[0];tap(s[2]);});};
  });
  /* מחסן: "קשת המטבעות" - זורקים מטבע לצנצנת: זווית ועוצמה, שלוש פגיעות מתוך שמונה זריקות */
  variant('b_storage','coinarc',function(box,g){
    head(box,'🪙 קשת המטבעות','זורקים מטבע אל הצנצנת. בחרו זווית ועוצמה (כבידה 9.8). שלוש פגיעות מתוך שמונה זריקות. הצנצנת מתרחקת אחרי כל פגיעה.');
    var W=300,H=130,cv=el('canvas','display:block;margin:0 auto;background:rgba(0,0,0,.35);border-radius:8px;max-width:100%',null,box);cv.width=W;cv.height=H;
    var cx=cv.getContext('2d'),D,hits,thr,over,trail=null;
    var info=el('div','text-align:center;font-size:15px;min-height:42px;color:#bfe3ff;margin:8px 0;line-height:1.5',null,box);
    function row(lbl,mn,mx,st,v){var r=el('div','display:flex;align-items:center;gap:8px;direction:rtl;margin:4px 8px',null,box);var l=el('span','min-width:92px;font-size:14px',lbl,r);
      var s=el('input','flex:1;min-height:36px',null,r);s.type='range';s.min=mn;s.max=mx;s.step=st;s.value=v;var o=el('span','min-width:46px;font-size:14px;direction:ltr;text-align:left',null,r);
      s.oninput=function(){o.textContent=s.value;};o.textContent=s.value;s.setLbl=function(){o.textContent=s.value;};return s;}
    var sa=row('זווית (מעלות)',10,80,1,30),sv=row('עוצמה (מ/שנ)',3,14,.1,8);
    var tb=el('button',BTN+'display:block;margin:10px auto 0;padding:0 28px;font-size:16px',"זרקו",box);tb.onclick=function(){fire();};
    function nd(){D=Math.round((2.5+Math.random()*6.5)*10)/10;}
    function draw(){cx.clearRect(0,0,W,H);var sc=(W-30)/12,gx=10,gy=H-16;cx.fillStyle='#5a4630';cx.fillRect(0,gy,W,16);
      cx.fillStyle='#ffd470';cx.fillRect(gx+D*sc-5,gy-18,10,18);cx.fillStyle='#bfe3ff';cx.fillRect(gx-4,gy-14,8,14);
      if(trail){cx.strokeStyle='#ffd470';cx.setLineDash([3,3]);cx.beginPath();for(var i=0;i<trail.length;i++){var p=trail[i];if(i)cx.lineTo(gx+p[0]*sc,gy-p[1]*sc);else cx.moveTo(gx+p[0]*sc,gy-p[1]*sc);}cx.stroke();cx.setLineDash([]);}
      cx.fillStyle='#fff';cx.font='11px sans-serif';cx.fillText(D+' מ\'',gx+D*sc-14,gy-22);}
    function msg(t){info.textContent=t;}
    function reset(){nd();hits=0;thr=0;over=false;trail=null;msg('המרחק לצנצנת: '+D+' מטר. פגיעות 0/3. זריקות 0/8');draw();}
    function fire(){if(g.dead||over)return;var a=parseFloat(sa.value)*PI/180,v=parseFloat(sv.value),R=v*v*Math.sin(2*a)/9.8;thr++;
      trail=[];var T=2*v*Math.sin(a)/9.8;for(var k=0;k<=24;k++){var t=T*k/24;trail.push([v*Math.cos(a)*t,v*Math.sin(a)*t-4.9*t*t]);}
      var hit=Math.abs(R-D)<=.4;blip(hit?700:300,hit?900:200,.12);
      if(hit){hits++;C.sfx('pick');if(hits>=3){over=true;draw();msg('שלוש פגיעות! הצנצנת מלאה.');g.later(function(){g.win('שלושה מטבעות בצנצנת.');},600);return;}nd();msg('פגיעה! עכשיו הצנצנת במרחק '+D+' מטר. פגיעות '+hits+'/3. זריקות '+thr+'/8');}
      else{msg('המטבע נחת במרחק '+R.toFixed(1)+' מטר, הצנצנת הייתה ב-'+D+'. פגיעות '+hits+'/3. זריקות '+thr+'/8');}
      if(thr>=8&&hits<3){over=true;msg('נגמרו המטבעות. סבב חדש...');g.later(reset,1400);}draw();}
    reset();
    g.solve=function(){over=false;for(var n=0;n<3&&!over;n++){sa.value=45;sv.value=Math.round(Math.sqrt(9.8*D)*10)/10;fire();}};
  });
  /* ===== חפצים ===== */
  /* כספת: אקווריום עם דגי זהב, בועות ומנורה; לחיצה מאכילה */
  try{var q1=gp(-2.2,0,30.6,0),fish=[],bub=[],food=[],fe=0,tankM=new T.MeshStandardMaterial({color:0xcfe8f0,transparent:true,opacity:.16,roughness:.05,metalness:0,depthWrite:false}),
      wat=new T.MeshBasicMaterial({color:0x4a9ab8,transparent:true,opacity:.18,depthWrite:false}),orange=sm(0xe8601c,.5,0,0x401408),gold=sm(0xf0a020,.5),blk=sm(0x050505,.3),grn=sm(0x2f7a3a,.8),
      wd=sm(0x5a3a1e,.85),bm=new T.MeshBasicMaterial({color:0xcfefff,transparent:true,opacity:.7,depthWrite:false});
    q1.scale.setScalar(.85);ad(q1,gB,wd,1.3,.05,.55,0,.74,0);[[-.58,-.22],[.58,-.22],[-.58,.22],[.58,.22]].forEach(function(p){ad(q1,gB,wd,.06,.72,.06,p[0],.36,p[1]);});ad(q1,gB,wd,1.15,.04,.42,0,.3,0);
    ad(q1,gB,sm(0x2a2a2e,.6,.3),1.1,.03,.45,0,.78,0);ad(q1,gB,sm(0xd8c28a,.95),1.04,.04,.4,0,.815,0);
    var gg=[[.05,.5,.03],[.05,.5,.03]];ad(q1,gB,tankM,1.06,.5,.42,0,1.06,0);ad(q1,gB,wat,1.04,.44,.4,0,1.03,0);
    ad(q1,gB,sm(0x1a1a1e,.5,.4),1.1,.03,.46,0,1.33,0);var lamp=ad(q1,gB,new T.MeshBasicMaterial({color:0xfff2c8}),.9,.012,.12,0,1.31,0);
    [[-.38,.03,.9],[.3,-.05,1.1],[.44,.1,.7]].forEach(function(p,i){for(var k=0;k<3;k++){var l=ad(q1,gS,grn,.012,.1*p[2]+k*.02,.006,p[0]+(k-1)*.02,.86+.05*p[2],p[1]);l.rotation.z=(k-1)*.25;}});
    ad(q1,gS,sm(0x7a7a80,.9),.07,.045,.05,-.12,.86,.06);ad(q1,gS,sm(0x6a6a70,.9),.05,.035,.04,.12,.855,-.07);
    for(var fi=0;fi<3;fi++){var f=new T.Group();ad(f,gS,fi===2?gold:orange,.05,.028,.014,0,0,0);var tl=ad(f,gS,fi===2?gold:orange,.03,.03,.005,-.055,0,0);tl.rotation.z=.3;ad(f,gS,blk,.005,.005,.005,.032,.007,.009);ad(f,gS,blk,.005,.005,.005,.032,.007,-.009);
      f.userData={tl:tl,a:fi*2.1,sx:.34+fi*.05,sz:.1,y:.95+fi*.1+.1,sp:.55+fi*.17};q1.add(f);fish.push(f);}
    for(var bi=0;bi<4;bi++){var b=ad(q1,gS,bm,.008,.008,.008,-.1,.9,.05);b.userData={ph:bi*.25,x:-.1+bi*.012};bub.push(b);}
    for(var di=0;di<6;di++){var d=ad(q1,gS,sm(0xb88a3a,.9),.009,.003,.009,0,1.28,0);d.visible=false;d.userData={x:(di-2.5)*.06,z:(di%2?.05:-.05)};food.push(d);}
    anims.push(function(t){if(!near(-2.2,30.6,9))return;
      for(var i=0;i<3;i++){var f=fish[i],u=f.userData,a=t*u.sp*(1+(fe>0?1.8:0))+u.a,sx=Math.sin(a)*u.sx;f.position.set(sx,u.y+Math.sin(t*.9+i)*.04,Math.cos(a*.7)*u.sz);f.rotation.y=Math.cos(a)>0?0:PI;u.tl.rotation.y=Math.sin(t*9+i)*.5;}
      for(var j=0;j<4;j++){var b=bub[j],u2=b.userData,k=(t*.28+u2.ph)%1;b.position.set(u2.x+Math.sin(t*3+j)*.012,.87+k*.46,.05);}
      if(fe>0){fe=Math.max(0,fe-.006);for(var m=0;m<6;m++){var d=food[m],h=1-fe;d.visible=fe>.05;d.position.set(d.userData.x,1.28-h*.4,d.userData.z);}}else for(var n=0;n<6;n++)food[n].visible=false;});
    item('b92_aquarium',-2.2,.95,30.7,.8,['אקווריום 🐠 שלושה דגי זהב שוחים לאט, בועות עולות מהמשאבה.','פתיתי אוכל ירדו במים. הדגים מיהרו אליהם.','הדגים זוכרים רק שלוש שניות. הם שמחים שוב כל פעם.'],function(){fe=1;blip(900,1100,.06);});
    F('obj_aquarium','b_vault');}catch(e){}
  /* מחסן: ארגז עץ עם אפרוחים ומנורת חימום אדומה */
  try{var q2=gp(7.9,0,23.2,0),ck=[],cy=sm(0xf4d03a,.95),cb=sm(0xe8901a,.7),sw=sm(0xc9a85a,.95),hop=0;
    ad(q2,gB,sm(0x7a5530,.9),.7,.03,.5,0,.015,0);ad(q2,gB,sm(0x8a6338,.9),.7,.26,.025,0,.13,.25);ad(q2,gB,sm(0x8a6338,.9),.7,.26,.025,0,.13,-.25);ad(q2,gB,sm(0x8a6338,.9),.025,.26,.5,.35,.13,0);ad(q2,gB,sm(0x8a6338,.9),.025,.26,.5,-.35,.13,0);
    for(var si=0;si<14;si++){var s=ad(q2,gC,sw,.003,.2,.003,(Math.random()-.5)*.6,.06,(Math.random()-.5)*.4);s.rotation.z=Math.random()*3;s.rotation.x=Math.random()*3;}
    ad(q2,gS,sw,.3,.025,.2,0,.04,0);
    [[-.18,.08,0],[.05,-.1,1.4],[.2,.1,2.4],[-.02,.12,3.6]].forEach(function(p,i){var c=new T.Group();c.position.set(p[0],.09,p[1]);c.rotation.y=p[2];q2.add(c);
      ad(c,gS,cy,.04,.035,.045,0,.02,0);var hd=new T.Group();hd.position.set(0,.06,.035);c.add(hd);ad(hd,gS,cy,.026,.026,.026,0,0,0);var bk=ad(hd,gC,cb,.005,.012,.005,0,-.002,.028);bk.rotation.x=PI/2;
      ad(hd,gS,blk,.004,.004,.004,.013,.005,.018);ad(hd,gS,blk,.004,.004,.004,-.013,.005,.018);c.userData={hd:hd,ph:i*1.7,y:.09};ck.push(c);});
    ad(q2,gC,sm(0x111111,.9),.004,1.2,.004,0,2.6,0);ad(q2,gC,sm(0x2a2a2e,.5,.5),.09,.1,.09,0,2.0,0);ad(q2,gS,new T.MeshBasicMaterial({color:0xff4a2a}),.045,.045,.045,0,1.93,0);
    ad(q2,gC,new T.MeshBasicMaterial({color:0xff3010,transparent:true,opacity:.1,depthWrite:false}),.07,.5,.07,0,1.55,0);
    anims.push(function(t){if(!near(7.9,23.2,9))return;hop=Math.max(0,hop-.02);for(var i=0;i<4;i++){var c=ck[i],u=c.userData,p=Math.sin(t*3.2+u.ph),pk=p>.55?(p-.55)/.45:0;u.hd.rotation.x=pk*.9;u.hd.position.y=.06-pk*.02;c.position.y=u.y+(hop>0?Math.abs(Math.sin(t*14+i*2))*.05*Math.min(1,hop*3):0);}});
    item('b92_chicks',7.9,.3,23.2,.8,['אפרוחים 🐥 ארבעה בארגז קש, מתחת למנורת חימום אדומה.','ציף ציף! הם התקבצו סביב היד שלכם.','האפרוחים נועקים בקש. אין בקש מספיק לכולם, כנראה.'],function(){hop=1;blip(1400,1700,.05);setTimeout(function(){blip(1500,1800,.05);},120);});
    F('obj_chicks','b_storage');}catch(e){}
  /* חדר הדוודים: כיריים ברזל עם סיר לחץ מנחושת, משקולת מקשקשת וקיטור */
  try{var q3=gp(-2.6,0,22.2,0),stm=[],jig,pr=0,cu=sm(0xb8683a,.35,.8),ir=sm(0x26262a,.55,.5);
    ad(q3,gB,ir,.6,.8,.5,0,.4,0);ad(q3,gB,sm(0x3a3a40,.5,.5),.64,.03,.54,0,.815,0);
    ad(q3,gB,new T.MeshStandardMaterial({color:0xff7a20,emissive:0xff5a10,emissiveIntensity:1.1,roughness:.9}),.26,.2,.01,0,.34,.255);ad(q3,gB,ir,.34,.28,.03,0,.34,.24).position.z=.248;
    ad(q3,gC,ir,.05,2.4,.05,.2,2.0,-.12);
    ad(q3,gC,cu,.15,.22,.15,0,.94,0);ad(q3,gC,sm(0xa25a30,.35,.8),.158,.03,.158,0,1.06,0);ad(q3,gC,cu,.12,.03,.12,0,1.09,0);
    [.17,-.17].forEach(function(x){ad(q3,gB,ir,.05,.025,.03,x,1.0,0);});
    ad(q3,gC,ir,.012,.05,.012,0,1.13,0);jig=ad(q3,gC,sm(0x8a8a90,.4,.8),.02,.025,.02,0,1.17,0);
    for(var pi=0;pi<4;pi++){var s=ad(q3,gS,new T.MeshBasicMaterial({color:0xf0f4f8,transparent:true,opacity:.0,depthWrite:false}),.03,.03,.03,0,1.2,0);s.userData={ph:pi*.25};stm.push(s);}
    anims.push(function(t){if(!near(-2.6,22.2,9))return;pr=Math.max(0,pr-.004);var p=.35+pr*.65;jig.rotation.z=Math.sin(t*(10+pr*30))*.08*p;jig.position.y=1.17+Math.abs(Math.sin(t*(12+pr*30)))*.008*p;
      for(var i=0;i<4;i++){var s=stm[i],k=(t*(.4+pr*.6)+s.userData.ph)%1;s.position.set(Math.sin(t+i)*.03*k+.0,1.2+k*(.35+pr*.4),Math.cos(t*1.3+i)*.02*k);var sc=.03+k*(.07+pr*.05);s.scale.set(sc,sc,sc);s.material.opacity=(1-k)*(.18+pr*.22);}});
    item('b92_cooker',-2.6,1.0,22.2,.9,['כיריים 🍲 תנור ברזל קטן וסיר לחץ מנחושת, המשקולת רוטטת על השסתום.','פששש! הקיטור פרץ מהשסתום. עוד רגע ויישמע שריקה.','אסור לפתוח לפני שהלחץ יורד. זה נכתב על הסיר.'],function(){pr=1;try{if(typeof tone==='function'){tone(900,.5,'sine',.04,0);tone(1200,.4,'sine',.03,.15);}}catch(e){}});
    F('obj_cooker','b_boiler');}catch(e){}
  /* צליל: נקישות צינורות מתכתיים שמתקררים, כשנמצאים במרתף */
  try{var nxt=0;anims.push(function(t){if(!on2)return;if(!nxt){nxt=t+6;return;}if(t<nxt)return;nxt=t+9+Math.random()*11;
      var f=520+Math.random()*260;blip(f,0,.05);setTimeout(function(){blip(f*.93,0,.05);},230);setTimeout(function(){blip(f*.86,0,.06);},520+Math.random()*200);});
    F('snd_pipetick','basement_hall');}catch(e){}
  }catch(e){console.error('r92_basement',e);}
});
