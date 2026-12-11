addWing('r55_floor2',function(C){
  /* ריצה 54: קומה שנייה. שני משחקים וארבעה חפצים (מטריושקה מתנדנדת בגלריה, סביבון מסתובב בספרייה, נחש עץ, מספריים). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r55_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r55_'+k]=room;C.feats=C.feats||[];C.feats.push('r55:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r55=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r55force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR55=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r55games=C.r55games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* האמבט: מי משקר. שלושה חברים, אחד משקר, מוצאים אותו מתוך האמירות */
  try{variant('f2_bath','liar3',function(box,g){
    head(box,'🛁 מי משקר באמבט?','שלושה חברים באמבט. אחד מהם תמיד משקר, והשניים האחרים תמיד דוברי אמת. קראו מה כל אחד אומר, והקישו על השקרן. שני סבבים.');
    var nm=['🦆 ברווזון','🐸 צפרדע','🐧 פינגווין'],round=0,ans=0,st=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var rh=el('div','font-size:16px;line-height:1.8;color:#ffe9b0;margin-bottom:8px;text-align:right',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0',null,box),bs=[];
    nm.forEach(function(n,i){var b=el('button',BTN+'width:104px;height:64px;font-size:15px',n,row);bs.push(b);b.onclick=function(){if(g.dead)return;tap(i);};});
    function ok(s,L){/* s: רשימת [מי,על מי,סוג]; L: השקרן */
      return s.every(function(x){var claim=x[2]?(x[1]===L):(x[1]!==L);var truth=(x[0]!==L);return claim===truth;});}
    function gen(){for(var k=0;k<400;k++){var s=[];for(var i=0;i<3;i++){var j=(i+1+Math.floor(Math.random()*2))%3;s.push([i,j,Math.random()<.5?1:0]);}
      var c=0,a=0;for(var L=0;L<3;L++)if(ok(s,L)){c++;a=L;}
      if(c===1){st=s;ans=a;return;}}
      st=[[0,1,1],[1,2,1],[2,2===2?0:0,0]];ans=1;}
    function show(){gen();rh.textContent='';info.textContent='סבב '+(round+1)+' מתוך 2';
      st.forEach(function(x){el('div','',nm[x[0]]+' אומר: "'+nm[x[1]].split(' ')[1]+(x[2]?' משקר':' דובר אמת')+'"',rh);});}
    function tap(i){if(i!==ans){C.sfx('bad');C.toast('זה סותר את האמירות. נסו שוב.');return;}
      C.sfx('pick');snd(400+round*120,0,.1);round++;
      if(round>=2){C.sfx('ok');g.fin(function(){g.win('השקרן נחשף. הארגז נפתח.');},300);}else show();}
    show();
    g.solve=function(){g.fast=true;for(var n=0;n<4&&!g.won;n++)tap(ans);};
  });}catch(e){ERR('liar3',e);}
  /* חדר הילדים: ציור בלי להרים את העט */
  try{variant('f2_nurs','onestroke',function(box,g){
    head(box,'✏️ בית בלי להרים עט','עברו על כל הקווים של הבית בדיוק פעם אחת, בלי להרים את העט. הקישו על נקודה להתחלה ואחר כך על נקודות סמוכות.');
    var W=240,Hh=190,mir=Math.random()<.5;
    var P=[[34,165],[206,165],[206,85],[34,85],[120,22]];
    if(mir)P=P.map(function(p){return [W-p[0],p[1]];});
    var E=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3],[3,4],[4,2]],used=E.map(function(){return 0;}),cur=-1,cnt=0;
    var wrap=el('div','position:relative;width:'+W+'px;height:'+Hh+'px;margin:6px auto;direction:ltr',null,box);
    var NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.setAttribute('width',W);sv.setAttribute('height',Hh);sv.style.cssText='position:absolute;left:0;top:0';wrap.appendChild(sv);
    var ln=E.map(function(e){var l=document.createElementNS(NS,'line');l.setAttribute('x1',P[e[0]][0]);l.setAttribute('y1',P[e[0]][1]);l.setAttribute('x2',P[e[1]][0]);l.setAttribute('y2',P[e[1]][1]);l.setAttribute('stroke','rgba(255,255,255,.3)');l.setAttribute('stroke-width',5);l.setAttribute('stroke-linecap','round');sv.appendChild(l);return l;});
    var nb=P.map(function(p,i){var b=el('button',BTN+'position:absolute;width:48px;height:48px;border-radius:24px;left:'+(p[0]-24)+'px;top:'+(p[1]-24)+'px;font-size:16px',String(i+1),wrap);b.onclick=function(){if(g.dead)return;tap(i);};return b;});
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    var rs=el('button',BTN+'display:block;margin:6px auto;width:160px','↺ התחלה מחדש',box);
    function paint(){ln.forEach(function(l,i){l.setAttribute('stroke',used[i]?'#ffd45a':'rgba(255,255,255,.3)');});
      nb.forEach(function(b,i){b.style.background=i===cur?'rgba(255,212,90,.55)':'rgba(255,255,255,.1)';});info.textContent='קווים שנסרטטו: '+cnt+' מתוך '+E.length;}
    function reset(){used=E.map(function(){return 0;});cur=-1;cnt=0;paint();}
    function tap(i){if(cur<0){cur=i;snd(330,0,.06);paint();return;}
      var k=-1;E.forEach(function(e,n){if(!used[n]&&((e[0]===cur&&e[1]===i)||(e[1]===cur&&e[0]===i)))k=n;});
      if(k<0){C.sfx('bad');C.toast('אין קו פנוי לשם.');return;}
      used[k]=1;cnt++;cur=i;snd(300+cnt*50,0,.07);paint();
      if(cnt===E.length){C.sfx('ok');g.fin(function(){g.win('הבית צויר בקו אחד. הארגז נפתח.');},300);}}
    rs.onclick=function(){if(g.dead)return;reset();};
    g.solve=function(){g.fast=true;reset();
      var path=null;
      function dfs(c,u,p){if(path)return;if(p.length===E.length+1){path=p.slice();return;}
        for(var n=0;n<E.length;n++){if(u[n])continue;var e=E[n],o=e[0]===c?e[1]:(e[1]===c?e[0]:-1);if(o<0)continue;u[n]=1;p.push(o);dfs(o,u,p);p.pop();u[n]=0;}}
      for(var s=0;s<5&&!path;s++)dfs(s,E.map(function(){return 0;}),[s]);
      path.forEach(tap);};
    paint();
  });}catch(e){ERR('onestroke',e);}

  /* ===== חפצים ===== */
  /* גלריית האבות: שלוש בובות מטריושקה על שולחנון מתנדנדות כמו בובות קיקיון */
  try{var o1=gp(-2.4,0,-29.5,PI/2),md=[],mw=0;
    var wd=sm(0x5a3a1a,.7),rs2=sm(0xc2281c,.5),sk=sm(0xf2d2a8,.6),gd=sm(0xf2c41d,.4,.3);
    ad(o1,gC,wd,.22,.7,.22,0,.35,0);ad(o1,gB,wd,.34,.05,.24,0,.72,0);
    [[-.11,.1],[0,.082],[.1,.064]].forEach(function(d,i){var g=new T.Group();g.position.set(d[0],.75,0);o1.add(g);md.push(g);
      var r=d[1];ad(g,gS,rs2,r,r*1.35,r,0,r*1.2,0);ad(g,gS,sk,r*.62,r*.62,r*.62,0,r*2.55,0);ad(g,gS,rs2,r*.7,r*.4,r*.7,0,r*2.85,0);ad(g,gS,gd,r*.5,r*.5,.012,0,r*1.35,r*.9);ad(g,gS,sm(0x222222,.5),.01,.01,.008,-r*.2,r*2.6,r*.58);ad(g,gS,sm(0x222222,.5),.01,.01,.008,r*.2,r*2.6,r*.58);});
    anims.push(function(t){mw=Math.max(0,mw-.01);for(var i=0;i<3;i++){md[i].rotation.z=Math.sin(t*(1.1+i*.3)+i*2)*(.04+.22*mw);}});
    item('f55_matryoshka',-2.4,.9,-29.5,.5,['שלוש בובות מטריושקה 🪆 על שולחנון. הן מתנדנדות כמו קיקיון.','הן התנדנדו חזק ולא נפלו. בובה בתוך בובה בתוך בובה.','בפנים יש עוד בובה. בפנים שלה, עוד אחת. וכך הלאה.'],function(){mw=3;snd(500,650,.08,'triangle');});
    F('matryoshka','f2_hall');}catch(e){ERR('matryoshka',e);}
  /* הספרייה: סביבון עץ מסתובב על שרפרף ופוסע במעגל קטן */
  try{var o2=gp(11.1,0,-25.6,0),pg2=new T.Group(),tl=new T.Group(),tp=new T.Group(),sp=0;
    var gK=new T.CylinderGeometry(1,0,1,10);
    var tw=sm(0xb8864a,.6),tr=sm(0xc2281c,.5),tb=sm(0x2a62b8,.5);
    ad(o2,gC,tw,.2,.04,.2,0,.46,0);[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]].forEach(function(p){ad(o2,gC,tw,.025,.46,.025,p[0],.23,p[1]);});
    o2.add(pg2);pg2.position.set(0,.5,0);pg2.add(tl);tl.rotation.z=.14;tl.add(tp);
    ad(tp,gK,tb,.09,.12,.09,0,.06,0);ad(tp,gC,tr,.09,.03,.09,0,.14,0);ad(tp,gC,tw,.025,.1,.025,0,.21,0);ad(tp,gB,tr,.01,.02,.1,0,.12,0);
    anims.push(function(t){sp=Math.max(0,sp-.008);pg2.rotation.y=t*(1.5+sp*3);pg2.position.x=Math.cos(t*.9)*.03*(1+sp);tp.rotation.y=t*(18+sp*14);});
    item('f55_top',11.1,.7,-25.6,.45,['סביבון עץ 🪀 מסתובב על שרפרף. הוא מתנדנד קצת תוך כדי סיבוב.','הוא הסתובב מהר יותר! הפסים טשטשו.','סביבון טוב מסתובב עד שמישהו אחר נעצר קודם.'],function(){sp=3;snd(350,700,.1,'sine');});
    F('top','f2_lib');}catch(e){ERR('top',e);}
  /* חדר הילדים: נחש עץ מפרקי מתנדנד על הרצפה */
  try{var o3=gp(7.6,0,-19.6,.5),sn=[],sw=0;
    var cols=[0x3a8a3a,0xf2c41d,0x3a8a3a,0xf2c41d,0x3a8a3a,0xf2c41d,0x3a8a3a];
    for(var i=0;i<7;i++)sn.push(ad(o3,gS,sm(cols[i],.55),i===6?.07:.06,.05,.06,0,.05,0));
    ad(o3,gS,sm(0xffffff,.4),.012,.012,.012,0,.07,0);
    var hd=sn[6];sn.forEach(function(m,i){m.userData.i=i;});
    anims.push(function(t){sw=Math.max(0,sw-.01);var a=1+sw*1.5;for(var i=0;i<7;i++){var m=sn[i];m.position.x=-.4+i*.13;m.position.z=Math.sin(t*2.2*a+i*.9)*.1*a;}});
    item('f55_snake',7.6,.1,-19.6,.45,['נחש עץ מפרקי 🐍 מתפתל על שטיח החדר. הוא רק צעצוע.','הוא התפתל מהר יותר! ממש כמו אמיתי.','נחש טוב. הוא לא נושך, רק מדגדג.'],function(){sw=3;snd(250,300,.1,'sawtooth');});
    F('snake','f2_nurs');}catch(e){ERR('snake',e);}
  /* הסדנה: זוג מספריים תלוי על הקיר נפתח ונסגר לאט */
  try{var o4=gp(-5.6,0,-29.7,0),b1=new T.Group(),b2=new T.Group(),sc=0;
    var st=sm(0xb8bcc4,.3,.8),hl=sm(0x1f3f8a,.5);
    o4.add(b1);o4.add(b2);b1.position.set(0,1.5,0);b2.position.set(0,1.5,0);
    ad(b1,gB,st,.025,.32,.008,0,.16,0);ad(b2,gB,st,.025,.32,.008,0,.16,0);
    ad(b1,gC,hl,.05,.012,.05,-.03,-.09,0).rotation.x=PI/2;ad(b2,gC,hl,.05,.012,.05,.03,-.09,0).rotation.x=PI/2;
    ad(o4,gS,sm(0x555555,.4,.8),.014,.014,.014,0,1.5,.008);
    anims.push(function(t){sc=Math.max(0,sc-.01);var o=.12+(.5+.5*Math.sin(t*(.7+sc*3)))*.22;b1.rotation.z=o;b2.rotation.z=-o;});
    item('f55_scissors',-5.6,1.55,-29.6,.5,['מספריים גדולים ✂️ תלויים על הקיר. הם נפתחים ונסגרים לאט.','צלצול קטן של מתכת. חדים מאוד.','החייט משתמש בהם רק בבד, לא בנייר.'],function(){sc=3;snd(900,1200,.05,'square');});
    F('scissors','f2_work');}catch(e){ERR('scissors',e);}
});
