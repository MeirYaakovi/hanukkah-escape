addWing('r5_basement', function(C){
  /* ריצה 5: מרתף. משחקי חדר חדשים וחפצים קטנים. */
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];
  function F(s){C.feats.push('r5:basement:'+s);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};C.roomGames[id]=f;F('game-'+slug);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הכביסה: זוגות גרביים (זיכרון) */
  def('b_laundry','socks',function(box,g){
    head(box,'🧦 זוגות הגרביים','כל גרב איבד את הזוג שלו. הפכו שני קלפים בכל תור ומצאו את כל ששת הזוגות.');
    var ic=shuf(['🧦','👕','🧣','🧤','🎩','👖']),deck=shuf(ic.concat(ic)),open=[],found={},lock=false,tries=0,btns=[];
    var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:8px;justify-content:center;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:14px;margin-top:8px',null,box);
    function draw(){btns.forEach(function(b,i){var sh=found[i]||open.indexOf(i)>=0;b.textContent=sh?deck[i]:'❔';b.style.opacity=found[i]?.45:1;});info.textContent='ניסיונות: '+tries;}
    deck.forEach(function(c,i){var b=el('button',BTN+'height:56px;width:56px',null,grid);btns.push(b);b.onclick=function(){
      if(g.dead||lock||found[i]||open.indexOf(i)>=0)return;open.push(i);C.sfx('pick');draw();
      if(open.length===2){tries++;var a=open[0],c2=open[1];
        if(deck[a]===deck[c2]){found[a]=found[c2]=1;open=[];draw();if(Object.keys(found).length===12)setTimeout(function(){g.win('כל הגרביים מצאו זוג ב-'+tries+' ניסיונות.');},300);}
        else{lock=true;setTimeout(function(){open=[];lock=false;if(!g.dead)draw();},700);}}};});
    draw();
    g.solve=function(){lock=false;open=[];var m={};deck.forEach(function(c,i){(m[c]=m[c]||[]).push(i);});Object.keys(m).forEach(function(c){btns[m[c][0]].click();btns[m[c][1]].click();});};
  });
  /* חדר הדוודים: שסתומי קיטור (Lights Out על 5 שסתומים) */
  def('b_boiler','valves',function(box,g){
    head(box,'🔥 שסתומי הקיטור','הדליקו את כל חמש הנוריות. כל שסתום הופך את הנורה שלו ואת השכנות שלו משני הצדדים.');
    var N=5,st=[1,1,1,1,1],sol=[];
    function press(i,rec){for(var d=-1;d<=1;d++){var j=i+d;if(j>=0&&j<N)st[j]^=1;}if(rec)sol.push(i);}
    var tmp=0;while(true){st=[1,1,1,1,1];sol=[];shuf([0,1,2,3,4]).slice(0,2+Math.floor(Math.random()*3)).forEach(function(i){press(i,true);});if(st.some(function(v){return !v;}))break;}
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box);var btns=[];
    var info=el('div','text-align:center;font-size:14px;margin-top:8px',null,box);var moves=0;
    function draw(){btns.forEach(function(b,i){b.textContent=st[i]?'🟢':'⚫';b.style.background=st[i]?'rgba(60,200,90,.25)':'rgba(255,255,255,.08)';});info.textContent='לחיצות: '+moves;}
    for(var i=0;i<N;i++)(function(i){var b=el('button',BTN+'width:54px;height:76px;font-size:26px',null,row);btns.push(b);
      b.onclick=function(){if(g.dead)return;press(i,false);moves++;C.sfx('pick');draw();if(st.every(function(v){return v;}))setTimeout(function(){g.win('כל הדוודים נדלקו ב-'+moves+' לחיצות.');},300);};})(i);
    draw();
    g.solve=function(){sol.slice().forEach(function(i){btns[i].click();});};
  });
  /* הכספת: פאזל הזזה 3x3 */
  def('b_vault','slide',function(box,g){
    head(box,'🔐 לוחית הכספת','סדרו את האותיות א-ח לפי הסדר מימין לשמאל. לחצו על אות ליד הפינה הריקה כדי להזיז אותה.');
    var L=['א','ב','ג','ד','ה','ו','ז','ח'],st=[1,2,3,4,5,6,7,8,0],hist=[],moves=0,btns=[];
    function nb(e){var r=Math.floor(e/3),c=e%3,o=[];if(r>0)o.push(e-3);if(r<2)o.push(e+3);if(c>0)o.push(e-1);if(c<2)o.push(e+1);return o;}
    function mv(i){var e=st.indexOf(0);st[e]=st[i];st[i]=0;}
    var prev=-1;for(var k=0;k<40;k++){var e=st.indexOf(0),o=nb(e).filter(function(x){return x!==prev;}),p=o[Math.floor(Math.random()*o.length)];hist.push(e);prev=e;mv(p);}
    if(st.every(function(v,i){return v===(i+1)%9;}))mv(nb(st.indexOf(0))[0]);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:14px;margin-top:8px',null,box);
    function done(){return st.every(function(v,i){return v===(i+1)%9;});}
    function draw(){btns.forEach(function(b,i){b.textContent=st[i]?L[st[i]-1]:'';b.style.visibility=st[i]?'visible':'hidden';});info.textContent='מהלכים: '+moves;}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:28px;font-weight:bold',null,grid);btns.push(b);
      b.onclick=function(){if(g.dead||g.won)return;var e=st.indexOf(0);if(nb(e).indexOf(i)<0){C.sfx('bad');return;}mv(i);moves++;C.sfx('pick');draw();if(done())setTimeout(function(){g.win('הלוחית יושרה ב-'+moves+' מהלכים.');},300);};})(i);
    draw();
    g.solve=function(){/* הפיכת ההיסטוריה: כל כניסה היא מיקום הריק הקודם */
      hist.slice().reverse().forEach(function(pos){btns[pos].click();});};
  });
  /* היקב: מדידת 4 ליטר בשתי חביות 3 ו-5 */
  def('b_cellar','barrels',function(box,g){
    head(box,'🍷 מדידת היין','יש חבית של 3 ליטר וחבית של 5 ליטר, בלי סימונים. צריך בדיוק 4 ליטר יין באחת מהן.');
    var cap=[3,5],v=[0,0],steps=0;
    var row=el('div','display:flex;gap:18px;justify-content:center;align-items:flex-end;direction:ltr;margin:6px 0',null,box);
    var lab=[0,1].map(function(i){return el('div','width:80px;text-align:center;font-size:18px;border:2px solid #c79a3b;border-radius:10px;padding:'+(i?'26px':'14px')+' 0;background:rgba(120,20,40,.35)',null,row);});
    var ctl=el('div','display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;direction:rtl',null,box);
    var info=el('div','text-align:center;font-size:14px;margin-top:8px',null,box);
    function draw(){lab.forEach(function(l,i){l.textContent='🍷 '+v[i]+'/'+cap[i];});info.textContent='פעולות: '+steps;
      if(v[0]===4||v[1]===4)setTimeout(function(){g.win('בדיוק 4 ליטר, ב-'+steps+' פעולות.');},300);}
    function act(name,fn){var b=el('button',BTN+'font-size:15px;padding:6px',name,ctl);b.onclick=function(){if(g.dead||g.won)return;fn();steps++;C.sfx('pick');draw();};return b;}
    var bt=[];
    bt.push(act('מלאו 3',function(){v[0]=3;}));bt.push(act('מלאו 5',function(){v[1]=5;}));
    bt.push(act('רוקנו 3',function(){v[0]=0;}));bt.push(act('רוקנו 5',function(){v[1]=0;}));
    bt.push(act('שפכו 3→5',function(){var d=Math.min(v[0],5-v[1]);v[0]-=d;v[1]+=d;}));bt.push(act('שפכו 5→3',function(){var d=Math.min(v[1],3-v[0]);v[1]-=d;v[0]+=d;}));
    draw();
    g.solve=function(){[1,5,2,5,1,5].forEach(function(i){bt[i].click();});};/* מלא5, שפוך5→3, רוקן3, שפוך5→3 ... */
  });

  /* ===== חפצים ===== */
  /* יקב: עכביש על חוט */
  try{var s1=gp(-13.2,0,22.3,0),sp=new T.Group();s1.add(sp);
    ad(sp,gS,sm(0x151515,.7),.07,.06,.08,0,0,0);ad(sp,gS,sm(0x151515,.7),.04,.04,.04,0,.02,-.07);
    [-1,1].forEach(function(s){for(var k=0;k<3;k++)ad(sp,gB,sm(0x151515,.7),.1,.008,.008,s*.09,-.01,(k-1)*.04).rotation.z=s*.5;});
    var th=ad(s1,gB,sm(0xdddddd,.9),.004,1,.004,0,2.9,0),sy=0;
    anims.push(function(t){var u=(Math.sin(t*.5)*.5+.5)*(sy?1.6:1)*.8;var y=2.9-u*.9;sp.position.y=y;th.scale.y=3.1-y;th.position.y=(3.1+y)/2;});
    item('bspider',-13.1,2.4,22.4,.8,['עכביש קטן יורד על חוט 🕷️. הוא חי פה מאז שהיין היה צעיר.','העכביש מתבייש וחוזר למעלה. אל תדאגו, הוא ידידותי.','עכביש מסתובב ביקב: "אני שומר על החביות".'],function(){blip(1500,1900,.05);sy=1;setTimeout(function(){sy=0;},1500);});
    F('spider');}catch(e){}
  /* דוודים: מד לחץ עם מחוג */
  try{var s2=gp(4.68,0,28.3,-PI/2);
    ad(s2,gC,sm(0x2e2e32,.5,.6),.2,.04,.2,0,1.9,.05).rotation.x=PI/2;
    ad(s2,gC,sm(0xe8e0c0,.6),.16,.02,.16,0,1.9,.08).rotation.x=PI/2;
    var nd=new T.Group();nd.position.set(0,1.9,.1);s2.add(nd);ad(nd,gB,sm(0xb02020,.5),.012,.12,.01,0,.05,0);
    ad(s2,gB,sm(0x2e2e32,.5,.6),.04,.4,.04,0,1.62,.03);
    anims.push(function(t){nd.rotation.z=-1.2+Math.abs(Math.sin(t*.7))*1.9+Math.sin(t*9)*.03;});
    item('bgauge',4.4,1.9,28.3,.6,['מד לחץ ישן ⏲️. המחוג רועד בין "רגוע" ל"אולי כדאי להתרחק".','המחוג קופץ אדום לרגע וחוזר. כנראה שהכול בסדר.','על המד כתוב: "לא לדחוס". עוד לא ברור מה לא לדחוס.'],function(){blip(300,180,.1);});
    F('gauge');}catch(e){}
  /* כביסה: סל כביסה עם גרב מציץ */
  try{var s3=gp(-6.3,0,31.0,0);
    ad(s3,gC,sm(0xb89060,.9),.28,.2,.28,0,.2,0);ad(s3,gC,sm(0xb89060,.9),.3,.02,.3,0,.42,0);
    var sock=new T.Group();sock.position.set(.05,.44,0);s3.add(sock);ad(sock,gB,sm(0xc03030,.9),.06,.2,.06,0,.1,0);ad(sock,gB,sm(0xf0f0f0,.9),.065,.04,.065,0,.2,0);
    ad(s3,gB,sm(0x3a6ab0,.9),.2,.04,.2,-.05,.43,.04);
    anims.push(function(t){sock.rotation.z=Math.sin(t*1.4)*.12;});
    item('bbasket',-6.3,.4,31.0,.6,['סל כביסה עם גרב אדום שמציץ 🧺. הגרב נראה מבולבל.','הסל מלא עד שפתו. מי יכבס את כל זה?','מתחת לכביסה נשמע רחש. כנראה עכבר, כנראה.'],function(){blip(500,400,.08);});
    F('basket');}catch(e){}
  /* כספת: ערימת מטבעות זהב עם נצנוץ */
  try{var s4=gp(-3.3,0,36.9,0),gold=sm(0xe0b030,.3,.8,0x302000);
    [[0,0,.22],[.2,.05,.16],[-.2,.03,.16],[.05,-.2,.14]].forEach(function(c){ad(s4,gC,gold,c[2],.05,c[2],c[0],.03,c[1]);});
    ad(s4,gC,gold,.12,.05,.12,0,.08,0);ad(s4,gC,gold,.07,.05,.07,.02,.13,0);
    var gl=ad(s4,gS,new T.MeshBasicMaterial({color:0xffffff,transparent:true}),.025,.025,.025,0,.2,0);
    anims.push(function(t){var k=Math.max(0,Math.sin(t*2.2));gl.material.opacity=k*k;gl.position.x=Math.sin(t*.8)*.15;});
    item('bcoins',-3.3,.2,36.9,.6,['ערימת מטבעות זהב 🪙. כולם מוזהבים משוקולד, לצערנו.','המטבעות מצלצלים בנעימות. גלד חנוכה אמיתי!','אחד המטבעות נוצץ במיוחד. הוא גם שוקולד.'],function(){blip(1800,2400,.06);});
    F('coins');}catch(e){}
  /* מחסן חנוכה: זר נייר תלוי */
  try{var s5=gp(9.5,0,27.6,0),fl=[];
    ad(s5,gB,sm(0xd8d0b8,.9),3,.01,.01,0,2.9,0);
    [0x2a5a9a,0xffffff,0x2a5a9a,0xffffff,0x2a5a9a,0xffffff].forEach(function(c,i){var p=new T.Group();p.position.set(-1.25+i*.5,2.9,0);s5.add(p);ad(p,gB,sm(c,.8),.22,.22,.01,0,-.14,0).rotation.z=PI/4;fl.push(p);});
    anims.push(function(t){for(var i=0;i<6;i++)fl[i].rotation.z=Math.sin(t*1.2+i)*.18;});
    item('bgarland',9.5,2.7,27.6,.9,['זר מגיני דוד בכחול ולבן 🔷. חגיגי, גם במרתף.','הזר מתנדנד ברוח של המדרגות.','מישהו תלה את הזר הפוך. אי אפשר להבדיל.'],function(){blip(900,1100,.06);});
    F('garland');}catch(e){}
  /* מעבר סודי: גביש זוהר */
  try{var s6=gp(9.6,.95,31.2,0);s6.scale.set(.6,.6,.6);
    var cm=new T.MeshBasicMaterial({color:0x66e0ff,transparent:true,opacity:.8});
    [[0,.25,.1,0],[.12,.15,.07,.4],[-.1,.12,.06,-.4]].forEach(function(c){var m=ad(s6,gK,cm,c[2],c[1]*2,c[2],c[0],c[1],0);m.rotation.z=c[3];});
    ad(s6,gC,sm(0x3a3a40,.9),.2,.06,.2,0,.03,0);
    anims.push(function(t){cm.opacity=.6+.25*Math.sin(t*2);});
    item('bcrystal',9.6,1.15,31.2,.6,['גביש כחול זוהר 💎. הוא לא חם, לא קר, פשוט מתנוצץ.','הגביש מזמזם בשקט. או שזה הדוודים.','הגביש מאיר את הקיר בכחול. מי השאיר אותו פה?'],function(){blip(1200,1800,.15);});
    F('crystal');}catch(e){}
  /* מסדרון: חור עכבר עם עיניים מנצנצות */
  try{var s7=gp(0,0,18.33,0),eyes=new T.MeshBasicMaterial({color:0xffe060});
    ad(s7,gC,sm(0x050505,.9),.14,.02,.14,0,.15,0.02).rotation.x=PI/2;
    var e1=ad(s7,gS,eyes,.012,.012,.012,-.03,.16,.04),e2=ad(s7,gS,eyes,.012,.012,.012,.03,.16,.04);
    anims.push(function(t){var o=(t%4)<3.7;e1.visible=e2.visible=o;});
    item('bmousehole',0,.2,18.5,.55,['חור קטן בקיר, ושני אורות צהובים 🐭. מישהו מסתכל עליכם.','"חריק!" העכבר מבקש גבינה.','העכבר נעלם. נשארו רק עקבות קטנים.'],function(){blip(2200,2600,.04);});
    F('mousehole');}catch(e){}
});
