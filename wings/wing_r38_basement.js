/* wing_r38_basement */
addWing('r38_basement',function(C){
  /* ריצה 33: מרתף. שני משחקים חדשים (50/50; CASTLE.r38force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r38_'+k]=room;C.feats.push('r38:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5),gT=new T.TorusGeometry(1,.14,5,14);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r38=1;scene.add(g);return g;}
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
      if(old&&!C.r38force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;
    C.r38games=C.r38games||{};C.r38games[id]=nf;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR24?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* כביסה: "ערימת הכביסה" - הפיכת קדימה של ערימה (פנקייק), הקטן למעלה */
  variant('b_laundry','laundrystack',function(box,g){
    head(box,'🧺 ערימת הכביסה','לחצו על פריט כדי להפוך את כל הערימה מהראש ועד אליו. סדרו מהקטן למעלה עד הגדול למטה.');
    var N=5,a,info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var col=el('div','display:flex;flex-direction:column;gap:4px;align-items:center',null,box),cs=[],mv=0;
    function shuf(){var t=0;do{a=[1,2,3,4,5];for(var i=N-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}t++;}while(a.join('')==='12345'&&t<9);}
    function ref(){for(var i=0;i<N;i++){var c=cs[i];c.style.width=(40+a[i]*36)+'px';c.textContent=['','🧦','👕','👖','🧥','🛏️'][a[i]]+' '+a[i];}info.textContent='מהלכים: '+mv;}
    function flip(i){if(g.dead||i<1&&false)return;var p=a.slice(0,i+1).reverse();a=p.concat(a.slice(i+1));mv++;ref();C.sfx('pick');blip(300+i*70,0,.07);
      if(a.join('')==='12345'){info.textContent='הכביסה מסודרת!';g.later(function(){g.win('הכביסה סודרה.');},400);}}
    for(var i=0;i<N;i++)(function(i){var c=el('button',BTN+'height:44px;font-size:18px',null,col);cs.push(c);c.onclick=function(){flip(i);};})(i);
    shuf();ref();
    g.solve=function(){for(var e=N-1;e>0;e--){var m=0;for(var i=1;i<=e;i++)if(a[i]>a[m])m=i;if(m!==e){if(m>0)flip(m);flip(e);}}};
  });
  /* חדר הדוודים: "הצפת הצינורות" - צביעת האזור מהפינה, כל הרשת בצבע אחד במספר מהלכים מוגבל */
  variant('b_boiler','pipeflood',function(box,g){
    var W=5,LIM=16,EM=['🟥','🟦','🟩','🟨'],CL=['#c44','#47c','#4a5','#cb4'];
    head(box,'🔧 הצפת הצינורות','לחצו על צבע כדי לצבוע את האזור שמתחיל בפינה השמאלית העליונה. צבעו את כל הרשת בצבע אחד תוך '+LIM+' מהלכים.');
    var gr,left,info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var board=el('div','display:grid;grid-template-columns:repeat('+W+',40px);gap:3px;justify-content:center;direction:ltr',null,box),cells=[];
    var pal=el('div','display:flex;gap:6px;justify-content:center;margin-top:8px;direction:ltr',null,box);
    function newb(){gr=[];for(var i=0;i<W*W;i++)gr.push(Math.floor(Math.random()*4));left=LIM;}
    function ref(){for(var i=0;i<W*W;i++){cells[i].style.background=CL[gr[i]];}info.textContent='מהלכים שנותרו: '+left;}
    function reg(){var s=[0],seen={0:1},c=gr[0];while(s.length){var i=s.pop(),x=i%W,y=(i-x)/W;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var nx=x+d[0],ny=y+d[1];if(nx<0||ny<0||nx>=W||ny>=W)return;var j=ny*W+nx;if(!seen[j]&&gr[j]===c){seen[j]=1;s.push(j);}});}return Object.keys(seen).map(Number);}
    function done(){return reg().length===W*W;}
    function pick(c){if(g.dead||c===gr[0])return;var r=reg();r.forEach(function(i){gr[i]=c;});left--;ref();C.sfx('pick');blip(250+c*90,0,.07);
      if(done()){info.textContent='הכול זורם!';g.later(function(){g.win('הצינורות הוצפו.');},400);}
      else if(left<=0){info.textContent='נגמרו המהלכים. לוח חדש.';C.sfx('bad');g.later(function(){newb();ref();},800);}}
    for(var i=0;i<W*W;i++){var c=el('div','width:40px;height:40px;border-radius:6px',null,board);cells.push(c);}
    for(var k=0;k<4;k++)(function(k){var b=el('button',BTN+'width:52px;background:'+CL[k],EM[k],pal);b.onclick=function(){pick(k);};})(k);
    newb();ref();
    g.solve=function(){var tries=0;while(!g.won&&tries<40){if(left<=0||done()){if(done())break;newb();ref();tries++;}
      var best=-1,bs=-1;for(var c=0;c<4;c++){if(c===gr[0])continue;var sv=gr.slice(),r=reg();r.forEach(function(i){gr[i]=c;});var n=reg().length;gr=sv;if(n>bs){bs=n;best=c;}}
      if(best<0)break;pick(best);}};
  });

  /* ===== חפצים ===== */
  /* מסדרון: עטלף תלוי הפוך מהתקרה */
  try{var q1=gp(7.0,0,19.7,0),bt=new T.Group(),wl=new T.Group(),wr=new T.Group(),bm=new T.MeshBasicMaterial({color:0x4a4a62});
    ad(q1,gC,sm(0x555560,.5,.5),.01,.3,.01,0,2.85,0);ad(q1,gB,sm(0x555560,.5,.5),.28,.02,.04,0,3.0,0);
    q1.add(bt);bt.position.set(0,2.55,0);ad(bt,gS,bm,.07,.12,.06,0,-.1,0);ad(bt,gS,bm,.05,.05,.05,0,-.24,0);
    ad(bt,gK,bm,.015,.04,.015,-.025,-.29,0);ad(bt,gK,bm,.015,.04,.015,.025,-.29,0);
    ad(bt,gS,new T.MeshBasicMaterial({color:0xff4040}),.008,.008,.008,-.02,-.25,.04);ad(bt,gS,new T.MeshBasicMaterial({color:0xff4040}),.008,.008,.008,.02,-.25,.04);
    bt.add(wl);bt.add(wr);ad(wl,gB,bm,.14,.1,.01,-.09,-.1,0);ad(wr,gB,bm,.14,.1,.01,.09,-.1,0);
    var bf=0;anims.push(function(t){if(!inRoom('basement_hall'))return;bf=Math.max(0,bf-.012);bt.rotation.z=Math.sin(t*1.1)*.08+(bf?Math.sin(t*15)*.2*bf:0);var f=bf>0?Math.sin(t*22)*.6*bf:0;wl.rotation.z=f;wr.rotation.z=-f;});
    item('b38_bat',7.0,2.4,19.7,.9,['עטלף תלוי הפוך 🦇. הוא טוען שככה העולם נראה הגיוני יותר.','העטלף מסתכל עליכם בעין אחת ונרדם שוב. מקנא.','"שקט", לוחש העטלף. "אני באמצע מדיטציה".'],function(){bf=1;blip(900,1200,.1);blip(1100,800,.1);});
    F('bat','basement_hall');}catch(e){}
  /* כספת: שעון קיר מתקתק */
  try{var q2=gp(-3.2,0,37.55,PI),hm=new T.Group(),hh=new T.Group();
    ad(q2,gC,sm(0x6a4a1a,.6,.4),.28,.02,.28,0,2.0,0).rotation.x=PI/2;ad(q2,gC,sm(0xf0e8d0,.8),.24,.02,.24,0,2.0,.012).rotation.x=PI/2;
    for(var i=0;i<4;i++){var a=i*PI/2;ad(q2,gB,sm(0x201810,.8),.015,.04,.01,Math.sin(a)*.2,2.0+Math.cos(a)*.2,.03);}
    q2.add(hm);hm.position.set(0,2.0,.04);ad(hm,gB,sm(0x201810,.8),.012,.2,.008,0,.09,0);q2.add(hh);hh.position.set(0,2.0,.036);ad(hh,gB,sm(0x201810,.8),.018,.13,.008,0,.06,0);
    ad(q2,gB,sm(0xb89030,.4,.6),.04,.2,.04,0,1.55,.03);var pd=ad(q2,gS,sm(0xb89030,.4,.6),.07,.07,.02,0,1.4,.03),sw=0;
    anims.push(function(t){if(!inRoom('b_vault'))return;sw=Math.max(0,sw-.01);hm.rotation.z=-t*(.3+sw*5);hh.rotation.z=-t*(.025+sw*.4);pd.position.x=Math.sin(t*3)*.05;});
    item('b38_clock',-3.2,2.0,37.4,.7,['שעון קיר 🕰️ במרתף. הוא מקדים בשעה, כי כאן תמיד נראה מאוחר.','תק, תק, תק. הזמן עובר, והמחוגים מתמסרים לכם לרגע.','המחוגים מסתובבים מהר רגע ואז נרגעים. גם הם התרגשו.'],function(){sw=1;blip(800,0,.05);blip(600,0,.05);});
    F('clock','b_vault');}catch(e){}
  /* כביסה: דלי עם בועות סבון */
  try{var q3=gp(-9.3,0,36.9,0),bb=[],bmat=new T.MeshBasicMaterial({color:0xcfefff,transparent:true,opacity:.5});
    ad(q3,gC,sm(0x7a8088,.4,.6),.2,.3,.2,0,.15,0);ad(q3,gC,sm(0xe8f4ff,.5),.19,.02,.19,0,.31,0);ad(q3,gT,sm(0x9aa0a8,.4,.6),.2,.2,.2,0,.36,0).rotation.x=PI/2;
    for(var i=0;i<4;i++)bb.push(ad(q3,gS,bmat,.04,.04,.04,0,.4,0));var pp=0;
    anims.push(function(t){if(!inRoom('b_laundry'))return;pp=Math.max(0,pp-.01);for(var i=0;i<4;i++){var u=(t*(.25+pp*.5)+i/4)%1,s=.03+u*.03;bb[i].position.set(Math.sin(u*6+i*2)*.09,.36+u*.8,Math.cos(u*5+i)*.09);bb[i].scale.set(s,s,s);}});
    item('b38_bucket',-9.3,.4,36.9,.6,['דלי סבון 🫧. בועות עולות לתקרה ונעלמות. כמו תוכניות של אנשים.','פוף! בועה קטנה פגעה בכם ולא נעלבה.','מישהו שכח כאן דלי. הוא ממשיך לשטוף את המרתף לבד.'],function(){pp=1;blip(700,1000,.1);});
    F('bucket','b_laundry');}catch(e){}
  /* מחסן: חתול שחור ישן על שק */
  try{var q4=gp(12.6,0,22.4,-PI/2),ct=new T.Group(),tl,cm=sm(0x16161a,.9);
    ad(q4,gB,sm(0x8a7a5a,.95),.7,.22,.5,0,.11,0);
    q4.add(ct);ct.position.set(0,.22,0);ad(ct,gS,cm,.2,.1,.13,0,.08,0);ad(ct,gS,cm,.08,.07,.07,.2,.1,.02);ad(ct,gK,cm,.02,.04,.02,.22,.17,.05);ad(ct,gK,cm,.02,.04,.02,.22,.17,-.01);
    tl=new T.Group();ct.add(tl);tl.position.set(-.18,.07,0);ad(tl,gC,cm,.02,.16,.02,-.07,0,0).rotation.z=PI/2;
    var cp=0;anims.push(function(t){if(!inRoom('b_storage'))return;cp=Math.max(0,cp-.012);ct.scale.y=1+Math.sin(t*1.6)*.06;tl.rotation.y=cp>0?Math.sin(t*10)*.7*cp:Math.sin(t*.8)*.1;});
    item('b38_cat',12.6,.4,22.4,.6,['חתול שחור ישן על שק 🐈‍⬛. הוא שומר על המחסן מפני עכברים ומפני עבודה.','מרר. חתול שמרוצה מעצמו וממכם בערך באותה מידה.','הזנב זז. הוא כבר ממשיך לחלום על דג חנוכה.'],function(){cp=1;blip(500,420,.2);});
    F('cat','b_storage');}catch(e){}
  }catch(e){console.error('r38_basement',e);}
});