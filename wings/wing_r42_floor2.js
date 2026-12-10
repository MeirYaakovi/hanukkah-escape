addWing('r42_floor2',function(C){
  /* ריצה 35: קומה שנייה. שני משחקים וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r42_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r42_'+k]=room;C.feats=C.feats||[];C.feats.push('r42:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r42=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.userData.keep=true;g.userData.r42=1;g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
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
      if(old&&!C.r42force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR42=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r42games=C.r42games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* סדנת התפירה: קוד הכפתורים, 3 כפתורים בצבעים שונים, שישה ניחושים */
  try{variant('f2_work','buttoncode',function(box,g){
    head(box,'🧵 קוד הכפתורים','התפרנית הסתירה סדר של שלושה כפתורי צבע שונים. הקישו על הכפתורים לשינוי צבע ולחצו בדיקה. ✅ צבע במקום הנכון, 🔸 צבע נכון במקום אחר. יש שישה ניסיונות.');
    var cols=['🔴','🔵','🟢','🟡'],code=shuf([0,1,2,3]).slice(0,3),cur=[0,1,2],tries=0,sl=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    var hist=el('div','text-align:center;font-size:16px;line-height:1.7;margin:6px 0;direction:ltr',null,box);
    for(var i=0;i<3;i++)(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:30px',cols[cur[i]],row);sl.push(b);
      b.onclick=function(){if(g.dead)return;cur[i]=(cur[i]+1)%4;b.textContent=cols[cur[i]];C.sfx('pick');};})(i);
    var ck=el('button',BTN+'display:block;margin:8px auto;padding:0 22px','בדיקה',box);
    function test(){var ex=0,pa=0;for(var i=0;i<3;i++){if(cur[i]===code[i])ex++;else if(code.indexOf(cur[i])>=0)pa++;}
      tries++;el('div','',cur.map(function(c){return cols[c];}).join(' ')+'  ✅'+ex+'  🔸'+pa,hist);
      if(ex===3){C.sfx('ok');g.fin(function(){g.win('הקוד נפרץ. המגירה נפתחת.');},300);return;}
      C.sfx('bad');if(tries>=6){tries=0;hist.textContent='';code=shuf([0,1,2,3]).slice(0,3);info.textContent='הקוד התחלף. מתחילים שוב.';}else info.textContent='ניסיון '+tries+' מתוך 6';}
    ck.onclick=function(){if(g.dead)return;test();};
    info.textContent='ניסיון 0 מתוך 6';
    g.solve=function(){g.fast=true;cur=code.slice();test();};
  });}catch(e){ERR('buttoncode',e);}
  /* הגלריה: כדי השמן, למדוד בדיוק 4 ליטר בעזרת כדים של 3 ו-5 */
  try{variant('f2_hall','oiljugs',function(box,g){
    head(box,'🏺 כדי השמן','למנורה צריך בדיוק 4 ליטר שמן. יש כד של 3 ליטר וכד של 5 ליטר, בלי סימונים. מלאו, רוקנו ומזגו מכד לכד עד שבכד הגדול יהיו בדיוק 4.');
    var a=0,b=0,A=3,B=5;
    var info=el('div','text-align:center;font-size:20px;min-height:30px;color:#ffe9b0;margin:6px 0;direction:ltr',null,box);
    var grid=el('div','display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px auto;max-width:300px',null,box);
    function show(){info.textContent='3L: '+a+'   |   5L: '+b;}
    function chk(){show();if(b===4){C.sfx('ok');g.fin(function(){g.win('ארבעה ליטר בדיוק. המנורה דולקת.');},300);}else C.sfx('pick');}
    var ops={f3:function(){a=A;},f5:function(){b=B;},e3:function(){a=0;},e5:function(){b=0;},
      p35:function(){var t=Math.min(a,B-b);a-=t;b+=t;},p53:function(){var t=Math.min(b,A-a);b-=t;a+=t;}};
    [['f3','מלאו 3'],['f5','מלאו 5'],['e3','רוקנו 3'],['e5','רוקנו 5'],['p35','מזגו 3←5'],['p53','מזגו 5←3']].forEach(function(o){
      var bt=el('button',BTN+'font-size:16px',o[1],grid);bt.onclick=function(){if(g.dead)return;ops[o[0]]();chk();};});
    show();
    g.solve=function(){g.fast=true;['f5','p53','e3','p53','f5','p53'].forEach(function(k){if(!g.won){ops[k]();chk();}});};
  });}catch(e){ERR('oiljugs',e);}

  /* ===== חפצים ===== */
  /* הספרייה: פנס פליז תלוי מהתקרה מתנדנד */
  try{var o1=gp(6.0,0,-24.0,0),sw=new T.Group(),sa=0;
    sw.position.set(0,3.15,0);o1.add(sw);
    ad(sw,gC,sm(0x8a6a2a,.4,.6),.01,.5,.01,0,-.25,0);ad(sw,gC,sm(0xc9a24a,.35,.7),.13,.04,.13,0,-.52,0);
    ad(sw,gC,sm(0xffd27a,.3,0,0x886622),.09,.14,.09,0,-.62,0);ad(sw,gC,sm(0xc9a24a,.35,.7),.13,.03,.13,0,-.72,0);ad(sw,gS,sm(0xc9a24a,.35,.7),.05,.05,.05,0,-.78,0);
    anims.push(function(t){sa=Math.max(0,sa-.01);sw.rotation.z=Math.sin(t*1.1)*.05+sa*Math.sin(t*5)*.12;});
    item('f42_lantern',6.0,2.5,-24.0,.5,['פנס פליז 🏮 תלוי מהתקרה. האור שלו מרצד על הכריכות.','הוא מתנדנד לאט מעל השולחן. הקוראים כבר לא שמים לב.','פעם הדליקו בו שמן. היום רק מקשטים.'],function(){sa=3;snd(520,390,.12,'triangle');});
    F('lantern','f2_lib');}catch(e){ERR('lantern',e);}
  /* חדר המוזיקה: פעמוני רוח תלויים */
  try{var o2=gp(9.5,0,-28.4,0),ch=new T.Group(),cw=0,cr=[];
    ch.position.set(0,3.15,0);o2.add(ch);ad(ch,gC,sm(0x6a4020,.7),.1,.02,.1,0,-.02,0);
    for(var i=0;i<4;i++){var pg=new T.Group();pg.position.set(Math.cos(i*1.57)*.06,-.05,Math.sin(i*1.57)*.06);ch.add(pg);cr.push(pg);
      ad(pg,gC,sm(0xc0c8d0,.3,.8),.012,.18+i*.04,.012,0,-(.18+i*.04)/2-.08,0);}
    ad(ch,gC,sm(0x8a5a2a,.7),.04,.01,.04,0,-.55,0);
    anims.push(function(t){cw=Math.max(0,cw-.01);for(var i=0;i<4;i++)cr[i].rotation.z=Math.sin(t*1.7+i*1.3)*.06+cw*Math.sin(t*9+i)*.12;});
    item('f42_chimes',9.5,2.6,-28.4,.5,['פעמוני רוח 🎐 תלויים בתקרה. הם מצלצלים בעדינות גם בלי רוח.','ארבעה צינורות כסף, ארבעה צלילים קטנים.','המוזיקאים אומרים שזה הכלי היחיד שמנגן את עצמו.'],function(){cw=3;snd(880,1175,.14,'sine');});
    F('chimes','f2_music');}catch(e){ERR('chimes',e);}
  /* חדר הילדים: מובייל כוכבי נייר מסתובב */
  try{var o3=gp(6.5,0,-18.5,0),mb=new T.Group(),mw=0;
    mb.position.set(0,3.15,0);o3.add(mb);ad(mb,gC,sm(0x9a8a6a,.6),.008,.35,.008,0,-.17,0);ad(mb,gB,sm(0xd8c8a8,.7),.5,.015,.015,0,-.35,0);
    var sc=[0xf4d46a,0x6ab8e0,0xe8707a];
    for(var j=0;j<3;j++){ad(mb,gC,sm(0x9a8a6a,.6),.004,.12,.004,(j-1)*.22,-.41,0);
      var st=ad(mb,gS,sm(sc[j],.6,0,sc[j]&0x222222),.07,.07,.015,(j-1)*.22,-.52,0);st.rotation.z=j;}
    anims.push(function(t){mw=Math.max(0,mw-.01);mb.rotation.y=t*.5+mw*t*2;});
    item('f42_starmobile',6.5,2.6,-18.5,.5,['מובייל כוכבים ⭐ מסתובב מעל המיטות. כל כוכב בצבע אחר.','הוא מסתובב לאט כדי שהילדים יירדמו.','שלושה כוכבי נייר. אחד מהם תמיד מציץ.'],function(){mw=3;snd(660,880,.1,'sine');});
    F('starmobile','f2_nurs');}catch(e){ERR('starmobile',e);}
  /* חדר המשחקים: פיניאטה כוכב תלויה */
  try{var o4=gp(8.0,0,-32.2,0),pn=new T.Group(),pw=0;
    pn.position.set(0,3.15,0);o4.add(pn);ad(pn,gC,sm(0x9a8a6a,.6),.008,.4,.008,0,-.2,0);
    var pc=[0xe8404a,0xf4d46a,0x4a9ae8,0x5ac86a,0xe880c8];
    ad(pn,gS,sm(pc[0],.7),.2,.2,.1,0,-.65,0);
    for(var k=0;k<5;k++){var an=k*1.2566,sp=ad(pn,gB,sm(pc[k],.7),.07,.18,.07,Math.sin(an)*.22,-.65+Math.cos(an)*.22,0);sp.rotation.z=-an;}
    anims.push(function(t){pw=Math.max(0,pw-.01);pn.rotation.y=Math.sin(t*.8)*.5;pn.rotation.z=Math.sin(t*1.2)*.04+pw*Math.sin(t*8)*.15;});
    item('f42_pinata',8.0,2.5,-32.2,.5,['פיניאטה כוכב ⭐ תלויה מהתקרה. מלאה בסוכריות, אומרים.','היא מסתובבת לאט ומחכה למי שיהיה אמיצן עם המקל.','הילדים ממש רוצים. המבוגרים עוד יותר.'],function(){pw=3;snd(300,420,.1,'square');});
    F('pinata','f2_games');}catch(e){ERR('pinata',e);}
});
