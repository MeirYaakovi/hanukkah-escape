addWing('r13_floor2',function(C){
  /* ריצה 13: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r13force=true כופה) וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['floor2_r13_'+k]=room;}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!old.isR13&&!C.r13force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR13=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  /* פעיל רק כשהשחקן בקומה השנייה */
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר השינה: "קופסת הנרות" - תפריט 3x3, לחיצה הופכת את התא ושכניו. מטרה: כל הנרות דולקים */
  variant('f2_master','candlebox',function(box,g){
    head(box,'🕯️ קופסת הנרות','לחיצה על נר הופכת אותו ואת שכניו (מעלה, מטה, ימין, שמאל). הדליקו את כל תשעת הנרות.');
    var on=[1,1,1,1,1,1,1,1,1],cells=[],presses=[];
    function flip(i){var r=Math.floor(i/3),c=i%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)on[rr*3+cc]^=1;});}
    var seq=shuf([0,1,2,3,4,5,6,7,8]).slice(0,4);seq.forEach(function(i){flip(i);presses.push(i);});
    if(on.every(function(v){return v;})){flip(4);presses.push(4);}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr',null,box);
    function draw(){cells.forEach(function(b,i){b.textContent=on[i]?'🕯️':'⚫';b.style.background=on[i]?'rgba(255,190,70,.3)':'#14182a';});}
    function press(i){if(g.dead)return;flip(i);C.sfx('pick');draw();info.textContent=on.filter(function(v){return v;}).length+' מתוך 9 דולקים';
      if(on.every(function(v){return v;})){C.sfx('ok');g.later(function(){g.win('כל הנרות דולקים והקופסה נפתחה.');},250);}}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:72px;height:72px;font-size:32px',null,grid);cells.push(b);b.onclick=function(){press(i);};})(i);
    draw();
    g.solve=function(){var p=presses.slice();presses.length=0;p.forEach(function(i){cells[i].click();});if(!g.won&&on.every(function(v){return v;}))g.win('ok');};
  });
  /* סדנת התפירה: "גזירה מדויקת" - עוצרים את המחוג בתוך אזור הגזירה, שלוש פעמים */
  variant('f2_work','cutfabric',function(box,g){
    head(box,'✂️ גזירה מדויקת','מחוג עובר על פני הבד. לחצו "גזרו" כשהוא בתוך האזור הירוק. שלוש גזירות מדויקות.');
    var hits=0,pos=0,dir=1,lo=0,hi=0,info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var bar=el('div','position:relative;height:36px;margin:8px 12px;background:#3a2f55;border-radius:10px;direction:ltr;overflow:hidden',null,box);
    var zone=el('div','position:absolute;top:0;height:100%;background:rgba(80,200,110,.55)',null,bar);
    var needle=el('div','position:absolute;top:0;width:6px;height:100%;background:#ffe9b0',null,bar);
    function zset(){var w=22-hits*4;lo=10+Math.random()*(80-w);hi=lo+w;zone.style.left=lo+'%';zone.style.width=w+'%';}
    zset();
    var iv=setInterval(function(){if(g.dead){clearInterval(iv);return;}pos+=dir*1.6;if(pos>=100){pos=100;dir=-1;}if(pos<=0){pos=0;dir=1;}needle.style.left='calc('+pos+'% - 3px)';},30);
    g.tm.push(iv);
    var go=el('button',BTN+'display:block;margin:10px auto;padding:0 28px;background:rgba(255,200,80,.25)','גזרו',box);
    function cut(){if(g.dead)return;
      if(pos>=lo&&pos<=hi){hits++;C.sfx('pick');info.textContent='גזירה '+hits+' מתוך 3';if(hits>=3){C.sfx('ok');clearInterval(iv);g.later(function(){g.win('הבד נגזר בדיוק.');},250);}else zset();}
      else{C.sfx('bad');info.textContent='פספסתם. הסבב נמשך.';}}
    go.onclick=cut;
    g.solve=function(){clearInterval(iv);for(var k=0;k<3;k++){pos=(lo+hi)/2;cut();}};
  });

  /* ===== חפצים ===== */
  /* גלריית האבות: סביבון זהב תלוי מהתקרה שמסתובב */
  try{var b1=gp(1.4,0,-26.5,0),dr=new T.Group(),ds=0;
    ad(b1,gC,sm(0xd8a830,.4,.7),.008,.6,.008,0,2.9,0);
    dr.position.set(0,2.35,0);b1.add(dr);ad(dr,gC,sm(0xd8a830,.3,.8),.07,.06,.07,0,-.12,0);ad(dr,gB,sm(0x2a5aa8,.4,.2),.14,.14,.14,0,0,0);ad(dr,gC,sm(0xd8a830,.3,.8),.012,.1,.012,0,.12,0);
    anims.push(function(t){ds=Math.max(0,ds-.01);dr.rotation.y=t*(1.2+ds*14);dr.rotation.z=Math.sin(t*1.3)*.08;});
    item('r13dreidel',1.4,2.35,-26.5,.55,['סביבון זהב תלוי 🪀. נס גדול היה כאן.','הוא מסתובב לאט. אות אחת פונה אליכם, והיא לא מסגירה כלום.','סביבון זהב על שרשרת. בלי הימורים, רק חג.'],function(){ds=2;snd(600,900,.2,'triangle');});
    F('dreidel','f2_hall');}catch(e){}
  /* חדר הילדים: רכבת צעצוע שמקיפה מסילה עגולה */
  try{var b2=gp(7.0,0,-17.7,0),tr=[],tsp=1;
    var tor=new T.Mesh(new T.TorusGeometry(.5,.012,4,24),sm(0x6a4524,.8));tor.rotation.x=PI/2;tor.position.y=.015;b2.add(tor);
    var cl=[0xb02a2a,0x2a5aa8,0x2e8a3a,0xd8a830];
    for(var w=0;w<4;w++){var c=new T.Group();b2.add(c);ad(c,gB,sm(cl[w],.6),.07,.05,.13,0,.06,0);if(!w){ad(c,gC,sm(0x22262c,.5),.025,.06,.025,0,.12,-.03);}tr.push(c);}
    var ang=0;
    anims.push(function(t){ang+=.012*tsp;tsp=Math.max(1,tsp-.02);for(var w=0;w<4;w++){var a=ang-w*.28;tr[w].position.set(Math.cos(a)*.5,0,Math.sin(a)*.5);tr[w].rotation.y=-a;}});
    item('r13train',7.0,.15,-17.7,.7,['רכבת צעצוע 🚂. צו-צו! היא מקיפה את החדר בלי להגיע לשום מקום.','הקטר עושה עשן דמיוני. הקרונות צבעוניים כמו חנוכיה.','הרכבת מאיצה. הנהג הקטן כנראה ישן במיטה.'],function(){tsp=5;snd(400,500,.12,'square');snd(400,500,.12,'square');});
    F('train','f2_nurs');}catch(e){}
  /* חדר האמבטיה: משקל רצפה עם מחוג מקפץ */
  try{var b3=gp(-5.4,0,-24.7,.4),nd=new T.Group(),nv=0;
    ad(b3,gB,sm(0xe8e8e0,.5),.4,.05,.4,0,.025,0);ad(b3,gB,sm(0x9aa2ac,.4,.6),.3,.008,.3,0,.054,0);
    ad(b3,gC,sm(0x22262c,.6),.1,.012,.1,0,.056,.1);
    nd.position.set(0,.065,.1);b3.add(nd);ad(nd,gB,sm(0xc02020,.5),.006,.004,.07,0,0,-.03);
    ad(b3,gB,sm(0xf4f4f0,.5),.05,.004,.02,.1,.056,.15);
    anims.push(function(t){nv=Math.max(0,nv-.012);nd.rotation.y=Math.sin(t*20)*nv*.5+Math.sin(t*.8)*.04;});
    item('r13scale',-5.4,.15,-24.7,.45,['משקל אמבטיה ⚖️. המחוג התעורר, ועדיף לא להסתכל.','המחוג רועד. לפי המשקל, כולנו קלים כמו נס.','משקל ישן. הוא מראה רק "לא עכשיו".'],function(){nv=1.6;snd(500,420,.1,'square');});
    F('scale','f2_bath');}catch(e){}
  /* המרפסת: פעמוני רוח */
  try{var b4=gp(-4.2,0,-33.4,0),ch=new T.Group(),cw=0,tb=[];
    ad(b4,gC,sm(0x4a3220,.9),.04,2.0,.04,0,1.0,0);ad(b4,gB,sm(0x4a3220,.9),.04,.04,.5,0,1.98,.22);
    ch.position.set(0,1.95,.4);b4.add(ch);ad(ch,gC,sm(0xd8a830,.4,.7),.1,.015,.1,0,0,0);
    for(var u=0;u<4;u++){var tt=new T.Group();tt.position.set((u-1.5)*.05,0,0);ch.add(tt);ad(tt,gC,sm(0xc8ccd4,.3,.9),.012,.1+u%2*.06,.012,0,-.1-u%2*.03,0);tb.push(tt);}
    anims.push(function(t){cw=Math.max(0,cw-.01);for(var u=0;u<4;u++){tb[u].rotation.z=Math.sin(t*2.2+u*1.1)*(.05+cw*.3);tb[u].rotation.x=Math.cos(t*1.9+u)*(.04+cw*.2);}});
    item('r13chime',-4.2,1.7,-33.2,.55,['פעמוני רוח 🎐. הרוח הלילית מנגנת בהם בלי תווים.','צליל מתכתי נעים. גם הכוכבים מקשיבים.','הפעמונים מתנדנדים. כל צליל מספר שהחג קרוב.'],function(){cw=2;snd(1200,1500,.5,'sine');snd(1000,0,.5,'sine');});
    F('chime','f2_balc');}catch(e){}
});
