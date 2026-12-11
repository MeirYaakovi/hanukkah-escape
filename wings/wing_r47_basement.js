addWing('r47_basement',function(C){
  /* ריצה 45: מרתף. שני משחקי חדר (b_vault, b_secret) וארבעה אובייקטים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||{};
  function ERR(k,e){try{console.error('r47_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r47_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r47:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r47=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r47force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r47games=C.r47games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* המחסן: "סידור הנרות" - החלפת שכנים עד שהנרות מסודרים מהנמוך לגבוה */
  try{variant('b_storage','candlesort',function(box,g){
    head(box,'🕯️ סידור הנרות','סדרו את הנרות מהנמוך לגבוה. לחצו על נר כדי להחליף אותו עם השכן שמימינו.');
    var n=6,a=[1,2,3,4,5,6],mv=0,i,k;
    for(k=0;k<14;k++){i=Math.floor(Math.random()*(n-1));var t=a[i];a[i]=a[i+1];a[i+1]=t;}
    function sorted(){for(var j=0;j<n-1;j++)if(a[j]>a[j+1])return false;return true;}
    if(sorted()){a[0]=2;a[1]=1;}
    var cnt=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px',null,box);
    var row=el('div','display:flex;justify-content:center;align-items:flex-end;gap:4px;height:150px;margin:8px 0;direction:ltr',null,box),bt=[];
    function draw(){cnt.textContent='מהלכים: '+mv;for(var j=0;j<n;j++){bt[j].style.height=(30+a[j]*18)+'px';bt[j].textContent=a[j];bt[j].style.background=(j>0&&a[j-1]<a[j])||(j<n-1&&a[j+1]>a[j])?'rgba(255,200,90,.35)':'rgba(255,255,255,.1)';}}
    function swap(j){if(g.dead||j>=n-1)return;var t=a[j];a[j]=a[j+1];a[j+1]=t;mv++;blip(260+a[j]*40,0,.06);draw();
      if(sorted())g.later(function(){C.sfx('pick');g.win('הנרות עומדים בשורה מסודרת. המחסן מואר.');},350);}
    for(k=0;k<n;k++)(function(j){bt.push(el('button',BTN+'width:44px;min-width:44px;align-self:flex-end;font-size:20px;font-weight:bold;color:#ffe9b0',null,row));bt[j].onclick=function(){swap(j);};})(k);
    draw();
    g.solve=function(){a=[1,2,3,4,5,6];draw();g.later(function(){g.win('הנרות עומדים בשורה מסודרת. המחסן מואר.');},200);};
  });}catch(e){ERR('candlesort',e);}
  /* הכספת: "מחוונים וסכומים" - שלושה מחוונים ושלושה רמזי סכום */
  try{variant('b_vault','sliders',function(box,g){
    head(box,'🎚️ מחוונים וסכומים','הזיזו את שלושת המחוונים (1 עד 9) כך שסכומי הזוגות יתאימו לרמזים.');
    var s=[1+Math.floor(Math.random()*9),1+Math.floor(Math.random()*9),1+Math.floor(Math.random()*9)];
    var ans=s.slice();s=[5,5,5];
    var clue=[ans[0]+ans[1],ans[1]+ans[2],ans[0]+ans[2]],nm=['א','ב','ג'];
    var cl=el('div','font-size:16px;line-height:1.7;margin:6px 8px;text-align:center;color:#ffd9a0',null,box);
    var cr=[['א + ב = '+clue[0],0,1,0],['ב + ג = '+clue[1],1,2,1],['א + ג = '+clue[2],0,2,2]].map(function(c){return el('div','',null,cl);});
    var vals=[],msg=el('div','text-align:center;min-height:22px;color:#ffd9a0;font-size:15px;margin-top:6px',null,box);
    function ok(){return s[0]+s[1]===clue[0]&&s[1]+s[2]===clue[1]&&s[0]+s[2]===clue[2];}
    function draw(){var q=[[0,1],[1,2],[0,2]];for(var j=0;j<3;j++){var good=s[q[j][0]]+s[q[j][1]]===clue[j];cr[j].textContent=(good?'✅ ':'⬜ ')+nm[q[j][0]]+' + '+nm[q[j][1]]+' = '+clue[j];vals[j].textContent=s[j];}
      if(ok()&&!g.won)g.later(function(){C.sfx('pick');g.win('המחוונים במקום. מנעול הכספת נפתח.');},350);}
    for(var k=0;k<3;k++)(function(i){var r=el('div','display:flex;align-items:center;justify-content:center;gap:8px;margin:6px 0;direction:ltr',null,box);
      var inp=el('input','width:170px;height:40px;margin:0',null,r);inp.type='range';inp.min=1;inp.max=9;inp.step=1;inp.value=s[i];
      vals.push(el('div','font-size:24px;font-weight:bold;color:#ffe9b0;width:30px;text-align:center',null,r));el('div','font-size:16px;width:24px',nm[i],r);
      inp.oninput=function(){if(g.dead)return;s[i]=+inp.value;blip(300+s[i]*35,0,.05);draw();};inp._set=function(v){inp.value=v;};box['_in'+i]=inp;})(k);
    draw();
    g.solve=function(){s=ans.slice();for(var j=0;j<3;j++)box['_in'+j].value=s[j];draw();};
  });}catch(e){ERR('sliders',e);}

  /* ===== חפצים ===== */
  /* היקב: שעון כיס תלוי מתנדנד */
  try{var a1=gp(-8.2,0,21.82,0),sw;
    ad(a1,gB,sm(0x4a3220,.9),.5,.05,.08,0,1.9,0);ad(a1,gC,sm(0xb89030,.4,.7),.015,.015,.015,0,1.88,.02).rotation.x=PI/2;
    sw=new T.Group();sw.position.set(0,1.88,.03);a1.add(sw);
    ad(sw,gB,sm(0xb89030,.4,.6),.006,.3,.006,0,-.15,0);
    ad(sw,gC,sm(0xd8b040,.3,.8),.07,.015,.07,0,-.34,0).rotation.x=PI/2;ad(sw,gC,sm(0xf4efdc,.6),.055,.012,.055,0,-.34,.012).rotation.x=PI/2;
    ad(sw,gB,sm(0x222222,.5),.004,.04,.004,0,-.33,.022);
    anims.push(function(t){if(!inRoom('b_cellar'))return;sw.rotation.z=Math.sin(t*1.6)*.35;});
    item("b47_watch",-8.2,1.6,21.9,.6,['שעון כיס תלוי על וו ⌚. מתנדנד לאט.','הוא עומד על חמש דקות לחצות. כבר שנים.','אל תסתכלו בו יותר מדי, תירדמו.']);
    F('obj_watch','b_cellar');}catch(e){ERR('watch',e);}
  /* הדוד: צינור מפלס מים עם מים עולים ויורדים */
  try{var a2=gp(-0.8,0,28.9,0),wl;
    ad(a2,gB,sm(0x3a3d42,.6,.5),.2,.04,.14,0,.02,0);
    ad(a2,gC,sm(0xaadcf0,.2,.1,0x0a1a22),.05,.5,.05,0,.55,0).material=sm(0x9ac8d8,.1,0,0x081820);
    wl=ad(a2,gC,sm(0x3a8ad0,.2,.1,0x103050),.04,.25,.04,0,.3,0);wl.userData.base=.3;
    ad(a2,gC,sm(0xb89030,.4,.7),.06,.02,.06,0,1.06,0);ad(a2,gC,sm(0xb89030,.4,.7),.06,.02,.06,0,.04,0);
    anims.push(function(t){if(!inRoom('b_boiler'))return;var h=.25+(Math.sin(t*.7)*.5+.5)*.35;wl.scale.y=h;wl.position.y=.05+h*.5;});
    item("b47_level",-0.8,.6,28.9,.6,['צינור מפלס מים 💧. המים עולים ויורדים.','המפלס נמוך. מישהו שוב שכח למלא.','כל עוד המים כחולים, הדוד שקט.']);
    F('obj_level','b_boiler');}catch(e){ERR('level',e);}
  /* המעבר הסודי: קוביות קסם מרחפות */
  try{var a3=gp(7.9,0,31.4,0),cb=[];
    ad(a3,gC,sm(0x4a4a58,.7,.3),.2,.05,.2,0,.03,0);ad(a3,gC,sm(0x5a5a6a,.7,.3),.07,.4,.07,0,.25,0);
    var cl3=[0xd04a4a,0x4a8ad0,0xf0d050];
    for(var q=0;q<3;q++){var c=ad(a3,gB,sm(cl3[q],.4,.2,cl3[q]&0x303030),.07,.07,.07,0,.9,0);cb.push(c);}
    anims.push(function(t){if(!inRoom('b_secret'))return;for(var i=0;i<3;i++){var a=t*1.1+i*2.094;cb[i].position.set(Math.cos(a)*.22,.9+Math.sin(t*2+i)*.05,Math.sin(a)*.22);cb[i].rotation.set(t+i,t*1.3,0);}});
    item("b47_cubes",7.9,.9,31.4,.6,['שלוש קוביות קסם מרחפות סביב עמוד ✨.','הן מסתובבות ולא נופלות. כנראה סוד.','אל תנסו לתפוס. הן מהירות.']);
    F('obj_cubes','b_secret');}catch(e){ERR('cubes',e);}
  /* המסדרון: חלון סורגים עם כוכב מנצנץ */
  try{var a4=gp(-6.0,.3,18.28,0),st;
    ad(a4,gB,sm(0x3a3028,.9),.5,.6,.04,0,1.7,0);ad(a4,gB,sm(0x0a1030,.6,0,0x060a20),.4,.5,.02,0,1.7,.025);
    for(var b=-1;b<=1;b++)ad(a4,gC,sm(0x555a60,.5,.6),.012,.25,.012,b*.1,1.7,.045);
    st=ad(a4,gS,sm(0xfff2a0,.3,0,0xffe070),.025,.025,.01,.08,1.82,.03);
    ad(a4,gS,sm(0xfff2a0,.3,0,0x886620),.012,.012,.008,-.12,1.6,.03);
    anims.push(function(t){if(!inRoom('basement_hall'))return;var s=.022+Math.abs(Math.sin(t*2.4))*.018;st.scale.set(s,s,.01);});
    item("b47_window",-6.0,2.0,18.4,.6,['חלון קטן עם סורגים 🌟. כוכב אחד מנצנץ בחוץ.','מי יודע איך כוכב נראה מתחת לאדמה.','הכוכב מקפיץ עין. ממש כמו נר חנוכה.']);
    F('obj_window','basement_hall');}catch(e){ERR('window',e);}
  }catch(e){console.error('r47_basement',e);}
});
