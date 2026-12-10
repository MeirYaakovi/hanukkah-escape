addWing('r33_basement',function(C){
  /* ריצה 32: מרתף. שני משחקי חדר חדשים (50/50 עם הקיים; CASTLE.r33force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r33_'+k]=room;C.feats.push('r33:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r33=1;scene.add(g);return g;}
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
      if(old&&!C.r33force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=(c&&(!c.isR24||c.roomId===id))?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* יקב: "צינורות היין" - מסובבים אריחי צינור במשבצות 3x3 כדי לחבר את הכניסה מימין ליציאה */
  variant('b_cellar','winepipes',function(box,g){
    head(box,'🍷 צינורות היין','היין נכנס מהחבית משמאל (▶) ואמור להגיע לגביע מימין (🍷). לחצו על אריח כדי לסובב אותו, וחברו צינור רציף.');
    var DR=[-1,0,1,0],DC=[0,1,0,-1],i,r,c,path=null;
    var r0=Math.floor(Math.random()*3),r1=Math.floor(Math.random()*3);
    function dfs(rr,cc,vis,p){p.push([rr,cc]);vis[rr*3+cc]=1;if(rr===r1&&cc===2)return true;
      var o=[0,1,2,3].sort(function(){return Math.random()-.5;});
      for(var k=0;k<4;k++){var nr=rr+DR[o[k]],nc=cc+DC[o[k]];if(nr<0||nr>2||nc<0||nc>2||vis[nr*3+nc])continue;if(dfs(nr,nc,vis,p))return true;}
      p.pop();vis[rr*3+cc]=0;return false;}
    path=[];dfs(r0,0,{},path);
    var kind=[],rot=[],sol=[];
    for(i=0;i<9;i++){kind[i]=Math.random()<.5?0:1;rot[i]=Math.floor(Math.random()*4);sol[i]=-1;}
    function opn(k,rt){var b=k?[0,1]:[0,2];return b.map(function(s){return (s+rt)%4;});}
    path.forEach(function(p,n){var inS=n===0?3:(function(){var q=path[n-1];for(var s=0;s<4;s++)if(q[0]+DR[s]===p[0]&&q[1]+DC[s]===p[1])return (s+2)%4;})();
      var outS=n===path.length-1?1:(function(){var q=path[n+1];for(var s=0;s<4;s++)if(p[0]+DR[s]===q[0]&&p[1]+DC[s]===q[1])return s;})();
      var j=p[0]*3+p[1];kind[j]=(inS+2)%4===outS?0:1;
      for(var t=0;t<4;t++){var o=opn(kind[j],t);if(o.indexOf(inS)>=0&&o.indexOf(outS)>=0){sol[j]=t;break;}}});
    function check(){var rr=r0,cc=0,en=3;for(var st=0;st<12;st++){var j=rr*3+cc,o=opn(kind[j],rot[j]);if(o.indexOf(en)<0)return false;
      var ex=o[0]===en?o[1]:o[0];if(ex===1&&cc===2&&rr===r1)return true;rr+=DR[ex];cc+=DC[ex];if(rr<0||rr>2||cc<0||cc>2)return false;en=(ex+2)%4;}return false;}
    var pj=path.map(function(p){return p[0]*3+p[1];});
    if(check())rot[pj[0]]=(rot[pj[0]]+1)%4;
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var wrap=el('div','display:flex;justify-content:center;align-items:center;gap:6px;direction:ltr',null,box);
    var lm=el('div','display:grid;grid-template-rows:repeat(3,72px);gap:6px;font-size:26px;align-items:center',null,wrap);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:6px',null,wrap);
    var rm=el('div','display:grid;grid-template-rows:repeat(3,72px);gap:6px;font-size:26px;align-items:center',null,wrap);
    for(r=0;r<3;r++){el('div','',r===r0?'▶':'',lm);el('div','',r===r1?'🍷':'',rm);}
    var cs=[],ends=[[0,-17],[17,0],[0,17],[-17,0]];
    function ref(){cs.forEach(function(b,j){var o=opn(kind[j],rot[j]),s='<svg width="64" height="64" viewBox="-20 -20 40 40" style="pointer-events:none">';
      o.forEach(function(sd){var e=ends[sd];s+='<line x1="0" y1="0" x2="'+(e[0]*1.17)+'" y2="'+(e[1]*1.17)+'" stroke="#c88a3a" stroke-width="9" stroke-linecap="butt"/>';});
      s+='<circle r="6" fill="#e0a850"/></svg>';b.innerHTML=s;});}
    for(i=0;i<9;i++)(function(j){var b=el('button',BTN+'width:72px;height:72px;background:rgba(40,20,10,.7);display:flex;align-items:center;justify-content:center','',grid);cs.push(b);
      b.onclick=function(){if(g.dead)return;rot[j]=(rot[j]+1)%4;C.sfx('pick');blip(300+rot[j]*60,0,.06);ref();
        if(check()){info.textContent='היין זורם!';g.later(function(){g.win('הצינור מחובר והיין זורם.');},400);}else info.textContent='';};})(i);
    ref();
    g.solve=function(){pj.forEach(function(j){rot[j]=sol[j];});ref();if(check())g.win('הצינור מחובר והיין זורם.');};
  });
  /* מסדרון: "אותיות הלפיד" - מסדרים אותיות מעורבבות למילה מהחג, 3 מילים */
  variant('basement_hall','torchletters',function(box,g){
    head(box,'🔥 אותיות הלפיד','האותיות על הלפידים התערבבו. לחצו עליהן לפי הסדר כדי לכתוב מילה מהחג. הרמז באימוג׳י. שלוש מילים.');
    var POOL=[['חנוכה','🕎'],['סביבון','🌀'],['מכבים','⚔️'],['גבורה','💪'],['נרות','🕯️'],['שמנים','🫒'],['סופגניה','🍩']];
    var W=POOL.slice().sort(function(){return Math.random()-.5;}).slice(0,3),rd=0,typed=[],used=[],letters=[];
    var info=el('div','text-align:center;font-size:18px;min-height:26px;color:#ffe9b0;margin:4px 0','',box);
    var out=el('div','text-align:center;font-size:30px;min-height:44px;letter-spacing:4px;color:#fff;direction:rtl;margin:4px 0','',box);
    var row=el('div','display:flex;flex-wrap:wrap;gap:8px;justify-content:center;direction:rtl',null,box);
    var rs=el('button',BTN+'margin:10px auto 0;display:block;padding:0 18px;font-size:16px','🔄 מחיקה',box);
    function mix(w){var a=w.split(''),t=0;do{a.sort(function(){return Math.random()-.5;});t++;}while(a.join('')===w&&t<20);return a;}
    function build(){row.textContent='';typed=[];used=[];letters=mix(W[rd][0]);out.textContent='';info.textContent='מילה '+(rd+1)+' מתוך 3  '+W[rd][1]+'  ('+W[rd][0].length+' אותיות)';
      letters.forEach(function(ch,i){var b=el('button',BTN+'width:54px;height:54px;font-size:26px;background:rgba(255,160,40,.2)',ch,row);b.onclick=function(){tap(i);};});}
    function refb(){Array.prototype.forEach.call(row.children,function(b,i){b.style.opacity=used[i]?'.3':'1';});out.textContent=typed.join('');}
    function tap(i){if(g.dead||used[i])return;used[i]=1;typed.push(letters[i]);C.sfx('pick');blip(400+typed.length*70,0,.06);refb();
      if(typed.length===W[rd][0].length){if(typed.join('')===W[rd][0]){rd++;if(rd>=3){g.later(function(){g.win('הלפידים נדלקו.');},400);}else{info.textContent='נכון!';build();}}
        else{C.sfx('bad');info.textContent='לא מדויק. נסו שוב.';g.later(function(){build();},700);}}}
    rs.onclick=function(){if(!g.dead&&rd<3)build();};
    build();
    g.solve=function(){var guard=0;while(!g.won&&rd<3&&guard++<9){var w=W[rd][0],cur=rd;typed=[];used=[];for(var k=0;k<w.length&&rd===cur;k++){for(var i=0;i<letters.length;i++)if(!used[i]&&letters[i]===w[k]){tap(i);break;}}if(rd===cur)build();}};
  });

  /* ===== חפצים ===== */
  /* כביסה: סליל חוט על ארגז, מסתובב ומשחרר חוט */
  try{var q1=gp(-12.4,0,36.4,.4),sp=new T.Group(),sw=new T.Group(),sg=0;
    q1.scale.setScalar(1.5);ad(q1,gB,sm(0x7a5230,.9),.5,.36,.5,0,.18,0);q1.add(sw);sw.position.set(0,.5,0);sw.rotation.z=PI/2;sw.add(sp);
    ad(sp,gC,sm(0xd8b078,.7),.19,.03,.19,0,.14,0);ad(sp,gC,sm(0xd8b078,.7),.19,.03,.19,0,-.14,0);ad(sp,gC,sm(0xc02838,.6),.13,.25,.13,0,0,0);
    ad(q1,gC,sm(0xc02838,.6),.012,.3,.012,.22,.38,.05).rotation.z=.9;ad(q1,gC,sm(0xb0b0b8,.3,.8),.008,.22,.008,-.12,.47,.08).rotation.z=.3;
    anims.push(function(t){if(!inRoom('b_laundry'))return;sg=Math.max(0,sg-.012);sp.rotation.y=t*(.4+sg*6);});
    item('b33_spool',-12.4,.5,36.4,.7,['סליל חוט אדום 🧵 על ארגז. הוא מסתובב לאט, מחכה לתפר הבא.','"החוט נגמר?" הסליל מצחקק. "אני רק מתחיל".','מחט ליד הסליל. עדיף לא לשבת עליה.'],function(){sg=1;blip(520,380,.1);});
    F('spool','b_laundry');}catch(e){}
  /* מחבוא: עיניים זוהרות מצמצות בחור בקיר */
  try{var q2=gp(13.62,0,33.4,-PI/2),ey=[],em=new T.MeshBasicMaterial({color:0xffd040}),pm=new T.MeshBasicMaterial({color:0x100800}),ew=0;
    ad(q2,gB,sm(0x080604,1),.8,.5,.04,0,.85,0);
    for(var j=0;j<2;j++){var eg=new T.Group();eg.position.set(-.16+j*.32,.87,.03);q2.add(eg);ad(eg,gS,em,.07,.07,.02,0,0,0);ad(eg,gB,pm,.015,.06,.01,0,0,.02);ey.push(eg);}
    anims.push(function(t){if(!inRoom('b_secret'))return;ew=Math.max(0,ew-.01);var u=(t*.35)%1,bl=u>.93?Math.max(.05,Math.abs(u-.965)*28):1;if(ew>0)bl=0;
      for(var k=0;k<2;k++){ey[k].scale.y=bl;ey[k].position.x=-.16+k*.32+Math.sin(t*.5)*.03;}});
    item('b33_eyes',13.5,.85,33.4,.7,['שתי עיניים זוהרות 👀 בחור בקיר. הן מצמצות בזמן.','העיניים נעלמו ברגע! ואז חזרו. אולי זה סתם עכבר סקרן.','"אני לא מסתכל", לוחש מישהו מהחור.'],function(){ew=1.5;blip(180,140,.2);});
    F('eyes','b_secret');}catch(e){}
  /* מחסן: תוף צעצוע עם מקלות מתופפים */
  try{var q3=gp(8.6,0,28.4,0),dk=[new T.Group(),new T.Group()],dt=0,dsk=sm(0xf0e8d0,.6);
    ad(q3,gC,sm(0xb02828,.6),.24,.32,.24,0,.16,0);ad(q3,gC,dsk,.245,.012,.245,0,.325,0);ad(q3,gC,sm(0xd0a030,.4,.6),.25,.015,.25,0,.02,0);ad(q3,gC,sm(0xd0a030,.4,.6),.25,.015,.25,0,.3,0);
    for(var j=0;j<2;j++){q3.add(dk[j]);dk[j].position.set(-.1+j*.2,.55,0);ad(dk[j],gC,sm(0xc09060,.7),.012,.2,.012,0,0,0);ad(dk[j],gS,sm(0xc09060,.7),.025,.025,.025,0,-.1,0);}
    anims.push(function(t){if(!inRoom('b_storage'))return;dt=Math.max(0,dt-.012);var f=dt>0?14:2.2,a=dt>0?.55:.12;dk[0].rotation.z=Math.max(0,Math.sin(t*f))*a;dk[1].rotation.z=-Math.max(0,Math.sin(t*f+PI))*a;});
    item('b33_drum',8.6,.4,28.4,.7,['תוף צעצוע 🥁 אדום. המקלות מחכים לתור שלהם.','רם-פם-פם! התוף הכי קטן ברעש שלו.','"בלי התעוררות לפני שמונה בבוקר", כתוב עליו.'],function(){dt=2;blip(180,120,.1);blip(240,0,.1);});
    F('drum','b_storage');}catch(e){}
  /* דוד: פעמון משיכה עם חבל */
  try{var q4=gp(2.3,-.75,21.95,0),bp=new T.Group(),bn=0,bm=sm(0xc8902a,.35,.8);
    ad(q4,gB,sm(0x3a2a1a,.9),.3,.4,.04,0,2.3,0);ad(q4,gB,sm(0x3a2a1a,.9),.04,.04,.3,0,2.5,.15);q4.add(bp);bp.position.set(0,2.46,.28);
    ad(bp,gK,bm,.14,.2,.14,0,-.12,0).scale.set(.14,.2,.14);ad(bp,gS,bm,.03,.03,.03,0,-.24,0);ad(bp,gC,sm(0x8a6a3a,.9),.012,.5,.012,.1,-.35,0);ad(bp,gS,sm(0x8a5a2a,.7),.04,.05,.04,.1,-.62,0);
    anims.push(function(t){if(!inRoom('b_boiler'))return;bn=Math.max(0,bn-.008);bp.rotation.z=Math.sin(t*1.1)*.03+Math.sin(t*9)*bn*.4;});
    item('b33_bellrope',2.3,1.3,22.1,.8,['פעמון עם חבל משיכה 🔔. מי שמושך מקבל צלצול.','דינג-דונג! אף אחד לא בא. הדוד רק מתפרץ בפנים.','החבל מתנדנד אחרי הצלצול. הפעמון עדיין שולט.'],function(){bn=1;blip(880,660,.25);blip(1100,0,.2);});
    F('bellrope','b_boiler');}catch(e){}
  }catch(e){console.error('r33_basement',e);}
});
