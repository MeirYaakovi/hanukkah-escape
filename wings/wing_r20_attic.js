addWing('r20_attic', function(C){
  /* ריצה 9: עליית גג. שלושה משחקי חדר (פאזל הזזה, קנקני שמן, פענוח נרות) ועשרה חפצים. בלי אורות ובלי צללים. */
  var T=C.THREE,FY=7.2,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r20:attic:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gP=new T.PlaneGeometry(1,1);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry,by){var g=new T.Group();g.position.set(x,(by==null?FY:by)+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r,by){var h;C.atY(by==null?FY:by,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn,by){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r,by);}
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
    try{if(typeof camera==='undefined'||camera.position.y<4.5||camera.position.z>-34.05)return;}catch(e){return;}
    fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  function sign(txt,w,h,x,y,z,ry){var t=C.canvasTex(512,Math.round(512*h/w),function(c,cw,ch){c.fillStyle='#2a1a0e';c.fillRect(0,0,cw,ch);c.strokeStyle='#d8a64a';c.lineWidth=6;c.strokeRect(6,6,cw-12,ch-12);
    c.fillStyle='#ffe9b0';c.textAlign='center';c.textBaseline='middle';var fs=46,ls=txt.split('\n');c.font='bold '+fs+'px Arial, sans-serif';
    ls.forEach(function(l){while(c.measureText(l).width>cw-50&&fs>16){fs-=2;c.font='bold '+fs+'px Arial, sans-serif';}});
    ls.forEach(function(l,i){c.fillText(l,cw/2,ch/2+(i-(ls.length-1)/2)*fs*1.15);});});
    var m=new T.Mesh(gP,new T.MeshStandardMaterial({map:t,roughness:.7}));m.scale.set(w,h,1);m.position.set(x,FY+y,z);m.rotation.y=ry||0;scene.add(m);return m;}

  /* ===== משחקים ===== */
  /* אולם החנוכה הישן: פאזל הזזה 3x3 (ערבוב בצעדים הפוכים, תמיד פתיר) */
  def('attic_main','slide',function(box,g){
    head(box,'🔢 לוח הסביבון','סדרו את האריחים לפי הסדר 1 עד 8, כשהמשבצת הריקה בפינה השמאלית התחתונה. לחצו על אריח ליד המשבצת הריקה כדי להזיז אותו.');
    var S=[1,2,3,4,5,6,7,8,0],hist=[],b=8,i,moves=0;
    function nb(p){var r=[],y=Math.floor(p/3),x=p%3;if(y>0)r.push(p-3);if(y<2)r.push(p+3);if(x>0)r.push(p-1);if(x<2)r.push(p+1);return r;}
    var prev=-1;
    for(i=0;i<40;i++){var o=nb(b).filter(function(q){return q!==prev;});var q=o[Math.floor(Math.random()*o.length)];S[b]=S[q];S[q]=0;hist.push(b);prev=b;b=q;}
    var done=S.every(function(v,k){return v===(k<8?k+1:0);});if(done){S=[1,2,3,4,5,6,0,7,8];b=6;hist=[8,7];}
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr;margin:6px 0',null,box),cells=[];
    var info=el('div','text-align:center;font-size:14px;margin-top:6px',null,box);
    for(i=0;i<9;i++)(function(k){var c=el('button',BTN+'width:64px;height:64px;font-size:26px;font-weight:bold',null,grid);c.onclick=function(){tap(k);};cells.push(c);})(i);
    function draw(){for(var k=0;k<9;k++){cells[k].textContent=S[k]||'';cells[k].style.visibility=S[k]?'visible':'hidden';cells[k].style.background=S[k]===k+1?'rgba(120,200,120,.3)':'rgba(255,255,255,.1)';}info.textContent='מהלכים: '+moves;}
    function tap(k,undo){if(g.dead)return;if(nb(b).indexOf(k)<0){if(!undo)C.sfx('bad');return;}
      if(!undo)hist.push(b);S[b]=S[k];S[k]=0;b=k;moves++;C.sfx('pick');draw();
      if(S.every(function(v,j){return v===(j<8?j+1:0);}))g.win('הלוח סודר ב-'+moves+' מהלכים.');}
    draw();
    g.solve=function(){while(hist.length&&!g.won){var p=hist.pop();tap(p,true);}};
  });
  /* המחסן: קנקני שמן (3 ו-5 ליטר, למדוד 4) */
  def('attic_store','jugs',function(box,g){
    head(box,'🫗 קנקני השמן','יש לכם קנקן של 3 ליטר וקנקן של 5 ליטר, וחבית שמן אינסופית. מדדו בדיוק 4 ליטר באחד הקנקנים. אפשר למלא, לרוקן ולמזוג מקנקן לקנקן.');
    var cap=[3,5],v=[0,0],n=0;
    var row=el('div','display:flex;gap:16px;justify-content:center;direction:ltr;margin:6px 0',null,box),lv=[];
    cap.forEach(function(c,i){var w=el('div','text-align:center',null,row);lv.push(el('div','width:'+(40+c*14)+'px;height:'+(c*22)+'px;margin:0 auto;border:3px solid #c79a3b;border-radius:6px 6px 14px 14px;position:relative;overflow:hidden;background:rgba(255,255,255,.05)',null,w));
      lv[i].fill=el('div','position:absolute;bottom:0;left:0;right:0;background:#e0b030',null,lv[i]);lv[i].t=el('div','position:absolute;top:2px;left:0;right:0;text-align:center;font-size:14px;z-index:2',null,lv[i]);
      el('div','font-size:13px;opacity:.8;margin-top:2px','קנקן '+c,w);});
    var info=el('div','text-align:center;font-size:14px;margin:6px 0',null,box),bar=el('div','display:grid;grid-template-columns:repeat(2,1fr);gap:6px;direction:rtl',null,box);
    function draw(){v.forEach(function(x,i){lv[i].fill.style.height=(x/cap[i]*100)+'%';lv[i].t.textContent=x+' ל׳';});info.textContent='פעולות: '+n;}
    function act(a,i){if(g.dead)return;var j=1-i;
      if(a==='f')v[i]=cap[i];else if(a==='e')v[i]=0;else{var m=Math.min(v[i],cap[j]-v[j]);v[i]-=m;v[j]+=m;}
      n++;C.sfx('pick');draw();if(v[0]===4||v[1]===4)g.win('מדדתם 4 ליטר ב-'+n+' פעולות.');}
    var BS='min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:14px;cursor:pointer;touch-action:manipulation;';
    [['f',0,'מלאו את קנקן 3'],['f',1,'מלאו את קנקן 5'],['e',0,'רוקנו את קנקן 3'],['e',1,'רוקנו את קנקן 5'],['p',0,'מזגו מ-3 אל 5'],['p',1,'מזגו מ-5 אל 3']].forEach(function(a){el('button',BS,a[2],bar).onclick=function(){act(a[0],a[1]);};});
    draw();
    g.solve=function(){[['f',1],['p',1],['e',0],['p',1],['f',1],['p',1]].forEach(function(a){if(!g.won)act(a[0],a[1]);});};
  });
  /* הגניזה: פענוח גליל נרות (ארבעה צבעים שונים מתוך שישה, 8 ניסיונות) */
  def('attic_genizah','codecrack',function(box,g){
    head(box,'🕯️ פענוח הגליל','בגליל מסתתרים ארבעה נרות בצבעים שונים מתוך שישה. נחשו את הסדר. ✔ אומר נר נכון במקום הנכון, ◐ אומר צבע נכון במקום אחר. יש 8 ניסיונות.');
    var COL=['🔴','🟡','🟢','🔵','🟣','🟠'],sec=[],tries=0,cur=[0,1,2,3],i;
    var pool=[0,1,2,3,4,5].sort(function(){return Math.random()-.5;});sec=pool.slice(0,4);
    var hist=el('div','direction:rtl;font-size:16px;line-height:1.7;text-align:center;min-height:24px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),bs=[];
    for(i=0;i<4;i++)(function(k){var b=el('button',BTN+'width:56px;height:56px;font-size:26px',COL[cur[k]],row);b.onclick=function(){if(g.dead)return;cur[k]=(cur[k]+1)%6;b.textContent=COL[cur[k]];C.sfx('pick');};bs.push(b);})(i);
    var info=el('div','text-align:center;font-size:14px;margin:4px 0','לחצו על נר כדי להחליף צבע.',box);
    var sb=el('button',BTN+'display:block;margin:6px auto;padding:0 22px;font-size:16px','בדקו',box);
    sb.onclick=function(){check();};
    function check(){if(g.dead)return;if(new Set(cur).size<4){info.textContent='הצבעים בגליל שונים זה מזה. החליפו צבע כפול.';C.sfx('bad');return;}
      var ex=0,pa=0;cur.forEach(function(c,k){if(sec[k]===c)ex++;else if(sec.indexOf(c)>=0)pa++;});tries++;
      el('div','',cur.map(function(c){return COL[c];}).join(' ')+'   '+'✔'.repeat(ex)+'◐'.repeat(pa)+(ex+pa?'':'—'),hist);
      if(ex===4){g.win('פוענח הגליל אחרי '+tries+' ניסיונות.');return;}
      if(tries>=8){info.textContent='נגמרו הניסיונות. הגליל התחלף, ננסה שוב.';hist.textContent='';tries=0;sec=[0,1,2,3,4,5].sort(function(){return Math.random()-.5;}).slice(0,4);}
      else info.textContent='נשארו '+(8-tries)+' ניסיונות.';C.sfx('ok');}
    g.solve=function(){cur=sec.slice();bs.forEach(function(b,k){b.textContent=COL[cur[k]];});check();};
  });

  /* ===== חפצים ===== */
  /* אולם הכניסה: מטאטא נשען שנופל וחוזר */
  try{var s1=gp(2.3,0,-39.3,0),br=new T.Group();s1.add(br);br.position.set(0,0,0);
    var wd=sm(0x7a5230,.8);ad(br,gC,wd,.018,.9,.018,0,.5,0).rotation.z=.12;ad(br,gB,sm(0xc8a850,.9),.14,.22,.07,.06,.1,0).rotation.z=.12;
    var fall=0;anims.push(function(t){fall=Math.max(0,fall-.012);br.rotation.z=-Math.sin(Math.min(1,fall*3)*PI)*.9*Math.min(1,fall*1.5);br.position.x=0;});
    item('r20a_broom',2.3,.5,-39.3,.6,['מטאטא ישן נשען על הקיר 🧹. כנראה נשכח כאן מאז הניקיון האחרון.','המטאטא מתנדנד, נופל ומתיישר שוב. האבק מתפזר ואף אחד לא מתרגש.','על הידית חרוט: "מי שמטאטא בשקט, לא מעיר את הינשוף".'],function(){fall=1;blip(260,200,.15);});
    F('broom');}catch(e){}
  /* אולם החנוכה: תוף חג */
  try{var s2=gp(-2.15,0,-44.8,0),dr=ad(s2,gC,sm(0xa02828,.7),.26,.34,.26,0,.25,0);
    ad(s2,gC,sm(0xe8d8b0,.6),.265,.012,.265,0,.43,0);ad(s2,gC,sm(0xe8d8b0,.6),.265,.012,.265,0,.075,0);
    var hit0=0;anims.push(function(t){hit0=Math.max(0,hit0-.015);dr.scale.y=.34*(1-Math.sin(Math.min(1,hit0*4)*PI)*.08);});
    item('r20a_drum',-2.15,.3,-44.8,.5,['בום! תוף חג 🥁. הוא נשמע כמו צעדי מכבים.','בום בום! העכברים בקיר מתחילים לרקוד.','על התוף כתוב "לא לנגן אחרי חצות".'],function(){hit0=1;blip(110,90,.25);});
    F('drum');}catch(e){}
  /* לול: קערת גרגרים ויונים מנקרות */
  try{var s3=gp(.8,0,-50.6,0),pg=[];ad(s3,gC,sm(0x8a6a3a,.8),.16,.06,.16,0,.05,0);ad(s3,gS,sm(0xd8c070,.9),.13,.04,.13,0,.09,0);
    [[-.3,0],[.28,.12]].forEach(function(d,i){var p=new T.Group();p.position.set(d[0],0,d[1]);s3.add(p);ad(p,gS,sm(0x9a9aa8,.9),.06,.05,.09,0,.12,0);var h=ad(p,gS,sm(0x8888a0,.9),.03,.03,.03,0,.17,-.07);
      ad(p,gB,sm(0xe0a030,.5),.008,.008,.02,0,.17,-.1);p.userData.h=h;pg.push(p);});
    var sc=0;anims.push(function(t){sc=Math.max(0,sc-.01);for(var i=0;i<pg.length;i++){var pk=Math.max(0,Math.sin(t*(sc>0?9:2.5)+i*2))>.7?1:0;pg[i].userData.h.position.y=.17-pk*.07;pg[i].userData.h.position.z=-.07-pk*.03;}});
    item('r20a_seeds',.8,.15,-50.6,.7,['קערת גרגרים לליל חנוכה 🌾. שתי יונים מנקרות בה בשקט.','היונים נבהלות ואז חוזרות לנקר. הן כבר מכירות אותך.','הגרגרים נשפכים והיונים כבר שם. אין דבר כזה "ארוחה אחרונה" אצלן.'],function(){sc=1;blip(900,700,.1);});
    F('seeds');}catch(e){}
  /* לול: שלט */
  try{sign('נא לא להאכיל את הינשוף\nאחרי הנר השביעי',1.1,.45,-1.55,1.9,-51.6,0);F('owl-sign');}catch(e){}
  /* גג: פנס רוח מהבהב */
  try{var s4=gp(11.15,0,-51.15,0,FY+3),lf=sm(0xffc060,.5,0,0xff9020);
    ad(s4,gC,sm(0x303030,.6,.6),.02,.7,.02,0,.35,0);ad(s4,gB,sm(0x303030,.6,.6),.16,.02,.16,0,.7,0);ad(s4,gB,sm(0x303030,.6,.6),.18,.02,.18,0,.95,0);
    var fl=ad(s4,gS,lf,.04,.07,.04,0,.82,0);ad(s4,gB,sm(0xa0c8d8,.2,0,0x203040),.12,.2,.12,0,.82,0).material.opacity=1;
    var bl=0;anims.push(function(t){bl=Math.max(0,bl-.01);fl.scale.set(.04,.07+Math.sin(t*13)*.012+bl*.03,.04);lf.emissive.setHex(bl>0?0xffb040:0xff9020);});
    item('r20a_lantern',11.15,.82,-51.15,.5,['פנס רוח על הגג 🏮. הלהבה מרצדת ולא נכבית.','הפנס מתלהב לרגע. הרוח מנסה לכבות אותו כבר שנים, בלי הצלחה.','על הפנס חרוט: "נס גדול היה פה".'],function(){bl=1;blip(600,800,.1);},FY+3);
    F('lantern');}catch(e){}
  /* מחסן: תיבת אוצר עם מכסה נפתח */
  try{var s5=gp(-11.1,0,-45.05,PI/2),lid=new T.Group();lid.position.set(0,.3,-.15);s5.add(lid);
    ad(s5,gB,sm(0x6a4020,.8),.6,.3,.34,0,.15,0);ad(s5,gB,sm(0xc8a030,.4,.6),.62,.04,.36,0,.22,0);ad(lid,gB,sm(0x7a4a28,.8),.6,.05,.34,0,0,.15);ad(lid,gB,sm(0xc8a030,.4,.6),.04,.055,.36,.1,0,.15);
    var coin=ad(s5,gC,sm(0xffd040,.3,.8,0x604000),.04,.006,.04,0,.31,0);coin.visible=false;var op=0,tgt=0;
    anims.push(function(t){op+=(tgt-op)*.15;lid.rotation.x=-op*1.1;coin.visible=op>.5;coin.position.y=.31+Math.max(0,op-.5)*.12;coin.rotation.y=t*4;if(tgt>0&&Math.random()<.01)tgt=0;});
    item('r20a_chest',-11.1,.3,-45.05,.6,['תיבת אוצר ישנה 💰. המכסה נפתח ומתגלה דמי חנוכה בני מאה שנה.','בתוך התיבה מטבע שוקולד אחד, מאובק. מישהו כבר אכל את השאר.','התיבה נסגרת לבד. היא ביישנית.'],function(){tgt=1;blip(700,1100,.2);});
    F('chest');}catch(e){}
  /* גניזה: כד חרס ועשן אבק */
  try{var s6=gp(11.1,0,-41.1,0),dp=[];ad(s6,gS,sm(0xa8683a,.9),.17,.2,.17,0,.2,0);ad(s6,gC,sm(0xa8683a,.9),.07,.06,.07,0,.4,0);ad(s6,gC,sm(0x4a3020,.9),.06,.01,.06,0,.46,0);
    for(var k=0;k<3;k++)dp.push(ad(s6,gS,sm(0xd8d0c0,1),.03,.03,.03,0,.5,0));
    var pf=0;anims.push(function(t){pf=Math.max(0,pf-.01);for(var i=0;i<3;i++){var ph=((t*.3+i/3)%1);dp[i].visible=pf>0;dp[i].position.set(Math.sin(t*2+i)*.05,.5+ph*.5,0);dp[i].scale.setScalar(.03+ph*.04);}});
    item('r20a_jar',11.1,.25,-41.1,.55,['כד חרס עתיק 🏺. בתוכו חתיכות קלף ישנות.','ענן אבק יוצא מהכד ונעלם. בפנים נשאר רק שקט של מאה שנה.','על הכד כתוב: "דפים שחוקים אינם נזרקים".'],function(){pf=1;blip(200,150,.2);});
    F('jar');}catch(e){}
  /* מצפה: מודל מערכת שמש מסתובב */
  try{var s7=gp(11.0,0,-45.05,0),orb=new T.Group();orb.position.y=1;s7.add(orb);
    ad(s7,gC,sm(0x5a3a20,.8),.05,.9,.05,0,.45,0);ad(s7,gC,sm(0x5a3a20,.8),.2,.03,.2,0,.02,0);ad(s7,gS,sm(0xffd040,.4,0,0xaa7000),.07,.07,.07,0,1,0);
    var pl=[[.18,0x4080e0,.03],[.3,0xe06040,.04],[.43,0x60c070,.035]].map(function(d){ad(orb,gC,sm(0x777777,.6),d[0],.002,d[0],0,0,0).material;var m=ad(orb,gS,sm(d[1],.6),d[2],d[2],d[2],d[0],0,0);return {m:m,r:d[0]};});
    var spd=1;anims.push(function(t){spd+=(1-spd)*.02;for(var i=0;i<pl.length;i++){var a=t*spd*(1.2-i*.3)*(spd>1.5?3:1)+i*2;pl[i].m.position.set(Math.cos(a)*pl[i].r,0,Math.sin(a)*pl[i].r);}});
    item('r20a_planetarium',11,1,-45.05,.6,['מודל שמיים קטן 🪐. שלושה כוכבי לכת מסתובבים סביב שמש נחושת.','הכוכבים מזדרזים רגע, ואז מתמהמהים כמו ביום שני.','פתק מודבק על העמוד: "הירח לא על המודל. הוא בחלון".'],function(){spd=4;blip(500,900,.15);});
    F('planetarium');}catch(e){}
  /* מחבוא: קערת סופגניות עם אדים */
  try{var s8=gp(-4.1,0,-51.15,0),st=[];ad(s8,gB,sm(0x6a4526,.8),.5,.45,.5,0,.225,0);ad(s8,gC,sm(0xe8e0d0,.5),.2,.04,.2,0,.47,0);
    [[-.08,0],[.08,0],[0,.08]].forEach(function(d){ad(s8,gS,sm(0xd89040,.7),.07,.045,.07,d[0],.52,d[1]);ad(s8,gS,sm(0xffffff,.9),.025,.012,.025,d[0],.565,d[1]);});
    for(var j=0;j<3;j++)st.push(ad(s8,gS,sm(0xffffff,1),.025,.025,.025,0,.7,0));
    var hot=0;anims.push(function(t){hot=Math.max(0,hot-.006);for(var i=0;i<3;i++){var ph=((t*.4+i/3)%1);st[i].position.set(Math.sin(t*1.5+i*2)*.05,.6+ph*.35,0);st[i].scale.setScalar(.02+ph*.03*(1+hot*2));}});
    item('r20a_doughnuts',-4.1,.55,-51.15,.55,['סופגניות במחבוא 🍩. עדיין חמות. מי השאיר אותן כאן?','האדים מתעבים. ריח של ריבה ממלא את המחבוא.','אחת הסופגניות חסרה, ועל הצלחת רק פירורי סוכר.'],function(){hot=1;blip(700,500,.12);});
    F('doughnuts');}catch(e){}
  /* מדרגות: פעמון נחושת על חבל */
  try{var s9=gp(-10.7,1.6,-34.4,0),bw=new T.Group();s9.add(bw);ad(s9,gB,sm(0x5a3a20,.8),.04,.04,.18,0,.4,0);
    ad(bw,gC,sm(0x8a6a30,.8),.008,.25,.008,0,-.12,0);var bell=ad(bw,gS,sm(0xc89040,.35,.8),.07,.075,.07,0,-.27,0);ad(bw,gS,sm(0x403020,.6),.014,.014,.014,0,-.34,0);
    bw.position.y=.4;var sw=0;anims.push(function(t){sw=Math.max(0,sw-.008);bw.rotation.z=Math.sin(t*(sw>0?9:1))*(sw>0?sw*.7:.04);});
    item('r20a_bell',-10.7,1.3,-34.4,.45,['פעמון נחושת על חבל 🔔. הוא מצלצל כשהמדרגות חורקות.','דינג דונג! הינשוף למעלה פותח עין אחת ונרדם שוב.','על הפעמון חרוט: "מי ששומע, מתכוון לחזור".'],function(){sw=1;blip(1200,1600,.3);});
    F('stairbell');}catch(e){}
});
