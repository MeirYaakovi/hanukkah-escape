addWing('r16_basement',function(C){
  /* ריצה 13: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r16force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['basement_r16_'+k]=room;}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r16=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  /* משחק שמתחלף 50/50 עם הקיים; ההתקנה חוזרת אחרי load כי wing_basement עוטף חלק מהחדרים */
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r16force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  function F2(k,room){F(k,room);try{C.feats=C.feats||[];C.feats.push('r16:basement:'+k);}catch(e){}}
  /* ===== משחקים ===== */
  /* יקב: "מזיגה מדויקת" - עוצרים את המפלס בתוך הפס המסומן, 3 כוסות */
  variant('b_cellar','pour',function(box,g){
    head(box,'🍷 מזיגה מדויקת','המפלס עולה בכוס. לחצו "עצור" כשהוא בתוך הפס הירוק. צריך למלא שלוש כוסות.');
    var n=0,lv=0,dir=1,zl=0,zh=0,run=true;
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box);
    var cup=el('div','position:relative;width:70px;height:150px;margin:6px auto;border:3px solid #ddd;border-top:none;border-radius:0 0 18px 18px;background:rgba(255,255,255,.06);overflow:hidden;direction:ltr',null,box);
    var fill=el('div','position:absolute;bottom:0;left:0;right:0;height:0;background:#8a1a3a',null,cup);
    var zone=el('div','position:absolute;left:0;right:0;background:rgba(80,200,120,.45);border-top:2px solid #5c5;border-bottom:2px solid #5c5',null,cup);
    var bt=el('button',BTN+'display:block;margin:10px auto 0;font-size:18px;padding:4px 24px','עצור',box);
    function setz(){var c=.3+Math.random()*.55;zl=c-.09;zh=c+.09;zone.style.bottom=(zl*100)+'%';zone.style.height=((zh-zl)*100)+'%';lv=0;dir=1;run=true;info.textContent='כוס '+(n+1)+'/3';}
    function stop(){if(g.dead||!run)return;run=false;
      if(lv>=zl&&lv<=zh){n++;C.sfx('pick');blip(600+n*150,0,.12);if(n>=3){g.later(function(){g.win('שלוש כוסות מדויקות.');},300);return;}g.later(setz,600);}
      else{C.sfx('bad');info.textContent='לא בפס, נסו שוב';g.later(function(){lv=0;dir=1;run=true;info.textContent='כוס '+(n+1)+'/3';},600);}}
    function tick(){if(g.dead)return;if(run){lv+=dir*.022;if(lv>=1){lv=1;dir=-1;}if(lv<=0){lv=0;dir=1;}fill.style.height=(lv*100)+'%';}g.later(tick,40);}
    bt.onclick=stop;setz();tick();
    g.solve=function(){run=true;lv=(zl+zh)/2;for(var i=0;i<3;i++){lv=(zl+zh)/2;run=true;stop();if(n<3){g.tm.forEach(clearTimeout);setz();}}};
  });
  /* מחסן: "מדף הצעצועים" - מחליפים שני קופסאות עד שהמספרים בסדר עולה */
  variant('b_storage','toyshelf',function(box,g){
    head(box,'🧸 מדף הצעצועים','על כל קופסה מספר. הקישו על שתי קופסאות כדי להחליף ביניהן, עד שהמספרים מסודרים מ-1 עד 6.');
    var arr=[1,2,3,4,5,6];do{arr=shuf(arr);}while(arr.every(function(v,i){return v===i+1;})||arr.join('')==='123456');
    var sel=-1,mv=0,info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center',null,box),bs=[];
    var emo=['🧸','🚂','🪀','🎲','🥁','🪁'];
    function draw(){bs.forEach(function(b,i){b.textContent=emo[arr[i]-1]+' '+arr[i];b.style.background=i===sel?'rgba(255,220,100,.4)':'rgba(255,255,255,.1)';});info.textContent='מהלכים: '+mv;}
    function tap(i){if(g.dead)return;if(sel<0){sel=i;draw();return;}
      if(sel!==i){var t=arr[i];arr[i]=arr[sel];arr[sel]=t;mv++;C.sfx('pick');}sel=-1;draw();
      if(arr.every(function(v,k){return v===k+1;}))g.later(function(){g.win('הצעצועים מסודרים ב-'+mv+' מהלכים.');},300);}
    for(var q=0;q<6;q++)(function(q){var b=el('button',BTN+'height:72px;font-size:22px','',grid);bs.push(b);b.onclick=function(){tap(q);};})(q);
    draw();
    g.solve=function(){for(var v=1;v<=6;v++){var i=arr.indexOf(v);if(i!==v-1){bs[i].click();bs[v-1].click();}}};
  });

  /* ===== חפצים ===== */
  /* מסדרון: דגל חנוכה מתנופף */
  try{var a1=gp(6,0,18.4,0),fl1=new T.Group();
    ad(a1,gC,sm(0x6a4a2a,.7),.015,.9,.015,0,2.0,.08).rotation.z=PI/2;fl1.position.set(0,2.0,.08);a1.add(fl1);
    var fb=ad(fl1,gB,sm(0x2a5aa8,.7),.5,.9,.01,0,-.45,0);ad(fl1,gC,sm(0xe0c040,.4,.7),.09,.012,.09,0,-.45,.01).rotation.x=PI/2;
    for(var i=0;i<5;i++)ad(fl1,gB,sm(0xe0c040,.4,.6),.012,.14,.012,-.16+i*.08,-.3,.012);
    anims.push(function(t){if(!inRoom('basement_hall'))return;fl1.rotation.y=Math.sin(t*1.4)*.12;fl1.rotation.z=Math.sin(t*2.1)*.03;});
    item('b16_banner',6,1.6,18.6,.8,['דגל חנוכה כחול 🚩 עם מנורה זהובה.','הוא מתנופף כאילו יש כאן רוח. ממש לא ברור מאיפה.','רקום בפינה: "ניצחון האור".']);
    F2('banner','basement_hall');}catch(e){console.error(e);}
  /* כביסה: מכבש בגדים עם שני גלילים מסתובבים */
  try{var a3=gp(-6.4,0,34.2,PI/2+.0),r1,r2;
    ad(a3,gB,sm(0x4a2c18,.8),.9,.06,.5,0,.7,0);
    [-.4,.4].forEach(function(x){ad(a3,gB,sm(0x4a2c18,.8),.06,.72,.5,x,.36,0);});
    r1=ad(a3,gC,sm(0xd8d0b8,.7),.07,.5,.07,0,.9,0);r1.rotation.z=PI/2;r2=ad(a3,gC,sm(0xd8d0b8,.7),.07,.5,.07,0,.8,0);r2.rotation.z=PI/2;
    ad(a3,gB,sm(0xc09030,.4,.8),.03,.03,.03,.52,.85,0);
    ad(a3,gB,sm(0x70a0c0,.9),.5,.015,.3,0,.7,0);
    var sp3=0;anims.push(function(t){if(!inRoom('b_laundry'))return;sp3=Math.max(0,sp3-.02);var w=t*(1+sp3*10);r1.rotation.x=w;r2.rotation.x=-w;});
    item('b16_mangle',-6.4,.8,34.2,.7,['מכבש בגדים ישן 🧺. מסובבים ידית והכביסה יוצאת שטוחה.','שני גלילי עץ שמועכים כל קמט.','הסבתא הייתה אומרת: "מכבש הוא חבר טוב".'],function(){sp3=1;blip(250,200,.1);});
    F2('mangle','b_laundry');}catch(e){console.error(e);}
  /* מעבר סודי: אבן נטיף עם טיפה נופלת */
  try{var a5=gp(9.6,0,35.6,0),dr;
    var cone=ad(a5,gC,sm(0x8a8a80,.9),.1,.5,.1,0,2.5,0);cone.geometry=new T.CylinderGeometry(.6,.05,1,8);
    ad(a5,gC,sm(0x5a8aa0,.3,.2),.45,.02,.45,0,.015,0);
    dr=ad(a5,gS,new T.MeshBasicMaterial({color:0x90d0ff}),.025,.035,.025,0,2.2,0);
    var rp=ad(a5,gC,new T.MeshBasicMaterial({color:0x90d0ff,transparent:true,opacity:.5}),.1,.003,.1,0,.03,0);
    anims.push(function(t){if(!inRoom('b_secret'))return;var u=(t*.7)%1;if(u<.8){var y=2.2-Math.pow(u/.8,2)*2.15;dr.position.y=y;dr.visible=true;rp.visible=false;}else{dr.visible=false;rp.visible=true;var k=(u-.8)/.2;rp.scale.set(.1+k*.15,.003,.1+k*.15);}});
    item('b16_drip',9.6,.8,35.6,.7,['אבן נטיף שמטפטפת 💧. טיפה אחרי טיפה, כבר אלף שנה.','פלופ. עוד טיפה לשלולית.','המים קרים מאוד.'],function(){blip(900,500,.08);});
    F2('drip','b_secret');}catch(e){console.error(e);}
  /* מחסן: סוס נדנדה מתנדנד */
  try{var a7=gp(12.2,0,24.8,-PI/2+.4),hs=new T.Group();
    hs.position.set(0,.2,0);a7.add(hs);
    ad(a7,gB,sm(0x6a4a2a,.8),.7,.03,.1,0,.05,.12).rotation.z=0;ad(a7,gB,sm(0x6a4a2a,.8),.7,.03,.1,0,.05,-.12);
    ad(hs,gB,sm(0xa07040,.7),.5,.22,.14,0,.28,0);ad(hs,gB,sm(0xa07040,.7),.12,.3,.12,.26,.42,0).rotation.z=-.3;
    ad(hs,gB,sm(0xa07040,.7),.18,.1,.1,.36,.55,0);ad(hs,gB,sm(0x2a1a10,.8),.04,.14,.02,.2,.58,0);
    [[-.18,.1],[.18,.1],[-.18,-.1],[.18,-.1]].forEach(function(p){ad(hs,gB,sm(0x805830,.8),.04,.28,.04,p[0],.1,p[1]);});
    ad(hs,gS,sm(0x101010,.5),.015,.015,.015,.4,.57,.05);
    var rk=0;anims.push(function(t){if(!inRoom('b_storage'))return;rk=Math.max(0,rk-.01);hs.rotation.z=Math.sin(t*2.5)*(.04+rk*.25);});
    item('b16_horse',12.2,.5,24.8,.7,['סוס נדנדה מעץ 🐴. פעם רכבו עליו ילדים.','הוא מתנדנד לאט קדימה ואחורה.','על הצוואר חרוט: "לדוד, חנוכה 1962".'],function(){rk=1;blip(300,350,.1);});
    F2('horse','b_storage');}catch(e){console.error(e);}
  }catch(e){console.error('r16_basement',e);}
});
