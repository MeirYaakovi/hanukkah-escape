addWing('r104_floor2',function(C){
  /* ריצה 104: קומה שנייה. משחק חדר אחד וחמישה חפצים (CASTLE.r104force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r104_'+k]=room;C.feats.push('r104:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r104=1;C.scene.add(root);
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
      if(old&&!C.r104force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR104=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r104games=C.r104games||{};C.r104games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});




  /* ===== משחק ===== */
  /* חדר המוזיקה: זוגות הצלילים (משחק זיכרון עם צלילים) */
  variant('f2_music','soundpairs',function(box,g){
    head(box,'🎼 זוגות הצלילים','שמונה קלפים הפוכים, ומאחוריהם ארבעה כלי נגינה, שניים מכל סוג. הפכו שני קלפים: אם הם זהים הם נשארים פתוחים, ואם לא הם נסגרים. מצאו את כל הזוגות.');
    var IC=['🔔','🎺','🥁','🎻'],FR=[330,440,220,550],deck=[],i,open=[],matched=0,flips=0,busy=false,btns=[];
    for(i=0;i<8;i++)deck.push(i>>1);
    for(i=7;i>0;i--){var j=ri(0,i),t=deck[i];deck[i]=deck[j];deck[j]=t;}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,68px);gap:8px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    var done=[];
    function draw(){for(var q=0;q<8;q++){var up=done[q]||open.indexOf(q)>=0;btns[q].textContent=up?IC[deck[q]]:'❓';btns[q].style.background=done[q]?'rgba(120,220,140,.45)':up?'rgba(255,224,120,.5)':'rgba(20,30,50,.7)';}
      info.textContent='הפיכות: '+flips+' · זוגות: '+matched+'/4';}
    function pick(q){if(g.dead||busy||done[q]||open.indexOf(q)>=0)return;open.push(q);flips++;snd(FR[deck[q]],0,.25,'triangle');draw();
      if(open.length===2){var a=open[0],b=open[1];
        if(deck[a]===deck[b]){done[a]=done[b]=true;matched++;open=[];C.sfx('ok');draw();
          if(matched===4){info.textContent='כל הזוגות נמצאו!';g.later(function(){g.win('זוגות הצלילים נמצאו.');},450);}}
        else{busy=true;C.sfx('bad');g.later(function(){open=[];busy=false;draw();},750);}}}
    for(i=0;i<8;i++)(function(q){btns[q]=el('button',BTN+'width:68px;height:80px;font-size:32px',null,grid);btns[q].onclick=function(){pick(q);};})(i);
    draw();
    g.solve=function(){busy=false;open=[];for(var q=0;q<8;q++){done[q]=true;}matched=4;draw();g.later(function(){g.win('זוגות הצלילים נמצאו.');},100);};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),brass=sm(0xc9a24a,.3,.8),dkw=sm(0x3a2412,.6),steam=new T.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:.35,depthWrite:false});
  function shelf(p,w){ad(p,gB,dkw,w,.04,.26,0,-.02,0);ad(p,gB,dkw,.04,.14,.04,-w/2+.05,-.1,-.08).rotation.z=0;ad(p,gB,dkw,.04,.14,.04,w/2-.05,-.1,-.08);}
  function puffs(p,n,x,y,z){var a=[];for(var i=0;i<n;i++)a.push(ad(p,gS,steam,.03,.03,.03,x,y,z));return a;}
  function runPuffs(a,t,x,y,z,h){for(var k=0;k<a.length;k++){var q=(t*.3+k/a.length)%1;a[k].position.set(x+Math.sin(t+k*2)*.02*q,y+q*h,z);var s=.025+q*.04;a[k].scale.set(s,s,s);a[k].visible=q<.95;}}
  /* מדף קיר: קרש וזוג תמיכות. הקבוצה יושבת על המדף (y=0 הוא משטח המדף) */
  function sh(p,w,d){ad(p,gB,dkw,w,.04,d,0,-.02,0);ad(p,gB,dkw,.04,.12,d*.8,-w/2+.06,-.1,0);ad(p,gB,dkw,.04,.12,d*.8,w/2-.06,-.1,0);}
  function wall(x,y,z,ry,k){var g=gp(x,y,z,ry);g.scale.set(k,k,k);return g;}
  /* חדר השינה הראשי: סמובר פליז על מדף בקיר הצפוני */
  try{var sv=wall(-6.4,1.9,-21.45,0,1),svp,svl,svb=0;
    sh(sv,.5,.2);ad(sv,gB,wood,.16,.05,.16,0,.025,0);ad(sv,gC,brass,.07,.03,.07,0,.07,0);ad(sv,gS,brass,.09,.11,.09,0,.17,0);ad(sv,gC,brass,.05,.05,.05,0,.28,0);
    svl=ad(sv,gS,brass,.03,.025,.03,0,.34,0);ad(sv,gC,brass,.009,.07,.009,.09,.17,0).rotation.z=PI/2;ad(sv,gS,sm(0x222222,.5),.018,.018,.018,.14,.17,0);
    svp=puffs(sv,4,0,.36,0);
    anims.push(function(t){if(!near(-6.4,-21.45,6))return;svb=Math.max(0,svb-.01);runPuffs(svp,t*(1+svb*2),0,.36,0,.3);svl.position.y=.34+Math.max(0,Math.sin(t*14))*.005*svb*5;});
    item('f104_samovar',-6.4,2.2,-21.4,.4,['סמובר פליז ☕ על מדף. הוא מעלה אדים, ועוד מעט יהיה תה.','על הברז חרוט: "מי שממהר לא שותה".','הכיסוי מקפץ מהקיטור. התה כבר מוכן, כך הוא טוען.'],function(){svb=1;snd(900,1200,.2,'sine');});
    F('samovar','f2_master');}catch(e){}
  /* סדנת התפירה: מכונת תפירה זעירה על מדף בקיר המערבי */
  try{var sw=wall(-11.6,1.9,-29.4,PI/2,1),swh,swn,sws=0,bk=sm(0x1b1b1f,.35,.3);
    sh(sw,.5,.22);ad(sw,gB,bk,.3,.05,.12,0,.025,0);ad(sw,gB,bk,.07,.16,.09,-.1,.12,0);ad(sw,gB,bk,.18,.04,.09,0,.22,0);
    swn=ad(sw,gB,sm(0xdddddd,.2,.8),.005,.07,.005,.07,.15,.02);
    swh=new T.Group();sw.add(swh);swh.position.set(-.16,.13,.075);ad(swh,gC,brass,.045,.012,.045,0,0,0).rotation.x=PI/2;ad(swh,gB,brass,.007,.06,.007,0,0,.012);
    ad(sw,gC,sm(0xb02a2a,.8),.022,.03,.022,-.1,.27,0);
    anims.push(function(t){if(!near(-11.6,-29.4,6))return;sws=Math.max(0,sws-.01);var r=t*(.5+sws*14);swh.rotation.z=-r;swn.position.y=.15+Math.sin(r*4)*.02*(.3+sws);});
    item('f104_sewing',-11.5,2.1,-29.4,.4,['מכונת תפירה 🧵 קטנה על מדף. הגלגל מסתובב והמחט עולה ויורדת.','פעם תפרו כאן מעילים לכל המשפחה. עכשיו רק מתאמנים.','חוט אדום נשאר בסליל. מישהו תכנן עוד תיקון אחד.'],function(){sws=1;[500,520,540,560,580,600].forEach(function(q,i){setTimeout(function(){snd(q,0,.04,'square');},i*55);});});
    F('sewing','f2_work');}catch(e){}
  /* חדר הילדים: חייל צעצוע מתופף על מדף בקיר הצפוני */
  try{var so=wall(10.0,2.0,-20.65,0,1),sl,sr,sb=0,red=sm(0xc02a2a,.6);
    sh(so,.4,.2);ad(so,gB,red,.1,.18,.07,0,.13,0);ad(so,gB,sm(0x222222,.6),.1,.025,.075,0,.05,0);ad(so,gS,sm(0xf0c8a0,.6),.035,.035,.035,0,.26,0);
    ad(so,gC,sm(0x111111,.6),.04,.08,.04,0,.33,0);ad(so,gC,brass,.045,.015,.045,0,.29,0);
    ad(so,gC,sm(0xe8e8e8,.5),.06,.05,.06,0,.12,.09);ad(so,gC,sm(0xb02a2a,.5),.065,.025,.065,0,.1,.09);
    sl=new T.Group();so.add(sl);sl.position.set(-.07,.2,0);ad(sl,gB,red,.02,.1,.02,0,-.04,.03);ad(sl,gB,sm(0xdddddd,.5),.006,.08,.006,0,-.09,.07);
    sr=new T.Group();so.add(sr);sr.position.set(.07,.2,0);ad(sr,gB,red,.02,.1,.02,0,-.04,.03);ad(sr,gB,sm(0xdddddd,.5),.006,.08,.006,0,-.09,.07);
    anims.push(function(t){if(!near(10,-20.65,6))return;sb=Math.max(0,sb-.01);var f=3+sb*8;sl.rotation.x=-.4-Math.max(0,Math.sin(t*f))*.5;sr.rotation.x=-.4-Math.max(0,Math.sin(t*f+PI))*.5;});
    item('f104_soldier',10.0,2.2,-20.6,.4,['חייל צעצוע מתופף 🥁 על מדף. הוא מתופף בהתמדה ולא מתעייף.','שמו אינו ידוע, אבל הוא מצדיע לכל מי שעובר.','תוף, תוף, תוף. הוא מתעקש שזה שיר חנוכה.'],function(){sb=1;[200,260,200,260,200,320].forEach(function(q,i){setTimeout(function(){snd(q,0,.07,'square');},i*110);});});
    F('soldier','f2_nurs');}catch(e){}
  /* חדר המוזיקה: קופסת נגינה עם רקדנית מסתובבת על מדף בקיר הדרומי */
  try{var bl=wall(8.1,2.0,-26.75,PI,1),bdn,bm=0,pk=sm(0xf4a8c4,.6),sk=sm(0xf8e0c8,.6);
    sh(bl,.4,.2);ad(bl,gB,sm(0x6a2a3a,.6),.2,.08,.14,0,.04,0);ad(bl,gB,brass,.2,.01,.14,0,.085,0);
    bdn=new T.Group();bl.add(bdn);bdn.position.set(0,.09,0);
    ad(bdn,gK,pk,.06,.06,.06,0,.04,0).rotation.x=PI;ad(bdn,gC,sk,.02,.05,.02,0,.1,0);ad(bdn,gS,sk,.02,.02,.02,0,.15,0);ad(bdn,gB,pk,.08,.008,.008,0,.11,0);
    anims.push(function(t){if(!near(8.1,-26.75,6))return;bm=Math.max(0,bm-.008);bdn.rotation.y=t*(.8+bm*6);});
    item('f104_ballerina',8.1,2.2,-26.75,.4,['קופסת נגינה 🩰 עם רקדנית קטנה על מדף. היא מסתובבת על רגל אחת ועוד לא התעייפה.','המנגינה שלה מתנגנת רק כשהיא רוצה, וזה לא קורה הרבה.','היא מסתובבת בשקט, בלי לגעת בכלום.'],function(){bm=1;[660,740,830,740,660].forEach(function(q,i){setTimeout(function(){snd(q,0,.18,'sine');},i*160);});});
    F('ballerina','f2_music');}catch(e){}
  /* המרפסת: שלט עץ עם ציפור על מזין תלוי בקיר המערבי */
  try{var fd=wall(-11.65,1.8,-31.4,PI/2,1),fb,fpk=0;
    sh(fd,.4,.2);ad(fd,gB,wood,.18,.14,.14,0,.09,0);ad(fd,gB,dkw,.22,.02,.16,0,.17,0).rotation.z=.15;ad(fd,gC,sm(0xd9a84a,.7),.05,.01,.05,0,.025,.06);
    fb=new T.Group();fd.add(fb);fb.position.set(.16,.05,0);var fbl=sm(0x8a5a2a,.7);
    ad(fb,gS,fbl,.035,.03,.025,0,0,0);ad(fb,gS,fbl,.022,.02,.02,.03,.015,0);ad(fb,gK,sm(0xe8a020,.5),.006,.016,.006,.05,.015,0).rotation.z=-PI/2;ad(fb,gK,fbl,.01,.04,.01,-.045,-.004,0).rotation.z=PI/2;
    anims.push(function(t){if(!near(-11.65,-31.4,6))return;fpk=Math.max(0,fpk-.01);var p=Math.max(0,Math.sin(t*(2.5+fpk*6)));fb.rotation.z=-p*.5;fb.position.y=.05-p*.01;});
    item('f104_feeder',-11.5,2.0,-31.4,.4,['מזין ציפורים 🐦 תלוי על מדף במרפסת. דרור חום מנקר בו כל הזמן.','היא לא מפחדת ממך. היא רק לא סומכת על הזרעים.','הציפור מנקרת, מנקרת, ושוב מנקרת. כמעט כל כך חרוצה כמו החייט.'],function(){fpk=1;snd(2400,3000,.04,'sine');setTimeout(function(){snd(2800,2200,.04,'sine');},120);});
    F('feeder','f2_balc');}catch(e){}
});
