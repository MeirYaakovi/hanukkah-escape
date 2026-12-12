addWing('r104_basement',function(C){
  /* ריצה 104: מרתף. משחק חדש (50/50; CASTLE.r104force=true) וחמישה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r104_'+k]=room;C.feats.push('r104:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gT=new T.TorusGeometry(1,.035,5,22);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r104=1;root.userData.r104root=1;scene.add(root);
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
      if(old&&!C.r104force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r104games=C.r104games||{};C.r104games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,260);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  var X1=-12.8,X2=-7.4,Z2=35.1,R2=PI/2,X3=3.88,Z3=32.9,X4=7.4,Z4=34.1,X5=11.7,Z5=27.7,R5=PI/2;
  /* ===== משחק ===== */
  /* חדר הסתר: "חיבור פתילים" - מחברים כל זוג פתילים בצבע זהה בנתיב רציף בלי לחצות פתיל אחר */
  variant('b_secret','fuselink',function(box,g){
    head(box,'🧨 חיבור פתילים','בכל צבע יש שתי נקודות קצה. לחצו על קצה, ואז על משבצות צמודות כדי למתוח פתיל עד הקצה השני בצבע זהה. פתילים לא יכולים לחצות זה את זה. לחיצה על משבצת בפתיל שלכם מקצרת אותו עד אליה.');
    var N=5,K=4,CL=['#ff6a6a','#6ad0ff','#7aff9a','#ffd470'],ends,sol,path,act,over=false;
    var gr=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function key(c){return c[0]*N+c[1];}
    function owner(i,j){for(var c=0;c<K;c++)for(var q=0;q<path[c].length;q++)if(path[c][q][0]===i&&path[c][q][1]===j)return c;return -1;}
    function endOf(i,j){for(var c=0;c<K;c++){if(ends[c][0][0]===i&&ends[c][0][1]===j)return c;if(ends[c][1][0]===i&&ends[c][1][1]===j)return c;}return -1;}
    function done(c){var p=path[c];if(p.length<2)return false;var l=p[p.length-1];return (l[0]===ends[c][0][0]&&l[1]===ends[c][0][1]||l[0]===ends[c][1][0]&&l[1]===ends[c][1][1])&&!(l[0]===p[0][0]&&l[1]===p[0][1]);}
    function allDone(){for(var c=0;c<K;c++)if(!done(c))return false;return true;}
    function draw(){gr.textContent='';
      for(var i=0;i<N;i++)for(var j=0;j<N;j++)(function(a,b){var o=owner(a,b),e=endOf(a,b);
        var bg=o>=0?CL[o]+'55':'rgba(255,255,255,.07)',bd=o>=0?CL[o]:'rgba(255,255,255,.2)';
        var t=e>=0?'●':(o>=0?'·':'');
        var c2=el('button',BTN+'width:52px;height:52px;font-size:'+(e>=0?'28':'20')+'px;font-weight:bold;background:'+bg+';border-color:'+bd+';color:'+(o>=0?CL[o]:'#fff')+(act===o&&o>=0?';box-shadow:0 0 8px '+CL[o]:''),t,gr);
        c2.onclick=function(){click(a,b);};})(i,j);}
    function click(a,b){if(g.dead||over)return;C.sfx('pick');var e=endOf(a,b),o=owner(a,b);
      if(e>=0&&(act==null||e!==act||path[e].length<2||done(e))){act=e;path[e]=[[a,b]];blip(400+e*80,0,.05);draw();return;}
      if(act==null){info.textContent='התחילו מנקודת קצה צבעונית.';return;}
      var p=path[act],l=p[p.length-1];
      if(o===act){var k=0;for(;k<p.length;k++)if(p[k][0]===a&&p[k][1]===b)break;path[act]=p.slice(0,k+1);draw();return;}
      if(Math.abs(l[0]-a)+Math.abs(l[1]-b)!==1){info.textContent='בוחרים משבצת צמודה לקצה הפתיל.';return;}
      if(done(act)){return;}
      if(o>=0){info.textContent='שם עובר פתיל אחר.';blip(200,0,.08);return;}
      if(e>=0&&e!==act){info.textContent='זה קצה של צבע אחר.';return;}
      p.push([a,b]);blip(500+p.length*40,0,.04);if(done(act))act=null;draw();
      if(allDone())fin();else info.textContent='';}
    function fin(){over=true;info.textContent='כל הפתילים מחוברים!';blip(600,900,.15);g.later(function(){g.win('כל זוגות הפתילים חוברו בלי חפיפות.');},600);}
    function gen(){var tries=0;while(true){tries++;var used={},ok=true;sol=[];ends=[];
      for(var c=0;c<K&&ok;c++){var good=false;for(var t=0;t<40&&!good;t++){var s=[ri(0,N-1),ri(0,N-1)];if(used[key(s)])continue;var p=[s],loc={};loc[key(s)]=1;var len=ri(3,6);
        while(p.length<len){var l=p[p.length-1],nb=[[1,0],[-1,0],[0,1],[0,-1]].map(function(d){return [l[0]+d[0],l[1]+d[1]];}).filter(function(q){return q[0]>=0&&q[1]>=0&&q[0]<N&&q[1]<N&&!used[key(q)]&&!loc[key(q)];});
          if(!nb.length)break;var q=nb[ri(0,nb.length-1)];p.push(q);loc[key(q)]=1;}
        if(p.length>=3){good=true;sol.push(p);p.forEach(function(q){used[key(q)]=1;});ends.push([p[0],p[p.length-1]]);}}
        if(!good)ok=false;}
      if(ok)break;if(tries>200)break;}
      path=[];for(var c2=0;c2<K;c2++)path.push([]);act=null;draw();}
    gen();
    g.solve=function(){for(var c=0;c<K;c++)path[c]=sol[c].map(function(q){return q.slice();});act=null;draw();if(allDone())fin();};
  });

  /* ===== חפצים ===== */
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  var gold=sm(0xc9a24a,.3,.9);
  /* מסדרון: שעון קיר עם מטוטלת */
  try{var q1=gp(X1,1.45,18.34,0),l1=0,kick=0,pen=new T.Group(),mh=new T.Group();
    ad(q1,gB,sm(0x4a2c16,.7),.46,.95,.12,0,-.1,0);ad(q1,gB,sm(0x2a170a,.8),.34,.5,.02,0,-.35,.065);
    ad(q1,gC,sm(0xeee6cc,.6),.19,.01,.19,0,.18,.07).rotation.x=PI/2;ad(q1,gT,gold,.19,.19,.19,0,.18,.075);
    mh.position.set(0,.18,.085);q1.add(mh);ad(mh,gB,sm(0x111111,.5),.012,.15,.004,0,.07,0);
    var hh=ad(q1,gB,sm(0x111111,.5),.014,.09,.004,.03,.2,.085);hh.rotation.z=-.9;
    pen.position.set(0,-.12,.075);q1.add(pen);ad(pen,gB,gold,.008,.38,.006,0,-.19,0);ad(pen,gC,gold,.05,.008,.05,0,-.4,0).rotation.x=PI/2;
    anims.push(function(t){if(!near(X1,18.3,9))return;var dt=Math.min(.1,t-l1);l1=t;kick=Math.max(0,kick-dt);
      pen.rotation.z=Math.sin(t*3.1)*(.22+.35*kick);mh.rotation.z=-t*.1;});
    item('b104_wallclock',X1,1.5,18.6,.8,['שעון קיר 🕰️ ישן עם מטוטלת נחושת. הוא מתקתק בקצב אחיד, וכל תקתוק מרגיש כמו נר שנדלק.','המטוטלת קיבלה דחיפה ונדנדה רחב יותר. עוד רגע היא תתייצב.','מי שבנה את המרתף נהג לבדוק בו כמה זמן נשאר עד שהנרות יידלקו.'],function(){kick=2.5;blip(660,440,.1);});
    F('obj_wallclock','basement_hall');}catch(e){console.error('r104 wallclock',e);}
  /* חדר הכביסה: קרש גיהוץ עם מגהץ מעלה אדים */
  try{var q2=gp(X2,0,Z2,R2),l2=0,burst=0,pf=[],ir=new T.Group();
    ad(q2,gB,sm(0x3a5a8a,.9),1.15,.04,.34,0,.85,0);ad(q2,gB,sm(0xd8d0bc,.9),1.1,.012,.3,0,.875,0);
    for(var sx=-1;sx<=1;sx+=2){var lg=ad(q2,gC,sm(0x6a6a70,.5,.7),.012,.46,.012,sx*.22,.42,0);lg.rotation.z=sx*.22;var lg2=ad(q2,gC,sm(0x6a6a70,.5,.7),.012,.46,.012,sx*.22,.42,0);lg2.rotation.z=-sx*.22;}
    ir.position.set(.25,.9,0);q2.add(ir);ad(ir,gB,sm(0xb8b8c0,.3,.8),.2,.02,.1,0,.01,0);ad(ir,gB,sm(0x2a60b0,.5),.14,.05,.08,-.02,.05,0);ad(ir,gB,sm(0x1a1a20,.7),.1,.012,.012,-.02,.095,0);
    var pm=sm(0xe8eef4,.9,0,0x223344);for(var pi=0;pi<4;pi++){pf.push(ad(q2,gS,pm,.03,.03,.03,0,0,0));}
    ad(q2,gB,sm(0x8a2a2a,.9),.3,.1,.22,-.35,.93,0);
    anims.push(function(t){if(!near(X2,Z2,9))return;var dt=Math.min(.1,t-l2);l2=t;burst=Math.max(0,burst-dt);
      for(var i=0;i<4;i++){var ph=((t*(.35+burst*.5)+i*.25)%1),s=.03+ph*.07*(1+burst);pf[i].position.set(.3+Math.sin(i*2+t)*.04*ph,.99+ph*.5*(1+burst*.6),Math.cos(i*3)*.03);pf[i].scale.setScalar(s*(1-ph*.5));}
      ir.position.x=.25-(burst>0?Math.sin(t*9)*.18*Math.min(1,burst):0);});
    item('b104_ironing',X2,.95,Z2,.8,['קרש גיהוץ 👔 עם מגהץ כחול חם. אדים קלים עולים ממנו, ובצד מונחת ערימת כביסה מקופלת.','המגהץ עבר מהר על הבד, והאדים התגברו.','מישהו התחיל לגהץ וקם באמצע. הכביסה עדיין חמה.'],function(){burst=2.5;blip(300,500,.12);});
    F('obj_ironing','b_laundry');}catch(e){console.error('r104 ironing',e);}
  /* חדר הכספת: כדור אור מרחף מתחת לכיפת זכוכית */
  try{var q3=gp(X3,0,Z3,0),l3=0,up=0,orb=new T.Group(),rg3=new T.Group();
    ad(q3,gC,sm(0x3a3a42,.7),.2,.04,.2,0,.02,0);ad(q3,gC,sm(0x4a4a54,.6),.1,.42,.1,0,.25,0);ad(q3,gC,sm(0x3a3a42,.7),.17,.04,.17,0,.48,0);
    ad(q3,gS,glass(0xbfe0ff,.2),.17,.2,.17,0,.7,0);ad(q3,gC,gold,.17,.015,.17,0,.5,0);
    orb.position.set(0,.7,0);q3.add(orb);ad(orb,gS,sm(0xfff2b0,.3,0,0xffd060),.045,.045,.045,0,0,0);
    rg3.position.set(0,.7,0);q3.add(rg3);ad(rg3,gT,sm(0xffd060,.4,0,0x886622),.1,.1,.1,0,0,0).rotation.x=PI/2;
    anims.push(function(t){if(!near(X3,Z3,9))return;var dt=Math.min(.1,t-l3);l3=t;up=Math.max(0,up-dt);
      orb.position.y=.7+Math.sin(t*1.6)*.035+up*.05;orb.scale.setScalar(1+.12*Math.sin(t*3)+up*.3);rg3.rotation.z=t*(.8+up*3);rg3.rotation.y=t*.5;});
    item('b104_orbjar',X3,.7,Z3,.8,['כדור אור ✨ מרחף מתחת לכיפת זכוכית. טבעת זהב דקה מסתובבת סביבו.','הכדור קפץ וזהר חזק יותר לכמה שניות.','לא ברור מה מחזיק אותו באוויר. אולי שמן זית, אולי קסם.'],function(){up=2.2;blip(880,1170,.1);});
    F('obj_orbjar','b_vault');}catch(e){console.error('r104 orbjar',e);}
  /* חדר הסתר: עכביש מדלג על חוט מהתקרה */
  try{var q4=gp(X4,3.2,Z4,0),l4=0,sc=0,th,bd=new T.Group();
    th=ad(q4,gC,sm(0xdddddd,.5),.003,1,.003,0,-.5,0);bd.position.set(0,-1,0);q4.add(bd);
    ad(bd,gS,sm(0x1a1418,.6),.045,.04,.06,0,0,0);ad(bd,gS,sm(0x2a2024,.6),.028,.025,.025,0,.01,-.06);
    for(var lx=-1;lx<=1;lx+=2)for(var ly=0;ly<4;ly++){var lgs=ad(bd,gC,sm(0x1a1418,.7),.004,.07,.004,lx*.06,0,(ly-1.5)*.025);lgs.rotation.z=lx*1.1;}
    ad(q4,gC,sm(0xdddddd,.9),.14,.002,.14,0,-.01,0).rotation.x=0;
    anims.push(function(t){if(!near(X4,Z4,9))return;var dt=Math.min(.1,t-l4);l4=t;sc=Math.max(0,sc-dt);
      var L=1.15+.25*Math.sin(t*.6)-(sc>0?Math.min(1,sc)*.9:0);th.scale.y=L;th.position.y=-L/2;bd.position.y=-L;bd.rotation.y=t*.7;});
    item('b104_spider',X4,2.1,Z4,.9,['עכביש 🕷️ שחור יורד לאט על חוט דק מהתקרה. הוא עולה ויורד כמו מעלית זעירה.','העכביש נבהל וטיפס במהירות למעלה. עוד רגע הוא ירד שוב.','הוא לא עוקץ. הוא רק שומר על הקירות מפני עש.'],function(){sc=2.2;blip(1200,1500,.05);});
    F('obj_spider','b_secret');}catch(e){console.error('r104 spider',e);}
  /* מחסן חנוכה: סוס נדנדה עתיק */
  try{var q5=gp(X5,0,Z5,R5),l5=0,rk=0,rg5=new T.Group();
    var RR=.55,arc=new T.TorusGeometry(1,.035,5,18,PI);
    q5.scale.setScalar(.85);rg5.position.set(0,RR,0);q5.add(rg5);
    for(var sz=-1;sz<=1;sz+=2){var a5=ad(rg5,arc,sm(0x6a3a1a,.7),RR,RR,RR,0,0,sz*.1);a5.rotation.z=PI;}
    var hs=sm(0xb8a080,.8),hy=-RR;
    ad(rg5,gB,hs,.62,.2,.16,0,hy+.52,0);ad(rg5,gB,hs,.2,.3,.14,.3,hy+.7,0).rotation.z=-.5;ad(rg5,gB,hs,.2,.14,.12,.42,hy+.88,0);
    ad(rg5,gB,sm(0x3a2418,.8),.04,.2,.03,.27,hy+.8,0);ad(rg5,gB,sm(0xc03030,.7),.5,.015,.18,0,hy+.63,0);
    for(var lz=-1;lz<=1;lz+=2)for(var lxx=-1;lxx<=1;lxx+=2){ad(rg5,gC,hs,.03,.26,.03,lxx*.22,hy+.28,lz*.1);}
    ad(rg5,gB,sm(0x2a1a10,.8),.05,.12,.03,-.34,hy+.62,0);
    anims.push(function(t){if(!near(X5,Z5,9))return;var dt=Math.min(.1,t-l5);l5=t;rk=Math.max(0,rk-dt);rg5.rotation.z=Math.sin(t*3.4)*.28*Math.min(1,rk);});
    item('b104_rockhorse',X5,.6,Z5,.8,['סוס נדנדה 🐴 עתיק ומלא סדקים. העיניים צבועות, והרעמה נשחקה מידיים קטנות.','הסוס התנדנד קדימה ואחורה בחריקה עדינה.','בטח היה הצעצוע האהוב על מישהו. עכשיו הוא שומר על הארגזים.'],function(){rk=3.5;blip(250,200,.15);});
    F('obj_rockhorse','b_storage');}catch(e){console.error('r104 rockhorse',e);}
  }catch(e){console.error('r104_basement',e);}
});
