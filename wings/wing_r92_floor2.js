addWing('r92_floor2',function(C){
  /* ריצה 92: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r92force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var PKX=-2.93,PKZ=-30.6,NWX=9.3,NWZ=-23.85,RDX=-6.4,RDZ=-16.65,DRX=7.2,DRZ=-29.3;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r92_'+k]=room;C.feats.push('r92:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r92=1;C.scene.add(root);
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
      if(old&&!C.r92force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR71=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r92games=C.r92games||{};C.r92games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  /* ===== משחקים ===== */
  /* חדר השינה הראשי: מטבעות בשורה על השידה. לוקחים מטבע מאחד הקצוות לסירוגין מול היריב; מנצח מי שצבר יותר */
  variant('f2_master','coinends',function(box,g){
    head(box,'🪙 מטבעות על השידה','בתורכם קחו מטבע מהקצה הימני או השמאלי של השורה. היריב לוקח אחריכם. מי שצובר סכום גבוה יותר מנצח.');
    var N=6,a,i,j,mem;
    function best(l,r){if(l>r)return 0;var k=l*10+r;if(mem[k]!=null)return mem[k];var v=Math.max(a[l]-best(l+1,r),a[r]-best(l,r-1));mem[k]=v;return v;}
    function fresh(){for(var n=0;n<200;n++){a=[];for(i=0;i<N;i++)a.push(ri(1,9));mem={};if(best(0,N-1)>1)return;}}
    fresh();
    var L=0,R=N-1,me=0,cp=0,over=false,own=[];
    var info=el('div','text-align:center;font-size:16px;margin:4px 0;min-height:22px;color:#bfe3ff','',box);
    var row=el('div','display:flex;gap:6px;justify-content:center;margin:10px 0;direction:ltr',null,box);
    var sc=el('div','text-align:center;font-size:18px;margin:6px 0','',box);
    var cs=[];for(i=0;i<N;i++){cs.push(el('div','width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f6dc7a,#b58a22);color:#4a3200;font-weight:bold;font-size:20px;display:flex;align-items:center;justify-content:center;border:2px solid #7a5a10;box-sizing:border-box',a[i],row));}
    var bl=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box);
    var bR=el('button',BTN+'padding:0 16px','קחו מימין ▶',bl),bLf=el('button',BTN+'padding:0 16px','◀ קחו משמאל',bl);
    function paint(){for(var q=0;q<N;q++){var gone=q<L||q>R;cs[q].style.opacity=gone?'.15':'1';}
      sc.textContent='אתם: '+me+'   |   היריב: '+cp;}
    function reset(){L=0;R=N-1;me=0;cp=0;over=false;info.textContent='התור שלכם.';paint();}
    function take(side){if(over||g.dead)return;var v;
      if(side==='L'){v=a[L];L++;}else{v=a[R];R--;}me+=v;C.sfx('pick');
      if(L<=R){var l2=L,r2=R,pl=(a[l2]-best(l2+1,r2)>=a[r2]-best(l2,r2-1))?'L':'R';var w;if(pl==='L'){w=a[L];L++;}else{w=a[R];R--;}cp+=w;info.textContent='היריב לקח '+w+' מ'+(pl==='L'?'שמאל':'ימין')+'.';}
      paint();
      if(L>R){over=true;if(me>cp){info.textContent='ניצחתם '+me+' מול '+cp+'.';C.sfx('ok');g.later(function(){g.win('המטבעות חולקו.');},600);}
        else{info.textContent='הפסדתם '+me+' מול '+cp+'. מנסים שוב.';C.sfx('bad');g.later(function(){reset();},1300);}}}
    /* ימין הוא הקצה האחרון בשורה (השורה ltr), לכן "ימין" מתאים ל-R */
    bR.onclick=function(){take('R');};bLf.onclick=function(){take('L');};
    reset();
    g.solve=function(){var guard=0;while(!over&&guard++<20){var s=(a[L]-best(L+1,R)>=a[R]-best(L,R-1))?'L':'R';take(s);}};
  });

  /* סדנת היודאיקה: נדנדה עם מומנטים. מניחים שלוש משקולות על הקורה כך שהיא תתאזן */
  variant('f2_work','torque',function(box,g){
    head(box,'⚖️ נדנדת הסדנה','הניחו את שלוש המשקולות שבמגש על הקורה כך שהיא תתאזן. משקולת רחוקה ממרכז הציר מכבידה יותר. הקשה על משקולת מניחה אותה בחזרה במגש.');
    var SL=[-4,-3,-2,-1,1,2,3,4],fx={},pcs=[1,2,3],place={},sel=-1,sols=[],tries=0,k,m;
    function torque(f,p){var t=0,s;for(s in f)t+=(+s)*f[s];for(s in p)t+=(+s)*p[s];return t;}
    function perms(f){var res=[],fr=SL.filter(function(s){return f[s]==null;});
      (function rec(idx,used,cur){if(idx===3){var p={};for(var q=0;q<3;q++)p[cur[q]]=pcs[q];if(torque(f,p)===0)res.push(cur.slice());return;}
        for(var z=0;z<fr.length;z++){if(used.indexOf(fr[z])<0){used.push(fr[z]);cur.push(fr[z]);rec(idx+1,used,cur);cur.pop();used.pop();}}})(0,[],[]);return res;}
    do{fx={};var s1=SL[ri(0,7)],s2=SL[ri(0,7)];if(s1===s2)continue;fx[s1]=ri(1,4);fx[s2]=ri(1,4);sols=perms(fx);tries++;}while((sols.length<1||sols.length>3)&&tries<400);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:2px 0','',box);
    var wrap=el('div','height:130px;position:relative;margin:8px auto 4px;width:276px;max-width:100%;direction:ltr',null,box);
    (function(){var aw=box.clientWidth||(innerWidth-60);if(aw<330)wrap.style.zoom=Math.max(.6,(aw-26)/320);})();
    var beam=el('div','position:absolute;left:0;top:34px;width:276px;height:58px;transition:transform .35s;transform-origin:50% 100%;display:flex;gap:2px;align-items:flex-end;padding:0 2px;box-sizing:border-box',null,wrap);
    var plank=el('div','position:absolute;left:0;right:0;bottom:0;height:10px;background:linear-gradient(#9a6a3a,#6a4524);border-radius:3px',null,beam);
    var cells={};
    SL.concat([0]).sort(function(x,y){return x-y;}).forEach(function(s){
      var c=el('button',s===0?'width:28px;height:44px;margin-bottom:10px;background:transparent;border:0;color:#999;font-size:11px;padding:0':'width:28px;height:44px;margin-bottom:10px;border-radius:6px;border:1px dashed rgba(255,255,255,.35);background:rgba(255,255,255,.06);color:#fff;font-size:17px;font-weight:bold;padding:0;position:relative;touch-action:manipulation',s===0?'':'',beam);
      if(s!==0){cells[s]=c;c.onclick=function(){cell(s);};}});
    el('div','position:absolute;left:128px;top:92px;width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;border-bottom:34px solid #888',null,wrap);
    var tray=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0;direction:ltr',null,box),tb=[];
    pcs.forEach(function(w,q){var b=el('button',BTN+'width:56px;height:48px;font-weight:bold','⚫ '+w,tray);b.onclick=function(){if(g.dead||placedOf(q)!==null)return;sel=(sel===q?-1:q);paint();};tb.push(b);});
    function placedOf(q){for(var s in place)if(place[s]===q)return +s;return null;}
    function cell(s){if(g.dead)return;if(fx[s]!=null)return;
      if(place[s]!=null){delete place[s];sel=-1;paint();return;}
      if(sel<0)return;place[s]=sel;sel=-1;snd(220+Math.abs(s)*40,0,.06,'triangle');paint();}
    function paint(){var p={},s;for(s in place)p[s]=pcs[place[s]];
      SL.forEach(function(x){var c=cells[x];if(fx[x]!=null){c.textContent=fx[x];c.style.background='#5a5a62';c.style.border='1px solid #aaa';}
        else if(place[x]!=null){c.textContent=pcs[place[x]];c.style.background='#c8a040';c.style.color='#2a1800';c.style.border='1px solid #fff';}
        else{c.textContent='';c.style.background='rgba(255,255,255,.06)';c.style.border='1px dashed rgba(255,255,255,.35)';}});
      tb.forEach(function(b,q){var pl=placedOf(q)!==null;b.style.opacity=pl?'.25':'1';b.style.outline=sel===q?'3px solid #ffe9b0':'none';});
      var cnt=Object.keys(place).length,t=torque(fx,p);
      beam.style.transform='rotate('+Math.max(-12,Math.min(12,t*1.4))+'deg)';
      info.textContent=cnt<3?'נשארו להניח: '+(3-cnt):(t===0?'מאוזן!':'הקורה נוטה '+(t>0?'ימינה':'שמאלה'));
      if(cnt===3&&t===0&&!g.dead){C.sfx('ok');g.later(function(){g.win('הקורה מאוזנת.');},600);}}
    paint();
    g.solve=function(){place={};var sol=sols[0];if(sol)for(var q=0;q<3;q++)place[sol[q]]=q;sel=-1;paint();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),dwood=sm(0x3a2412,.6),brass=sm(0xc8a040,.35,.7),chrome=sm(0xcfd3d6,.2,.9);
  function tex(w,h,fn){try{return C.canvasTex?C.canvasTex(w,h,fn):null;}catch(e){return null;}}

  /* גלריית האבות: קופת צדקה כחולה מתכת על הקיר, מטבע נופל בחריץ */
  try{var pk=gp(PKX,1.25,PKZ,PI/2),pcoin,pct=-9;
    var ptx=tex(128,160,function(c,w,h){c.fillStyle='#1f4f9a';c.fillRect(0,0,w,h);c.fillStyle='#e8eef8';c.textAlign='center';c.direction='rtl';c.font='bold 26px serif';c.fillText('צדקה',w/2,50);c.font='20px serif';c.fillText('תציל',w/2,82);c.fillText('ממוות',w/2,108);c.strokeStyle='#e8eef8';c.lineWidth=3;c.strokeRect(8,8,w-16,h-16);});
    var pbody=ad(pk,gB,sm(0x1f4f9a,.45,.5),.16,.22,.09,0,0,0);
    var pfront=new T.Mesh(new T.PlaneGeometry(.15,.19),new T.MeshStandardMaterial({color:ptx?0xffffff:0x1f4f9a,map:ptx,roughness:.5,metalness:.4}));pfront.position.set(0,0,.046);pk.add(pfront);
    ad(pk,gB,sm(0x0a0a0a,.5),.07,.006,.02,0,.112,.0);
    ad(pk,gB,chrome,.17,.012,.1,0,.118,0);ad(pk,gB,chrome,.17,.012,.1,0,-.118,0);
    ad(pk,gC,chrome,.012,.01,.012,0,.15,-.01);
    pcoin=ad(pk,gC,brass,.014,.003,.014,0,.4,.0);pcoin.rotation.x=PI/2;pcoin.visible=false;
    anims.push(function(t){if(!pcoin.visible)return;if(pct===null)pct=t;var u=(t-pct)/.45;if(u>1){pcoin.visible=false;return;}pcoin.position.y=.4-u*u*.29;pcoin.rotation.y=u*9;});
    item('f92_pushka',PKX+.14,1.25,PKZ,.32,['קופת צדקה כחולה 🪙 תלויה על הקיר, מנהג ותיק בבית ישראלי.','קליל! מטבע נפל. "צדקה תציל ממוות".','הקופה מלאה למחצה. מישהו בבית מקפיד על המנהג.'],function(){pcoin.visible=true;pct=null;snd(1300,1800,.1,'triangle');});
    F('pushka','f2_hall');}catch(e){console.error('pushka',e);}
  /* ספריית העיון: מטוטלת ניוטון על שולחן צד */
  try{var nw=gp(NWX,.083,NWZ,PI/2),nb=[],namp=0,nph=0,nlast=0,hit=0;
        ad(nw,gB,sm(0x1a1a1a,.5,.2),.24,.014,.12,0,.745,0);
    for(var px=-1;px<=1;px+=2){ad(nw,gC,chrome,.006,.14,.006,px*.1,.82,.04);ad(nw,gC,chrome,.006,.14,.006,px*.1,.82,-.04);}
    ad(nw,gC,chrome,.005,.2,.005,0,.89,.04).rotation.z=PI/2;ad(nw,gC,chrome,.005,.2,.005,0,.89,-.04).rotation.z=PI/2;
    for(var bi=0;bi<5;bi++){var bg=new T.Group();bg.position.set((bi-2)*.036,.89,0);nw.add(bg);
      var s1=ad(bg,gC,sm(0xdddddd,.3,.5),.0012,.1,.0012,0,-.05,.04);s1.rotation.x=0;var s2=ad(bg,gC,sm(0xdddddd,.3,.5),.0012,.1,.0012,0,-.05,-.04);
      ad(bg,gS,chrome,.018,.018,.018,0,-.11,0);nb.push(bg);}
    anims.push(function(t){if(!near(NWX,NWZ,6))return;if(namp<=.002){for(var q=0;q<5;q++)nb[q].rotation.z=0;return;}
      var dt=.016;nph+=dt*7.5;namp*=.9965;var sn=Math.sin(nph),a=namp*.75;nb[0].rotation.z=sn<0?-a*(-sn):0;nb[4].rotation.z=sn>0?a*sn:0;
      var sg=sn>0?1:-1;if(sg!==nlast){nlast=sg;if(namp>.12)snd(2400,0,.03,'square');}});
    item('f92_newton',NWX,.95,NWZ,.4,['מטוטלת ניוטון 🔬 חמש כדורי פלדה תלויים בשני חוטים. שימור תנע ואנרגיה.','טק-טק-טק. הכדור הימני עף החוצה, והשאר נשארים במקומם.','"לכל פעולה יש תגובה שווה והפוכה", כתוב על לוחית ליד הבסיס.'],function(){namp=1;nph=0;nlast=0;});
    F('newton','f2_lib');}catch(e){console.error('newton',e);}
  /* חדר השינה הראשי: רדיו מנורות עתיק על שידה קטנה */
  try{var rd=gp(RDX,0,RDZ,PI),rneedle,rglow,ron=0,rt=0,rglw;
    ad(rd,gB,wood,.46,.03,.34,0,.7,0);for(var rx=-1;rx<=1;rx+=2)for(var rz=-1;rz<=1;rz+=2)ad(rd,gC,dwood,.016,.68,.016,rx*.2,.34,rz*.14);
    ad(rd,gB,sm(0x6a3a1a,.5),.34,.2,.14,0,.815,0);ad(rd,gB,sm(0x4a2610,.5),.36,.012,.16,0,.92,0);
    var gtx=tex(128,64,function(c,w,h){c.fillStyle='#3a2a1a';c.fillRect(0,0,w,h);c.strokeStyle='#7a5a3a';c.lineWidth=2;for(var x=0;x<w;x+=6){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(var y=0;y<h;y+=6){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}});
    var gr=new T.Mesh(new T.PlaneGeometry(.14,.15),new T.MeshStandardMaterial({color:gtx?0xffffff:0x3a2a1a,map:gtx,roughness:.95}));gr.position.set(-.08,.815,.0715);rd.add(gr);
    var dtx=tex(128,64,function(c,w,h){c.fillStyle='#e8d8a0';c.fillRect(0,0,w,h);c.fillStyle='#3a2a10';c.font='11px serif';c.textAlign='center';for(var i=0;i<6;i++){c.fillText(String(55+i*20),12+i*21,30);}c.fillRect(8,36,112,1.5);for(var j=0;j<20;j++)c.fillRect(8+j*5.6,38,1,j%5?3:6);});
    rglw=new T.MeshStandardMaterial({color:dtx?0xffffff:0xe8d8a0,map:dtx,roughness:.3,emissive:0x331a00});
    var dl=new T.Mesh(new T.PlaneGeometry(.12,.06),rglw);dl.position.set(.08,.84,.0715);rd.add(dl);
    rneedle=ad(rd,gB,sm(0xaa2010,.4,0,0x440800),.002,.05,.002,.03,.84,.073);
    ad(rd,gC,sm(0x1a1a1a,.4,.3),.014,.01,.014,.05,.77,.075).rotation.x=PI/2;ad(rd,gC,sm(0x1a1a1a,.4,.3),.014,.01,.014,.11,.77,.075).rotation.x=PI/2;
    anims.push(function(t){if(!near(RDX,RDZ,6))return;if(ron>0){rt+=.016;ron=Math.max(0,ron-.0016);rneedle.position.x=-.01+(.5+.5*Math.sin(rt*.9))*.1;rglw.emissive.setRGB(.5*ron+.1,.32*ron+.05,.05);}else if(rglw.emissive.r>.2){rglw.emissive.setRGB(.2,.1,0);}});
    item('f92_radio',RDX,.85,RDZ,.4,['רדיו מנורות ישן 📻 בית עץ, בד רמקול וסקאלה מוארת.','פרקק... ואז מנגינה רחוקה, כמו תחנה שנקלטת בקושי.','הנורות מתחממות לאט. תחנת הלילה משדרת שירי חנוכה.'],function(){ron=1;rt=0;[392,392,440,392,523,494].forEach(function(f,q){setTimeout(function(){snd(f,0,.16,'triangle');},q*210);});});
    F('radio','f2_master');}catch(e){console.error('radio',e);}
  /* חדר המוזיקה: דרבוקה על חצובה */
  try{var db=gp(DRX,0,DRZ,0),dskin,dpulse=0,dph=0;
    var dmat=sm(0xb8863a,.35,.6);
    for(var dl2=0;dl2<3;dl2++){var da=dl2*2.094+.5;var lg=ad(db,gC,sm(0x222222,.5,.5),.008,.55,.008,Math.sin(da)*.13,.27,Math.cos(da)*.13);lg.rotation.set(Math.cos(da)*.2,0,-Math.sin(da)*.2);}
    ad(db,gC,sm(0x222222,.5,.5),.16,.015,.16,0,.5,0);
    var dgeo=new T.CylinderGeometry(.13,.05,.3,16),dgeo2=new T.CylinderGeometry(.05,.075,.14,16);
    ad(db,dgeo,dmat,1,1,1,0,.665,0);ad(db,dgeo2,dmat,1,1,1,0,.52,0);
    dskin=ad(db,gC,sm(0xf0e6cf,.8),.135,.01,.135,0,.82,0);ad(db,gC,chrome,.14,.014,.14,0,.815,0).scale.set(.141,.012,.141);dskin.position.y=.822;
    anims.push(function(t){if(!near(DRX,DRZ,6))return;if(dpulse>0){dpulse=Math.max(0,dpulse-.03);dskin.scale.y=.01+dpulse*.012*Math.abs(Math.sin(dph+=.9));dskin.position.y=.822-dpulse*.002;}});
    item('f92_darbuka',DRX,.8,DRZ,.4,['דרבוקה 🥁 תוף גביע מפליז עם עור לבן על חצובה.','דום - טק - טק. הקצב של המזרח התיכון.','הקצב "מקסום": דום טק-טק דום דום טק, כמו בחתונות.'],function(){dpulse=1;[[110,'sine',0],[520,'triangle',180],[520,'triangle',330],[110,'sine',500],[110,'sine',680],[520,'triangle',840]].forEach(function(n){setTimeout(function(){snd(n[0],0,.1,n[1]);},n[2]);});});
    F('darbuka','f2_music');}catch(e){console.error('darbuka',e);}
});
