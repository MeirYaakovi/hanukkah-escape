addWing('r64_basement',function(C){
  /* ריצה 56: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r64force=true כופה) וארבעה חפצים: דובי, קומקום נחושת, חנוכייה וקקטוס. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r64_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r64_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r64:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gTo=new T.TorusGeometry(1,.05,5,16);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r64=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r64force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r64games=C.r64games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מחסן חנוכה: "תפזורת החג" - מוצאים ארבע מילים ברשת 6x6 */
  try{variant('b_storage','wordsearch',function(box,g){
    var N=6,POOL=['חנוכה','נרות','גבורה','שמחה','אור','נס','שמן','מכבי'],AB='אבגדהוזחטיכלמנסעפצקרשת';
    head(box,'🔎 תפזורת החג','ארבע מילים מהחג מסתתרות ברשת, למטה או לרוחב. לחצו על האות הראשונה ואז על האחרונה של מילה. אפשר לקרוא מכל כיוון.');
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    var words,grid,found,sel,cells=[],lst,i,j;
    function place(w){for(var t=0;t<80;t++){var v=Math.random()<.5,fl=Math.random()<.5,L=w.length,r=Math.floor(Math.random()*(v?N-L+1:N)),c=Math.floor(Math.random()*(v?N:N-L+1)),ok=true,k,cc=[];
        for(k=0;k<L;k++){var rr=v?r+k:r,c2=v?c:c+k,ch=w.charAt(fl?L-1-k:k);if(grid[rr][c2]&&grid[rr][c2]!==ch){ok=false;break;}cc.push([rr,c2,ch]);}
        if(ok){cc.forEach(function(p){grid[p[0]][p[1]]=p[2];});return true;}}return false;}
    function build(){var ok=false;while(!ok){grid=[];for(i=0;i<N;i++){grid.push([]);for(j=0;j<N;j++)grid[i].push('');}
        words=shuf(POOL).slice(0,4);ok=words.every(place);}
      for(i=0;i<N;i++)for(j=0;j<N;j++)if(!grid[i][j])grid[i][j]=AB.charAt(Math.floor(Math.random()*AB.length));
      found={};sel=null;}
    build();
    lst=el('div','display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:4px 0 8px;font-size:17px',null,box);
    var gd=el('div','display:grid;grid-template-columns:repeat(6,46px);gap:3px;justify-content:center;direction:ltr;margin:6px auto',null,box);
    function draw(){lst.textContent='';words.forEach(function(w){el('span','padding:2px 8px;border-radius:8px;background:'+(found[w]?'#2a6a3a':'rgba(255,255,255,.12)')+(found[w]?';text-decoration:line-through':''),w,lst);});
      cells.forEach(function(b,n){var r=Math.floor(n/N),c=n%N,f=false;words.forEach(function(w){if(found[w]&&found[w].indexOf(n)>=0)f=true;});
        b.style.background=f?'#2a6a3a':(sel===n?'#6a5320':'rgba(255,255,255,.1)');b.style.borderColor=sel===n?'#ffd070':'rgba(255,255,255,.25)';});}
    function pick(n){var a=sel,r1,c1,r2,c2,dr,dc,L,k,s='',ids=[];
      if(a==null){sel=n;draw();return;}
      if(a===n){sel=null;draw();return;}
      r1=Math.floor(a/N);c1=a%N;r2=Math.floor(n/N);c2=n%N;dr=r2-r1;dc=c2-c1;sel=null;
      if(dr!==0&&dc!==0){C.sfx('bad');info.textContent='רק בשורה או בעמודה.';draw();return;}
      L=Math.max(Math.abs(dr),Math.abs(dc))+1;
      for(k=0;k<L;k++){var rr=r1+(dr?k*(dr>0?1:-1):0),cc=c1+(dc?k*(dc>0?1:-1):0);ids.push(rr*N+cc);s+=grid[rr][cc];}
      var rev=s.split('').reverse().join(''),hit=null;
      words.forEach(function(w){if(!found[w]&&(w===s||w===rev))hit=w;});
      if(hit){found[hit]=ids;C.sfx('pick');blip(520,700,.06);info.textContent='נמצאה: '+hit;
        if(words.every(function(w){return found[w];})){draw();info.textContent='כל המילים נמצאו!';g.later(function(){g.win('כל המילים נמצאו והארגזים נפתחו.');},400);return;}}
      else{C.sfx('bad');info.textContent='זו לא מילה מהרשימה.';}
      draw();}
    for(i=0;i<N*N;i++)(function(n){var b=el('button',BTN+'width:46px;height:46px;font-size:22px;font-weight:bold',grid[Math.floor(n/N)][n%N],gd);cells.push(b);b.onclick=function(){if(!g.dead)pick(n);};})(i);
    draw();
    g.solve=function(){words.forEach(function(w){found[w]=found[w]||[];});draw();g.win('כל המילים נמצאו והארגזים נפתחו.');};
  });}catch(e){ERR('wordsearch',e);}

  /* חדר הכביסה: "צופן התווית" - מסובבים את גלגל האותיות עד שהמילה המוצפנת נקראת */
  try{variant('b_laundry','cipher',function(box,g){
    var AB='אבגדהוזחטיכלמנסעפצקרשת',N=22,WS=['חנוכה','נרות','גבורה','שמחה','אורות','נס'];
    head(box,'🏷️ צופן התווית','מישהו הצפין מילה מהחג על תווית הבגד: כל אות הוזזה אותו מספר צעדים באלף-בית. לחצו על החצים כדי להזיז את גלגל הצופן עד שהמילה נקראת, ואז אשרו.');
    var w=WS[Math.floor(Math.random()*WS.length)],sh=3+Math.floor(Math.random()*(N-6)),cur=0,k;
    function mv(s,d){var o='';for(var q=0;q<s.length;q++)o+=AB.charAt((AB.indexOf(s.charAt(q))+d+N*2)%N);return o;}
    var enc=mv(w,sh);
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    var tag=el('div','text-align:center;font-size:34px;letter-spacing:6px;background:#e8dcc0;color:#3a2a10;border-radius:10px;padding:8px;margin:6px auto;max-width:260px;font-weight:bold',enc,box);
    var arrow=el('div','text-align:center;font-size:15px;opacity:.85',null,box);
    var out=el('div','text-align:center;font-size:34px;letter-spacing:6px;background:#2a3a5a;border-radius:10px;padding:8px;margin:6px auto;max-width:260px;font-weight:bold',null,box);
    var wheel=el('div','text-align:center;font-size:15px;direction:rtl;margin:6px;line-height:1.5;opacity:.9',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px',null,box);
    function upd(){out.textContent=mv(enc,-cur);arrow.textContent='הזזה: '+cur+' צעדים';wheel.textContent='האות א נקראת כעת: '+mv('א',cur);}
    var b1=el('button',BTN+'width:64px;height:52px;font-size:24px','▶',row),b2=el('button',BTN+'padding:0 18px;font-size:17px;background:#2a6a4a','✅ אשרו',row),b3=el('button',BTN+'width:64px;height:52px;font-size:24px','◀',row);
    b1.onclick=function(){if(g.dead)return;cur=(cur+1)%N;C.sfx('pick');info.textContent='';upd();};
    b3.onclick=function(){if(g.dead)return;cur=(cur+N-1)%N;C.sfx('pick');info.textContent='';upd();};
    function ok(){if(g.dead)return;if(out.textContent===w){info.textContent='המילה נפענחה!';g.later(function(){g.win('הצופן נפתר והמילה נקראה.');},400);}else{C.sfx('bad');info.textContent='זה עדיין לא נקרא כמו מילה. נסו הזזה אחרת.';}}
    b2.onclick=ok;upd();
    g.solve=function(){cur=sh;upd();ok();};
  });}catch(e){ERR('cipher',e);}

  /* ===== חפצים ===== */
  var CONE=new T.ConeGeometry(1,1,8);
  /* basement_hall: חייל פח מתופף על ארגז */
  try{var a1=gp(5.6,0,18.75,0),la,ra,tin=sm(0xc02828,.5,.3),gold=sm(0xd8b030,.4,.7),wd=sm(0x6a4a2a,.85);
    ad(a1,gB,wd,.5,.34,.4,0,.17,0);
    ad(a1,gB,sm(0x24306a,.6),.14,.26,.1,-.07,.47,0);ad(a1,gB,sm(0x24306a,.6),.14,.26,.1,.07,.47,0);
    ad(a1,gB,tin,.26,.3,.14,0,.77,0);ad(a1,gB,gold,.26,.03,.15,0,.7,0);
    ad(a1,gS,sm(0xf0c8a0,.7),.09,.1,.09,0,1,0);
    ad(a1,gC,sm(0x181818,.6),.08,.12,.08,0,1.12,0);ad(a1,gC,sm(0x181818,.6),.11,.01,.11,0,1.0,0);
    var dr1=ad(a1,gC,sm(0xf0e6c8,.7),.12,.07,.12,0,.62,.2);dr1.rotation.x=PI/2;dr1.scale.set(.12,.07,.12);
    var dr2=ad(a1,gC,tin,.125,.05,.125,0,.62,.2);dr2.rotation.x=PI/2;dr2.scale.set(.125,.045,.125);dr2.position.z=.2;
    la=new T.Group();la.position.set(-.17,.86,.04);a1.add(la);ad(la,gB,tin,.05,.2,.05,0,-.08,0);
    ra=new T.Group();ra.position.set(.17,.86,.04);a1.add(ra);ad(ra,gB,tin,.05,.2,.05,0,-.08,0);
    a1.userData.r64=1;
    anims.push(function(t){if(!inRoom('basement_hall'))return;var p=Math.sin(t*9);la.rotation.x=-1.1+Math.max(0,p)*.8;ra.rotation.x=-1.1+Math.max(0,-p)*.8;});
    item('b64_drummer',5.6,.7,18.75,.55,['חייל פח מתופף 🥁. הוא מתופף כבר מאה שנה ולא התעייף.','בום בום בום. הוא מסמן את הקצב לצעידה של המכבים.','אין לו עוד תפקיד, אז הוא מתופף. בלי לדרוש תשלום.']);
    F('obj_drummer','basement_hall');}catch(e){ERR('drummer',e);}
  /* b_cellar: ארבע כוסות קריסטל עם יין, לחיצה מצלצלת */
  try{var a2=gp(-6.4,.26,26.5,PI/2),gl=[],lv=[],amp=[0,0,0,0],nt=[523,587,659,784],k2,glm=new T.MeshStandardMaterial({color:0xcfe8ff,roughness:.1,metalness:.1,transparent:true,opacity:.35,depthWrite:false});
    ad(a2,gB,sm(0x7a5226,.8),.7,.02,.22,0,.53,0);
    var wm=[sm(0x8a1030,.4,0,0x180008),sm(0xc09020,.4,0,0x181000),sm(0x8a1030,.4,0,0x180008),sm(0x6a1a50,.4,0,0x120010)];
    for(k2=0;k2<4;k2++){var gx=-.3+k2*.2,gh=.12+k2*.02;
      var gg=new T.Group();gg.position.set(gx,.54,0);a2.add(gg);gl.push(gg);
      ad(gg,gC,glm,.05,gh,.05,0,gh/2+.02,0);ad(gg,gC,glm,.07,.01,.07,0,.015,0);
      lv.push(ad(gg,gC,wm[k2],.045,.03+k2*.012,.045,0,.04+(.03+k2*.012)/2,0));}
    a2.userData.r64=1;var ci=0;
    anims.push(function(t){if(!inRoom('b_cellar'))return;for(var q=0;q<4;q++){if(amp[q]>.002){amp[q]*=.95;gl[q].rotation.z=Math.sin(t*40+q)*amp[q];gl[q].position.y=.54+Math.abs(Math.sin(t*40))*amp[q]*.05;}else if(amp[q]!==0){amp[q]=0;gl[q].rotation.z=0;gl[q].position.y=.54;}}});
    item('b64_glasses',-6.4,1.05,26.5,.55,['כוסות קריסטל מלאות יין 🍷. כל כוס מצלצלת בצליל אחר.','לחיים! כוס אחת בשביל המכבים, וכוס אחת בשביל הנרות.','אל תיגעו חזק מדי. הקריסטל הזה שרד מאה שנה במרתף.'],function(){var q=ci%4;ci++;amp[q]=.25;blip(nt[q],nt[q]*1.5,.4);});
    F('obj_glasses','b_cellar');}catch(e){ERR('glasses',e);}
  /* b_boiler: מתג סכין חשמלי עם נורה וניצוץ */
  try{var a3=gp(1.8,.3,29.35,PI),lev,on3=true,lt=0,ang=0,spk,bulb=new T.MeshStandardMaterial({color:0xffe9a0,emissive:0xffb830,emissiveIntensity:1,roughness:.5}),cu=sm(0xb8702c,.4,.8);
    ad(a3,gB,sm(0x3a3a3a,.7,.3),.5,.7,.06,0,1.05,0);ad(a3,gB,sm(0xe8e0d0,.7),.4,.5,.03,0,1.05,.04);
    ad(a3,gB,cu,.04,.05,.04,0,.92,.07);ad(a3,gB,cu,.04,.05,.04,0,1.18,.07);
    lev=new T.Group();lev.position.set(0,.92,.08);a3.add(lev);ad(lev,gB,cu,.02,.28,.02,0,.14,0);ad(lev,gB,sm(0x181818,.7),.04,.06,.05,0,.31,0);
    spk=ad(a3,gS,new T.MeshBasicMaterial({color:0xfff0a0}),.03,.03,.03,0,1.0,.1);spk.visible=false;
    ad(a3,gC,sm(0x555555,.6,.5),.025,.2,.025,0,1.6,0);ad(a3,gS,bulb,.07,.08,.07,0,1.7,0);
    a3.userData.r64=1;
    anims.push(function(t){if(!inRoom('b_boiler'))return;var tg=on3?0:-.6;ang+=(tg-ang)*.12;lev.rotation.z=ang;var fl=Math.abs(ang-tg)>.05;spk.visible=fl;if(fl){spk.position.y=.92+Math.random()*.2;spk.position.x=(Math.random()-.5)*.08;}
      bulb.emissiveIntensity=on3?.8+Math.sin(t*30)*.1:.05;});
    item('b64_switch',1.8,1.3,29.2,.55,['מתג סכין ישן ⚡. לחצו עליו והנורה נדלקת או נכבית.','פעם הוא הפעיל את כל המרתף. עכשיו הוא מפעיל נורה אחת.','צ׳יק! ניצוץ קטן. הכול בשליטה, כמעט.'],function(){on3=!on3;});
    F('obj_switch','b_boiler');}catch(e){ERR('switch',e);}
  /* b_vault: מגן מכבים עם חרבות על הקיר */
  try{var a4=gp(-1.8,0,37.4,PI),gl4,gd4=sm(0xd0a830,.35,.8);
    var sw=sm(0xe4eaf2,.4,.3);
    ad(a4,gB,sw,.07,1.0,.02,0,1.5,0).rotation.z=.6;ad(a4,gB,sw,.07,1.0,.02,0,1.5,0).rotation.z=-.6;
    ad(a4,gB,gd4,.22,.03,.03,0,1.32,.01).rotation.z=.6;
    var shield=ad(a4,gC,gd4,.36,.04,.36,0,1.5,.03);shield.rotation.x=PI/2;
    var inner=ad(a4,gC,sm(0x2a50a0,.5),.28,.045,.28,0,1.5,.035);inner.rotation.x=PI/2;
    var mw=sm(0xf4e4a0,.4,.5);ad(a4,gB,mw,.02,.2,.02,0,1.5,.07);for(var q4=-2;q4<=2;q4++)if(q4)ad(a4,gB,mw,.015,.1,.02,q4*.05,1.46,.07);ad(a4,gB,mw,.2,.015,.02,0,1.4,.07);
    gl4=ad(a4,gB,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),.05,.5,.01,0,1.5,.08);gl4.rotation.z=.5;gl4.visible=false;
    a4.userData.r64=1;
    anims.push(function(t){if(!inRoom('b_vault'))return;var u=(t*.35)%1;if(u<.35){gl4.visible=true;gl4.position.x=-.3+u/.35*.6;}else gl4.visible=false;});
    item('b64_shield',-1.8,1.5,37.1,.6,['מגן המכבים 🛡️. בעורפו חרבות, ובמרכזו מנורה זהובה.','מי כמוך באלים ה׳. ראשי התיבות שעל המגן יצרו את השם מכבי.','הברק על המגן עובר שוב ושוב. הוא מצוחצח כל בוקר.']);
    F('obj_shield','b_vault');}catch(e){ERR('shield',e);}
  }catch(e){console.error('r64_basement',e);}
});
