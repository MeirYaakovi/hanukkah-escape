addWing('r32_floor2',function(C){
  /* ריצה 29: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r32force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r32_'+k]=room;C.feats.push('r32:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r32force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* גלריית האבות: "ישרו את התמונות" - לחיצה מסובבת מסגרת ואת שכנתה; כולן צריכות להיות ישרות */
  variant('f2_hall','frames',function(box,g){
    head(box,'🖼️ ישרו את התמונות','כל לחיצה מסובבת את התמונה ואת שכנתה מימין. ישרו את כל התמונות כך שהחץ יצביע למעלה.');
    var N=5,st=[],btn=[],ar=['⬆️','➡️','⬇️','⬅️'];
    var grid=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    function clk(i){st[i]=(st[i]+1)%4;if(i+1<N)st[i+1]=(st[i+1]+1)%4;}
    function draw(){var ok=0;for(var i=0;i<N;i++){btn[i].textContent=ar[st[i]];if(st[i]===0)ok++;}info.textContent='ישרות: '+ok+' מתוך '+N;return ok===N;}
    for(var i=0;i<N;i++)st.push(0);
    do{for(var k=0;k<ri(5,9);k++)clk(ri(0,N-1));}while(st.every(function(v){return v===0;}));
    for(var j=0;j<N;j++)(function(j){var b=el('button',BTN+'width:56px;height:70px;font-size:28px;border:4px solid #b8903a',null,grid);btn.push(b);
      b.onclick=function(){if(g.dead)return;clk(j);C.sfx('pick');snd(300+j*60,0,.06);if(draw()){C.sfx('ok');g.later(function(){g.win('כל התמונות ישרות.');},300);}};})(j);
    draw();
    g.solve=function(){for(var i=0;i<N&&!g.dead;i++){var n=0;while(st[i]!==0&&n++<4)btn[i].click();}};
  });
  /* המרפסת: "ציפורים חולפות" - סופרים כמה ציפורים עברו */
  variant('f2_balc','birdcount',function(box,g){
    head(box,'🐦 ציפורים חולפות','ציפורים עוברות בשמיים אחת אחרי השנייה. ספרו כמה עברו וענו. שלושה סיבובים נכונים ברצף, וטעות מחזירה להתחלה.');
    var ok=0,ans=0,busy=false;
    var sky=el('div','height:64px;font-size:40px;text-align:center;background:linear-gradient(#10204a,#304a7a);border-radius:10px;margin:6px 0;line-height:64px;direction:ltr',' ',box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','',box);
    var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;flex-wrap:wrap',null,box),bs=[];
    function round(){ans=ri(3,7);busy=true;info.textContent='סיבוב '+(ok+1)+' מתוך 3. מסתכלים...';var i=0;
      (function nx(){if(g.dead)return;if(i>=ans){sky.textContent=' ';busy=false;info.textContent='כמה ציפורים עברו?';return;}sky.textContent=(i%2?'🕊️':'🐦');i++;g.later(function(){sky.textContent=' ';g.later(nx,200);},420);})();}
    for(var n=2;n<=8;n++)(function(n){var b=el('button',BTN+'width:48px;height:48px',''+n,row);bs.push(b);
      b.onclick=function(){if(g.dead||busy)return;if(n===ans){ok++;C.sfx('pick');if(ok>=3){C.sfx('ok');g.later(function(){g.win('ספרתם נכון.');},300);}else round();}else{ok=0;C.sfx('bad');info.textContent='לא נכון. מתחילים מחדש.';busy=true;g.later(round,900);}};})(n);
    round();
    g.solve=function(){var n=0;while(!g.dead&&n++<5){busy=false;bs[ans-2].click();}};
  });

  /* ===== חפצים ===== */
  /* ספריה: עציץ תלוי מהתקרה מתנדנד */
  try{var c1=gp(10.6,0,-22.2,0),sw=new T.Group(),sa=0;
    ad(c1,gC,sm(0x3a3a46,.5,.6),.006,.45,.006,0,3.1,0);c1.add(sw);sw.position.set(0,2.85,0);
    ad(sw,gC,sm(0xb86a3a,.8),.1,.1,.1,0,-.05,0);ad(sw,gS,sm(0x2f8a3a,.9),.14,.09,.14,0,.08,0);
    [[.13,-.12],[-.12,-.2],[.05,-.3],[-.08,-.15]].forEach(function(v){ad(sw,gB,sm(0x3a9a44,.9),.015,v[1]*-2,.015,v[0],v[1]-.05,0);});
    anims.push(function(t){sa=Math.max(0,sa-.01);sw.rotation.z=Math.sin(t*1.1)*(.05+sa*.4);});
    item('f32_hangplant',10.6,2.9,-22.2,.7,['עציץ תלוי 🌿. הוא מתנדנד בנחת מעל השולחנות.','הענפים משתלשלים עד הכתפיים. הספרניות משקות פעם בשבוע.','הצמח אוהב ספרים שקטים.'],function(){sa=1;snd(500,420,.12,'sine');});
    F('hangplant','f2_lib');}catch(e){}
  /* סדנה: שעון קיר עם מחוגים */
  try{var c2=gp(-8.8,0,-29.74,0),hh=new T.Group(),mh=new T.Group(),cl=0;
    ad(c2,gC,sm(0x5a3a1c,.7),.22,.04,.22,0,2.1,0).rotation.x=PI/2;ad(c2,gC,sm(0xf4ecd0,.9),.19,.045,.19,0,2.1,.005).rotation.x=PI/2;
    c2.add(hh);hh.position.set(0,2.1,.04);ad(hh,gB,sm(0x111111,.5),.012,.06,.006,0,.03,0);
    c2.add(mh);mh.position.set(0,2.1,.05);ad(mh,gB,sm(0x111111,.5),.008,.09,.006,0,.045,0);
    anims.push(function(t){cl=Math.max(0,cl-.02);mh.rotation.z=-(t*.8+cl*8);hh.rotation.z=-(t*.8/12+cl*.6);});
    item('f32_clock',-8.8,2.1,-29.74,.6,['שעון קיר ⏰. המחוג הגדול רץ, הקטן מהרהר.','השעה תמיד מתאימה לתפירה: עוד חמש דקות ונגמור.','מי שמסתכל על השעון לא מסיים את החולצה.'],function(){cl=1;snd(900,700,.06,'square');});
    F('clock','f2_work');}catch(e){}
  /* חדר הילדים: דובי מנופף */
  try{var c3=gp(5.2,0,-19.6,0),arm=new T.Group(),bw=0;
    ad(c3,gS,sm(0x9a6a3a,.95),.14,.16,.1,0,.2,0);ad(c3,gS,sm(0x9a6a3a,.95),.1,.1,.09,0,.42,0);ad(c3,gS,sm(0xd8b888,.95),.04,.04,.03,0,.4,.08);
    ad(c3,gS,sm(0x9a6a3a,.95),.035,.035,.03,.07,.5,0);ad(c3,gS,sm(0x9a6a3a,.95),.035,.035,.03,-.07,.5,0);
    ad(c3,gS,sm(0x9a6a3a,.95),.04,.07,.04,.07,.06,.04);ad(c3,gS,sm(0x9a6a3a,.95),.04,.07,.04,-.07,.06,.04);ad(c3,gS,sm(0x111111,.4),.012,.012,.01,.03,.44,.08);ad(c3,gS,sm(0x111111,.4),.012,.012,.01,-.03,.44,.08);
    c3.add(arm);arm.position.set(.13,.28,0);ad(arm,gS,sm(0x9a6a3a,.95),.035,.08,.035,.02,.06,0);
    ad(c3,gS,sm(0x9a6a3a,.95),.04,.07,.04,-.13,.2,0);
    anims.push(function(t){bw=Math.max(0,bw-.01);arm.rotation.z=-.5-Math.max(0,Math.sin(t*3))*.7*(.3+bw*1.5);});
    item('f32_teddy',5.2,.35,-19.6,.6,['דובי 🧸. הוא מנופף לכל מי שנכנס.','דובי לא ישן אף פעם. הוא שומר על הצעצועים.','"שלום, ילדים! תזכרו לסדר לפני החג."'],function(){bw=1;snd(600,800,.1,'triangle');});
    F('teddy','f2_nurs');}catch(e){}
  /* חדר המשחקים: שעון חול */
  try{var c4=gp(4.7,0,-33.5,0),sd=new T.Group(),hv=0,hp=0;
    ad(c4,gB,sm(0x5a3a1c,.7),.5,.03,.2,0,1.3,0);ad(c4,gB,sm(0x4a2e14,.7),.04,.1,.12,-.2,1.23,0);ad(c4,gB,sm(0x4a2e14,.7),.04,.1,.12,.2,1.23,0);
    c4.add(sd);sd.position.set(0,1.5,0);var sn=sm(0xe8c860,.9),gl=ad(sd,gC,glassM,.07,.15,.07,0,0,0);
    ad(sd,gC,sm(0x3a2a1a,.6),.08,.01,.08,0,.16,0);ad(sd,gC,sm(0x3a2a1a,.6),.08,.01,.08,0,-.16,0);
    var up=ad(sd,gC,sn,.045,.07,.045,0,.07,0),dn=ad(sd,gC,sn,.02,.03,.02,0,-.12,0);
    anims.push(function(t){hv=Math.max(0,hv-.01);hp=(hp+.0015)%1;var p=hp;up.scale.y=.07*(1-p)+.002;up.position.y=.01+.06*(1-p);dn.scale.y=.01+.06*p;dn.position.y=-.15+.06*p;});
    item("f32_hourglass",4.7,1.5,-33.5,.6,['שעון חול ⏳. החול נופל ונופל, וזמן המשחק נגמר.','שישים שניות של חול. אף אחד לא סופר, חוץ מהחול.','מי שמחכה עד שהחול נגמר, כבר הפסיד תור.'],function(){hv=1;hp=0;snd(350,300,.1,'sine');});
    F('hourglass','f2_games');}catch(e){}
});
