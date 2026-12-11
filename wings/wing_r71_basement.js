addWing('r71_basement',function(C){
  /* ריצה 71: מרתף. שני משחקים חדשים (50/50; CASTLE.r71force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r71_'+k]=room;C.feats.push('r71:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r71=1;scene.add(root);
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
      if(old&&!C.r71force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r71games=C.r71games||{};C.r71games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* יקב היין: "תליין הנרות" - מנחשים מילה, כל טעות מכבה נר */
  variant('b_cellar','candlehang',function(box,g){
    head(box,'🕯️ מילה בחושך','נחשו את המילה אות אחר אות. כל אות שגויה מכבה נר אחד מתוך שישה. כשכל הנרות כבים, מתחילים מילה חדשה.');
    var W=['חנוכיה','סופגניה','סביבון','מכבים','נרות','שמן','יין','חבית','פקק','בקבוק','מרתף','כספת','גבינה','לביבה'],FM={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
    function nm(c){return FM[c]||c;}
    var word,used,wrong,over=false,cur=el('div','display:flex;gap:6px;justify-content:center;margin:8px 0;direction:rtl',null,box),cn=el('div','text-align:center;font-size:26px;letter-spacing:4px;min-height:34px',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var kb=el('div','display:grid;grid-template-columns:repeat(6,1fr);gap:5px;direction:rtl;margin:6px auto;max-width:330px',null,box),keys={};
    'אבגדהוזחטיכלמנסעפצקרשת'.split('').forEach(function(ch){var b=el('button',BTN+'min-height:44px;min-width:0;font-size:18px',ch,kb);keys[ch]=b;b.onclick=function(){guess(ch);};});
    function ok(){for(var i=0;i<word.length;i++)if(used.indexOf(nm(word[i]))<0)return false;return true;}
    function draw(){cn.textContent='';for(var i=0;i<6;i++)cn.appendChild(document.createTextNode(i<6-wrong?'🕯️':'▪️'));
      cur.textContent='';for(var j=0;j<word.length;j++){var s=el('div','width:34px;height:42px;border-bottom:3px solid #ffe9b0;font-size:26px;text-align:center;line-height:42px',used.indexOf(nm(word[j]))>=0?word[j]:'',cur);}
      for(var k in keys){var u=used.indexOf(k)>=0;keys[k].disabled=u&&true;keys[k].style.opacity=u?.35:1;}}
    function reset(){word=W[ri(0,W.length-1)];used=[];wrong=0;over=false;info.textContent='אותיות: '+word.length;draw();}
    function guess(ch){if(g.dead||over||used.indexOf(ch)>=0)return;used.push(ch);var hit2=false;for(var i=0;i<word.length;i++)if(nm(word[i])===ch)hit2=true;
      if(hit2){C.sfx('pick');blip(600,800,.08);}else{wrong++;blip(200,150,.15);}
      draw();
      if(ok()){over=true;info.textContent='המילה: '+word;blip(600,900,.15);g.later(function(){g.win('המילה נחשפה והנרות נשארו דולקים.');},500);}
      else if(wrong>=6){over=true;info.textContent='הנרות כבו. המילה הייתה '+word+'. מתחילים מחדש...';g.later(reset,1600);}}
    reset();
    g.solve=function(){for(var i=0;i<word.length;i++)guess(nm(word[i]));};
  });
  /* מחסן חנוכה: "בינגו הסביבונים" - מסמנים מספרים שנקראו, שורה מלאה מנצחת */
  variant('b_storage','dreidelbingo',function(box,g){
    head(box,'🕎 בינגו הנרות','מספרים נקראים אחד אחרי השני. לחצו על מספר בכרטיס כשהוא נקרא. טעות מורידה סימון אחד. שורה, עמודה או אלכסון שלמים מנצחים.');
    var N=14,bag=[],called=[],card=[],mk=[],over=false,tm=null;
    var big=el('div','text-align:center;font-size:44px;font-weight:bold;color:#ffd470;min-height:56px;margin:6px 0',null,box),info=el('div','text-align:center;font-size:14px;min-height:20px;color:#bfe3ff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,80px);gap:5px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:80px;height:70px;font-size:24px',null,grid);cells.push(b);b.onclick=function(){tap(i);};})(i);
    var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    function win(){for(var i=0;i<L.length;i++)if(L[i].every(function(k){return mk[k];}))return true;return false;}
    function draw(){for(var i=0;i<9;i++){var b=cells[i];b.textContent=card[i]?String(card[i]):'🕎';b.style.background=mk[i]?'rgba(240,170,60,.55)':'rgba(255,255,255,.12)';}}
    function init(){var p=[];for(var i=1;i<=N;i++)p.push(i);bag=p.slice();card=[];for(var j=0;j<9;j++){var k=ri(0,p.length-1);card.push(j===4?0:p[k]);if(j!==4)p.splice(k,1);}
      mk=[0,0,0,0,1,0,0,0,0];called=[];over=false;big.textContent='...';draw();}
    function call(){tm=null;if(g.dead||over)return;if(!bag.length)bag=[],called=[];
      if(!bag.length){for(var i=1;i<=N;i++)bag.push(i);}
      var k=ri(0,bag.length-1),n=bag.splice(k,1)[0];called.push(n);big.textContent=String(n);blip(500,0,.08);info.textContent='נקראו: '+called.length;tm=g.later(call,2300);}
    function tap(i){if(g.dead||over||!card[i]||mk[i])return;
      if(called.indexOf(card[i])>=0){mk[i]=1;C.sfx('pick');draw();if(win())fin();}
      else{var m=-1;for(var j=8;j>=0;j--)if(mk[j]&&j!==4){m=j;break;}if(m>=0){mk[m]=0;}blip(200,150,.15);info.textContent='המספר עוד לא נקרא!';draw();}}
    function fin(){over=true;info.textContent='בינגו!';blip(600,900,.15);g.later(function(){g.win('בינגו! שורה מלאה בכרטיס.');},500);}
    init();tm=g.later(call,900);
    g.solve=function(){[0,1,2].forEach(function(k){if(card[k])mk[k]=1;});draw();if(win())fin();};
  });

  /* ===== חפצים ===== */
  /* כספת: חשבוניה (אבקוס) על שולחן קטן, חרוזים מחליקים */
  try{var q1=gp(-3.2,0,37.0,PI),bd=[],bt=[],ab=sm(0x7a4a22,.8),ar=sm(0xc8a040,.4,.6),bc=[0xb83a3a,0xe0c050,0x3a6ab8,0x3a9a5a,0xe8e0d0];
    ad(q1,gB,sm(0x5a3a1c,.85),1.0,.7,.45,0,.35,0);
    var fr=new T.Group();q1.add(fr);fr.position.set(0,1.05,0);fr.rotation.x=-.12;
    ad(fr,gB,ab,.84,.04,.06,0,.32,0);ad(fr,gB,ab,.84,.04,.06,0,-.32,0);ad(fr,gB,ab,.04,.68,.06,-.4,0,0);ad(fr,gB,ab,.04,.68,.06,.4,0,0);
    for(var r=0;r<5;r++){var y=-.24+r*.12;ad(fr,gB,ar,.78,.008,.008,0,y,0);bd[r]=[];bt[r]=[];
      for(var k=0;k<6;k++){var b=ad(fr,gS,sm(bc[r],.5),.03,.035,.03,0,y,0);bd[r].push(b);var side=k<3?1:0;bt[r].push(side);b.userData.x=side?-.32+k*.065:.32-(5-k)*.065;b.position.x=b.userData.x;}}
    function lay(){for(var r=0;r<5;r++)for(var k=0;k<6;k++){var L=bt[r][k];bd[r][k].userData.tx=L?-.36+k*.062:.36-(5-k)*.062;}}lay();
    anims.push(function(t){if(!near(-3.2,37,9))return;for(var r=0;r<5;r++)for(var k=0;k<6;k++){var b=bd[r][k],d=b.userData.tx-b.position.x;if(d*d>1e-6)b.position.x+=d*.18;}});
    item('b71_abacus',-3.2,1.1,36.9,.9,['חשבוניה 🧮 חרוזים צבעוניים על מסגרת עץ, בדיוק בגובה כספת.','החרוזים החליקו. מישהו חישב כאן משהו. לא נעים לשאול כמה.','אין תשובה כתובה עליה. היא רק סופרת, לא מדברת.'],function(){var r=ri(0,4),m=ri(1,5);for(var k=0;k<6;k++)bt[r][k]=k<m?1:0;lay();blip(900,700,.04);blip(700,500,.04);});
    F('obj_abacus','b_vault');}catch(e){}
  /* חדר הדוודים: צינור דואר פנאומטי עם קפסולה */
  try{var q2=gp(0,0,29.35,0),cap=new T.Group(),cs=0,cp=0,ps=sm(0x9a9aa0,.4,.7),pc=sm(0xb87333,.4,.7);
    var pp=ad(q2,gC,ps,.07,3.6,.07,0,2.75,0);pp.rotation.z=PI/2;
    ad(q2,gC,pc,.095,.1,.095,-1.8,2.75,0).rotation.z=PI/2;ad(q2,gC,pc,.095,.1,.095,1.8,2.75,0).rotation.z=PI/2;
    ad(q2,gB,sm(0x3a3a3a,.5,.5),.3,.22,.18,2.05,2.75,0);ad(q2,gB,sm(0x3a3a3a,.5,.5),.3,.22,.18,-2.05,2.75,0);
    ad(q2,gC,pc,.015,.5,.015,2.05,2.4,0);ad(q2,gC,pc,.015,.5,.015,-2.05,2.4,0);
    q2.add(cap);ad(cap,gC,sm(0xd8d0c0,.3,.2),.052,.2,.052,0,2.75,0).rotation.z=PI/2;ad(cap,gS,sm(0xb04040,.5),.05,.05,.05,.1,2.75,0);
    anims.push(function(t){if(!near(0,29.3,10))return;cs=Math.max(0,cs-.012);cp+=.0035+cs*.03;var u=cp%2;u=u<1?u:2-u;var e=u*u*(3-2*u);cap.position.x=-1.7+e*3.4;});
    item('b71_pneu',0,2.7,29.3,1.5,['צינור דואר פנאומטי 📮 קפסולה זזה בו מקצה לקצה בשקט.','לחצו והקפסולה טסה. בפנים רק פתק: "נא לא להפריע לצינור".','משרד קטן ברחבי המרתף. הפקידים הלכו, הצינור נשאר.'],function(){cs=1;blip(300,900,.18);});
    F('obj_pneumatic','b_boiler');}catch(e){}
  /* יקב: נטיפים מהתקרה עם טיפה שנופלת לשלולית */
  try{var q3=gp(-9.5,0,26.6,0),dr,dp=0,dm=new T.MeshBasicMaterial({color:0x9fd8ff,transparent:true,opacity:.8}),rm=new T.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}),st=sm(0x8a8478,.95),dq=0;
    [[-.25,.5,.07],[.05,.7,.09],[.3,.4,.06],[.12,.28,.05]].forEach(function(s,i){var c=ad(q3,gK,st,s[2],s[1],s[2],s[0],3.2-s[1]/2,i*.05);c.rotation.x=PI;});
    ad(q3,gS,sm(0x2a3a44,.2,.1),.5,.012,.4,.05,.01,.15);
    dr=ad(q3,gS,dm,.025,.04,.025,.05,2.5,0);var rg=new T.Mesh(new T.RingGeometry(.8,1,16),rm);rg.rotation.x=-PI/2;rg.position.set(.05,.03,0);q3.add(rg);
    anims.push(function(t){if(!near(-9.5,26.6,9))return;dq=Math.max(0,dq-.01);dp+=.012+dq*.04;var u=dp%1;if(u<.75){dr.visible=true;var f=u/.75,y=2.45-f*f*2.4;dr.position.y=y;dr.scale.y=.04+f*.03;rm.opacity=0;}else{dr.visible=false;var w=(u-.75)/.25;rg.scale.set(.05+w*.28,.05+w*.28,1);rm.opacity=(1-w)*.6;}});
    item('b71_drip',-9.5,1.2,26.7,1.1,['נטיפים 💧 טיפה אחת יורדת מהתקרה בכל כמה שניות אל שלולית קטנה.','פלופ. הטיפה הגיעה. כבר אלף שנים הנטיף מתקדם סנטימטר.','אם תחכו מספיק, הנטיף יגיע לרצפה. אל תחכו.'],function(){dq=1;blip(1400,800,.1);});
    F('obj_drip','b_cellar');}catch(e){}
  /* חדר סודי: כדור בדולח על עמוד עם ערפל מתערבל */
  }catch(e){console.error('r71_basement',e);}
});
