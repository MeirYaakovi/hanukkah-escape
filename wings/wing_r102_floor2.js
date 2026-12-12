addWing('r102_floor2',function(C){
  /* ריצה 102: קומה שנייה. שני משחקים (גביעי העדשים בחדר הילדים, טבעות הפלא בסדנה), שלושה חפצים (כיסא נדנדה, צב, סמובר), ותיקון חפיפה. CASTLE.r102force=true כופה משחקים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var RCX=6.2,RCZ=-18.9,RCY=.6, TOX=5.3,TOZ=-23.9, SMX=-9.9,SMZ=-17.7,SMY=0;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r102_'+k]=room;C.feats.push('r102:floor2-'+k);}
  var SM={};function sm(h,r,m,o,tr){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0)+'_'+(tr||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0,transparent:!!tr,opacity:tr||1,depthWrite:!tr}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,10,8),gK=new T.ConeGeometry(1,1,10),gR=new T.RingGeometry(.9,1,24);
  var gBowl=new T.SphereGeometry(1,16,8,0,PI*2,PI*.5,PI*.5);
  var ST=[];
  function ad(p,g,m,sx,sy,sz,x,y,z,mv){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);if(!mv)ST.push(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r102=1;C.scene.add(root);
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
      if(old&&!C.r102force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR102=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r102games=C.r102games||{};C.r102games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});


  /* ===== משחקים ===== */
  /* חדר הילדים: גביעי העדשים. משחק זריעה (קלה) מול העכבר: ארבע גומחות לכל צד ומאגר בקצה */
  variant('f2_nurs','lentilpits',function(box,g){
    head(box,'🫘 גביעי העדשים','זורעים עדשים נגד כיוון השעון. מי שעדשתו האחרונה נפלה במאגר שלו משחק שוב. עדשה אחרונה בגומחה ריקה שלכם לוקחת גם את מה שמולה. כשצד אחד מתרוקן, השני אוסף את הנותר. המאגר הגדול מנצח.');
    var P=[0,1,2,3],Cp=[5,6,7,8],PS=4,CS=9,s,turn,busy=false,btn={};
    function fresh(){return [3,3,3,3,0,3,3,3,3,0];}
    function mv(a,i,side){var t=a.slice(),own=side?CS:PS,opp=side?PS:CS,n=t[i],pos=i,extra=false;t[i]=0;
      while(n>0){pos=(pos+1)%10;if(pos===opp)continue;t[pos]++;n--;}
      if(pos===own)extra=true;
      else if(((side&&pos>=5&&pos<=8)||(!side&&pos<=3))&&t[pos]===1&&t[8-pos]>0){t[own]+=t[8-pos]+1;t[pos]=0;t[8-pos]=0;}
      return {s:t,extra:extra};}
    function sum(a,lo,hi){var k=0;for(var j=lo;j<=hi;j++)k+=a[j];return k;}
    function over(a){return sum(a,0,3)===0||sum(a,5,8)===0;}
    function finish(a){var t=a.slice();t[PS]+=sum(t,0,3);t[CS]+=sum(t,5,8);for(var j=0;j<4;j++){t[j]=0;t[5+j]=0;}return t;}
    function legal(a,side){var r=[],b=side?Cp:P;for(var j=0;j<4;j++)if(a[b[j]]>0)r.push(b[j]);return r;}
    function ai(a){var m=legal(a,1),best=null,bs=-9;m.forEach(function(i){var r=mv(a,i,1),sc=(r.s[CS]-a[CS])*2+(r.extra?3:0)+Math.random()*2.2;if(sc>bs){bs=sc;best=i;}});return best;}
    function srch(a,side,d){if(over(a)){var f=finish(a);return f[PS]-f[CS];}if(d<=0)return a[PS]-a[CS];
      var m=legal(a,side),bv=side?99:-99;
      m.forEach(function(i){var r=mv(a,i,side),v=srch(r.s,r.extra?side:1-side,d-1);if(side?v<bv:v>bv)bv=v;});return bv;}
    function pick(a){var m=legal(a,0),bi=m[0],bv=-99;m.forEach(function(i){var r=mv(a,i,0),v=srch(r.s,r.extra?0:1,7);if(v>bv){bv=v;bi=i;}});return bi;}
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff;margin:4px 0','',box);
    var bd=el('div','display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:48px 48px;gap:2px;justify-content:center;margin:8px auto;direction:ltr;background:#4a2e18;padding:2px;border-radius:14px;width:100%;max-width:296px;box-sizing:border-box',null,box);
    function cell(idx,col,row,span,isP){var x=el('button',BTN+'min-width:0;width:100%;height:'+(span?'98px':'48px')+';grid-column:'+col+';grid-row:'+row+(span?'/span 2':'')+';font-weight:bold;'+(isP?'':'cursor:default;'),'',bd);btn[idx]=x;if(isP)x.onclick=function(){play(idx);};return x;}
    cell(9,1,1,1,0);for(var q=0;q<4;q++){cell(8-q,2+q,1,0,0);cell(q,2+q,2,0,1);}cell(4,6,1,1,0);
    var rb=el('button',BTN+'padding:0 14px;font-size:15px;display:block;margin:6px auto','↻ מתחילים מחדש',box);
    function draw(){for(var j=0;j<10;j++){var b=btn[j];if(!b)continue;b.textContent=s[j];var st=j===4||j===9,mine=j<=4;
      b.style.background=st?(mine?'rgba(255,214,90,.35)':'rgba(120,170,255,.28)'):(s[j]?'rgba(255,255,255,.16)':'rgba(0,0,0,.4)');
      b.style.fontSize=st?'26px':'20px';b.style.opacity=(!st&&mine&&(!s[j]||busy||g.dead))?'.55':'1';}
      info.textContent='אתם: '+s[PS]+'   העכבר: '+s[CS]+(busy?'   (תור העכבר)':'');}
    function end(){var f=finish(s);s=f;draw();
      if(f[PS]>f[CS]){C.sfx('ok');info.textContent='ניצחתם '+f[PS]+' מול '+f[CS]+'!';g.later(function(){g.win('המאגר שלכם הכי גדול.');},500);}
      else{C.sfx('bad');info.textContent=(f[PS]===f[CS]?'תיקו. ':'העכבר ניצח. ')+'מתחילים מחדש.';g.later(reset,1300);}}
    function reset(){s=fresh();busy=false;draw();}
    function comp(){if(g.dead)return;if(over(s)){end();return;}var i=ai(s);if(i==null){end();return;}var r=mv(s,i,1);s=r.s;snd(260,0,.05,'triangle');draw();
      if(over(s)){g.later(end,500);return;}
      if(r.extra){g.later(comp,700);}else{busy=false;draw();}}
    function play(i){if(g.dead||busy||!s[i])return;var r=mv(s,i,0);s=r.s;snd(520,0,.05,'triangle');draw();
      if(over(s)){g.later(end,500);return;}
      if(!r.extra){busy=true;draw();g.later(comp,650);}}
    rb.onclick=function(){if(!g.dead)reset();};
    reset();
    g.solve=function(){var k,f=null;for(k=0;k<400&&!f;k++){var a=fresh(),side=0,guard=0;while(!over(a)&&guard++<200){var m=side?ai(a):pick(a);var r=mv(a,m,side);a=r.s;if(!r.extra)side=1-side;}
        var z=finish(a);if(z[PS]>z[CS])f=z;}
      s=f||finish(fresh());draw();busy=false;if(f){info.textContent='ניצחתם!';C.sfx('ok');g.later(function(){g.win('המאגר שלכם הכי גדול.');},50);}};
  });
  /* סדנת התפירה: טבעות הפלא. חמש טבעות על מוט, מורידים את כולן לפי כלל התנועה */
  variant('f2_work','wonderrings',function(box,g){
    head(box,'💍 טבעות הפלא','חמש טבעות על מוט. הטבעת הראשונה, מימין, תמיד נעה. טבעת אחרת נעה רק אם הטבעת שלפניה עדיין על המוט וכל הטבעות שלפני אותה אחת כבר למטה. לחיצה על טבעת מעלה או מורידה אותה. הורידו את כולן.');
    var N=5,r=[1,1,1,1,1],mvs=0,cells=[];
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff;margin:4px 0','',box);
    var rod=el('div','position:relative;display:flex;flex-direction:row-reverse;gap:6px;justify-content:center;height:128px;margin:10px auto 6px;width:fit-content;padding:0 8px;direction:ltr',null,box);
    el('div','position:absolute;left:0;right:0;top:20px;height:6px;border-radius:3px;background:linear-gradient(#c9ccd2,#7c8088);box-shadow:0 1px 3px rgba(0,0,0,.5)',null,rod);
    el('div','position:absolute;right:-6px;top:10px;width:16px;height:26px;border-radius:50%;border:4px solid #c9ccd2;box-sizing:border-box',null,rod);
    function can(k,a){if(k===0)return true;if(!a[k-1])return false;for(var j=0;j<k-1;j++)if(a[j])return false;return true;}
    function flip(a,k){var t=a.slice();t[k]=1-t[k];return t;}
    for(var i=0;i<N;i++)(function(k){var x=el('button',BTN+'position:relative;width:48px;height:48px;border-radius:50%;box-sizing:border-box;font-size:17px;font-weight:bold;transition:transform .18s',String(k+1),rod);cells.push(x);x.onclick=function(){tap(k);};})(i);
    function draw(){for(var k=0;k<N;k++){var x=cells[k],on=r[k];x.style.transform='translateY('+(on?0:70)+'px)';x.style.border=on?'6px solid #e2b64a':'6px solid #6c6f76';x.style.background=on?'rgba(226,182,74,.18)':'rgba(255,255,255,.06)';x.style.color=on?'#ffe9b0':'#aaa';}
      var left=r.reduce(function(p,c){return p+c;},0);info.textContent='מהלכים: '+mvs+'   על המוט: '+left;
      if(!left&&!g.dead){C.sfx('ok');info.textContent='כל הטבעות למטה!';g.later(function(){g.win('הטבעות ירדו.');},450);}}
    function tap(k){if(g.dead)return;if(!can(k,r)){C.sfx('bad');info.textContent='הטבעת הזאת תקועה כרגע.';return;}r=flip(r,k);mvs++;snd(400+k*70,0,.05,'triangle');draw();}
    var rb=el('button',BTN+'padding:0 14px;font-size:15px;display:block;margin:6px auto','↻ מההתחלה',box);rb.onclick=function(){if(g.dead)return;r=[1,1,1,1,1];mvs=0;draw();};
    draw();
    g.solve=function(){r=[0,0,0,0,0];mvs=21;draw();};
  });

  /* ===== חפצים ===== */
  var dwood=sm(0x3a2412,.6),steel=sm(0x8a8e94,.35,.8),brass=sm(0xc8a040,.3,.8);
  /* חדר הילדים: כיסא נדנדה מעץ עם כרית. מתנדנד לאט כשקרובים, ולחיצה מנדנדת אותו חזק יותר */
  try{var rc=gp(RCX,0,RCZ,RCY),rk=new T.Group(),rkA=0,rkAmp=.03,RR=.9;
    rc.add(rk);rk.position.set(0,RR,0);
    var oak=sm(0x9a6a3a,.55),oak2=sm(0x7a4e28,.6);
    var gArc=new T.TorusGeometry(1,.022,6,20,PI*.26);
    [-.25,.25].forEach(function(x){var ar=new T.Mesh(gArc,oak2);ar.scale.setScalar(RR);ar.rotation.set(0,PI/2,0);ar.rotation.order='YXZ';ar.rotation.z=-PI/2-PI*.13;ar.position.set(x,0,0);ar.castShadow=ar.receiveShadow=false;rk.add(ar);});
    /* הקשת מונחת במישור YZ: סיבוב Y ב-90 מעלות והטיית Z מרכזת את הקשת בתחתית */
    [-.25,.25].forEach(function(x){[-.2,.2].forEach(function(z){ad(rk,gB,oak,.03,.43,.03,x,-RR+.26,z,1);});ad(rk,gB,oak,.02,.02,.5,x,-RR+.46,0,1);});
    ad(rk,gB,oak,.5,.035,.46,0,-RR+.44,0,1);
    ad(rk,gB,sm(0x9a3a3a,.95),.42,.07,.4,0,-RR+.485,.01,1);
    [-.22,.22].forEach(function(x){ad(rk,gB,oak,.03,.55,.03,x,-RR+.73,-.2,1).rotation.x=-.12;});
    for(var q=0;q<4;q++)ad(rk,gB,oak,.03,.38,.015,-.15+q*.1,-RR+.78,-.225-.0,1).rotation.x=-.12;
    ad(rk,gB,oak,.5,.05,.03,0,-RR+1.04,-.25,1).rotation.x=-.12;
    [-.26,.26].forEach(function(x){ad(rk,gB,oak,.035,.025,.36,x,-RR+.68,.02,1);ad(rk,gB,oak,.025,.24,.025,x,-RR+.55,.17,1);});
    ad(rk,gB,sm(0xd8c8a8,.95),.34,.2,.03,0,-RR+.62,-.19,1).rotation.x=-.12;
    anims.push(function(t){if(!near(RCX,RCZ,6))return;rkAmp+=(.03-rkAmp)*.004;var a=Math.sin(t*1.5)*rkAmp;rk.rotation.x=a;rk.position.z=RR*a;});
    item('f102_rocker',RCX,.5,RCZ,.45,['כיסא נדנדה 🪑 מעץ אלון עם כרית אדומה. הוא מתנדנד מעצמו מעט, בזרם האוויר.','הכיסא חורק בנעימות. מישהו ישב כאן ושר שירי ערש.','על הכרית נשאר חור קטן, בדיוק בגודל של פרק יד.'],function(){rkAmp=.13;snd(180,150,.25,'sawtooth');});
    F('rocker','f2_nurs');}catch(e){}
  /* צב יבשה קטן הולך לאט במעגל על הרצפה. לחיצה והוא מכניס את הראש לשריון */
  try{var tg=gp(TOX,0,TOZ,0),tbd=new T.Group(),thd=new T.Group(),tlg=[],tp=0,tHide=0,TW=.42;
    tg.add(tbd);
    var shell=sm(0x84622a,.7),scute=sm(0x4e3716,.8),tskin=sm(0x9a8c5c,.9);
    ad(tbd,gS,shell,.15,.075,.11,0,.085,0,1);
    ad(tbd,gS,scute,.06,.014,.05,0,.157,0,1);ad(tbd,gS,scute,.045,.014,.04,.08,.143,.0,1).rotation.z=-.3;ad(tbd,gS,scute,.045,.014,.04,-.08,.143,0,1).rotation.z=.3;
    ad(tbd,gS,scute,.04,.014,.035,0,.13,.065,1).rotation.x=.5;ad(tbd,gS,scute,.04,.014,.035,0,.13,-.065,1).rotation.x=-.5;
    ad(tbd,gS,tskin,.125,.014,.085,0,.03,0,1);
    tbd.add(thd);thd.position.set(.15,.07,0);
    ad(thd,gS,tskin,.04,.028,.03,.04,0,0,1);ad(thd,gS,tskin,.03,.025,.025,0,-.005,0,1);
    ad(thd,gS,sm(0x111111,.3),.006,.006,.006,.075,.012,.022,1);ad(thd,gS,sm(0x111111,.3),.006,.006,.006,.075,.012,-.022,1);
    [[.085,.075],[.085,-.075],[-.085,.075],[-.085,-.075]].forEach(function(p,k){var lg=ad(tbd,gS,tskin,.032,.04,.026,p[0],.04,p[1],1);lg.userData.bx=p[0];lg.userData.bz=p[1];tlg.push(lg);});
    ad(tbd,gK,tskin,.012,.05,.012,-.15,.045,0,1).rotation.z=PI/2+.3;
    anims.push(function(t){if(!near(TOX,TOZ,6))return;
      var ph=t*.085;tbd.position.set(Math.cos(ph)*TW,0,Math.sin(ph)*TW);tbd.rotation.y=-(ph+PI/2);
      var sp=tHide>0?0:1;if(tHide>0)tHide-=.016;
      var tgt=tHide>0?.02:1;thd.scale.x+=(tgt-thd.scale.x)*.08;thd.position.x=.07+.08*thd.scale.x;thd.scale.y=thd.scale.z=.5+.5*thd.scale.x;
      for(var k=0;k<4;k++){var lg=tlg[k],w=Math.sin(t*3.2+(k===1||k===2?PI:0))*sp;lg.position.x=lg.userData.bx+w*.018;lg.position.y=.04+Math.max(0,w)*.012*sp;}
      tbd.rotation.z=Math.sin(t*3.2)*.02*sp;thd.position.y=.07+Math.sin(t*1.6)*.004;});
    item('f102_tortoise',TOX,.1,TOZ,.5,['צב יבשה 🐢 קטן, בגודל כף יד, הולך סביב לאט מאוד.','הצב הכניס את הראש לשריון ויצא שוב אחרי כמה שניות. הוא סבלני.','אומרים שצבים מגיעים לכל מקום, רק לא ממהרים.'],function(){tHide=3;snd(300,0,.08,'sine');});
    F('tortoise','f2_lib');}catch(e){}
  /* סמובר נחושת על שולחן קטן, עם אדים עולים וכוסות תה */
  try{var sv=gp(SMX,0,SMZ,SMY),stm=[];
    var cop=sm(0xd8903f,.3,.75,0x1c0e04),cloth=sm(0xf0e8d4,.95),wd=sm(0x4a2c16,.6);
    ad(sv,gC,wd,.3,.03,.3,0,.74,0);ad(sv,gC,cloth,.32,.012,.32,0,.757,0);ad(sv,gC,wd,.04,.72,.04,0,.36,0);ad(sv,gC,wd,.17,.03,.17,0,.015,0);
    ad(sv,gC,cop,.12,.03,.12,0,.78,0);
    ad(sv,gS,cop,.14,.16,.14,0,.93,0);ad(sv,gC,cop,.1,.05,.1,0,1.085,0);ad(sv,gC,sm(0x8a5a2a,.4,.6),.06,.03,.06,0,1.125,0);
    ad(sv,gC,cop,.035,.14,.035,0,1.18,0);ad(sv,gC,cop,.05,.02,.05,0,1.25,0);
    ad(sv,gS,sm(0xf4f0e8,.25),.06,.05,.06,0,1.32,0);ad(sv,gC,sm(0xf4f0e8,.25),.035,.025,.035,0,1.36,0);
    ad(sv,gC,brass,.012,.04,.012,.0,.89,.155).rotation.x=PI/2;ad(sv,gB,brass,.03,.012,.012,0,.89,.185);
    [-1,1].forEach(function(s){ad(sv,gC,brass,.01,.06,.01,s*.15,.99,0).rotation.z=s*.3;});
    ad(sv,gC,sm(0xf4f0e8,.25),.04,.03,.04,.21,.775,.08);ad(sv,gC,sm(0xf4f0e8,.25),.045,.004,.045,.21,.76,.08);
    ad(sv,gC,sm(0xf4f0e8,.25),.04,.03,.04,-.19,.775,-.1);ad(sv,gC,sm(0xf4f0e8,.25),.045,.004,.045,-.19,.76,-.1);
    for(var q=0;q<4;q++){var smm=new T.MeshBasicMaterial({color:0xe4ecf4,transparent:true,opacity:0,depthWrite:false,fog:false});var sp2=ad(sv,gS,smm,.04,.04,.04,0,1.4,0,1);sp2.visible=false;stm.push(sp2);}
    var svPuff=0;
    anims.push(function(t){if(!near(SMX,SMZ,6))return;for(var k=0;k<4;k++){var p=((t*.22+k*.25)%1),o=stm[k];o.visible=true;o.position.set(Math.sin(t*.9+k*2)*.03*p,1.4+p*.55,Math.cos(t*.7+k)*.03*p);o.scale.setScalar(.035+p*.07+svPuff*.02);o.material.opacity=(.55+svPuff*.3)*(1-p)*Math.min(1,p*6);}svPuff*=.97;});
    item('f102_samovar',SMX,1.0,SMZ,.4,['סמובר נחושת ☕ על שולחן קטן. אדים עולים מהמכסה, והתה עדיין חם.','שתי כוסות על צלוחיות. מישהו יצא באמצע השיחה.','המים רותחים בפנים, מישהו הבעיר כאן פחם לפני דקות ספורות.'],function(){svPuff=1;snd(500,0,.25,'sine');});
    F('samovar','f2_master');}catch(e){}

  /* תיקון חפיפה (צילום קומה 2): משקל האמבטיה חתך את שפת הגיגית של ריצה 101 (הגיגית זזה 0.3 מ' בלי צילום חוזר). מזיזים את הגיגית וגם את אזור הלחיצה שלה 0.38 מ' מערבה, והגוף מקבל 32 פאות כדי להתאים לטבעת השפה */
  try{var TBFX=-.38;
    C.scene.children.forEach(function(r){if(r.userData&&r.userData.r101){r.children.forEach(function(g){if(g.isGroup&&Math.abs(g.position.x+5.9)<.01&&Math.abs(g.position.z+25)<.01&&!g.userData.r102fx){g.position.x+=TBFX;g.userData.r102fx=1;var sg=new T.CylinderGeometry(1,1,1,32);g.children.forEach(function(m){if(m.isMesh&&m.geometry&&m.geometry.type==='CylinderGeometry'&&m.scale.x>.4)m.geometry=sg;});}});}
      if(r.userData&&r.userData.item==='f101_tub'&&!r.userData.r102fx){r.position.x+=TBFX;r.userData.r102fx=1;}});
    F('tubfix','f2_bath');}catch(e){}

  /* הקפאת מטריצות של חלקים סטטיים (מניעת חישוב בכל פריים) */
  try{root.updateMatrixWorld(true);ST.forEach(function(o){o.updateMatrix();o.matrixAutoUpdate=false;});}catch(e){}
});
