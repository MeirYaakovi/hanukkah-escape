addWing('r15_attic',function(C){
  /* ריצה 15: עליית הגג. שני משחקי חדר חדשים (מחבוא המקבים, המחסן; 50/50 עם הקיים; CASTLE.r15force=true כופה) וחמישה חפצים. */
  try{
  var T=C.THREE,FY=7.2,PI=Math.PI;
  C.feat=C.feat||[];C.feats=C.feats||[];C.roomGames=C.roomGames||{};
  function F(k,room){C.feat['attic_r15_'+k]=room;C.feats.push('r15:attic-'+k);}
  var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
  var HITS=[],ANI=[];
  function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
  var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
  function B(c){var k='b'+c;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:c}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
  var AC=null;
  function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.05,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
  var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
  C.winAnim.push(function(t){
    if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
    if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
    if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
  });
  function now(){return performance.now();}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('chat');if(fn)fn();};hit(key,x,y,z,r);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR15&&!C.r15force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR15=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR15?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* מחבוא המקבים: "כבו את החשכה" - 3x3 נרות, לחיצה מחליפה את הנר ושכניו. מדליקים את כולם */
  variant('attic_secret','lamps',function(box,g){
    head(box,'🕯️ נרות המחבוא','תשעה נרות. לחיצה על נר הופכת אותו ואת שכניו (מעלה, מטה, ימין, שמאל): דולק לכבוי וההפך. הדליקו את כולם.');
    var st=[],start,sub=[],moves=0,info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,78px);gap:8px;justify-content:center;direction:ltr',null,box),bs=[],i;
    function flip(k){var r=Math.floor(k/3),c=k%3;st[k]=!st[k];if(r>0)st[k-3]=!st[k-3];if(r<2)st[k+3]=!st[k+3];if(c>0)st[k-1]=!st[k-1];if(c<2)st[k+1]=!st[k+1];}
    function paint(){bs.forEach(function(b,k){b.textContent=st[k]?'🕯️':'▫️';b.style.background=st[k]?'rgba(255,200,80,.45)':'rgba(255,255,255,.08)';});info.textContent='מהלכים: '+moves;}
    function all(){return st.every(function(x){return x;});}
    do{st=[1,1,1,1,1,1,1,1,1].map(Boolean);sub=[];for(i=0;i<9;i++)if(Math.random()<.5){sub.push(i);flip(i);}}while(sub.length<3||all());
    start=st.slice();
    function tap(k){if(g.dead)return;flip(k);moves++;C.sfx('pick');paint();if(all())g.later(function(){g.win('כל תשעת הנרות דולקים ב-'+moves+' מהלכים.');},300);}
    for(i=0;i<9;i++){(function(k){var b=el('button',BTN+'height:78px;font-size:34px','',grid);b.onclick=function(){tap(k);};bs.push(b);})(i);}
    paint();
    g.solve=function(){st=start.slice();moves=0;sub.forEach(function(k){bs[k].click();});};
  });
  /* המחסן: "ארגזים מחליקים" - 8 ארגזים ומקום ריק, מסדרים 1 עד 8 */
  variant('attic_store','crates',function(box,g){
    head(box,'📦 ארגזים מחליקים','החליקו ארגזים אל המקום הריק כדי לסדר אותם לפי המספרים, משמאל לימין ומלמעלה למטה. המקום הריק בסוף בפינה הימנית התחתונה.');
    var t=[1,2,3,4,5,6,7,8,0],hs=[8],bl=8,moves=0,start,i,n=0,prev=-1;
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,78px);gap:8px;justify-content:center;direction:ltr',null,box),bs=[];
    function nb(p){var r=Math.floor(p/3),c=p%3,a=[];if(r>0)a.push(p-3);if(r<2)a.push(p+3);if(c>0)a.push(p-1);if(c<2)a.push(p+1);return a;}
    function sw(p){t[bl]=t[p];t[p]=0;bl=p;}
    function done(){for(var k=0;k<8;k++)if(t[k]!==k+1)return false;return true;}
    do{t=[1,2,3,4,5,6,7,8,0];bl=8;hs=[8];prev=-1;for(n=0;n<60;n++){var o=nb(bl).filter(function(p){return p!==prev;});var p=o[Math.floor(Math.random()*o.length)];prev=bl;sw(p);hs.push(p);}}while(done());
    start=t.slice();
    function paint(){bs.forEach(function(b,k){b.textContent=t[k]?'📦 '+t[k]:'';b.style.background=t[k]?'rgba(180,130,70,.55)':'rgba(0,0,0,.25)';b.style.fontSize='22px';});info.textContent='מהלכים: '+moves;}
    function tap(p){if(g.dead||nb(bl).indexOf(p)<0)return;sw(p);moves++;C.sfx('pick');paint();if(done())g.later(function(){g.win('הארגזים מסודרים ב-'+moves+' מהלכים.');},300);}
    for(i=0;i<9;i++){(function(k){var b=el('button',BTN+'height:78px','',grid);b.onclick=function(){tap(k);};bs.push(b);})(i);}
    paint();
    g.solve=function(){t=start.slice();bl=hs[hs.length-1];for(var k=hs.length-2;k>=0;k--)tap(hs[k]);};
  });

  /* ===== חפצים ===== */
  /* אולם הכניסה: מנורת נפט תלויה מתנדנדת עם להבה */
  (function(){var g=grp(1.9,0,-38.9,0),sw=new T.Group(),fl,k0=0;
    ad(g,gC,M(0x3a3a3e,.5,.5),.05,.04,.05,0,3.0,0);ad(g,gB,M(0x3a3a3e,.5,.5),.01,.01,.01,0,2.95,0);
    sw.position.set(0,2.95,0);g.add(sw);ad(sw,gC,B(0x2a2a2e),.006,.4,.006,0,-.2,0);
    ad(sw,gC,M(0x6a5a30,.4,.7),.1,.03,.1,0,-.42,0);ad(sw,gC,new T.MeshStandardMaterial({color:0xddeeff,transparent:true,opacity:.35,roughness:.1}),.08,.12,.08,0,-.5,0);
    ad(sw,gC,M(0x6a5a30,.4,.7),.1,.03,.1,0,-.62,0);fl=ad(sw,gS,B(0xffc040),.03,.05,.03,0,-.52,0);
    item('a15_lantern',1.9,2.3,-38.9,.7,['מנורת נפט ישנה תלויה מהקורה 🏮. מתנדנדת קצת, גם כשאין רוח.','הלהבה רועדת. מי שהדליק אותה כבר לא כאן, אבל היא עדיין דולקת.','על המנורה חרוט "לא לדלוק ליד הקש".'],function(){k0=now()+2600;tone(400,.2,'triangle',.04);tone(330,.25,'triangle',.03,.14);});
    ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);sw.rotation.z=Math.sin(t*1.2)*.04+Math.sin(t*4)*q*.3;fl.scale.set(.03+Math.sin(t*13)*.004,.05+Math.sin(t*9)*.008,.03);});
    F('lantern','attic_hall');})();

  /* אולם החנוכה: קופסת נגינה עם רקדנית מסתובבת */
  (function(){var g=grp(-2.15,0,-44.7,PI/2),dn=new T.Group(),sp=0;
    ad(g,gB,M(0x4a2c14,.8),.5,.7,.5,0,.35,0);ad(g,gB,M(0x6a3a1c,.7),.38,.2,.3,0,.8,0);ad(g,gB,M(0xe8c030,.3,.6),.4,.02,.32,0,.91,0);
    dn.position.set(0,.93,0);g.add(dn);ad(dn,gC,M(0xe8e0f0,.7),.04,.03,.04,0,.03,0);ad(dn,gK,M(0xf0a0c0,.8),.07,.1,.07,0,.1,0);ad(dn,gS,M(0xe8c0a0,.7),.025,.025,.025,0,.19,0);
    ad(dn,gB,M(0xf0a0c0,.8),.14,.01,.02,0,.13,0);
    var nt=0;
    item('a15_musicbox',-2.15,.9,-44.7,.6,['קופסת נגינה עם רקדנית 🩰. היא מסתובבת ומנגנת מנגינה שאף אחד לא מכיר.','המפתח הסתובב והרקדנית רוקדת. המנגינה עצובה ויפה.','הקפיץ נגמר. עוד סיבוב קטן ותמשיך.'],function(){sp=now()+4000;[523,659,784,659,523,784,1046].forEach(function(f,i){tone(f,.25,'sine',.04,i*.3);});});
    ANI.push(function(t){var q=Math.max(0,(sp-now())/4000);dn.rotation.y=t*(.5+q*5);});
    F('musicbox','attic_main');})();

  /* לול היונים: ינשוף על מוט שמסובב ראש */
  (function(){var g=grp(2.1,0,-47.4,PI),hd=new T.Group(),k0=0,lE,rE;
    ad(g,gC,M(0x5a3a1c,.9),.03,.55,.03,0,.28,0);ad(g,gC,M(0x5a3a1c,.9),.14,.02,.14,0,.02,0);ad(g,gB,M(0x5a3a1c,.9),.4,.03,.03,0,.7,0);
    ad(g,gS,M(0x8a6a48,.9),.12,.17,.1,0,.9,0);ad(g,gB,M(0xb89868,.9),.08,.12,.02,0,.88,.09);
    hd.position.set(0,1.1,0);g.add(hd);ad(hd,gS,M(0x8a6a48,.9),.1,.09,.09,0,0,0);ad(hd,gK,M(0xe0a030,.6),.015,.04,.015,0,-.01,.1).rotation.x=PI/2;
    ad(hd,gK,M(0x8a6a48,.9),.03,.06,.03,-.06,.09,0);ad(hd,gK,M(0x8a6a48,.9),.03,.06,.03,.06,.09,0);
    lE=ad(hd,gS,B(0xffe060),.03,.03,.015,-.04,.02,.085);rE=ad(hd,gS,B(0xffe060),.03,.03,.015,.04,.02,.085);ad(hd,gS,B(0x111111),.012,.012,.01,-.04,.02,.098);ad(hd,gS,B(0x111111),.012,.012,.01,.04,.02,.098);
    item('a15_owl',2.1,.9,-47.4,.6,['ינשוף קטן על מוט 🦉. הוא מסובב את הראש ומסתכל עליכם בחשד.','הינשוף מצמץ. אתם בטוחים שהוא לא מקשיב?','הוא מסתכל אחורה בלי להזיז את הגוף. מקצוען.'],function(){k0=now()+2200;tone(380,.3,'sine',.05);tone(330,.4,'sine',.05,.35);});
    ANI.push(function(t){var q=Math.max(0,(k0-now())/2200);hd.rotation.y=Math.sin(t*.5)*.7+(q>0?Math.sin((1-q)*PI)*2.4:0);var b=(t%4)<.15?.1:1;lE.scale.y=rE.scale.y=.03*b+.002;});
    F('owl','attic_loft');})();

  /* הגניזה: מגילה על כן שנפתחת ונסגרת */
  (function(){var g=grp(4.2,0,-41.1,-PI/2),sc,k0=0;
    ad(g,gB,M(0x4a2c14,.8),.04,.9,.04,-.2,.45,0);ad(g,gB,M(0x4a2c14,.8),.04,.9,.04,.2,.45,0);ad(g,gB,M(0x5a3a1c,.8),.6,.05,.4,0,.95,0).rotation.x=-.25;
    sc=new T.Group();sc.position.set(0,1.0,.03);sc.rotation.x=-.25;g.add(sc);
    var pm=M(0xf0e4c0,.9);
    var sheet=ad(sc,gB,pm,.4,.004,.24,0,.003,0);sheet.userData.base=.24;
    [-.21,.21].forEach(function(x){ad(sc,gC,M(0x6a4a2a,.7),.015,.13,.015,x,.012,0).rotation.x=PI/2;});
    for(var q=0;q<5;q++)ad(sc,gB,B(0x4a3a2a),.3-q*.03,.003,.006,0,.007,-.08+q*.04);
    item('a15_scroll',4.2,1.0,-41.3,.7,['מגילה על כן 📜. היא נפתחת ונסגרת לבד, כאילו מישהו קורא בה מרחוק.','כתב עתיק, שורות שורות. אי אפשר לקרוא, אבל מרגיש חשוב.','מגילה פרושה על הכן. האותיות מתקלפות בעדינות.'],function(){k0=now()+2400;tone(300,.12,'triangle',.04);tone(450,.15,'triangle',.04,.1);});
    ANI.push(function(t){var q=Math.max(0,(k0-now())/2400),o=.55+Math.sin(t*.8)*.2+(q>0?Math.sin((1-q)*PI*2)*.25:0);sheet.scale.z=o;sc.rotation.x=-.25;});
    F('scroll','attic_genizah');})();

  /* המצפה: מקרן כוכבים מסתובב */
  (function(){var g=grp(11.0,0,-45.2,0),bl=new T.Group(),sp=0,pts=[],i;
    ad(g,gC,M(0x2a2a3a,.5,.5),.05,.5,.05,0,.25,0);ad(g,gC,M(0x2a2a3a,.5,.5),.2,.03,.2,0,.02,0);
    bl.position.set(0,.65,0);g.add(bl);ad(bl,gS,M(0x1a2a5a,.4,.3),.2,.2,.2,0,0,0);
    for(i=0;i<16;i++){var a=i*2.399,y=Math.cos(i*.9)*.7,rr=Math.sqrt(1-y*y);var p=ad(bl,gS,B(i%3?0xfff0b0:0xa0d0ff),.012,.012,.012,Math.cos(a)*rr*.2,y*.2,Math.sin(a)*rr*.2);pts.push(p);}
    ad(g,gB,M(0x4a3a2a,.8),.4,.04,.4,0,.01,0);
    item('a15_starball',11.0,.7,-45.2,.6,['מקרן כוכבים מסתובב ✨. עשרות נקודות אור קטנות מתחת לקורות.','הכדור מסתובב ואתם מרגישים קטנים. כמו שצריך במצפה.','אחד הכוכבים בכדור מהבהב. כנראה נגמרה לו הסוללה.'],function(){sp=now()+3000;tone(880,.3,'sine',.04);tone(1320,.4,'sine',.03,.2);});
    ANI.push(function(t){var q=Math.max(0,(sp-now())/3000);bl.rotation.y=t*(.3+q*3);bl.rotation.x=.3;});
    F('starball','attic_obs');})();
  }catch(e){console.error('r15_attic',e);}
});
