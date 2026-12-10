addWing('r42_basement',function(C){
  /* ריצה 42: מרתף. שני משחקי חדר חדשים ואובייקטים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r42_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r42_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r42:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r42=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r42force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r42games=C.r42games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* יקב היין: "חבית כבדה" - מאזניים, תשע חביות, שני שקילות בלבד */
  try{variant('b_cellar','caskscale',function(box,g){
    head(box,'⚖️ החבית הכבדה','תשע חביות, אחת מהן כבדה יותר. לחצו על חבית כדי לשים אותה בצד שמאל, בצד ימין או להוריד. יש לכם רק שני שקילות.');
    var heavy,side=[],used=0,i,btn=[],out,cnt,SC=['','#7ab8ff','#ffb070'],SL=['','ש','י'];
    function reset(){heavy=Math.floor(Math.random()*9);used=0;for(var k=0;k<9;k++)side[k]=0;}
    reset();
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    out=el('div','text-align:center;font-size:18px;color:#ffd9a0;min-height:26px;margin:4px 0;direction:rtl','',box);
    cnt=el('div','text-align:center;font-size:14px;opacity:.8;direction:rtl','',box);
    var wb=el('button',BTN+'display:block;margin:6px auto;padding:0 18px','⚖️ שקלו',box);
    el('div','text-align:center;font-size:15px;color:#ffe9b0;margin:8px 0 2px;direction:rtl','איזו חבית כבדה?',box);
    var gr=el('div','display:flex;flex-wrap:wrap;gap:6px;justify-content:center;direction:ltr;max-width:340px;margin:0 auto',null,box);
    function draw(){for(var k=0;k<9;k++){btn[k].textContent=(k+1)+(side[k]?' '+SL[side[k]]:'');btn[k].style.background=side[k]?SC[side[k]]:'rgba(255,255,255,.1)';btn[k].style.color=side[k]?'#111':'#fff';}
      cnt.textContent='שקילות שנותרו: '+(2-used);}
    function weigh(){if(g.dead||used>=2)return;var L=[],R=[];for(var k=0;k<9;k++){if(side[k]===1)L.push(k);else if(side[k]===2)R.push(k);}
      if(!L.length||L.length!==R.length){out.textContent='שימו אותו מספר חביות בכל צד.';return;}
      used++;var r=L.indexOf(heavy)>=0?'הצד השמאלי כבד יותר ⬅':R.indexOf(heavy)>=0?'הצד הימני כבד יותר ➡':'המאזניים מאוזנים 🟰';
      out.textContent=r;C.sfx('pick');blip(300,200,.1);for(k=0;k<9;k++)side[k]=0;draw();}
    function guess(k){if(g.dead)return false;if(k===heavy){C.sfx('pick');g.later(function(){g.win('החבית הכבדה נמצאה. הקיר הסודי נפתח.');},250);g.dead=false;return true;}
      out.textContent='לא זו. החביות נערבבו מחדש.';reset();draw();blip(150,0,.15);return false;}
    for(i=0;i<9;i++)(function(k){btn.push(el('button',BTN+'width:64px;height:56px;font-size:20px',null,grid));btn[k].onclick=function(){if(g.dead)return;side[k]=(side[k]+1)%3;C.sfx('pick');draw();};})(i);
    for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:48px',String(k+1),gr);b.onclick=function(){guess(k);};})(i);
    wb.onclick=weigh;draw();
    g.solve=function(){guess(heavy);};
  });}catch(e){ERR('caskscale',e);}
  /* המסדרון: "מגדל הפמוטות" - מגדלי האנוי עם 3 פמוטות */
  try{variant('basement_hall','hanoi',function(box,g){
    head(box,'🕯️ מגדל הפמוטות','העבירו את שלושת הפמוטות מהעמוד הימני לעמוד השמאלי. מזיזים פמוט אחד בכל פעם, ופמוט גדול לא מונח על קטן. לחצו על עמוד מקור ואז על עמוד יעד.');
    var pg=[[],[],[]],sel=-1,cols=[],msg,k;
    /* ימין = 2, שמאל = 0 ; מוצג ב-ltr כך שהעמוד 0 משמאל */
    pg[2]=[3,2,1];
    var row=el('div','display:flex;justify-content:center;gap:10px;margin:10px 0;direction:ltr',null,box);
    msg=el('div','text-align:center;font-size:16px;color:#ffd9a0;min-height:24px;direction:rtl','',box);
    function ok(){return pg[0].length===3;}
    function draw(){for(var p=0;p<3;p++){var c=cols[p];c.textContent='';c.style.borderColor=sel===p?'#ffe9b0':'rgba(255,255,255,.25)';
      for(var d=pg[p].length-1;d>=0;d--){var s=pg[p][d];el('div','height:22px;width:'+(s*24+16)+'px;border-radius:6px;background:'+['','#e8c060','#d89a40','#b8742a'][s]+';margin-top:4px',null,c);}}}
    function mv(a,b){if(a===b||!pg[a].length)return false;var d=pg[a][pg[a].length-1],t=pg[b];if(t.length&&t[t.length-1]<d)return false;pg[a].pop();t.push(d);return true;}
    function tap(p){if(g.dead)return;if(sel<0){if(pg[p].length){sel=p;msg.textContent='';}}
      else{var s=sel;sel=-1;if(s!==p){if(mv(s,p)){C.sfx('pick');blip(260+p*80,0,.08);if(ok())g.later(function(){g.win('כל הפמוטות על העמוד. הנרות נדלקו.');},300);}else{msg.textContent='אי אפשר: פמוט גדול על קטן.';blip(150,0,.1);}}}
      draw();}
    for(k=0;k<3;k++)(function(p){var c=el('button','display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;width:100px;min-height:130px;padding:6px 0;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.07);cursor:pointer;touch-action:manipulation',null,row);cols.push(c);c.onclick=function(){tap(p);};})(k);
    draw();
    g.solve=function(){sel=-1;/* BFS מהמצב הנוכחי */
      var key=function(s){return s.map(function(a){return a.join('');}).join('|');},q=[[pg.map(function(a){return a.slice();}),[]]],seen={},path=null;seen[key(q[0][0])]=1;
      while(q.length&&!path){var it=q.shift(),s=it[0];if(s[0].length===3){path=it[1];break;}
        for(var a=0;a<3;a++)for(var b=0;b<3;b++){if(a===b||!s[a].length)continue;var d=s[a][s[a].length-1];if(s[b].length&&s[b][s[b].length-1]<d)continue;
          var n=s.map(function(x){return x.slice();});n[a].pop();n[b].push(d);var kk=key(n);if(seen[kk])continue;seen[kk]=1;q.push([n,it[1].concat([[a,b]])]);}}
      if(path)path.forEach(function(m){mv(m[0],m[1]);});draw();if(ok())g.later(function(){g.win('כל הפמוטות על העמוד. הנרות נדלקו.');},200);};
  });}catch(e){ERR('hanoi',e);}

  /* ===== חפצים ===== */
  /* יקב היין: חתול ישן על חבית */
  try{var a1=gp(-8.6,0,25.4,.6),ct;
    ad(a1,gC,sm(0x6a4a2a,.9),.28,.4,.28,0,.2,0);ad(a1,gC,sm(0x3a2a1a,.8),.29,.025,.29,0,.3,0);
    ct=new T.Group();ct.position.set(0,.46,0);a1.add(ct);
    ad(ct,gS,sm(0xd08a3a,.9),.17,.1,.1,0,0,0);ad(ct,gS,sm(0xd08a3a,.9),.065,.06,.06,.15,.02,0);
    ad(ct,gB,sm(0xd08a3a,.9),.025,.04,.02,.17,.08,.03);ad(ct,gB,sm(0xd08a3a,.9),.025,.04,.02,.17,.08,-.03);
    ad(ct,gC,sm(0xd08a3a,.9),.02,.15,.02,-.17,-.01,0).rotation.z=1.2;
    anims.push(function(t){if(!inRoom('b_cellar'))return;ct.scale.y=1+.07*Math.sin(t*1.8);});
    item('b42_cat',-8.6,.55,25.4,.6,['חתול כתום ישן על חבית 🐱. הוא נושם לאט.','הוא פתח עין אחת ושוב עצם אותה.','שששש. אל תעירו אותו.']);
    F('obj_cat','b_cellar');}catch(e){ERR('cat',e);}
  /* מחסן חנוכה: סוס עץ מתנדנד */
  try{var a2=gp(11.0,0,22.6,PI),hs;
    hs=new T.Group();hs.position.set(0,.05,0);a2.add(hs);
    ad(hs,gB,sm(0x8a5a2a,.8),.34,.02,.06,0,0,.07);ad(hs,gB,sm(0x8a5a2a,.8),.34,.02,.06,0,0,-.07);
    ad(hs,gB,sm(0xc08a4a,.8),.2,.1,.1,0,.2,0);ad(hs,gB,sm(0xc08a4a,.8),.07,.12,.08,.14,.3,0);ad(hs,gB,sm(0xc08a4a,.8),.08,.05,.07,.22,.34,0);
    ad(hs,gB,sm(0xc08a4a,.8),.025,.1,.03,.12,.12,.05);ad(hs,gB,sm(0xc08a4a,.8),.025,.1,.03,-.12,.12,.05);
    ad(hs,gS,sm(0x111111,.5),.012,.012,.012,.22,.36,.04);
    anims.push(function(t){if(!inRoom('b_storage'))return;hs.rotation.z=Math.sin(t*1.6)*.12;});
    item('b42_horse',11.0,.3,22.6,.6,['סוס עץ מתנדנד 🐴, שייך לילד שהיה כאן פעם.','הוא מתנדנד מעצמו. אולי זה הרוח.','לסוס יש עין שחורה ומבט אמיץ.']);
    F('obj_horse','b_storage');}catch(e){ERR('horse',e);}
  /* כספת: שעון חול זהב */
  try{var a3=gp(-0.4,0,35.2,0),sd;
    ad(a3,gC,sm(0x4a3a2a,.8),.2,.5,.2,0,.25,0);ad(a3,gC,sm(0x3a2a1c,.8),.26,.04,.26,0,.52,0);
    var gm=sm(0xc8e8ff,.2,0,0x203040).clone();gm.transparent=true;gm.opacity=.4;
    ad(a3,gC,gm,.07,.08,.07,0,.62,0);ad(a3,gC,gm,.07,.08,.07,0,.78,0);
    ad(a3,gC,sm(0xb89030,.4,.6),.1,.015,.1,0,.54,0);ad(a3,gC,sm(0xb89030,.4,.6),.1,.015,.1,0,.86,0);
    sd=ad(a3,gS,sm(0xf0d070,.6,0,0x806010),.05,.05,.05,0,.58,0);
    anims.push(function(t){if(!inRoom('b_vault'))return;var u=(t*.25)%1;sd.scale.set(.05,.05*(1-u)+.004,.05);sd.position.y=.58+.0*u;});
    item('b42_hourglass',-0.4,.65,35.2,.6,['שעון חול מוזהב ⏳. החול זורם בלי הפסקה.','כל גרגר חול הוא שנייה עד שהחג יסתיים.','הוא מתהפך מעצמו. זה קסם, או מנגנון חכם.']);
    F('obj_hourglass','b_vault');}catch(e){ERR('hourglass',e);}
  /* המעבר הסודי: פטריות זוהרות */
  try{var a4=gp(11.2,0,34.2,0),mu=[];
    ad(a4,gC,sm(0x3a2a1c,.9),.2,.12,.2,0,.06,0);
    for(var j=0;j<3;j++){var mx=(j-1)*.09,mh=.12+j%2*.06;
      ad(a4,gC,sm(0xe8e0c8,.8),.015,mh,.015,mx,.12+mh/2,0);
      mu.push(ad(a4,gS,sm(0x40e0c0,.5,0,0x108870),.05,.03,.05,mx,.12+mh,0));}
    anims.push(function(t){if(!inRoom('b_secret'))return;for(var i=0;i<3;i++){var s=1+.12*Math.sin(t*2+i*2);mu[i].scale.set(.05*s,.03,.05*s);}});
    item('b42_shrooms',11.2,.3,34.2,.6,['פטריות זוהרות בירוק-תכלת 🍄. מאירות את הפינה.','הן פועמות לאט, כמו לב קטן.','אל תאכלו אותן. הן יפות, לא טעימות.']);
    F('obj_shrooms','b_secret');}catch(e){ERR('shrooms',e);}
  }catch(e){console.error('r42_basement',e);}
});
