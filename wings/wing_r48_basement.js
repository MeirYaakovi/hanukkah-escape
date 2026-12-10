/* wing_r48_basement */
addWing('r48_basement',function(C){
  /* ריצה 48: מרתף. שני משחקים חדשים (50/50; CASTLE.r48force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r48_'+k]=room;C.feats.push('r48:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5),gT=new T.TorusGeometry(1,.14,5,14);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r48=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r48force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;
    C.r48games=C.r48games||{};C.r48games[id]=nf;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR24?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* יקב: "חבית מחליקה" - מכוונים חבית שמחליקה על הרצפה עד שהיא פוגעת בקיר או בארגז */
  variant('b_cellar','slidecask',function(box,g){
    var N=5,DX=[0,0,-1,1],DY=[-1,1,0,0],AR=['⬆️','⬇️','⬅️','➡️'],blocks,pos,goal,moves=0,best=0;
    head(box,'🛢️ חבית מחליקה','החבית מחליקה עד שהיא פוגעת בקיר או בארגז. הובילו אותה אל הפקק 🕳️.');
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var board=el('div','display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;width:100%;max-width:260px;margin:0 auto;direction:ltr',null,box),cells=[];
    var pad=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%;max-width:200px;margin:10px auto 0;direction:ltr',null,box);
    function slide(p,d,bl){var x=p[0],y=p[1];for(;;){var nx=x+DX[d],ny=y+DY[d];if(nx<0||ny<0||nx>=N||ny>=N||bl[ny*N+nx])break;x=nx;y=ny;}return [x,y];}
    function bfs(start,gl,bl){var seen={},q=[[start,[]]];seen[start]=1;while(q.length){var c=q.shift();if(c[0][0]===gl[0]&&c[0][1]===gl[1])return c[1];for(var d=0;d<4;d++){var n=slide(c[0],d,bl);if(!seen[n]){seen[n]=1;q.push([n,c[1].concat(d)]);}}}return null;}
    function mk(){for(var tr=0;tr<200;tr++){var bl={},nb=5+Math.floor(Math.random()*3);for(var i=0;i<nb;i++)bl[Math.floor(Math.random()*25)]=1;
        var st=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)];if(bl[st[1]*N+st[0]])continue;
        var gl=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)];if(bl[gl[1]*N+gl[0]]||(gl[0]===st[0]&&gl[1]===st[1]))continue;
        var p=bfs(st,gl,bl);if(p&&p.length>=3&&p.length<=7){blocks=bl;pos=st;goal=gl;best=p.length;return;}}
      blocks={6:1,8:1,16:1,18:1};pos=[0,0];goal=[2,2];}
    function ref(){for(var i=0;i<25;i++){var x=i%N,y=Math.floor(i/N),c=cells[i];c.textContent=blocks[i]?'📦':(x===pos[0]&&y===pos[1])?'🛢️':(x===goal[0]&&y===goal[1])?'🕳️':'';c.style.background=blocks[i]?'rgba(160,110,50,.5)':'rgba(255,255,255,.08)';}
      info.textContent='מהלכים: '+moves;}
    function go(d){if(g.dead||g.won)return;var n=slide(pos,d,blocks);if(n[0]===pos[0]&&n[1]===pos[1]){C.sfx('bad');return;}pos=n;moves++;C.sfx('pick');blip(300+moves*40,0,.08);ref();
      if(pos[0]===goal[0]&&pos[1]===goal[1]){info.textContent='החבית נכנסה לפקק!';g.later(function(){g.win('החבית הגיעה למקומה.');},400);}}
    for(var i=0;i<25;i++){cells.push(el('div','aspect-ratio:1;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:22px;border:1px solid rgba(255,255,255,.15)',null,board));}
    [[null],[0],[null],[2],[null],[3],[null],[1],[null]].forEach(function(a){if(a[0]==null){el('div','',null,pad);return;}var b=el('button',BTN+'width:100%;height:52px',AR[a[0]],pad);b.onclick=function(){go(a[0]);};});
    mk();ref();
    g.solve=function(){var p=bfs(pos,goal,blocks)||[];p.forEach(function(d){go(d);});};
  });
  /* כספת: "חיתוך החוטים" - חותכים 5 חוטים לפי רמזי סדר */
  variant('b_vault','wirecut',function(box,g){
    var NM=['אדום','כחול','ירוק','צהוב','סגול'],CL=['#d48','#48d','#4b5','#dc4','#a5d'],clues=[],cut=[],btn=[],perm;
    head(box,'✂️ חיתוך החוטים','חתכו את החוטים בסדר שמתאים לכל הרמזים. טעות מאפסת את החיתוך.');
    var cb=el('div','text-align:center;font-size:16px;line-height:1.7;color:#ffe9b0;margin:4px 0',null,box);
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:6px;justify-content:center;direction:rtl',null,box);
    function mk(){perm=[0,1,2,3,4];for(var i=4;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=perm[i];perm[i]=perm[j];perm[j]=x;}
      clues=[['adj',perm[0],perm[1]],['adj',perm[3],perm[4]],['bef',perm[1],perm[2]],['bef',perm[2],perm[3]]];
      for(var i=clues.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=clues[i];clues[i]=clues[j];clues[j]=x;}
      cb.textContent='';clues.forEach(function(c){el('div','',c[0]==='adj'?'החוט ה'+NM[c[2]]+' נחתך מיד אחרי ה'+NM[c[1]]+'.':'החוט ה'+NM[c[1]]+' נחתך לפני ה'+NM[c[2]]+'.',cb);});}
    function ok(o){return clues.every(function(c){var a=o.indexOf(c[1]),b=o.indexOf(c[2]);return c[0]==='adj'?b===a+1:a<b;});}
    function ref(){for(var i=0;i<5;i++){var d=cut.indexOf(i)>=0;btn[i].style.opacity=d?.3:1;btn[i].textContent=d?'✂ '+(cut.indexOf(i)+1):NM[i];}info.textContent='נחתכו: '+cut.length+' מתוך 5';}
    function cutw(i){if(g.dead||cut.indexOf(i)>=0)return;cut.push(i);C.sfx('pick');blip(400+cut.length*100,0,.07);ref();
      if(cut.length===5){if(ok(cut)){info.textContent='הכספת נפתחה!';g.later(function(){g.win('החוטים נחתכו.');},400);}else{info.textContent='טעות! החוטים חוברו מחדש.';C.sfx('bad');g.later(function(){cut=[];ref();},800);}}}
    for(var i=0;i<5;i++)(function(i){var b=el('button',BTN+'width:58px;height:70px;font-size:14px;background:'+CL[i]+';color:#000;font-weight:bold',null,row);btn.push(b);b.onclick=function(){cutw(i);};})(i);
    mk();ref();
    g.solve=function(){cut=[];var P=[0,1,2,3,4],found=null;(function rec(a,r){if(found)return;if(!r.length){if(ok(a))found=a.slice();return;}for(var k=0;k<r.length;k++)rec(a.concat(r[k]),r.slice(0,k).concat(r.slice(k+1)));})([],P);
      (found||perm).forEach(function(i){cutw(i);});};
  });

  /* ===== חפצים ===== */
  /* מסדרון: אגרטל עם פרח נבול ועלי כותרת נושרים */
  try{var q1=gp(-7.0,0,18.55,0),pt=[],pm=new T.MeshBasicMaterial({color:0xd0507a});
    ad(q1,gC,sm(0x4a6a8a,.5),.12,.28,.12,0,.14,0);ad(q1,gC,sm(0x3a8a3a,.8),.012,.5,.012,0,.5,0);ad(q1,gS,sm(0x7a2a4a,.8),.07,.05,.07,0,.78,0);
    ad(q1,gB,sm(0x3a8a3a,.8),.1,.01,.05,.06,.5,0);
    for(var i=0;i<3;i++)pt.push(ad(q1,gS,pm,.03,.008,.02,0,.7,0));var pv=0;
    anims.push(function(t){if(!inRoom('basement_hall'))return;pv=Math.max(0,pv-.01);for(var i=0;i<3;i++){var u=(t*(.2+pv*.5)+i/3)%1;pt[i].position.set(Math.sin(u*5+i*2)*.1,.72-u*.72,Math.cos(u*4+i)*.08);pt[i].rotation.z=u*6;}});
    item('b48_flower',-7.0,.6,18.55,.6,['פרח נבול באגרטל 🥀. עוד עלה כותרת נושר. הוא עושה את זה בדרמטיות.','הפרח נאנח. זה היה ערב טוב בשבילו, לפני שנה.','מישהו הניח כאן פרח לכבוד החג. המרתף ניסה להעריך.'],function(){pv=1;blip(500,350,.12);});
    F('flower','basement_hall');}catch(e){}
  /* חדר הדוודים: מנוע קיטור קטן עם גלגל תנופה ובוכנה */
  try{var q2=gp(-2.7,0,24.0,0),fw=new T.Group(),pr=new T.Group(),kw=0,sp2=0;
    ad(q2,gB,sm(0x333338,.6,.4),.8,.12,.4,0,.06,0);ad(q2,gC,sm(0x8a4a2a,.5,.5),.14,.34,.14,-.25,.29,0).rotation.z=PI/2;
    ad(q2,gB,sm(0x444450,.6,.4),.04,.4,.1,.12,.32,0);
    q2.add(fw);fw.position.set(.12,.42,.08);
    var fr=ad(fw,gT,sm(0x555560,.4,.6),.16,.16,.16,0,0,0);ad(fw,gB,sm(0x555560,.4,.6),.3,.03,.03,0,0,0);ad(fw,gB,sm(0x555560,.4,.6),.03,.3,.03,0,0,0);ad(fw,gS,sm(0xc8a030,.3,.7),.025,.025,.025,.14,0,.02);
    q2.add(pr);pr.position.set(-.25,.42,.08);ad(pr,gB,sm(0xb0b0b8,.3,.7),.3,.025,.025,.15,0,0);
    anims.push(function(t){if(!inRoom('b_boiler'))return;kw=Math.max(0,kw-.01);var sp=1+kw*5;sp2+=.016*sp;fw.rotation.z=-sp2;var px=Math.cos(sp2)*.14;pr.position.x=-.25+px*.4;pr.rotation.z=Math.sin(sp2)*.12;});
    item('b48_steamengine',-2.7,.5,24.0,.6,['מנוע קיטור קטן ⚙️ גלגל התנופה מסתובב לאט והבוכנה נעה קדימה ואחורה.','צ׳וף צ׳וף. הוא מניע את הכלום בצורה מרשימה מאוד.','המנוע מתאמץ. הוא מקווה שמישהו ישים לב.'],function(){kw=1;blip(220,330,.15);});
    F('steamengine','b_boiler');}catch(e){}
  /* חדר סודי: מטוטלת ניוטון */
  try{var q3=gp(10.0,0,31.2,0),nb=[],nq=0,nt=0;
    ad(q3,gB,sm(0x4a3220,.7),.9,.05,.4,0,.82,0);ad(q3,gB,sm(0x4a3220,.7),.9,.05,.4,0,1.5,0);
    for(var i=0;i<5;i++){var pv=new T.Group();pv.position.set((i-2)*.1,1.5,0);q3.add(pv);ad(pv,gC,sm(0xaaaaaa,.4,.8),.004,.32,.004,0,-.16,0);ad(pv,gS,sm(0xc8ccd4,.2,.9),.05,.05,.05,0,-.35,0);nb.push(pv);}
    for(var j=0;j<4;j++)ad(q3,gC,sm(0x777777,.4,.6),.02,.34,.02,(j%2?.43:-.43),1.16,(j<2?.17:-.17));
    anims.push(function(t){if(!inRoom('b_secret'))return;nq=Math.max(0,nq-.004);var a=Math.sin(t*(3+nq*2))*(.35+nq*.2);nb[0].rotation.z=a>0?0:a;nb[4].rotation.z=a>0?a:0;});
    item('b48_cradle',10.0,1.0,31.2,.8,['מטוטלת ניוטון 🎱 חמישה כדורים. הראשון מכה והאחרון מזנק. פיזיקה היא גם ריקוד.','טק טק טק. הקצב קבוע. אפילו התקווה לא כל כך עקבית.','כדור אחד מפיל, כדור אחד קם. כך גם בכל חנוכה.'],function(){nq=1;blip(1500,1800,.06);});
    F('cradle','b_secret');}catch(e){}
  /* כביסה: ארון ישן עם דלת שנפתחת וסוגרת */
  try{var q4=gp(-11.3,0,30.5,0),dr=new T.Group();
    ad(q4,gB,sm(0x5a3a22,.9),.9,1.7,.4,0,.85,0);ad(q4,gB,sm(0x3a2412,.9),.8,1.6,.02,0,.85,.2);
    q4.add(dr);dr.position.set(-.4,.85,.21);ad(dr,gB,sm(0x6a4428,.9),.8,1.6,.03,.4,0,0);ad(dr,gS,sm(0xc8a030,.4,.6),.03,.03,.03,.7,0,.03);
    var ds=0;anims.push(function(t){if(!inRoom('b_laundry'))return;ds=Math.max(0,ds-.008);var o=Math.max(0,Math.sin(t*.5))*.15+ds*1.0;dr.rotation.y=-o;});
    item('b48_wardrobe',-11.3,1.0,30.7,.8,['ארון ישן 🚪. הדלת חורקת קצת פתוחה וקצת סגורה, ללא החלטה.','בפנים תלוי מעיל אחד. לא של אף אחד מכם, וזה מדאיג קצת.','קריייק. הארון נושם. כנראה רק נשמע ככה.'],function(){ds=1;blip(200,150,.3);});
    F('wardrobe','b_laundry');}catch(e){}
  }catch(e){console.error('r48_basement',e);}
});
