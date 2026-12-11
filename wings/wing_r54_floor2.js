addWing('r54_floor2',function(C){
  /* ריצה 54: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r54force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r54_'+k]=room;C.feats.push('r54:floor2-'+k);}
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
      if(old&&!C.r54force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR54=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r54games=C.r54games||{};C.r54games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});


  /* ===== משחקים ===== */
  /* חדר המוזיקה: "תיבת הדיסקיות" - שלוש דיסקיות סיבוביות. לחיצה על דיסקית מסובבת אותה ואת שכנתה משמאל */
  variant('f2_music','discs',function(box,g){
    head(box,'🎼 תיבת הדיסקיות','סובבו את הדיסקיות עד שהשורה תתאים לדוגמה. לחיצה על דיסקית מסובבת גם את זו שמשמאלה.');
    var S=['🔔','🎵','🎺','🥁','🎻','🎹'],N=3,pos,tgt,bs=[];
    function eq(a,b){for(var i=0;i<N;i++)if(a[i]!==b[i])return false;return true;}
    function tap(p,i){p=p.slice();p[i]=(p[i]+1)%6;if(i>0)p[i-1]=(p[i-1]+1)%6;return p;}
    tgt=[ri(0,5),ri(0,5),ri(0,5)];do{pos=[ri(0,5),ri(0,5),ri(0,5)];}while(eq(pos,tgt));
    var tw=el('div','display:flex;gap:8px;justify-content:center;margin:6px 0;direction:ltr;font-size:30px;background:rgba(255,255,255,.08);border-radius:10px;padding:6px;max-width:240px;margin:6px auto',null,box);
    el('div','font-size:13px;opacity:.8;align-self:center;margin-inline-end:6px','דוגמה',tw);
    for(var i=0;i<N;i++)el('div','',S[tgt[i]],tw);
    var grid=el('div','display:flex;gap:10px;justify-content:center;margin:12px 0;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    function paint(){for(var i=0;i<N;i++)bs[i].textContent=S[pos[i]];}
    for(var i=0;i<N;i++)(function(i){var b=el('button',BTN+'width:72px;height:72px;font-size:34px;border-radius:50%','',grid);bs.push(b);
      b.onclick=function(){if(g.dead)return;pos=tap(pos,i);snd(330+pos[i]*70,0,.07,'triangle');paint();
        if(eq(pos,tgt)){C.sfx('ok');info.textContent='המנגינה מתאימה.';g.later(function(){g.win('כיוונתם את תיבת הדיסקיות.');},350);}};})(i);
    paint();
    g.solve=function(){var key=function(p){return p.join('');},seen={},q=[[pos.slice(),[]]];seen[key(pos)]=1;
      while(q.length){var c=q.shift();if(eq(c[0],tgt)){for(var k=0;k<c[1].length&&!g.dead;k++)bs[c[1][k]].click();return;}
        for(var i=0;i<N;i++){var n=tap(c[0],i),kk=key(n);if(!seen[kk]){seen[kk]=1;q.push([n,c[1].concat(i)]);}}}};
  });
  /* חדר האמבטיה: "ברז חם וקר" - מכוונים טמפרטורה וספיקה לפי הדוגמה */
  variant('f2_bath','tap',function(box,g){
    head(box,'🚿 ברז חם וקר','כוונו את שני הברזים עד שהטמפרטורה והספיקה יהיו כמו ביעד. כל ברז נפתח עד 6 מדרגות.');
    var h=0,c=0,th,tc;
    function T2(a,b){return a+b?Math.round((a*45+b*15)/(a+b)):0;}
    do{th=ri(1,6);tc=ri(1,6);}while(th===tc||th+tc<5);
    var tg=el('div','text-align:center;font-size:17px;margin:6px 0;background:rgba(255,255,255,.08);border-radius:10px;padding:6px',null,box);
    el('div','','🎯 יעד: '+T2(th,tc)+'° · ספיקה '+(th+tc),tg);
    var cur=el('div','text-align:center;font-size:19px;margin:8px 0;font-weight:bold',null,box);
    var row=el('div','display:flex;gap:14px;justify-content:center;direction:ltr;margin:8px 0',null,box),vb={};
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    function paint(){cur.textContent='עכשיו: '+T2(h,c)+'° · ספיקה '+(h+c);vb.h.textContent='🔴 חם '+h;vb.c.textContent='🔵 קר '+c;}
    function chk(){paint();if(h===th&&c===tc){C.sfx('ok');info.textContent='המים בדיוק כמו שצריך.';g.later(function(){g.win('כיוונתם את הברזים.');},350);}}
    function mk(k,lab,get,set){var col=el('div','display:flex;flex-direction:column;gap:6px;align-items:center',null,row);
      var up=el('button',BTN+'width:90px;height:44px','▲',col);vb[k]=el('div','font-size:16px;min-width:90px;text-align:center','',col);var dn=el('button',BTN+'width:90px;height:44px','▼',col);
      up.onclick=function(){if(g.dead)return;if(get()<6){set(get()+1);snd(500+get()*50,0,.05,'sine');}chk();};
      dn.onclick=function(){if(g.dead)return;if(get()>0){set(get()-1);snd(400+get()*50,0,.05,'sine');}chk();};
      col.up=up;col.dn=dn;return col;}
    var ch=mk('h','חם',function(){return h;},function(v){h=v;}),cc=mk('c','קר',function(){return c;},function(v){c=v;});
    paint();
    g.solve=function(){var n=0;while(h<th&&n++<20&&!g.dead)ch.up.click();while(c<tc&&n++<40&&!g.dead)cc.up.click();};
  });

  /* ===== חפצים ===== */
  var CH=3.2,strM=sm(0x3a2a18,.6);
  /* חדר הילדים: מטוס נייר תלוי שמקיף */
  try{var p1=gp(7.8,0,-18.9,0),pg=new T.Group(),pv=0;
    ad(p1,gC,strM,.003,.9,.003,0,CH-.45,0);p1.add(pg);pg.position.set(0,CH-1.0,0);
    var arm=ad(pg,gC,strM,.002,.28,.002,0,0,0);arm.rotation.z=PI/2;arm.position.x=.14;
    var pl=new T.Group();pl.position.set(.28,-.02,0);pg.add(pl);
    var paperM=sm(0xf4f0e4,.9);ad(pl,gB,paperM,.2,.012,.05,0,0,0);ad(pl,gB,sm(0xe0dccc,.9),.06,.012,.2,-.02,0,0);ad(pl,gB,sm(0xd84a3a,.8),.03,.04,.012,-.09,.02,0);
    anims.push(function(t){pv=Math.max(0,pv-.01);pg.rotation.y=t*(.5+pv*3);pl.rotation.z=Math.sin(t*1.7)*.12;pl.rotation.x=Math.sin(t*1.3)*.1;});
    item('f54_paperplane',7.8,2.3,-18.9,.7,['מטוס נייר תלוי ✈️ מקיף את החדר לאט.','מישהו קיפל אותו מדף משובץ של מחברת.','סיבוב מהיר, ונחיתה רכה.'],function(){pv=1;snd(700,990,.08,'triangle');});
    F('paperplane','f2_nurs');}catch(e){}
  /* חדר המוזיקה: פנס נייר מתנדנד עם זוהר */
  try{var l1=gp(8.2,0,-28.4,0),lg=new T.Group(),lv=0;
    ad(l1,gC,strM,.003,.5,.003,0,CH-.25,0);l1.add(lg);lg.position.set(0,CH-.5,0);
    var lm=new T.MeshStandardMaterial({color:0xe84a30,roughness:.8,emissive:0x601408});
    ad(lg,gS,lm,.13,.17,.13,0,-.17,0);ad(lg,gC,sm(0xd4a830,.4,.6),.07,.012,.07,0,0,0);ad(lg,gC,sm(0xd4a830,.4,.6),.07,.012,.07,0,-.34,0);
    for(var tq=0;tq<3;tq++)ad(lg,gC,sm(0xd4a830,.5),.003,.1,.003,(tq-1)*.03,-.42,0);
    anims.push(function(t){lv=Math.max(0,lv-.01);lg.rotation.z=Math.sin(t*1.1)*(.06+lv*.3);lg.rotation.x=Math.cos(t*.9)*.04;lm.emissiveIntensity=.8+.25*Math.sin(t*3.1)+lv*.6;});
    item('f54_lantern',8.2,2.4,-28.4,.7,['פנס נייר אדום 🏮 מתנדנד ומאיר את התקרה.','האור שלו רועד כמו להבה קטנה.','הפנס מתנדנד חזק יותר, והצללים רוקדים.'],function(){lv=1;snd(440,660,.1,'sine');});
    F('lantern','f2_music');}catch(e){}
  /* המרפסת: עציץ לבנדר ופרת משה רבנו (חיפושית) שמטפסת על שפתו */
  try{var b3=gp(-5.0,0,-32.2,0),lb=new T.Group(),lbv=0;
    ad(b3,gC,sm(0xb86a3a,.8),.16,.16,.16,0,.08,0);ad(b3,gC,sm(0x4a3220,1),.14,.01,.14,0,.165,0);
    for(var q=0;q<7;q++){var an=q*.9,rr=.04+(q%3)*.03,hh=.35+(q%4)*.08;ad(b3,gC,sm(0x4a7a3a,.9),.004,hh,.004,Math.cos(an)*rr,.17+hh/2,Math.sin(an)*rr);
      ad(b3,gS,sm(0x8a6ac8,.8),.016,.05,.016,Math.cos(an)*rr,.17+hh+.02,Math.sin(an)*rr);}
    b3.add(lb);ad(lb,gS,sm(0xd02818,.4),.014,.009,.012,0,0,0);ad(lb,gS,sm(0x151515,.6),.006,.007,.007,.013,0,0);
    for(var sp=-1;sp<=1;sp+=2)ad(lb,gS,sm(0x151515,.6),.003,.003,.003,-.002,.008,sp*.005);
    anims.push(function(t){lbv=Math.max(0,lbv-.01);var s=t*(.3+lbv*1.5);lb.position.set(Math.cos(s)*.078,.172+.01*Math.sin(t*9)*lbv,Math.sin(s)*.078);lb.rotation.y=-s-PI/2;});
    item('f54_ladybug',-5.0,.3,-32.2,.55,['פרת משה רבנו 🐞 מטיילת על שפת עציץ הלבנדר.','שבע נקודות שחורות, ואף אחת לא זהה.','היא מזדרזת, כאילו נזכרה שהיא מאחרת.'],function(){lbv=1;snd(1100,1400,.05,'sine');});
    F('ladybug','f2_balc');}catch(e){}
  /* הספרייה: מטוטלת ניוטון על שולחנון */
  try{var n1=gp(9.6,0,-24.0,0),nb=[],nv=0,nT=0;
    ad(n1,gB,sm(0x4a3220,.6),.5,.04,.26,0,.72,0);ad(n1,gB,sm(0x4a3220,.7),.04,.72,.04,-.2,.36,-.09);ad(n1,gB,sm(0x4a3220,.7),.04,.72,.04,.2,.36,-.09);ad(n1,gB,sm(0x4a3220,.7),.04,.72,.04,-.2,.36,.09);ad(n1,gB,sm(0x4a3220,.7),.04,.72,.04,.2,.36,.09);
    var chrome=sm(0xc8ccd4,.15,.9);ad(n1,gB,sm(0x2a1a10,.6),.4,.02,.2,0,.755,0);
    ad(n1,gC,chrome,.006,.006,.2,0,.99,0).rotation.x=PI/2;
    for(var q=0;q<5;q++){var pv2=new T.Group();pv2.position.set((q-2)*.056,.99,0);n1.add(pv2);ad(pv2,gC,chrome,.0015,.2,.0015,0,-.1,0);ad(pv2,gS,chrome,.026,.026,.026,0,-.215,0);nb.push(pv2);}
    anims.push(function(t){nv=Math.max(0,nv-.004);var a=Math.sin(t*3.2),A=(.1+nv*.5);nb[0].rotation.z=a>0?0:a*A;nb[4].rotation.z=a>0?a*A:0;});
    item('f54_cradle',9.6,.95,-24.0,.5,['מטוטלת ניוטון ⚪ הכדורים מקישים בקצב קבוע.','כדור אחד נוחת, וכדור אחד קופץ בצד השני.','טיק, טק, טיק, טק. שימור תנע במיטבו.'],function(){nv=1;snd(1200,1200,.04,'triangle');});
    F('cradle','f2_lib');}catch(e){}
});
