addWing('r34_floor2',function(C){
  /* ריצה 34: קומה שנייה. שני משחקים וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r34_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r34_'+k]=room;C.feats=C.feats||[];C.feats.push('r34:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r34=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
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
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r34force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR34=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r34games=C.r34games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הילדים: זיכרון דובי - מוצאים ארבעה זוגות */
  try{variant('f2_nurs','teddypairs',function(box,g){
    head(box,'🧸 זוגות בחדר הילדים','הפכו שני קלפים. אם הם זהים הם נשארים פתוחים. מצאו את כל ארבעת הזוגות.');
    var sy=shuf(['🧸','🚂','🎈','🦆','🧸','🚂','🎈','🦆']),open=[],done=0,lock=false,cs=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function upd(){info.textContent='זוגות שנמצאו: '+done+' מתוך 4';}upd();
    sy.forEach(function(s,i){var b=el('button',BTN+'width:64px;height:64px;font-size:30px','❓',grid);cs.push(b);
      b.onclick=function(){if(g.dead||lock||b.dataset.f||open.indexOf(i)>=0)return;b.textContent=s;C.sfx('pick');open.push(i);
        if(open.length===2){var a=open[0],c=open[1];if(sy[a]===sy[c]){cs[a].dataset.f=1;cs[c].dataset.f=1;cs[a].style.background=cs[c].style.background='rgba(120,220,120,.35)';open=[];done++;upd();snd(500+done*120,0,.1);
            if(done>=4){C.sfx('ok');g.fin(function(){g.win('כל הזוגות נמצאו. הארגז נפתח.');},300);}}
          else{lock=true;C.sfx('bad');g.later(function(){cs[a].textContent='❓';cs[c].textContent='❓';open=[];lock=false;},700);}}};});
    g.solve=function(){g.fast=true;lock=false;var by={};sy.forEach(function(s,i){(by[s]=by[s]||[]).push(i);});Object.keys(by).forEach(function(k){lock=false;if(open.length)open=[];cs[by[k][0]].click();cs[by[k][1]].click();});};
  });}catch(e){ERR('teddypairs',e);}
  /* חדר המוזיקה: השלימו את הלחן - מצאו את הצליל החסר בתבנית */
  try{variant('f2_music','missingnote',function(box,g){
    head(box,'🎼 הצליל החסר','בלחן יש תבנית שחוזרת על עצמה. בחרו את הצליל שחסר במקום סימן השאלה. שלושה סבבים.');
    var NS=['🔔','🥁','🎺','🎻','🎹'],n=0,ans=0,bs=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var seq=el('div','text-align:center;font-size:32px;margin:10px 0;direction:ltr;letter-spacing:4px',null,box);
    var row=el('div','display:flex;gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function round(){var k=3+(n>0?1:0),pat=shuf(NS).slice(0,k),arr=[],i,hole=3+Math.floor(Math.random()*3);for(i=0;i<k*3;i++)arr.push(pat[i%k]);
      hole=k+Math.floor(Math.random()*(k*2));ans=arr[hole];arr[hole]='❔';seq.textContent=arr.join(' ');info.textContent='סבב '+(n+1)+' מתוך 3';}
    NS.forEach(function(s){var b=el('button',BTN+'width:56px;height:56px;font-size:26px',s,row);bs.push(b);
      b.onclick=function(){if(g.dead)return;if(s===ans){n++;C.sfx('pick');snd(400+n*150,0,.1);if(n>=3){C.sfx('ok');g.fin(function(){g.win('הלחן שלם. הדלת נפתחת.');},300);}else g.fin(round,300);}else{C.sfx('bad');}};});
    round();
    g.solve=function(){g.fast=true;for(var r=0;r<3&&!g.won;r++){bs[NS.indexOf(ans)].click();}};
  });}catch(e){ERR('missingnote',e);}

  /* ===== חפצים ===== */
  /* חדר המוזיקה: תיבת נגינה עם בלרינה מסתובבת */
  try{var o1=gp(9.8,0,-29.4,-PI/2),bl=new T.Group(),bs2=0;
    ad(o1,gB,sm(0x5a3820,.6),.4,.5,.4,0,.25,0);ad(o1,gB,sm(0xc9a24a,.4,.5),.42,.02,.42,0,.51,0);
    bl.position.set(0,.55,0);o1.add(bl);ad(bl,gC,sm(0xf8e0f0,.7),.05,.03,.05,0,.02,0);ad(bl,gC,sm(0xf8e0f0,.7),.012,.07,.012,0,.07,0);ad(bl,gS,sm(0xf0c8a8,.7),.02,.02,.02,0,.13,0);
    ad(bl,gB,sm(0xe090c0,.7),.1,.006,.002,0,.09,0);
    anims.push(function(t){bs2=Math.max(0,bs2-.01);bl.rotation.y=t*(1.2+bs2*5);});
    item('f34_ballerina',9.8,.8,-29.4,.5,['תיבת נגינה 🩰. בלרינה זעירה מסתובבת על קצות האצבעות.','המנגינה נעצרה באמצע. הבלרינה לא מתלוננת.','היא מסתובבת כבר שעות ועדיין לא מסתחררת.'],function(){bs2=3;snd(660,880,.12,'triangle');});
    F('ballerina','f2_music');}catch(e){ERR('ballerina',e);}
  /* הסדנה: עציץ קקטוס עם פרח שנפתח ונסגר */
  try{var o2=gp(-11.3,0,-28.2,PI/2),fl=new T.Group(),cc=0;
    ad(o2,gB,sm(0x6a4020,.7),.35,.6,.35,0,.3,0);ad(o2,gC,sm(0xb05a38,.8),.14,.09,.14,0,.65,0);
    ad(o2,gC,sm(0x3a8a48,.8),.06,.16,.06,0,.82,0);ad(o2,gC,sm(0x3a8a48,.8),.025,.07,.025,.08,.84,0);ad(o2,gC,sm(0x3a8a48,.8),.025,.06,.025,-.08,.82,0);
    fl.position.set(0,.99,0);o2.add(fl);ad(fl,gS,sm(0xf06090,.6),.05,.015,.05,0,0,0);ad(fl,gS,sm(0xf8d040,.6),.015,.02,.015,0,.01,0);
    anims.push(function(t){cc=Math.max(0,cc-.01);var s=.6+Math.abs(Math.sin(t*.6))*.7+cc*.3;fl.scale.set(s,s,s);});
    item('f34_cactus',-11.3,.8,-28.2,.5,['קקטוס קטן 🌵. פורח פעם בשנה, וגם אז בשקט.','אל תחבקו אותו. הוא מאוד לא מחבק.','הפרח נפתח ונסגר. הקוצים לא נסגרים אף פעם.'],function(){cc=3;snd(500,620,.1,'sine');});
    F('cactus','f2_work');}catch(e){ERR('cactus',e);}
  /* המרפסת: חלזון שזוחל לאט על המעקה */
  try{var o3=gp(-9.0,0,-33.3,0),sn=new T.Group(),ss=0;
    ad(o3,gB,sm(0x7a7a78,.9),.9,.05,.18,0,.9,0);
    sn.position.set(0,.96,0);o3.add(sn);ad(sn,gS,sm(0xb8a888,.9),.03,.012,.05,0,0,0);ad(sn,gS,sm(0xa86a30,.8),.03,.03,.03,0,.03,-.01);
    [-1,1].forEach(function(s){ad(sn,gB,sm(0xb8a888,.9),.003,.025,.003,s*.008,.02,.045);});
    anims.push(function(t){ss=Math.max(0,ss-.01);sn.position.x=Math.sin(t*.12)*.35;sn.rotation.y=Math.cos(t*.12)>0?PI/2:-PI/2;sn.scale.y=1+ss*Math.sin(t*20)*.2;});
    item('f34_snail',-9.0,.95,-33.3,.45,['חלזון 🐌 על המעקה. לאן הוא ממהר? לשום מקום.','הוא נעלם פנימה לשנייה. כל אחד צריך הפסקה.','מהירות: חצי סנטימטר בשנייה. הוא כבר בדרך לחג הבא.'],function(){ss=3;snd(300,260,.1,'sine');});
    F('snail','f2_balc');}catch(e){ERR('snail',e);}
});
