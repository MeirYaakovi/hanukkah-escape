addWing('r48_floor2',function(C){
  /* ריצה 48: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r48force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r48_'+k]=room;C.feats.push('r48:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;g.userData.r48=true;C.scene.add(g);return g;}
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
      if(old&&!C.r48force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r48games=C.r48games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* סדנה: "השחלת חוט" - עצרו את המחט מול חור הסרט */
  variant('f2_work','threadneedle',function(box,g){
    head(box,'🪡 השחלת חוט','המחט נעה ימינה ושמאלה. לחצו "השחל" כשהחוט מול החור הירוק. 3 השחלות מוצלחות.');
    var ok=0,p=.1,dir=1,zc=.5,zw=.16;
    var area=el('div','position:relative;width:280px;height:60px;margin:10px auto;background:#3a2d22;border-radius:12px;direction:ltr;overflow:hidden',null,box);
    var zone=el('div','position:absolute;top:8px;height:44px;border-radius:22px;background:rgba(80,220,120,.5);border:2px solid #7fff9f',null,area);
    var nd=el('div','position:absolute;top:6px;width:6px;height:48px;background:#e8e8f0;border-radius:3px',null,area);
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff','הושחלו: 0 מתוך 3',box);
    var go=el('button',BTN+'display:block;margin:6px auto;padding:0 24px;font-size:20px','🧵 השחל',box);
    function place(){zc=.2+Math.random()*.6;zone.style.left=Math.round((zc-zw/2)*280)+'px';zone.style.width=Math.round(zw*280)+'px';}
    function paint(){nd.style.left=Math.round(p*274)+'px';}
    function tick(){if(g.dead)return;p+=dir*(.022+ok*.008);if(p>1){p=1;dir=-1;}if(p<0){p=0;dir=1;}paint();g.later(tick,40);}
    go.onclick=function(){if(g.dead)return;
      if(Math.abs(p-zc)<=zw/2){ok++;C.sfx('pick');snd(500+ok*150,0,.08);info.textContent='הושחלו: '+ok+' מתוך 3';place();if(ok>=3){C.sfx('ok');g.later(function(){g.win('החוט הושחל.');},300);}}
      else{C.sfx('bad');info.textContent='החטאתם. נסו שוב.';}};
    place();paint();tick();
    g.solve=function(){var n=0;while(!g.dead&&!g.won&&n++<5){p=zc;go.click();}};
  });
  /* ספרייה: פאזל הזזה 2x3 */
  variant('f2_lib','slidebooks',function(box,g){
    head(box,'📚 ספרים על המדף','סדרו את הספרים 1 עד 5 במדף. לחצו על ספר שליד המקום הריק כדי להזיז אותו. הסדר הנכון: שורה עליונה 1-2-3, תחתונה 4-5.');
    var st=[1,2,3,4,5,0],hist=[],bs=[];
    var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff','מזיזים ספרים',box);
    function adj(a,b){var ra=Math.floor(a/3),ca=a%3,rb=Math.floor(b/3),cb=b%3;return Math.abs(ra-rb)+Math.abs(ca-cb)===1;}
    function mv(i){var e=st.indexOf(0);if(!adj(i,e))return false;hist.push(e);st[e]=st[i];st[i]=0;return true;}
    function paint(){st.forEach(function(v,i){var b=bs[i];b.textContent=v?'📖'+v:'';b.style.background=v?'rgba(200,140,70,.55)':'rgba(0,0,0,.25)';});}
    function done(){for(var i=0;i<5;i++)if(st[i]!==i+1)return false;return true;}
    for(var i=0;i<6;i++)(function(i){var b=el('button',BTN+'width:72px;height:72px;font-size:22px','',grid);bs.push(b);
      b.onclick=function(){if(g.dead)return;if(!mv(i)){C.sfx('bad');return;}C.sfx('pick');snd(500+i*40,0,.05);paint();
        if(done()){info.textContent='המדף מסודר!';C.sfx('ok');g.later(function(){g.win('הספרים מסודרים.');},300);}};})(i);
    for(var s=0;s<40;s++){var e=st.indexOf(0),opts=[];for(var k=0;k<6;k++)if(adj(k,e))opts.push(k);mv(opts[ri(0,opts.length-1)]);}
    if(done()){mv(4);}
    paint();
    g.solve=function(){var h=hist.slice().reverse();for(var i=0;i<h.length&&!g.dead&&!g.won;i++)bs[h[i]].click();};
  });

  /* ===== חפצים ===== */
  /* חדר המוזיקה: בימת מנצח עם שרביט שמנצח */
  try{var d1=gp(9.0,0,-28.3,0),sv=0,bt=new T.Group();
    ad(d1,gB,sm(0x5a3a22,.8),.6,.2,.6,0,.1,0);ad(d1,gB,sm(0x8a1a2a,.9),.5,.02,.5,0,.205,0);
    ad(d1,gC,sm(0x777c84,.3,.7),.015,.6,.015,0,.5,-.22);ad(d1,gB,sm(0x2a2a30,.5),.4,.03,.2,0,.8,-.22);
    d1.add(bt);bt.position.set(.1,.9,.05);
    var br=ad(bt,gC,sm(0xf4f0e0,.6),.006,.16,.006,0,.08,0);ad(bt,gS,sm(0x3a2a1a,.8),.015,.015,.015,0,0,0);
    anims.push(function(t){sv=Math.max(0,sv-.01);var f=3+sv*6;bt.rotation.z=Math.sin(t*f)*.5;bt.rotation.x=Math.cos(t*f)*.25;bt.position.y=.9+Math.abs(Math.sin(t*f))*.04;});
    item('f48_podium',9.0,.7,-28.3,.6,['בימת מנצח 🎼 השרביט מנצח לבד. התזמורת כבר יצאה להפסקה.','אחת, שתיים, שלוש, ארבע. השרביט לא שוכח את הקצב.','המנצח הכי סבלני בטירה.'],function(){sv=1;snd(520,780,.14,'triangle');});
    F('podium','f2_music');}catch(e){}
  /* חדר שינה ראשי: חשבונייה עם חרוזים שמחליקים */
  try{var d3=gp(-7.2,0,-17.0,0),bd=[],av=0,aS=[0,1,0];
    ad(d3,gB,sm(0x5a3a22,.7),.5,.04,.3,0,.02,0);
    ad(d3,gB,sm(0x7a4a28,.7),.5,.03,.04,0,.5,0);ad(d3,gB,sm(0x7a4a28,.7),.5,.03,.04,0,.12,0);
    ad(d3,gB,sm(0x7a4a28,.7),.03,.4,.04,-.24,.31,0);ad(d3,gB,sm(0x7a4a28,.7),.03,.4,.04,.24,.31,0);
    var bc2=[0xd04040,0x40a0d0,0xe8c040];
    for(var r=0;r<3;r++){ad(d3,gC,sm(0xb0b0b8,.3,.7),.006,.44,.006,0,.19+r*.12,0).rotation.z=PI/2;
      for(var k=0;k<4;k++){bd.push({m:ad(d3,gS,sm(bc2[r],.4),.03,.03,.03,0,.19+r*.12,0),r:r,k:k});}}
    function aPos(t){var i=0;for(var r2=0;r2<3;r2++)for(var k2=0;k2<4;k2++){var o=bd[i++],tx=(k2>=4-aS[r2])?.2-(3-k2)*.065:-.2+k2*.065;o.m.position.x+=(tx-o.m.position.x)*.15;}}
    anims.push(function(t){av=Math.max(0,av-.01);if(av>0)aPos(t);});
    for(var q0=0;q0<30;q0++)aPos(0);
    item('f48_abacus',-7.2,.4,-17.0,.6,['חשבונייה 🧮 החרוזים מחליקים ימינה ושמאלה. תשעים ותשע בלילה זה בדיוק מה שצריך.','קליק קליק. החשבונייה עוד סופרת את הכוסות של הסופגניות.','שלוש שורות, ארבעה חרוזים בכל אחת. המתמטיקה פשוטה כאן.'],function(){aS=[ri(0,4),ri(0,4),ri(0,4)];av=2;snd(900,1100,.05,'square');});
    F('abacus','f2_master');}catch(e){}
  /* חדר הילדים: צרור בלונים */
  try{var d4=gp(4.1,0,-20.3,0),bg=new T.Group(),bv=0,bls=[];
    d4.add(bg);ad(d4,gB,sm(0x6a4a2a,.8),.1,.04,.1,0,.02,0);
    var bc=[0xe84050,0x4080e8,0xf0c030];
    for(var q2=0;q2<3;q2++){var gg2=new T.Group();gg2.position.set((q2-1)*.12,.04,(q2%2)*.06);bg.add(gg2);
      ad(gg2,gC,sm(0xdddddd,.8),.003,.8+q2*.1,.003,0,.4+q2*.05,0);
      ad(gg2,gS,sm(bc[q2],.3,0,0x201010),.12,.15,.12,0,.9+q2*.12,0);bls.push(gg2);}
    anims.push(function(t){bv=Math.max(0,bv-.012);for(var i=0;i<3;i++){bls[i].rotation.z=Math.sin(t*1.2+i*2)*(.06+bv*.2);bls[i].rotation.x=Math.sin(t*.9+i)*.04;}});
    item('f48_balloons',4.1,1.0,-20.3,.7,['בלונים 🎈 קשורים בחוט ומנסים לעוף לתקרה.','אדום, כחול וצהוב. בדיוק צבעי המסיבה.','הבלונים מתנדנדים כשנוגעים בהם.'],function(){bv=1;snd(700,1000,.1,'sine');});
    F('balloons','f2_nurs');}catch(e){}
});
