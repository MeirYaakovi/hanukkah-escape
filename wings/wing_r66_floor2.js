addWing('r66_floor2',function(C){
  /* ריצה 66: קומה שנייה. שני משחקים (פוטושיקי בחדר המשחקים, חרוזי טקוזו בחדר הילדים) וארבעה חפצים (מנורת שבעה קנים, גלגל טוויה, טלסקופ, סולם ספרייה גלגלים). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r66_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r66_'+k]=room;C.feats=C.feats||[];C.feats.push('r66:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r66=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r66force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR66=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r66games=C.r66games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

  /* ===== משחקים ===== */
  /* חדר המשחקים: פוטושיקי 4x4. ריבוע לטיני עם סימני גדול/קטן בין תאים סמוכים וכמה מספרים נעולים */
  try{variant('f2_games','futoshiki',function(box,g){
    head(box,'🔢 משבצות הפרשים','בכל שורה ובכל עמודה צריכים להופיע המספרים 1 עד 4 בדיוק פעם אחת. הסימנים בין התאים מצביעים בקצה הצר אל המספר הקטן יותר. הקישו על תא ריק כדי להחליף מספר. מספרים צהובים נעולים.');
    var N=4,sol,all=[];
    (function(){var rows=[];(function p(a,u){if(a.length===4){rows.push(a.slice());return;}for(var v=1;v<=4;v++)if(!u[v]){u[v]=1;a.push(v);p(a,u);a.pop();u[v]=0;}})([],{});
      (function q(sq){if(sq.length===4){all.push(sq.slice());return;}rows.forEach(function(r){for(var i=0;i<sq.length;i++)for(var c=0;c<4;c++)if(sq[i][c]===r[c])return;sq.push(r);q(sq);sq.pop();});})([]);})();
    sol=all[Math.floor(Math.random()*all.length)];
    var hs=[],vs=[],giv=[];
    for(var r=0;r<4;r++){hs[r]=[];for(var c=0;c<3;c++)hs[r][c]=Math.random()<.55?(sol[r][c]<sol[r][c+1]?-1:1):0;}
    for(r=0;r<3;r++){vs[r]=[];for(c=0;c<4;c++)vs[r][c]=Math.random()<.55?(sol[r][c]<sol[r+1][c]?-1:1):0;}
    function okSq(s){for(var r=0;r<4;r++)for(var c=0;c<3;c++){if(hs[r][c]&&(s[r][c]<s[r][c+1]?-1:1)!==hs[r][c])return false;}
      for(r=0;r<3;r++)for(c=0;c<4;c++){if(vs[r][c]&&(s[r][c]<s[r+1][c]?-1:1)!==vs[r][c])return false;}
      for(var k=0;k<16;k++)if(giv[k]&&s[k>>2][k&3]!==giv[k])return false;return true;}
    function cnt(){var n=0;for(var i=0;i<all.length;i++)if(okSq(all[i])){n++;if(n>1)return n;}return n;}
    for(var tr=0;tr<16&&cnt()>1;tr++){var k=Math.floor(Math.random()*16);giv[k]=sol[k>>2][k&3];}
    var cur=[];for(var i=0;i<16;i++)cur[i]=giv[i]||0;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:4px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,54px 22px);gap:0;justify-content:center;margin:8px auto;direction:ltr;align-items:center;justify-items:center;width:max-content',null,box),bs=[];
    function sgn(v,h){return !v?'':(h?(v<0?'<':'>'):(v<0?'∧':'∨'));}
    var SG='font-size:20px;color:#ffe9b0;height:22px;line-height:22px;text-align:center;width:22px;';
    for(r=0;r<7;r++){for(c=0;c<7;c++){
      if(r%2===0&&c%2===0){(function(i){var b=el('button',BTN+'width:54px;height:54px;font-size:26px;font-weight:bold',null,grid);bs[i]=b;
        if(giv[i]){b.disabled=true;b.style.color='#ffd24a';b.style.cursor='default';b.style.background='rgba(255,210,74,.14)';}
        else b.onclick=function(){if(g.dead)return;cur[i]=(cur[i]+1)%5;snd(300+cur[i]*70,0,.05,'triangle');paint();};})((r/2)*4+c/2);}
      else if(r%2===0){el('div',SG,sgn(hs[r/2][(c-1)/2],true),grid);}
      else if(c%2===0){el('div',SG,sgn(vs[(r-1)/2][c/2],false),grid);}
      else el('div','',null,grid);}}
    // רשת אמיתית: 7 עמודות (54,22,...) – מגדירים מחדש
    grid.style.gridTemplateColumns='54px 22px 54px 22px 54px 22px 54px';grid.style.gridTemplateRows='54px 22px 54px 22px 54px 22px 54px';
    function valid(){for(var i=0;i<16;i++)if(!cur[i])return null;var s=[];for(var r=0;r<4;r++)s.push(cur.slice(r*4,r*4+4));
      for(r=0;r<4;r++){var a={},b={};for(var c=0;c<4;c++){a[s[r][c]]=1;b[s[c][r]]=1;}if(Object.keys(a).length<4||Object.keys(b).length<4)return false;}
      return okSq(s);}
    function paint(){for(var i=0;i<16;i++)bs[i].textContent=cur[i]||'';var v=valid();
      info.textContent=v===null?'':(v?'':'יש סתירה בטבלה. בדקו שוב שורות, עמודות וסימנים.');
      if(v){C.sfx('ok');g.fin(function(){g.win('הטבלה מלאה והסימנים מסכימים. המגירה נפתחה.');},400);}else if(v===false)snd(200,0,.08,'sawtooth');}
    g.solve=function(){g.fast=true;cur=[];for(var i=0;i<16;i++)cur[i]=sol[i>>2][i&3];paint();};
    paint();
  });}catch(e){ERR('futoshiki',e);}
  /* חדר הילדים: חרוזי טקוזו 4x4. אדום וכחול, בלי שלושה רצופים באותו צבע ושניים מכל צבע בכל שורה ועמודה */
  try{variant('f2_nurs','takuzu',function(box,g){
    head(box,'🧶 חרוזים אדומים וכחולים','מלאו את הרשת: בכל שורה ובכל עמודה בדיוק שני חרוזים אדומים ושני כחולים, ואסור שיהיו שלושה רצופים באותו צבע. הקישו על משבצת כדי להחליף: ריק, אדום, כחול. חרוזים עם מסגרת נעולים.');
    var all=[],P=[[0,0,1,1],[0,1,0,1],[0,1,1,0],[1,0,0,1],[1,0,1,0],[1,1,0,0]];
    P.forEach(function(a){P.forEach(function(b){P.forEach(function(c){P.forEach(function(d){var s=[a,b,c,d],ok=true;
      for(var col=0;col<4&&ok;col++){var x=[a[col],b[col],c[col],d[col]];if(x[0]+x[1]+x[2]+x[3]!==2)ok=false;if((x[0]===x[1]&&x[1]===x[2])||(x[1]===x[2]&&x[2]===x[3]))ok=false;}
      if(ok)all.push(s);});});});});
    var sol=all[Math.floor(Math.random()*all.length)],rev=[];
    function cnt(){var n=0;for(var i=0;i<all.length;i++){var ok=true;for(var k=0;k<16&&ok;k++)if(rev[k]&&all[i][k>>2][k&3]!==sol[k>>2][k&3])ok=false;if(ok){n++;if(n>1)return n;}}return n;}
    var order=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),oi=0;while(cnt()>1&&oi<16){rev[order[oi++]]=1;}
    var cur=[];for(var i=0;i<16;i++)cur[i]=rev[i]?sol[i>>2][i&3]+1:0;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:4px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:6px;justify-content:center;margin:8px auto;direction:ltr',null,box),bs=[];
    for(i=0;i<16;i++){(function(i){var b=el('button',BTN+'width:56px;height:56px;font-size:30px',null,grid);bs[i]=b;
      if(rev[i]){b.disabled=true;b.style.border='3px solid #ffe9b0';b.style.cursor='default';}else b.onclick=function(){if(g.dead)return;cur[i]=(cur[i]+1)%3;snd(380+cur[i]*140,0,.05,'triangle');paint();};})(i);}
    function paint(){for(var i=0;i<16;i++){bs[i].textContent=cur[i]===1?'🔴':cur[i]===2?'🔵':'';}
      var full=cur.every(function(v){return v>0;});info.textContent='';
      if(full){var ok=true;for(i=0;i<16;i++)if(cur[i]!==sol[i>>2][i&3]+1)ok=false;
        if(ok){C.sfx('ok');g.fin(function(){g.win('השרשרת יצאה מאוזנת. התיבה נפתחה.');},400);}else{info.textContent='משהו לא מאוזן. בדקו שורות, עמודות ורצפים.';snd(200,0,.08,'sawtooth');}}}
    g.solve=function(){g.fast=true;cur=[];for(var i=0;i<16;i++)cur[i]=sol[i>>2][i&3]+1;paint();};
    paint();
  });}catch(e){ERR('takuzu',e);}

  /* ===== חפצים ===== */
  var brass=sm(0xb8923a,.35,.8),wood=sm(0x6a4524,.7),woodD=sm(0x4a2c14,.75),cream=sm(0xf2e8cc,.9),flM=sm(0xffc040,.4,0,0xff9a20);
  /* גלריית האבות: מנורת רצפה שבעה קנים (חמישה נרות). לחיצה: נר כבה בנשיפה או נדלק מחדש */
  try{var o1=gp(2.4,0,-30.4,0),fl1=[],on1=[1,1,1,1,1];
    ad(o1,gC,brass,.2,.03,.2,0,.015,0);ad(o1,gC,brass,.13,.05,.13,0,.07,0);ad(o1,gC,brass,.025,1.0,.025,0,.6,0);
    [.3,.62,.92].forEach(function(y){ad(o1,gS,brass,.04,.03,.04,0,y,0);});
    [[1.05,.3],[.86,.2]].forEach(function(p){ad(o1,gC,brass,.012,p[1]*2,.012,0,p[0],0).rotation.z=PI/2;});
    var pts=[[0,1.2],[-.3,1.05],[.3,1.05],[-.2,.86],[.2,.86]];
    pts.forEach(function(p,i){ad(o1,gC,brass,.03,.015,.03,p[0],p[1]-.01,0);ad(o1,gC,cream,.013,.1,.013,p[0],p[1]+.06,0);
      var f=ad(o1,gS,flM,.012,.026,.012,p[0],p[1]+.14,0);fl1.push(f);});
    anims.push(function(t){for(var i=0;i<5;i++){var f=fl1[i];if(!on1[i]){f.visible=false;continue;}f.visible=true;var s=1+Math.sin(t*9+i*2.1)*.12+Math.sin(t*23+i)*.06;f.scale.set(.012*s,.026*(1.1-s*.1+(s-1)),.012*s);f.position.x=pts[i][0]+Math.sin(t*5+i)*.002;}});
    item('f66_candelabra',2.4,.9,-30.4,.55,['מנורת שבעה קנים 🕯️ מפליז, ברצפה ליד הדיוקנאות. רק חמישה נרות עומדים בה כרגע.','נשפתם על אחד הנרות. הוא כבה בצליל קטן.','הדלקתם נר מחדש מהלהבה של שכנו.','הלהבות מרצדות. הצללים של האבות רוקדים על הקיר.'],function(){var k=(Math.random()*5)|0;on1[k]=on1[k]?0:1;if(!on1[k])snd(900,300,.12,'sawtooth');else snd(500,800,.1,'triangle');});
    F('candelabra','f2_hall');}catch(e){ERR('candelabra',e);}
  /* סדנת היודאיקה: גלגל טוויה עם דוושה. לחיצה: מסובבים אותו והוא מאט לאט */
  try{var o2=gp(-10.4,0,-26.9,PI/2),wv=0,wh=new T.Group(),tr=0;
    var tg=new T.TorusGeometry(.3,.014,6,28);
    ad(o2,gB,wood,.55,.03,.22,0,.33,0);[[-.24,-.08],[.24,-.08],[-.24,.08],[.24,.08]].forEach(function(p){ad(o2,gC,woodD,.018,.17,.018,p[0],.17,p[1]).rotation.z=p[0]*.5;});
    ad(o2,gB,woodD,.02,.4,.02,-.13,.55,.0);ad(o2,gB,woodD,.02,.4,.02,.13,.55,.0);
    ad(o2,gB,wood,.025,.025,.3,0,.34,.06).visible=false;
    o2.add(wh);wh.position.set(0,.58,.08);
    var rim=new T.Mesh(tg,wood);rim.userData.r66=1;wh.add(rim);
    for(var i=0;i<8;i++){var sp=ad(wh,gB,woodD,.008,.3,.008,0,0,0);sp.rotation.z=i/8*PI;}
    ad(wh,gC,brass,.03,.04,.03,0,0,0).rotation.x=PI/2;
    ad(o2,gC,brass,.008,.07,.008,0,.58,.0).rotation.x=PI/2;
    var tre=ad(o2,gB,woodD,.3,.015,.1,0,.05,.0);
    ad(o2,gC,woodD,.01,.34,.01,.02,.36,-.14);ad(o2,gS,cream,.05,.07,.05,.02,.58,-.14);
    anims.push(function(t){if(wv>.0005){wv*=.985;wh.rotation.z+=wv;tre.rotation.x=Math.sin(wh.rotation.z*2)*.08;tr++;if(tr%14===0&&wv>.05)snd(180+wv*400,0,.025,'square');}});
    item('f66_spinwheel',-10.4,.6,-26.9,.5,['גלגל טוויה 🧶 מעץ אגוז עם דוושה. כמה צמר נשאר על הציר.','סובבתם את הגלגל. הוא מסתובב וחורק, ואז מאט.','פעם סבתא טוותה כאן חוטים לבגדי החג.'],function(){wv=Math.min(.45,wv+.22);snd(260,330,.08,'triangle');});
    F('spinwheel','f2_work');}catch(e){ERR('spinwheel',e);}
  /* המרפסת: טלסקופ פליז על חצובה. לחיצה: הוא מסתובב אל כוכב אחר */
  try{var o3=gp(-5.2,0,-33.2,0),tb=new T.Group(),tgt={y:0,x:-.7},cu={y:0,x:-.7};
    [0,1,2].forEach(function(i){var a=i/3*PI*2,l=ad(o3,gC,woodD,.012,1.0,.012,Math.cos(a)*.18,.5,Math.sin(a)*.18);l.rotation.z=-Math.cos(a)*.16;l.rotation.x=Math.sin(a)*.16;});
    ad(o3,gC,brass,.06,.03,.06,0,1.0,0);
    o3.add(tb);tb.position.set(0,1.08,0);
    var tube=ad(tb,gC,brass,.035,.8,.035,0,0,0);tube.rotation.x=PI/2;tube.position.z=-.28;
    ad(tb,gC,sm(0x2a2a30,.4,.5),.05,.12,.05,0,0,-.66).rotation.x=PI/2;
    ad(tb,gC,sm(0x8aaad8,.1,.2),.034,.01,.034,0,0,-.72).rotation.x=PI/2;
    ad(tb,gC,sm(0x2a2a30,.4,.5),.02,.1,.02,0,0,.15).rotation.x=PI/2;
    anims.push(function(t){cu.y+=(tgt.y-cu.y)*.06;cu.x+=(tgt.x-cu.x)*.06;tb.rotation.y=cu.y;tb.rotation.x=cu.x;});
    item('f66_telescope',-5.2,1.1,-33.2,.5,['טלסקופ פליז 🔭 על חצובה. מכוון אל השמיים מעל הגג.','הטלסקופ הסתובב. אפשר לראות כוכב בהיר ליד הירח.','הצביעו אל כוכב נוסף. הוא נראה כמו נר קטן רחוק.'],function(){tgt.y=(Math.random()-.5)*1.6;tgt.x=-.5-Math.random()*.7;snd(700,520,.1,'triangle');});
    F('telescope','f2_balc');}catch(e){ERR('telescope',e);}
  /* ספריית העיון: סולם ספרייה על מסילה. לחיצה: מחליק לאורך המדפים */
  try{var o4=gp(7.6,0,-25.55,0),lad=new T.Group(),lx=0,lt=0;
    ad(o4,gB,brass,3.2,.015,.015,0,2.0,-.02);
    o4.add(lad);
    [-.2,.2].forEach(function(x){var r=ad(lad,gB,wood,.035,2.1,.025,x,1.0,.1);r.rotation.x=-.1;});
    for(var k=0;k<7;k++)ad(lad,gB,woodD,.4,.025,.09,0,.3+k*.26,.1-(.3+k*.26-1.0)*.1);
    [-.2,.2].forEach(function(x){ad(lad,gC,brass,.02,.03,.02,x,2.0,.0).rotation.x=PI/2;});
    anims.push(function(t){if(Math.abs(lt-lx)>.002){lx+=(lt-lx)*.07;lad.position.x=lx;}});
    item('f66_ladder',7.6,1.2,-25.1,.5,['סולם ספרייה 📚 מעץ, תלוי על מסילת פליז לאורך המדפים.','הסולם החליק לאורך המסילה בקול גלגלים.','כך מגיעים לכרכים הגבוהים בלי לקפוץ.'],function(){lt=(Math.random()<.5?-1:1)*(.3+Math.random()*1.0);snd(160,120,.18,'sawtooth');});
    F('ladder','f2_lib');}catch(e){ERR('ladder',e);}
  C.r66force=C.r66force||false;
});
