addWing('r108_floor2',function(C){
  /* ריצה 108: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r108force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r108_'+k]=room;C.feats.push('r108:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r108=1;C.scene.add(root);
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
      if(old&&!C.r108force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR108=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r108games=C.r108games||{};C.r108games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});




  /* ===== משחקים ===== */
  /* חדר המוזיקה: צינורות העוגב (סידור לפי רמזי השוואה) */
  variant('f2_music','pipes',function(box,g){
    head(box,'🎼 צינורות העוגב','חמישה צינורות עוגב מבולגנים. לפי הרמזים סדרו אותם משמאל לימין מהנמוך לגבוה: לחצו על צינור ואז על צינור אחר כדי להחליף ביניהם.');
    var L=['א','ב','ג','ד','ה'],rank=[0,1,2,3,4],i,j,t,ord,sel=-1,moves=0,btns=[];
    for(i=4;i>0;i--){j=ri(0,i);t=rank[i];rank[i]=rank[j];rank[j]=t;}
    var byR=[];for(i=0;i<5;i++)byR[rank[i]]=i;
    var clues=[];for(i=0;i<4;i++)clues.push([byR[i],byR[i+1]]);
    for(i=3;i>0;i--){j=ri(0,i);t=clues[i];clues[i]=clues[j];clues[j]=t;}
    function sorted(){for(var q=0;q<5;q++)if(rank[ord[q]]!==q)return false;return true;}
    do{ord=[0,1,2,3,4];for(i=4;i>0;i--){j=ri(0,i);t=ord[i];ord[i]=ord[j];ord[j]=t;}}while(sorted());
    var cl=el('div','margin:6px auto;max-width:300px;font-size:16px;line-height:1.7;text-align:center;background:rgba(255,255,255,.07);border-radius:10px;padding:6px',null,box);
    clues.forEach(function(c){el('div','',L[c[0]]+' נמוך מ-'+L[c[1]],cl);});
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:8px;justify-content:center;align-items:flex-end;margin:10px 0;direction:ltr',null,box);
    for(i=0;i<5;i++)(function(q){var b=el('button',BTN+'width:52px;height:96px;font-size:24px;border-radius:26px 26px 6px 6px',null,row);btns[q]=b;
      b.onclick=function(){if(g.dead)return;if(sel<0){sel=q;snd(300+q*60,0,.06,'triangle');}else{if(sel!==q){t=ord[sel];ord[sel]=ord[q];ord[q]=t;moves++;snd(420+q*50,0,.08,'sine');}sel=-1;}draw();};})(i);
    function draw(){for(var q=0;q<5;q++){btns[q].textContent=L[ord[q]];btns[q].style.background=q===sel?'rgba(255,224,120,.6)':'rgba(255,255,255,.12)';}
      if(sorted()&&!g.dead){C.sfx('ok');info.textContent='העוגב מכוון!';g.later(function(){g.win('צינורות העוגב סודרו.');},450);}else info.textContent='החלפות: '+moves;}
    draw();
    g.solve=function(){ord=[];for(var q=0;q<5;q++)ord.push(byR[q]);sel=-1;draw();};
  });
  /* חדר הילדים: ערימות הדובונים (נים מול הדוב) */
  variant('f2_nurs','bears',function(box,g){
    head(box,'🧸 ערימות הדובונים','שלוש ערימות דובונים. בכל תור לוקחים דובון אחד או יותר מערימה אחת בלבד (לחיצה על דובון מורידה אותו ואת כל אלה שמימינו בשורה). מי שלוקח את האחרון מנצח. הדוב הגדול משחק נגדכם.');
    var h,x,rows=[],info,over=false;
    function xr(a){return a[0]^a[1]^a[2];}
    do{h=[ri(1,6),ri(1,6),ri(1,6)];}while(xr(h)===0);
    var h0=h.slice();
    info=el('div','text-align:center;font-size:15px;min-height:40px;color:#bfe3ff;margin:4px 0','',box);
    var wrap=el('div','display:flex;flex-direction:column;gap:6px;align-items:center;margin:8px 0;direction:ltr',null,box);
    function empty(){return h[0]+h[1]+h[2]===0;}
    function bear(){var m=null,q;x=xr(h);if(x!==0){for(q=0;q<3;q++)if((h[q]^x)<h[q]){m=[q,h[q]-(h[q]^x)];break;}}
      if(!m){var b=0;for(q=1;q<3;q++)if(h[q]>h[b])b=q;m=[b,1];}h[m[0]]-=m[1];return m;}
    function mv(r,k){if(g.dead||over)return;h[r]-=k;snd(500,0,.06,'triangle');
      if(empty()){over=true;draw();C.sfx('ok');info.textContent='לקחתם את האחרון. ניצחתם!';g.later(function(){g.win('הדוב הגדול הובס.');},450);return;}
      var m=bear();var say='הדוב לקח '+m[1]+' מערימה '+(m[0]+1)+'.';
      if(empty()){over=true;draw();C.sfx('bad');info.textContent=say+' הוא לקח את האחרון. מנסים שוב.';g.later(function(){if(g.dead)return;h=h0.slice();over=false;draw();},1500);return;}
      draw();info.textContent=say;}
    function draw(){wrap.textContent='';for(var r=0;r<3;r++)(function(r){var row=el('div','display:flex;gap:4px;min-height:48px',null,wrap);
      for(var k=0;k<h[r];k++)(function(k){var b=el('button',BTN+'width:44px;min-width:44px;height:48px;font-size:24px','🧸',row);b.onclick=function(){mv(r,h[r]-k);};})(k);
      if(!h[r])el('div','opacity:.4;align-self:center;padding:0 8px','ריקה',row);})(r);
      if(!over&&info.textContent==='')info.textContent='התור שלכם.';}
    draw();
    g.solve=function(){var q,n=0;while(!over&&!g.dead&&n++<60){x=xr(h);var r=0,k=1;if(x!==0){for(q=0;q<3;q++)if((h[q]^x)<h[q]){r=q;k=h[q]-(h[q]^x);break;}}else{for(q=0;q<3;q++)if(h[q]>0){r=q;k=1;break;}}mv(r,k);}};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),brass=sm(0xc9a24a,.3,.8),dkw=sm(0x3a2412,.6);
  /* חדר המשחקים: רובוט פח מתהלך */
  try{var rb=gp(8.0,.77,-32.1,0),rbw=new T.Group(),rbh,rba,rbl,rbr,rsp=0,rbm=sm(0xd0d6dc,.5,.3),rbr2=sm(0xc83a2a,.5,.3);
    rb.add(rbw);
    ad(rbw,gB,rbm,.12,.16,.08,0,.2,0);ad(rbw,gB,rbr2,.07,.06,.01,0,.21,.045);
    rbh=ad(rbw,gB,rbm,.09,.08,.08,0,.34,0);ad(rbw,gS,sm(0xffe070,.3,0,0x886600),.012,.012,.012,-.022,.35,.042);ad(rbw,gS,sm(0xffe070,.3,0,0x886600),.012,.012,.012,.022,.35,.042);
    ad(rbw,gC,brass,.004,.04,.004,0,.41,0);ad(rbw,gS,rbr2,.012,.012,.012,0,.45,0);
    rba=ad(rbw,gB,rbr2,.025,.1,.025,-.085,.2,0);rbl=ad(rbw,gB,rbm,.035,.12,.04,-.035,.06,0);rbr=ad(rbw,gB,rbm,.035,.12,.04,.035,.06,0);
    ad(rbw,gB,brass,.014,.014,.008,.0,.26,-.045);
    anims.push(function(t){if(!near(8.0,-32.1,6))return;var sp=.5+rsp*2;rsp=Math.max(0,rsp-.012);var a=t*sp;rbw.position.set(Math.cos(a)*.22,Math.abs(Math.sin(a*6))*.012,Math.sin(a)*.22);rbw.rotation.y=-a-PI/2;rbl.rotation.x=Math.sin(a*6)*.5;rbr.rotation.x=-Math.sin(a*6)*.5;rbh.rotation.y=Math.sin(t*2)*.5;rba.rotation.x=Math.sin(a*6)*.6;});
    item('f108_robot',8.0,1.0,-32.1,.4,['רובוט פח 🤖 עם מפתח בגב. הוא הולך בעיגול ומאמין שהוא בדרך ליעד.','הוא נעצר לרגע, חושב, ומתחיל מחדש. כל כך אנושי.','קליק קליק קליק: המפתח מסתובב והרובוט מזדרז.'],function(){rsp=1;snd(700,500,.05,'square');setTimeout(function(){snd(700,500,.05,'square');},140);});
    F('robot','f2_games');}catch(e){}
  /* גלריית האבות: צב ענק על השטיח */
  try{var tg=gp(-1.7,0,-26.0,.5),thd,tfl=[],tgb=0,tsh=sm(0x5a6a2a,.7),tsk=sm(0x8a9a4a,.8),tsp=sm(0x3a4a1a,.7);
    var tbd=ad(tg,gS,tsh,.28,.13,.2,0,.17,0);
    for(var tq=0;tq<5;tq++)ad(tg,gS,tsp,.07,.02,.07,(tq-2)*.1,.29-Math.abs(tq-2)*.022,0);
    ad(tg,gS,tsp,.07,.02,.06,0,.29,.1);ad(tg,gS,tsp,.07,.02,.06,0,.29,-.1);
    ad(tg,gC,tsk,.26,.03,.18,0,.05,0);
    thd=new T.Group();tg.add(thd);thd.position.set(.26,.12,0);ad(thd,gS,tsk,.06,.045,.045,.04,0,0);ad(thd,gS,sm(0x111111,.4),.007,.007,.007,.085,.015,.025);ad(thd,gS,sm(0x111111,.4),.007,.007,.007,.085,.015,-.025);
    [[.17,.12],[.17,-.12],[-.17,.12],[-.17,-.12]].forEach(function(p){tfl.push(ad(tg,gS,tsk,.05,.04,.04,p[0],.04,p[1]));});
    anims.push(function(t){if(!near(-1.7,-26,6))return;tgb=Math.max(0,tgb-.008);thd.position.x=.26+Math.max(0,Math.sin(t*.5))*.05*(1-tgb)-tgb*.05;thd.rotation.z=Math.sin(t*.9)*.08;tbd.position.y=.17+Math.sin(t*1.6)*.004;});
    item('f108_tortoise',-1.7,.2,-26.0,.45,['צב ענק 🐢 על השטיח. הוא עובר בגלריה מאז ימי האבות הראשונים, ועוד לא הגיע לסוף.','הוא מציץ מהשריון, בודק, ומחליט שלא כדאי למהר.','הצב הסתתר. עוד רגע הוא יחזור, אין לו שום לחץ.'],function(){tgb=1;snd(180,150,.2,'sine');});
    F('tortoise','f2_hall');}catch(e){}
  /* חדר המוזיקה: גיטרה על מעמד עם מיתרים רוטטים */
  try{var gt=gp(3.65,0,-29.8,PI/2),gstr=[],gv=0,gm=sm(0xb87a3a,.4);
    ad(gt,gC,dkw,.012,.4,.012,0,.2,-.18).rotation.z=.1;ad(gt,gB,dkw,.04,.02,.4,0,.03,0);ad(gt,gB,dkw,.03,.02,.04,0,.6,-.0);
    ad(gt,gB,gm,.3,.36,.06,0,.58,0);ad(gt,gS,gm,.18,.2,.03,0,.66,0).scale.z=.35;
    ad(gt,gC,sm(0x14100c,.5),.06,.01,.06,0,.58,.04).rotation.x=PI/2;
    ad(gt,gB,sm(0x2a1a0e,.5),.05,.48,.025,0,1.0,0);ad(gt,gB,dkw,.07,.1,.03,0,1.27,0);
    for(var gi=0;gi<4;gi++)gstr.push(ad(gt,gB,sm(0xe8e8e0,.3,.6),.003,.9,.003,-.018+gi*.012,.88,.04));
    anims.push(function(t){if(!near(3.65,-29.8,6))return;gv=Math.max(0,gv-.02);for(var k=0;k<4;k++)gstr[k].position.z=.04+Math.sin(t*90+k)*.006*gv;});
    item('f108_guitar',3.75,.8,-29.8,.4,['גיטרה אקוסטית 🎸 נשענת על הקיר. המיתרים עדיין זוכרים את השיר האחרון.','שלוש אקורדים ושיר חנוכה: כל מה שצריך לערב טוב.','פלינק! אחד המיתרים ביקש רשות דיבור.'],function(){gv=1;[196,247,294,392].forEach(function(q,i){setTimeout(function(){snd(q,0,.5,'triangle');},i*70);});});
    F('guitar','f2_music');}catch(e){}
  /* חדר השינה הראשי: מנורת לבה */
  try{var lv=gp(-6.5,0,-16.85,0),blobs=[],lgl=0;
    ad(lv,gC,sm(0x2a2a2e,.4,.6),.09,.14,.09,0,.07,0);ad(lv,gC,sm(0x2a2a2e,.4,.6),.05,.06,.05,0,.17,0);
    var lmm=sm(0xff3a7a,.15,0,0x8a1038),lamp=ad(lv,gC,lmm,.05,.3,.05,0,.34,0);ad(lv,gK,lmm,.05,.12,.05,0,.55,0);
    for(var li=0;li<3;li++)blobs.push(ad(lv,gS,sm(li%2?0xffb04a:0xffd0e0,.2,0,0xaa5522),.03,.03,.03,0,.3,0));
    ad(lv,gC,sm(0x2a2a2e,.4,.6),.014,.03,.014,0,.62,0);
    var lem=lamp.material;
    anims.push(function(t){if(!near(-6.5,-16.85,6))return;lgl=Math.max(0,lgl-.01);for(var k=0;k<3;k++){var p=Math.sin(t*(.35+k*.13)+k*2)*.5+.5;blobs[k].position.set(Math.sin(t*.4+k)*.012,.22+p*(.26+lgl*.04),Math.cos(t*.5+k)*.012);var s=.02+Math.sin(t*.6+k*1.7)*.008+.012;blobs[k].scale.set(s,s*1.2,s);}});
    item('f108_lava',-6.5,.7,-16.85,.4,['מנורת לבה 🌋 ורודה. בועות שעולות ויורדות לאט: הדבר הכי רגוע בטירה.','כל בועה נוסעת מסע של שתי דקות. אין בלגן, יש רק זרימה.','האור הוורוד מתחזק לרגע. הטירה נושמת.'],function(){lgl=1;snd(260,330,.2,'sine');});
    F('lava','f2_master');}catch(e){}
  /* חדר הילדים: צרור בלוני הליום קשורים */
  try{var bl=gp(10.9,0,-17.1,0),bgs=[],bsw=0,bcol=[0xe03a3a,0x3a7ae0,0xf0c030,0x40b060];
    ad(bl,gC,sm(0x555555,.5,.6),.05,.04,.05,0,.02,0);
    for(var bi2=0;bi2<4;bi2++)(function(q){var gg=new T.Group();bl.add(gg);gg.position.set(0,.04,0);var a=q*1.57,hh=1.2+q*.08;
      ad(gg,gC,sm(0xdddddd,.5),.002,hh,.002,Math.sin(a)*.05,hh/2,Math.cos(a)*.05).rotation.z=0;
      ad(gg,gS,sm(bcol[q],.15,.1),.11,.14,.11,Math.sin(a)*.1,hh+.12,Math.cos(a)*.1);bgs.push(gg);})(bi2);
    anims.push(function(t){if(!near(10.9,-17.1,6))return;bsw=Math.max(0,bsw-.01);for(var k=0;k<4;k++){bgs[k].rotation.z=Math.sin(t*.9+k*1.3)*(.04+bsw*.12);bgs[k].rotation.x=Math.cos(t*.7+k)*(.04+bsw*.1);}});
    item('f108_balloons',10.9,1.3,-17.1,.5,['בלוני הליום 🎈 קשורים למשקולת. הם מושכים למעלה בכל כוחם, ואין להם שום סיכוי.','אדום, כחול, צהוב, ירוק: יום הולדת בלי מי שיולדת.','הם מתנדנדים בעדינות. כל לחיצה מחזירה להם תקווה לברוח.'],function(){bsw=1;snd(900,1200,.06,'sine');});
    F('balloons','f2_nurs');}catch(e){}
});
