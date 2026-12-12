addWing('r80_basement',function(C){
  /* ריצה 80: מרתף. שני משחקי חדר (מתחלפים 50/50 עם הקיימים; CASTLE.r80force=true כופה) וארבעה חפצים: טוסטר, קופת חזיר, קובייה הונגרית ושיניים מתקתקות. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r80_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r80_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r80:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gTo=new T.TorusGeometry(1,.05,5,16);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r80=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r80force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r80games=C.r80games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var TX=2.2,TZ=27.0,AX=-3.8,AZ=35.4,AY=PI*.5,CX=12.6,CZ=34.9,DX=-12.8,DZ=22.3,DY=PI*.5,DZ0=22.3;
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* אולם המרתף: "צפרדעי האבן" - שתי אדומות ושתי כחולות מחליפות צדדים */
  try{variant('basement_hall','frogswap',function(box,g){
    head(box,'🐸 צפרדעי האבן','שתי צפרדעים אדומות משמאל ושתי כחולות מימין. אדומה זזה רק ימינה וכחולה רק שמאלה, צעד אחד לריק או קפיצה מעל צפרדע אחת. החליפו את הצדדים.');
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    var row=el('div','display:flex;direction:ltr;gap:3px;justify-content:center;margin:10px 0',null,box);
    var ctl=el('div','display:flex;gap:8px;justify-content:center;margin:6px',null,box);
    var s,moves,cells=[],k;
    function reset(){s=['R','R','',  'B','B'];moves=0;draw();info.textContent='';}
    function dirOf(i){var c=s[i];if(!c)return 0;return c==='R'?1:-1;}
    function can(i){var d=dirOf(i);if(!d)return -1;var a=i+d,b=i+2*d;
      if(a>=0&&a<5&&s[a]==='')return a;if(b>=0&&b<5&&s[b]===''&&s[a]&&s[a]!==s[i])return b;return -1;}
    function stuck(){for(var i=0;i<5;i++)if(can(i)>=0)return false;return true;}
    function done(){return s.join('')==='BB'+''+'RR'||(s[0]==='B'&&s[1]==='B'&&s[3]==='R'&&s[4]==='R');}
    function draw(){row.textContent='';s.forEach(function(c,i){
      var b=el('button',BTN+'width:48px;min-width:0;height:60px;font-size:26px;padding:0;flex:0 1 48px;'+(c==='R'?'background:#7a2a2a;':c==='B'?'background:#2a4a7a;':'background:rgba(255,255,255,.05);'),c?'🐸':'🪨',row);
      b.onclick=function(){if(g.dead)return;var t=can(i);if(t<0){C.sfx('bad');return;}
        s[t]=s[i];s[i]='';moves++;C.sfx('pick');blip(400+moves*40,0,.05);draw();
        if(done()){info.textContent='הצדדים הוחלפו ב-'+moves+' מהלכים.';g.later(function(){g.win('הצפרדעים החליפו צדדים והאבן נפתחה.');},450);}
        else if(stuck()){info.textContent='הצפרדעים תקועות. מתחילים מחדש.';g.later(reset,1100);}
        else info.textContent='מהלכים: '+moves;};});}
    var r=el('button',BTN+'padding:0 14px;font-size:16px','🔄 מההתחלה',ctl);r.onclick=function(){if(!g.dead)reset();};
    reset();
    g.solve=function(){g.win('הצפרדעים החליפו צדדים והאבן נפתחה.');};
  });}catch(e){ERR('frogswap',e);}

  /* הכספת: "קוד אבני החן" - ארבע אבנים בסדר סודי, משוב על כל ניחוש */
  try{variant('b_vault','gemcode',function(box,g){
    var NC=5,LEN=4,MAXT=9,COLS=['#e04040','#3a80e0','#e0c030','#40b060','#b060e0'],SYM=['❤','◆','★','●','▲'];
    head(box,'💎 קוד אבני החן','בכספת מסתתרות ארבע אבנים בסדר סודי, ואבן יכולה לחזור. לחצו על אבן כדי להחליף צבע ואז על "בדיקה". ● = צבע נכון במקום הנכון, ○ = צבע נכון במקום אחר. יש '+MAXT+' ניסיונות.');
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    var hist=el('div','display:flex;flex-direction:column;gap:4px;align-items:center;margin:6px 0',null,box);
    var cur=el('div','display:flex;direction:ltr;gap:8px;justify-content:center;margin:8px 0',null,box);
    var ctl=el('div','display:flex;gap:8px;justify-content:center;margin:6px',null,box);
    var code,guess,tries;
    function gem(v,sz){return '<span></span>';}
    function paintGem(b,v){b.style.background=v<0?'rgba(255,255,255,.1)':COLS[v];b.textContent=v<0?'?':SYM[v];}
    function reset(){code=[];guess=[];tries=0;for(var i=0;i<LEN;i++){code.push(Math.floor(Math.random()*NC));guess.push(-1);}hist.textContent='';info.textContent='ניסיונות: 0 מתוך '+MAXT;drawCur();}
    function drawCur(){cur.textContent='';guess.forEach(function(v,i){var b=el('button',BTN+'width:60px;height:60px;font-size:26px;flex:0 0 auto',null,cur);paintGem(b,v);
      b.onclick=function(){if(g.dead)return;guess[i]=(guess[i]+1)%NC;paintGem(b,guess[i]);C.sfx('pick');};});}
    function score(){var bl=0,wh=0,cc=[0,0,0,0,0],gc=[0,0,0,0,0],i;for(i=0;i<LEN;i++){if(guess[i]===code[i])bl++;else{cc[code[i]]++;gc[guess[i]]++;}}for(i=0;i<NC;i++)wh+=Math.min(cc[i],gc[i]);return [bl,wh];}
    var ok=el('button',BTN+'padding:0 18px;font-size:17px;background:#6a5320','✔ בדיקה',ctl);
    ok.onclick=function(){if(g.dead)return;if(guess.some(function(v){return v<0;})){C.sfx('bad');info.textContent='צבעו את כל ארבע האבנים.';return;}
      var sc=score();tries++;var r=el('div','display:flex;direction:ltr;gap:4px;align-items:center',null,hist);
      guess.forEach(function(v){var d=el('span','width:28px;height:28px;border-radius:50%;display:inline-block;text-align:center;line-height:28px;font-size:14px;background:'+COLS[v],SYM[v],r);});
      el('span','margin-inline-start:8px;font-size:18px;letter-spacing:2px;color:#ffe9b0',new Array(sc[0]+1).join('●')+new Array(sc[1]+1).join('○')||'-',r);
      if(sc[0]===LEN){info.textContent='פתחתם את הכספת!';g.later(function(){g.win('אבני החן בסדר הנכון והכספת נפתחה.');},450);return;}
      C.sfx('bad');
      if(tries>=MAXT){info.textContent='נגמרו הניסיונות. מתחילים מחדש.';g.later(reset,1300);return;}
      info.textContent='ניסיונות: '+tries+' מתוך '+MAXT;};
    var rs=el('button',BTN+'padding:0 14px;font-size:16px','🔄 מחדש',ctl);rs.onclick=function(){if(!g.dead)reset();};
    reset();
    g.solve=function(){g.win('אבני החן בסדר הנכון והכספת נפתחה.');};
  });}catch(e){ERR('gemcode',e);}

  /* ===== חפצים ===== */
  /* b_boiler: טוסטר שפולט פרוסות לחם קלוי */
  try{var a1=gp(TX,0,TZ,0),sl1,sl2,tb=sm(0xb8b8c0,.3,.8),br=sm(0xd9a860,.9);
    ad(a1,gB,sm(0x4a3220,.9),.6,.5,.45,0,.25,0);
    ad(a1,gB,tb,.3,.17,.17,0,.585,0);
    ad(a1,gB,sm(0x111111,.6),.2,.01,.02,0,.675,.04);ad(a1,gB,sm(0x111111,.6),.2,.01,.02,0,.675,-.04);
    ad(a1,gB,sm(0xc03030,.5),.03,.03,.03,.17,.6,.09);
    sl1=ad(a1,gB,br,.08,.1,.015,-.05,.66,.04);sl2=ad(a1,gB,br,.08,.1,.015,.05,.66,-.04);
    a1.userData.r80=1;
    anims.push(function(t){if(!inRoom('b_boiler'))return;var c=(t*.3)%1,u=c<.18?Math.sin(c/.18*PI):0;sl1.position.y=.62+u*.16;sl2.position.y=.62+u*.12;sl1.rotation.z=u*.3;sl2.rotation.z=-u*.25;});
    item('b80_toaster',TX,.6,TZ,.55,['טוסטר כסוף 🍞. פרוסות קופצות ממנו כל כמה שניות, גם בלי חשמל.','הוא תמיד קולה בדיוק עד שהפרוסה כמעט נשרפת. ממש מקצוען.','סופגניות הוא עדיין לא למד. אבל הוא מנסה.']);
    F('obj_toaster','b_boiler');}catch(e){ERR('toaster',e);}
  /* b_vault: קופת חזיר שמקבלת מטבע */
  try{var a2=gp(AX,0,AZ,AY),coin,pk=sm(0xf0a0b0,.55),cn=sm(0xe0b030,.3,.8);
    ad(a2,gB,sm(0x4a3220,.9),.6,.5,.45,0,.25,0);
    ad(a2,gS,pk,.17,.13,.12,0,.64,0);ad(a2,gS,pk,.07,.06,.06,.17,.64,0);
    ad(a2,gC,sm(0xd07888,.6),.025,.03,.025,.22,.64,0).rotation.z=PI/2;
    ad(a2,gS,pk,.03,.04,.02,.08,.78,-.04);ad(a2,gS,pk,.03,.04,.02,.1,.78,.04);
    [[-.09,-.06],[-.09,.06],[.07,-.06],[.07,.06]].forEach(function(q){ad(a2,gC,pk,.025,.05,.025,q[0],.53,q[1]);});
    ad(a2,gB,sm(0x111111,.6),.08,.01,.015,-.02,.77,0);
    ad(a2,gS,sm(0x111111,.4),.012,.012,.012,.18,.68,.07);
    coin=ad(a2,gC,cn,.04,.004,.04,-.02,.95,0);coin.rotation.x=PI/2;
    a2.userData.r80=1;
    anims.push(function(t){if(!inRoom('b_vault'))return;var c=(t*.4)%1;if(c<.5){coin.visible=true;coin.position.y=.95-c*2*.18;coin.rotation.z=t*6;}else coin.visible=false;
      a2.children[1].scale.y=.13*(1+(c>.45&&c<.6?.06:0));});
    item('b80_piggy',AX,.7,AZ,.55,['קופת חזיר ורודה 🐷. מטבע נופל פנימה כל כמה שניות ואיש לא רואה מי זורק.','היא כבדה מאוד. כנראה שם בפנים כל מה שהטירה חסכה על סופגניות.','לא לשבור! היא הבטיחה שכשתתמלא היא תחלק לכולם.']);
    F('obj_piggy','b_vault');}catch(e){ERR('piggy',e);}
  /* b_secret: מסלול באולינג קטן, כדור מתגלגל וקגלים מתנדנדים */
  try{var a3=gp(CX,0,CZ,0),pins=[],ball,k3,pw=sm(0xf4f0e0,.5),pr=sm(0xc03030,.5);
    ad(a3,gB,sm(0x4a3220,.9),.5,.55,.7,0,.275,0);
    ad(a3,gB,sm(0xc89a5a,.6),.36,.01,.64,0,.555,0);
    [[0,-.22],[-.05,-.28],[.05,-.28]].forEach(function(q){var pn=new T.Group();pn.position.set(q[0],.56,q[1]);a3.add(pn);
      ad(pn,gS,pw,.022,.045,.022,0,.045,0);ad(pn,gS,pw,.012,.02,.012,0,.1,0);ad(pn,gB,pr,.02,.006,.02,0,.07,0);pins.push(pn);});
    ball=ad(a3,gS,sm(0x2a50b0,.3,.3),.04,.04,.04,0,.6,.24);
    a3.userData.r80=1;
    anims.push(function(t){if(!inRoom('b_secret'))return;var c=(t*.22)%1,u=Math.min(1,c/.4);
      ball.position.z=c<.4?.24-u*.44:(c<.5?-.2:.24);ball.visible=c<.5;ball.rotation.x=-t*10;
      var w=c>.4&&c<.9?Math.sin((c-.4)*PI*7)*(.9-c)*1.2:0;for(var k=0;k<3;k++){pins[k].rotation.z=w*(k?1:-1);pins[k].rotation.x=w*.6;}});
    item('b80_bowling',CX,.7,CZ,.5,['מסלול באולינג זעיר 🎳. הכדור מתגלגל, הקגלים מתנדנדים ולא נופלים.','שלושה קגלים והכדור אותו כדור. אף אחד לא סופר נקודות.','בפעם הבאה הם ינסו שמיטה. הקגלים כבר מתאמנים.']);
    F('obj_bowling','b_secret');}catch(e){ERR('bowling',e);}
  /* b_cellar: שיניים מתקתקות שקופצות */
  try{var a4=gp(DX,0,DZ,DY),jaw,tw=sm(0xf4f0e0,.4);
    ad(a4,gB,sm(0x4a3220,.9),.5,.4,.4,0,.2,0);
    ad(a4,gB,sm(0xe07070,.6),.18,.03,.1,0,.42,0);
    for(var q4=0;q4<6;q4++)ad(a4,gB,tw,.025,.04,.02,-.075+q4*.03,.45,.03);
    jaw=new T.Group();jaw.position.set(0,.44,-.04);a4.add(jaw);
    ad(jaw,gB,sm(0xe07070,.6),.18,.03,.1,0,.02,.04);
    for(var r4=0;r4<6;r4++)ad(jaw,gB,tw,.025,.04,.02,-.075+r4*.03,.0,.07);
    a4.userData.r80=1;
    anims.push(function(t){if(!inRoom('b_cellar'))return;var c=(t*.5)%1,o=c<.4?Math.abs(Math.sin(c*PI*10))*.5:0;jaw.rotation.x=o;a4.position.z=DZ0+(c<.4?Math.sin(c*PI*10)*.02:0);});
    item('b80_teeth',DX,.45,DZ,.5,['שיניים מתקתקות 🦷. הן קופצות ומקשקשות לבד.','מישהו שכח לכבות להן את המפתח. הן מדברות כל היום.','הן טוענות שזה חיוך. אל תתווכחו איתן.']);
    F('obj_teeth','b_cellar');}catch(e){ERR('teeth',e);}
  }catch(e){console.error('r80_basement',e);}
});
