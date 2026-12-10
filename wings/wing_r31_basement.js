addWing('r31_basement',function(C){
  /* ריצה 29: מרתף. שני משחקי חדר חדשים (50/50 עם הקיים; CASTLE.r31force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r31_'+k]=room;C.feats.push('r31:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r31=1;scene.add(g);return g;}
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
      if(old&&!C.r31force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR24?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* כביסה: "עכברי הכביסה" - עכבר מציץ מסלים; תפסו 8 ב-30 שניות */
  variant('b_laundry','laundrymice',function(box,g){
    head(box,'🐭 עכברי הכביסה','עכברים מציצים מתוך סלי הכביסה. לחצו על כל עכבר לפני שייעלם. תפסו 8 תוך 30 שניות.');
    var NEED=8,hits=0,t0=0,cur=-1,run=0;
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:10px;justify-content:center;direction:ltr',null,box),bs=[];
    function ref(){info.textContent='נתפסו '+hits+' מתוך '+NEED;bs.forEach(function(b,i){b.textContent=i===cur?'🐭':'🧺';});}
    function step(id){if(g.dead||id!==run)return;var left=30-Math.floor((Date.now()-t0)/1000);
      if(left<=0){C.sfx('bad');info.textContent='הזמן נגמר. מתחילים מחדש.';hits=0;cur=-1;bs.forEach(function(b){b.textContent='🧺';});g.later(start,1200);return;}
      var n;do{n=Math.floor(Math.random()*6);}while(n===cur);cur=n;ref();info.textContent+=' · '+left+' שנ׳';
      g.later(function(){if(id!==run)return;cur=-1;ref();g.later(function(){step(id);},250);},750);}
    function start(){run++;hits=0;cur=-1;t0=Date.now();ref();var id=run;g.later(function(){step(id);},500);}
    for(var i=0;i<6;i++)(function(i){var b=el('button',BTN+'width:72px;height:72px;font-size:32px','🧺',grid);bs.push(b);
      b.onclick=function(){if(g.dead||i!==cur)return;cur=-1;hits++;C.sfx('pick');blip(700+hits*60,0,.08);ref();if(hits>=NEED){run++;g.later(function(){g.win('כל העכברים נתפסו.');},350);}};})(i);
    start();
    g.solve=function(){run++;hits=NEED;g.win('כל העכברים נתפסו.');};
  });
  /* כספת: "ריבוע הקסם" - ריבוע 3x3 עם ספרות 1-9, סכום כל שורה, עמודה ואלכסון זהה */
  variant('b_vault','magicsq',function(box,g){
    head(box,'🔢 ריבוע הקסם','מלאו את המשבצות הריקות בספרות 1 עד 9, בלי חזרות, כך שסכום כל שורה, עמודה ושני האלכסונים זהה. לחצו משבצת ואז ספרה.');
    var B=[2,7,6,9,5,1,4,3,8],A=[],i,r,c,k;
    var rot=Math.floor(Math.random()*4),fl=Math.random()<.5;
    for(r=0;r<3;r++)for(c=0;c<3;c++){var rr=r,cc=c;for(k=0;k<rot;k++){var t=rr;rr=cc;cc=2-t;}if(fl)cc=2-cc;A[r*3+c]=B[rr*3+cc];}
    var open=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;}).slice(0,4),V=A.slice(),sel=-1;
    open.forEach(function(j){V[j]=0;});
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr',null,box),cs=[];
    var pad=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap;direction:ltr;margin-top:10px',null,box);
    function ok(){var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],u={};
      for(i=0;i<9;i++){if(!V[i]||u[V[i]])return false;u[V[i]]=1;}
      return L.every(function(l){return V[l[0]]+V[l[1]]+V[l[2]]===15;});}
    function ref(){cs.forEach(function(b,j){b.textContent=V[j]||'';b.style.background=j===sel?'rgba(255,211,106,.55)':(open.indexOf(j)<0?'rgba(255,255,255,.22)':'rgba(255,255,255,.08)');});}
    function put(n){if(g.dead||sel<0)return;V[sel]=n;C.sfx('pick');blip(400+n*50,0,.08);ref();
      if(V.every(function(x){return x;})){if(ok())g.later(function(){g.win('הריבוע מאוזן.');},350);else info.textContent='הסכומים עדיין לא שווים. נסו שוב.';}else info.textContent='';}
    for(i=0;i<9;i++)(function(j){var b=el('button',BTN+'width:64px;height:64px;font-size:26px','',grid);cs.push(b);b.onclick=function(){if(g.dead||open.indexOf(j)<0)return;sel=j;ref();};})(i);
    for(i=1;i<=9;i++)(function(n){var b=el('button',BTN+'width:48px;height:48px;font-size:20px',String(n),pad);b.onclick=function(){put(n);};})(i);
    ref();
    g.solve=function(){open.forEach(function(j){sel=j;put(A[j]);});};
  });

  /* ===== חפצים ===== */
  /* יקב: חילזון זוחל על לוח אבן */
  try{var q1=gp(-7.2,0,27.4,0),sn=new T.Group(),sg=0;
    ad(q1,gB,sm(0x6a6a6e,.9),.7,.06,.7,0,.03,0);q1.add(sn);sn.position.set(.25,.09,0);
    ad(sn,gB,sm(0xc8b8a0,.7),.14,.03,.04,0,0,0);ad(sn,gS,sm(0x8a5a2a,.6),.05,.05,.03,-.03,.05,0);ad(sn,gB,sm(0xc8b8a0,.7),.012,.05,.012,.06,.03,.012);
    anims.push(function(t){if(!inRoom('b_cellar'))return;sg=Math.max(0,sg-.01);var a=t*(.25+sg*1.5);sn.position.set(Math.cos(a)*.25,.09,Math.sin(a)*.25);sn.rotation.y=-a-PI/2;});
    item('b31_snail',-7.2,.15,27.4,.7,['חילזון 🐌 על לוח אבן. הוא בדרך לחנוכה ויגיע בשנה הבאה.','החילזון עושה הקפה. אף אחד לא מנצח אותו בסבלנות.','"שש שעות לחצי סנטימטר", הוא מתלונן. "אבל עם סטייל".'],function(){sg=1;blip(300,400,.1);});
    F('snail','b_cellar');}catch(e){}
  /* חדר הדוודים: מד חום אנכי עם כספית עולה ויורדת */
  try{var q2=gp(4.4,0,26.8,-PI/2),hb;
    ad(q2,gB,sm(0xe8e0cc,.6),.16,1.1,.03,0,.9,0);hb=ad(q2,gB,sm(0xd02020,.3,0,0x500808),.04,1,.03,0,.45,.02);
    ad(q2,gS,sm(0xd02020,.3,0,0x500808),.06,.06,.04,0,.34,.02);
    for(var i=0;i<6;i++)ad(q2,gB,sm(0x303030,.8),.05,.008,.01,.06,.55+i*.17,.02);
    var tg=0;anims.push(function(t){if(!inRoom('b_boiler'))return;tg=Math.max(0,tg-.01);var h=.6+.3*Math.sin(t*.4)+tg*.1;hb.scale.y=h;hb.position.y=.34+h/2;});
    item('b31_thermo',4.4,1.1,26.8,.7,['מד חום 🌡️. כשהוא עולה, הדוד מתפאר. כשהוא יורד, הדוד מעמיד פנים שלא שם לב.','הכספית עולה ויורדת כמו מצב הרוח של הדוד.','"לא להתקרב", כתוב על המד. הוא עצמו קצת מתקרב.'],function(){tg=3;blip(500,800,.1);});
    F('thermo','b_boiler');}catch(e){}
  /* כספת: כוכב דוד זוהר על הקיר */
  try{var q3=gp(1.6,0,37.55,PI),st=new T.Group(),sM=sm(0xffd040,.3,.8,0x6a4a00);
    ad(q3,gC,sm(0x2a2018,.8),.4,.04,.4,0,1.6,-.01).rotation.x=PI/2;q3.add(st);st.position.set(0,1.6,.04);
    var gT=new T.CylinderGeometry(1,1,1,3);for(var j=0;j<2;j++){var tr=ad(st,gT,sM,.2,.02,.2,0,0,0);tr.rotation.x=PI/2;tr.rotation.y=j*PI/3;}
    ad(st,gB,sM,.012,.012,.012,0,0,0);
    var sw3=0;anims.push(function(t){if(!inRoom('b_vault'))return;sw3=Math.max(0,sw3-.01);st.rotation.z=Math.sin(t*.8)*.2+sw3*3;sM.emissive.setRGB(.42+.18*Math.sin(t*2),.29+.12*Math.sin(t*2),0);});
    item('b31_star',1.6,1.6,37.5,.8,['כוכב זהב על הקיר ✡️. הוא זוהר כמו שהשקט בכספת.','הכוכב מתנדנד לאט. מישהו הניח אותו כאן בכוונה.','"אור קטן דוחה הרבה חושך", הוא לוחש.'],function(){sw3=1;blip(900,1300,.15);});
    F('star','b_vault');}catch(e){}
  /* מסדרון: נברשת ברזל מתנדנדת עם שלוש להבות */
  try{var q4=gp(0,0,18.0,0),ch=new T.Group(),fM=new T.MeshBasicMaterial({color:0xffb030,transparent:true,opacity:.9,depthWrite:false});
    q4.add(ch);ch.position.y=2.55;
    ad(ch,gC,sm(0x2a2a2e,.5,.6),.01,.3,.01,0,.15,0);ad(ch,gC,sm(0x2a2a2e,.5,.6),.28,.025,.28,0,-.02,0);
    for(var j=0;j<3;j++){var a=j/3*PI*2,px=Math.cos(a)*.26,pz=Math.sin(a)*.26;ad(ch,gC,sm(0xe8dcc0,.7),.025,.07,.025,px,.05,pz);ad(ch,gS,fM,.022,.035,.022,px,.14,pz);}
    var cg=0;anims.push(function(t){if(!inRoom('basement_hall'))return;cg=Math.max(0,cg-.008);ch.rotation.z=Math.sin(t*.9)*(.04+cg*.2);ch.rotation.x=Math.cos(t*.7)*.03;fM.opacity=.65+.3*Math.sin(t*7);});
    item('b31_chandelier',0,2.4,18.0,1.0,['נברשת ברזל 🕯️ עם שלוש להבות. אף נר לא נגמר, וזה חשוד.','הנברשת מתנדנדת בלי רוח. אולי יש כאן מישהו.','צל של שלוש להבות רוקד על הקיר.'],function(){cg=1;blip(260,200,.2);});
    F('chandelier','basement_hall');}catch(e){}
  }catch(e){console.error('r31_basement',e);}
});
