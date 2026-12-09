addWing('r20_basement', function(C){
  /* ריצה 9: מרתף. שני משחקי חדר (מגדלי הנרות, מבוך הנר) וששה חפצים. בלי אורות ובלי צללים, מש'ים בודדים. */
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r20:basement:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};mix(id,f);F('game-'+slug);}
  var anims=[],fr=0;
  C.winAnim.push(function(t){
    try{if(typeof camera==='undefined'||camera.position.y>-1.5)return;}catch(e){return;}
    fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מחסן: מגדלי הנרות (האנוי, 4 נרות בגדלים שונים, אסור נר גדול על קטן) */
  def('b_storage','hanoi',function(box,g){
    head(box,'🕯️ מגדלי הנרות','העבירו את כל ארבעת הנרות מהמוט הימני אל המוט השמאלי. מזיזים נר אחד בכל פעם, ואסור להניח נר רחב על נר צר ממנו. לחצו על מוט כדי להרים ולחצו על מוט אחר כדי להניח.');
    var P=[[],[],[]],sel=-1,moves=0,N=4;for(var i=N;i>=1;i--)P[2].push(i);
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:6px 0',null,box),cols=[];
    var info=el('div','text-align:center;font-size:14px;margin-top:6px',null,box);
    function draw(){cols.forEach(function(c,i){c.textContent='';c.style.outline=sel===i?'3px solid #ffe9b0':'none';
      for(var k=N-1;k>=0;k--){var v=P[i][k];var s=el('div','height:26px;margin:2px auto;border-radius:6px;'+(v?'width:'+(24+v*18)+'px;background:'+['','#e8c070','#d89a3a','#c07828','#a05818'][v]+';border:1px solid #fff4':'width:6px;background:rgba(255,255,255,.25)'),v?'🕯️':'',c);s.style.fontSize='14px';s.style.textAlign='center';}});
      info.textContent='מהלכים: '+moves;}
    function tap(i){if(g.dead)return;
      if(sel<0){if(!P[i].length){C.sfx('bad');return;}sel=i;C.sfx('pick');}
      else if(sel===i){sel=-1;}
      else{var a=P[sel],b=P[i],v=a[a.length-1];
        if(b.length&&b[b.length-1]<v){C.sfx('bad');C.toast('אי אפשר להניח נר רחב על נר צר.');sel=-1;draw();return;}
        a.pop();b.push(v);moves++;sel=-1;C.sfx('ok');
        if(P[0].length===N){draw();g.win('כל הנרות עברו אחרי '+moves+' מהלכים.');return;}}
      draw();}
    for(var j=0;j<3;j++)(function(i){var c=el('div','width:92px;min-height:132px;padding:4px 0;border-radius:10px;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.2);cursor:pointer;display:flex;flex-direction:column;justify-content:flex-end',null,row);
      c.onclick=function(){tap(i);};cols.push(c);})(j);
    draw();
    g.solve=function(){function mv(n,a,b,c){if(!n)return;mv(n-1,a,c,b);tap(a);tap(b);mv(n-1,c,b,a);}mv(N,2,0,1);};
  });
  /* חדר סודי: מבוך הנר, 5x5, מוצאים את הדרך מהפינה לנר */
  def('b_secret','maze',function(box,g){
    head(box,'🧭 מבוך הנר','הובילו את הסביבון 🌀 אל הנר 🕯️ במבוך. הקירות לא זזים, ובכל משבצת יש דרך אחת לפחות.');
    var S=5,wr=[],wd=[],seen=[],r,c;
    for(r=0;r<S;r++){wr.push([]);wd.push([]);seen.push([]);for(c=0;c<S;c++){wr[r].push(1);wd[r].push(1);seen[r].push(0);}}
    /* wr[r][c]=קיר מימין למשבצת, wd[r][c]=קיר מתחת. DFS */
    (function carve(r0,c0){seen[r0][c0]=1;var d=[[0,1],[1,0],[0,-1],[-1,0]];d.sort(function(){return Math.random()-.5;});
      d.forEach(function(v){var nr=r0+v[0],nc=c0+v[1];if(nr<0||nc<0||nr>=S||nc>=S||seen[nr][nc])return;
        if(v[0]===0)wr[r0][Math.min(c0,nc)]=0;else wd[Math.min(r0,nr)][c0]=0;carve(nr,nc);});})(0,0);
    var pr=0,pc=0,path=[],moves=0;
    function can(dr,dc){if(dc===1)return pc<S-1&&!wr[pr][pc];if(dc===-1)return pc>0&&!wr[pr][pc-1];if(dr===1)return pr<S-1&&!wd[pr][pc];return pr>0&&!wd[pr-1][pc];}
    var grid=el('div','position:relative;width:'+S*44+'px;height:'+S*44+'px;margin:6px auto;background:rgba(255,255,255,.06);direction:ltr;border:3px solid #c79a3b',null,box);
    for(r=0;r<S;r++)for(c=0;c<S;c++){
      if(c<S-1&&wr[r][c])el('div','position:absolute;background:#c79a3b;width:4px;height:44px;left:'+((c+1)*44-2)+'px;top:'+(r*44)+'px',null,grid);
      if(r<S-1&&wd[r][c])el('div','position:absolute;background:#c79a3b;height:4px;width:44px;top:'+((r+1)*44-2)+'px;left:'+(c*44)+'px',null,grid);}
    el('div','position:absolute;font-size:26px;line-height:44px;width:44px;text-align:center;left:'+((S-1)*44)+'px;top:'+((S-1)*44)+'px','🕯️',grid);
    var me=el('div','position:absolute;font-size:26px;line-height:44px;width:44px;text-align:center;transition:left .1s,top .1s','🌀',grid);
    var info=el('div','text-align:center;font-size:14px;margin:4px 0',null,box);
    function draw(){me.style.left=pc*44+'px';me.style.top=pr*44+'px';info.textContent='צעדים: '+moves;}
    function go(dr,dc){if(g.dead)return;if(!can(dr,dc)){C.sfx('bad');return;}pr+=dr;pc+=dc;moves++;C.sfx('pick');draw();
      if(pr===S-1&&pc===S-1)g.win('הסביבון הגיע אל הנר ב-'+moves+' צעדים.');}
    var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;direction:ltr;margin-top:6px',null,box);
    [['',0,0],['⬆️',-1,0],['',0,0],['⬅️',0,-1],['⬇️',1,0],['➡️',0,1]].forEach(function(a){
      if(!a[0]){el('div','',null,pad);return;}var b=el('button',BTN+'width:56px;height:56px',a[0],pad);b.onclick=function(){go(a[1],a[2]);};});
    draw();
    g.solve=function(){/* BFS מהמצב הנוכחי */
      var q=[[pr,pc,[]]],vis={};vis[pr+','+pc]=1;
      while(q.length){var s=q.shift();if(s[0]===S-1&&s[1]===S-1){s[2].forEach(function(m){go(m[0],m[1]);});return;}
        [[0,1],[1,0],[0,-1],[-1,0]].forEach(function(v){var r2=s[0],c2=s[1],ok;
          if(v[1]===1)ok=c2<S-1&&!wr[r2][c2];else if(v[1]===-1)ok=c2>0&&!wr[r2][c2-1];else if(v[0]===1)ok=r2<S-1&&!wd[r2][c2];else ok=r2>0&&!wd[r2-1][c2];
          if(!ok)return;var n2=r2+v[0],m2=c2+v[1],k=n2+','+m2;if(vis[k])return;vis[k]=1;q.push([n2,m2,s[2].concat([v])]);});}};
  });

  /* ===== חפצים ===== */
  /* מסדרון: פעמון קבלה על שולחנון */
  try{var s1=gp(-12.7,0,19.8,PI/2),dome=ad(s1,gS,sm(0xd8b040,.3,.8),.08,.05,.08,0,.84,0);
    ad(s1,gB,sm(0x5a3a20,.8),.3,.8,.5,0,.4,0);ad(s1,gB,sm(0x7a5230,.7),.34,.04,.54,0,.82,0);ad(s1,gC,sm(0xd8b040,.3,.8),.1,.01,.1,0,.855,0);
    var rg=0;anims.push(function(t){if(rg>0){rg-=.03;dome.position.y=.89+(Math.sin(t*40)>0?.012:0);}else dome.position.y=.89;});
    item('r20b_bell',-12.7,.9,19.8,.55,['דינג! פעמון הקבלה במרתף. אף אחד לא בא, אבל הצליל נעים.','דינג דינג! מישהו הניח כאן פתק: "אין צורך לצלצל, אנחנו כבר שומעים".','הפעמון מצלצל והעכבר מהחור הציץ ונעלם.'],function(){rg=1;blip(1500,1800,.2);});
    F('bell');}catch(e){}
  /* כביסה: חבל כביסה עם חולצות מתנדנדות */
  try{var s2=gp(-9.5,2.3,37.4,0),sh=[];ad(s2,gB,sm(0xc8c0a8,.9),4,.012,.012,0,0,0);
    [[-1.4,0xc84040],[-.4,0x4070c0],[.7,0xe0c040],[1.5,0x60a060]].forEach(function(d,i){var pv=new T.Group();pv.position.set(d[0],0,0);s2.add(pv);
      ad(pv,gB,sm(d[1],.9),.3,.34,.015,0,-.17,0);ad(pv,gB,sm(d[1],.9),.1,.12,.015,-.2,-.07,0);ad(pv,gB,sm(d[1],.9),.1,.12,.015,.2,-.07,0);sh.push(pv);});
    var gust=0;anims.push(function(t){gust=Math.max(0,gust-.01);for(var i=0;i<sh.length;i++)sh[i].rotation.z=Math.sin(t*1.5+i*1.3)*(.05+gust*.5);});
    item('r20b_line',-9.5,2.1,37.2,.9,['חבל כביסה עם חולצות 👕. הן מתנדנדות מעט בזרם אוויר מהמרתף.','הרוח הקטנה מהצינור מנפנפת את החולצות. הן עדיין לחות מהשבוע שעבר.','כל החולצות כאן בצבעים של חג. אחת מהן כנראה שייכת למתייוון.'],function(){gust=1;blip(400,500,.1);});
    F('washline');}catch(e){}
  /* כספת: צב זהב מכני שהולך במעגל */
  try{var s3=gp(2.2,0,34.4,0),tt=new T.Group();s3.add(tt);var gd=sm(0xd0a030,.35,.8);
    ad(tt,gS,gd,.14,.07,.11,0,.09,0);ad(tt,gS,gd,.04,.035,.04,0,.07,-.13);
    [[-.07,.07],[.07,.07],[-.07,-.07],[.07,-.07]].forEach(function(l){ad(tt,gB,gd,.03,.04,.03,l[0],.02,l[1]);});
    ad(tt,gB,sm(0x90602a,.5,.6),.07,.012,.07,0,.15,0);
    var ta=0,tf=0;anims.push(function(t){ta+=.01+tf*.03;tf=Math.max(0,tf-.01);tt.position.set(Math.cos(ta)*.5,0,Math.sin(ta)*.5);tt.rotation.y=-ta;});
    item('r20b_tortoise',2.2,.15,34.4,.8,['צב זהב מכני 🐢. הוא הולך לאט במעגל ואף פעם לא מגיע.','הצב מזדרז רגע אחרי הלחיצה, ואז חוזר לקצב הרגיל שלו.','בבטן הצב חרוט: "מי שממהר מפספס את הנס".'],function(){tf=1;blip(500,700,.1);});
    F('tortoise');}catch(e){}
  /* דוודים: פתח הלהבה של הדוד, זוהר פועם */
  try{var s4=gp(4.55,0,27.5,-PI/2),fm=sm(0xff7a20,.6,0,0xff5010);
    ad(s4,gB,sm(0x303036,.6,.6),.7,.9,.06,0,.45,0);ad(s4,gB,sm(0x111111,.9),.34,.3,.02,0,.45,.04);
    var fl=ad(s4,gS,fm,.12,.09,.015,0,.4,.055),fl2=ad(s4,gS,fm,.07,.12,.015,.05,.42,.056);
    ad(s4,gC,sm(0x8a8a92,.4,.7),.03,.03,.03,0,.82,.05);
    var blow=0;anims.push(function(t){blow=Math.max(0,blow-.01);var k=1+blow*.7;fl.scale.set(.12*k,(.09+Math.sin(t*9)*.015)*k,.015);fl2.scale.set(.07*k,(.12+Math.sin(t*11+1)*.02)*k,.015);fm.emissive.setHex(blow>0?0xff9030:0xff5010);});
    item('r20b_furnace',4.5,.5,27.5,.7,['פתח הדוד 🔥. הלהבה קטנה ומרצדת וממלאת את החדר בחום.','הלהבה מתפרצת לרגע. הדוד עדיין מתנהג יפה, בזכות הגביע שהשארת לו.','על הפתח חרוט: "אל תכניסו בו סופגניות".'],function(){blow=1;blip(200,300,.15);});
    F('furnace');}catch(e){}
  /* יקב: חתול ג'ינג'י עם עיניים זוהרות בפינה אפלה */
  try{var s5=gp(-12.7,0,23.2,0),cb=sm(0xc86a20,.9),eye=new T.MeshBasicMaterial({color:0xb0ff60});
    ad(s5,gS,cb,.12,.1,.2,0,.12,0);ad(s5,gS,cb,.09,.08,.08,0,.2,-.2);ad(s5,gB,cb,.03,.05,.02,-.05,.28,-.2);ad(s5,gB,cb,.03,.05,.02,.05,.28,-.2);
    var tl=ad(s5,gB,cb,.03,.03,.22,0,.13,.25);
    var e1=ad(s5,gS,eye,.015,.02,.01,-.035,.21,-.275),e2=ad(s5,gS,eye,.015,.02,.01,.035,.21,-.275),pur=0;
    anims.push(function(t){var b=Math.sin(t*3)>.96?.1:1;e1.scale.y=e2.scale.y=.02*b;tl.rotation.y=Math.sin(t*1.2)*.5;tl.position.x=Math.sin(t*1.2)*.07;pur=Math.max(0,pur-.01);s5.scale.y=1+Math.sin(t*(pur>0?20:2))*(pur>0?.04:.02);});
    item('r20b_cat',-12.7,.2,23.2,.6,['חתול ג\'ינג\'י ישן ביקב 🐱. עיניו הירוקות נפקחות רגע וחוזרות להיעצם.','הוא מגרגר! אל תעירו אותו, הוא שומר על החביות מפני עכברים.','החתול מזיז את הזנב ברוגע. הוא יודע על כל הסודות כאן ולא מספר.'],function(){pur=1;blip(180,240,.2);});
    F('cat');}catch(e){}
  /* חדר סודי: ספר קסמים מרחף */
  try{var s6=gp(12.2,0,36.4,0),bk=new T.Group();bk.position.y=1.2;s6.add(bk);
    var cv=sm(0x6a2a8a,.6),pg=sm(0xf0e8d0,.9),lf=ad(bk,gB,pg,.17,.01,.22,-.09,0,0),rt=ad(bk,gB,pg,.17,.01,.22,.09,0,0);lf.rotation.z=.12;rt.rotation.z=-.12;
    ad(bk,gB,cv,.4,.01,.26,0,-.012,0);
    var gl=new T.MeshBasicMaterial({color:0xc0a0ff,transparent:true,opacity:.7}),sp=ad(s6,gS,gl,.03,.03,.03,0,1.5,0),kick=0;
    anims.push(function(t){bk.position.y=1.2+Math.sin(t*1.3)*.06+kick*.1;bk.rotation.y=t*.4;kick=Math.max(0,kick-.01);lf.rotation.z=.12+Math.sin(t*2)*.05+kick*.5;
      sp.position.set(Math.cos(t*2)*.25,1.4+Math.sin(t*3)*.1,Math.sin(t*2)*.25);});
    item('r20b_book',12.2,1.2,36.4,.7,['ספר קסמים מרחף 📖. הוא מסתובב לאט ודפיו מרשרשים.','הספר פותח עמוד לרגע, ובו כתוב רק: "הסבלנות היא נס".','נצנוץ סגול מסתובב סביב הספר. כנראה אבק קסמים.'],function(){kick=1;blip(900,1300,.2);});
    F('floatbook');}catch(e){}
});
