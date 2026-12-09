addWing('r21_garden', function(C){
  /* ריצה 21: גן. שני משחקי חדר (שושני האגם, מעבדת הזרעים) וחמישה חפצים. בלי אורות ובלי צללים. */
  var T=C.THREE,PI=Math.PI,inG=false,hits=[],anims=[];
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r21:garden:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var grp=new T.Group();grp.visible=false;C.scene.add(grp);
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};var h=C.mkHit(key,x,y,z,r);h.visible=false;hits.push(h);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};mix(id,f);F('game-'+slug);}
  var fr=0;
  C.winAnim.push(function(t){if(!inG)return;fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37&&cam.position.y<3;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};

  /* ===== משחקים ===== */
  /* אגם: שושני המים (כבה-דלק 3x3, לחיצה הופכת את המשבצת ושכנותיה) */
  def('g_pond','lilies',function(box,g){
    head(box,'🪷 שושני האגם','תשע עלי שושן צפים על המים. לחיצה על עלה הופכת אותו ואת שכניו (למעלה, למטה, ימין, שמאל): סגור נפתח ופתוח נסגר. פתחו את כולם.');
    var S=[],i,mv=0,grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;direction:ltr;margin:10px 0',null,box),cs=[],info=el('div','text-align:center;font-size:14px',null,box);
    for(i=0;i<9;i++)S.push(1);
    function flip(k){var x=k%3,y=(k/3)|0;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=x+d[0],b=y+d[1];if(a>=0&&a<3&&b>=0&&b<3)S[b*3+a]^=1;});}
    for(i=0;i<1+(Math.random()*5|0)+3;i++)flip(Math.random()*9|0);
    if(S.every(function(v){return v;}))flip(4);
    function draw(){S.forEach(function(v,k){cs[k].textContent=v?'🪷':'🍃';cs[k].style.background=v?'rgba(255,150,200,.25)':'rgba(60,140,80,.25)';});info.textContent='לחיצות: '+mv;}
    function tap(k){if(g.dead)return;flip(k);mv++;C.sfx('pick');draw();if(S.every(function(v){return v;}))g.win('כל השושנים פרחו. הברווזים מוחאים כפיים.');}
    for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:64px;height:64px;font-size:30px',null,grid);b.onclick=function(){tap(k);};cs.push(b);})(i);
    draw();
    g.solve=function(){var cur=S.slice(),m,best=null;
      for(m=0;m<512&&!best;m++){var t=cur.slice();for(var k=0;k<9;k++)if(m>>k&1){var x=k%3,y=(k/3)|0;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=x+d[0],b=y+d[1];if(a>=0&&a<3&&b>=0&&b<3)t[b*3+a]^=1;});}
        if(t.every(function(v){return v;}))best=m;}
      for(var k=0;k<9;k++)if(best>>k&1)tap(k);};
  });
  /* חממה: מעבדת הזרעים (פענוח קוד של 4 זרעים מתוך 5, עם רמזים) */
  def('g_green','seeds',function(box,g){
    head(box,'🌱 מעבדת הזרעים','הגנן החביא ארבעה זרעים בשורה (יכול להיות אותו סוג פעמיים). לחצו על משבצת כדי להחליף זרע ואז "בדקו". ✅ זרע נכון במקום נכון, 🟡 זרע נכון במקום אחר. יש 8 ניסיונות.');
    var SD=['🍅','🥕','🌽','🍆','🫑'],sec,cur=[0,0,0,0],hist=[],i;
    function mk(){sec=[];for(var k=0;k<4;k++)sec.push(Math.random()*5|0);hist=[];}
    function fb(c,s){var a=0,b=0,cc=[0,0,0,0,0],ss=[0,0,0,0,0];for(var k=0;k<4;k++){if(c[k]===s[k])a++;else{cc[c[k]]++;ss[s[k]]++;}}for(k=0;k<5;k++)b+=Math.min(cc[k],ss[k]);return [a,b];}
    mk();
    var log=el('div','min-height:60px;font-size:16px;text-align:center;line-height:1.7;direction:ltr',null,box),row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[],ok=el('button',BTN+'width:auto;padding:0 18px;font-size:16px;display:block;margin:6px auto 0',null,box);ok.textContent='בדקו';
    function draw(){cs.forEach(function(b,k){b.textContent=SD[cur[k]];});}
    function submit(){if(g.dead)return;var f=fb(cur,sec);hist.push([cur.slice(),f]);C.sfx('pick');
      el('div',null,cur.map(function(v){return SD[v];}).join('')+'  '+'✅'.repeat(f[0])+'🟡'.repeat(f[1])+(f[0]+f[1]===0?'—':''),log);
      if(f[0]===4){g.win('הקוד נפרץ ב-'+hist.length+' ניסיונות. הזרעים נבטו.');return;}
      if(hist.length>=8){C.sfx('bad');mk();log.textContent='הניסיונות נגמרו. הגנן הטמין זרעים חדשים, נסו שוב.';}}
    for(i=0;i<4;i++)(function(k){var b=el('button',BTN+'width:60px;height:60px;font-size:30px',null,row);b.onclick=function(){cur[k]=(cur[k]+1)%5;draw();};cs.push(b);})(i);
    ok.onclick=submit;draw();
    g.solve=function(){var n=0;while(!g.won&&n++<60){var cand=null;
      for(var a=0;a<625&&!cand;a++){var c=[a%5,((a/5)|0)%5,((a/25)|0)%5,((a/125)|0)%5],good=true;
        for(var h=0;h<hist.length&&good;h++){var f=fb(c,hist[h][0]),q=hist[h][1];if(f[0]!==q[0]||f[1]!==q[1])good=false;}
        if(good)cand=c;}
      cur=cand||[0,0,0,0];submit();}};
  });

  /* ===== חפצים ===== */
  /* אגם: צפרדע על עלה שושן */
  try{var a1=gp(38.3,0.04,-7.6,0.5),fg=new T.Group();a1.add(fg);var gr=sm(0x4a9a3a,.6);
    ad(a1,gC,sm(0x2e7a3a,.7),.4,.02,.4,0,.02,0);ad(fg,gS,gr,.1,.06,.12,0,.08,0);ad(fg,gS,gr,.06,.05,.05,0,.14,.09);
    ad(fg,gS,sm(0xffffff,.4),.02,.02,.02,-.04,.18,.1);ad(fg,gS,sm(0xffffff,.4),.02,.02,.02,.04,.18,.1);ad(fg,gS,sm(0xf09090,.6),.025,.015,.025,0,.12,.14);
    var fj=0;anims.push(function(t){fj=Math.max(0,fj-.02);fg.position.y=Math.abs(Math.sin(t*(fj>0?9:1.2)))*(fj>0?.25:.02);fg.scale.y=1+Math.sin(t*2.4)*.05;});
    item('r21g_frog',38.3,.2,-7.6,.6,['צפרדע 🐸 על עלה שושן. היא מקרקרת רק כשאף אחד לא מקשיב.','הצפרדע קפצה גבוה ונחתה על אותו עלה. "קרוֹאק" (בתרגום: רשמתי).','צפרדע בלי נסיך. היא טוענת שזה דווקא יותר שקט ככה.'],function(){fj=1;blip(180,260,.15);});
    F('frog');}catch(e){}
  /* גן ורדים: קיפוד מתגלגל */
  try{var a2=gp(13.9,0,-2.5,0.3),hg=new T.Group();a2.add(hg);var hb=sm(0x6a4a30,.95);
    ad(hg,gS,hb,.2,.14,.15,0,.13,0);ad(hg,gS,sm(0xd8b890,.8),.07,.06,.06,.2,.09,0);ad(hg,gS,sm(0x202020),.015,.015,.015,.26,.11,.03);ad(hg,gS,sm(0x202020),.02,.02,.02,.27,.09,0);
    for(var q=0;q<5;q++)ad(hg,gB,sm(0x3a2a1a,.9),.015,.1,.015,-.1+q*.05,.26,0).rotation.z=(q-2)*.2;
    var hr=0;anims.push(function(t){hr=Math.max(0,hr-.02);hg.rotation.z=hr>0?t*9:0;hg.position.y=hr>0?.04:0;hg.scale.set(1,1+Math.sin(t*1.5)*.03,1);});
    item('r21g_hedgehog',13.9,.2,-2.5,.6,['קיפוד 🦔 מתחת לשיח ורדים. הוא עושה הצגה שהוא כדור.','הקיפוד התגלגל לכדור. אפשר לגעת? רק עם כפפות, ויהיו שלוש.','קיפוד אומר: "אני לא נוצץ, אני דוקר. יש הבדל".'],function(){hr=1;blip(400,300,.12);});
    F('hedgehog');}catch(e){}
  /* ירק: פטריות זוהרות */
  try{var a3=gp(26.8,0,-6.0,0),mp=[];var cap=sm(0xd04040,.6,0,0x300808),st=sm(0xf0e8d0,.8),sp2=sm(0xffffff,.5);
    [[0,0,.5],[.4,.15,.35],[-.35,.2,.3]].forEach(function(p){var m=new T.Group();m.position.set(p[0],0,p[1]);a3.add(m);
      ad(m,gC,st,.06*p[2]/.35,.3*p[2],.06*p[2]/.35,0,.15*p[2],0);ad(m,gS,cap,.2*p[2]/.35,.1*p[2],.2*p[2]/.35,0,.3*p[2],0);
      ad(m,gS,sp2,.03,.015,.03,.05*p[2]/.35,.38*p[2],.03);mp.push(m);});
    var mb=0;anims.push(function(t){mb=Math.max(0,mb-.03);for(var k=0;k<mp.length;k++){var s=1+Math.sin(t*14+k)*.15*mb;mp[k].scale.set(s,1/s,s);}});
    item('r21g_mushrooms',26.8,.3,-6.0,.7,['פטריות אדומות 🍄. הן קופצות כשדורכים ליד. אל תאכלו אותן.','הפטריות התכווצו והתנפחו. כמו כרית מנשימה.','בספר הגננים כתוב: "פטרייה אדומה, אל תנסו, אפילו בחנוכה".'],function(){mb=1;blip(500,620,.1);});
    F('mushrooms');}catch(e){}
  /* חממה: פעמוני רוח מזכוכית */
  try{var a4=gp(22.2,0,20.0,0),wc=new T.Group();wc.position.y=2.1;a4.add(wc);var gl=[0x60c0e0,0x80e0a0,0xe0c060,0xe080a0].map(function(c){return sm(c,.2,.3,0);}),cl=[];
    ad(a4,gB,sm(0x6a4a2a,.9),.7,.05,.05,0,2.15,0);ad(a4,gB,sm(0x6a4a2a,.9),.06,2.15,.06,-.35,1.07,0);
    for(var k=0;k<4;k++){var c=new T.Group();c.position.set(-.24+k*.16,0,0);wc.add(c);ad(c,gC,gl[k],.025,.4+k%2*.15,.025,0,-.25,0);cl.push(c);}
    var wr=0;anims.push(function(t){wr=Math.max(0,wr-.012);for(var k=0;k<4;k++){cl[k].rotation.z=Math.sin(t*(2+k*.6)+k)*(.05+.35*wr);}});
    item('r21g_chimes',22.2,1.8,20.0,.7,['פעמוני רוח 🎐 מזכוכית צבעונית. הם מצלצלים בלי רוח.','ציל־ציל־ציל. צלילים נעימים עד שנהיה ממש רועש.','הצלילים מזכירים תפילה קטנה לגשם ולחממה.'],function(){wr=1;blip(1400,1800,.3);});
    F('chimes');}catch(e){}
  /* אורווה: עז על ערימת חציר */
  try{var a5=gp(42.3,0,26.5,PI),gt=new T.Group();a5.add(gt);var gw=sm(0xe8e0d0,.9);
    ad(a5,gS,sm(0xd8b850,.95),.6,.25,.45,0,.12,0);ad(gt,gS,gw,.2,.14,.1,0,.4,0);ad(gt,gC,gw,.025,.22,.025,.14,.32,.05);ad(gt,gC,gw,.025,.22,.025,.14,.32,-.05);ad(gt,gC,gw,.025,.22,.025,-.14,.32,.05);ad(gt,gC,gw,.025,.22,.025,-.14,.32,-.05);
    var gh=new T.Group();gh.position.set(.24,.52,0);gt.add(gh);ad(gh,gS,gw,.08,.07,.06,0,0,0);ad(gh,gS,sm(0xa09080,.9),.04,.03,.04,.07,-.03,0);ad(gh,gC,sm(0x504030,.8),.01,.08,.01,-.02,.08,.03).rotation.z=.3;ad(gh,gC,sm(0x504030,.8),.01,.08,.01,-.02,.08,-.03).rotation.z=.3;
    var gk=0;anims.push(function(t){gk=Math.max(0,gk-.02);gh.rotation.z=Math.sin(t*(gk>0?12:1.5))*(gk>0?.4:.1)-.1;gh.rotation.y=gk>0?Math.sin(t*6)*.4:0;});
    item('r21g_goat',42.3,.5,26.5,.7,['עז 🐐 על ערימת חציר. היא לועסת ובוחנת אתכם בשלווה.','"מֶה־אֶה־אֶה!" העז מנסה לאכול את הכובע שלכם.','העז כבר אכלה חצי פתק עם רמז. מזל שזה היה רק פתק לשאלה אחרת.'],function(){gk=1;blip(330,250,.2);});
    F('goat');}catch(e){}
});
