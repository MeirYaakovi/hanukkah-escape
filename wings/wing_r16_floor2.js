addWing('r16_floor2',function(C){
  /* ריצה 14: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r16force=true כופה) ושבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['floor2_r16_'+k]=room;C.feats=C.feats||[];C.feats.push('r16:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r16=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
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
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!old.isR14&&!C.r16force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  /* פעיל רק כשהשחקן בקומה השנייה */
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* הספרייה: "ערימות הספרים" - ניים. לוקחים 1-3 ספרים, מי שלוקח את האחרון מנצח. השחקן מתחיל תמיד ממצב מנצח */
  variant('f2_lib','bookpile',function(box,g){
    head(box,'📚 ערימת הספרים','לוקחים 1 עד 3 ספרים בתור. מי שלוקח את הספר האחרון מנצח. אתם מתחילים. כדאי להשאיר למחשב כפולה של 4.');
    var n=[9,10,11,13,14,15][Math.floor(Math.random()*6)],busy=false;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var pile=el('div','text-align:center;font-size:26px;line-height:1.3;min-height:70px;margin:4px 8px;direction:ltr',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;margin-top:8px',null,box),bt=[];
    function draw(){pile.textContent=n>0?new Array(n+1).join('📕'):'';bt.forEach(function(b,i){b.disabled=n<i+1;b.style.opacity=n<i+1?.35:1;});}
    function cpu(){var t=n%4||1;n-=t;info.textContent='המחשב לקח '+t+'. נשארו '+n+'.';C.sfx('pick');draw();if(n<=0){C.sfx('bad');info.textContent='המחשב לקח את האחרון. מתחילים מחדש.';n=[9,10,11,13][Math.floor(Math.random()*4)];busy=false;g.later(draw,300);}else busy=false;}
    function take(k,sync){if(g.dead||busy||k>n)return;n-=k;C.sfx('pick');draw();
      if(n<=0){C.sfx('ok');g.win('הספר האחרון בידיכם. הארון נפתח.');return;}
      info.textContent='לקחתם '+k+'. נשארו '+n+'.';busy=true;if(sync)cpu();else g.later(cpu,600);}
    for(var i=1;i<=3;i++)(function(i){var b=el('button',BTN+'width:84px;height:56px',null,row);b.textContent='קחו '+i;bt.push(b);b.onclick=function(){take(i);};})(i);
    draw();info.textContent='נשארו '+n+' ספרים.';
    g.solve=function(){var k=0;while(!g.won&&k++<20){busy=false;take(n%4||1,true);}};
  });
  /* חדר הילדים: "צללי הצעצועים" - מתאימים צעצוע לצל שלו */
  variant('f2_nurs','shadows',function(box,g){
    head(box,'🧸 צללי הצעצועים','לחצו על צעצוע ואז על הצל שלו. התאימו את כל ארבעת הצעצועים.');
    var pool=shuf(['🧸','🚂','🪀','🦆','🚀','🐴','🎺','⚽','🪁','🚜']).slice(0,4),sel=-1,ok=0,info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var a=el('div','display:flex;gap:10px;justify-content:center;margin:6px 0',null,box),s=el('div','display:flex;gap:10px;justify-content:center;margin:6px 0;padding:6px;background:rgba(0,0,0,.35);border-radius:12px',null,box);
    var ta=[],ts=[],oa=shuf([0,1,2,3]),os=shuf([0,1,2,3]),done=[0,0,0,0];
    oa.forEach(function(k){var b=el('button',BTN+'width:64px;height:64px;font-size:34px',pool[k],a);b.dataset.k=k;ta.push(b);b.onclick=function(){if(g.dead||done[k])return;sel=k;ta.forEach(function(x){x.style.borderColor=x===b?'#ffe9b0':'rgba(255,255,255,.25)';});C.sfx('pick');};});
    os.forEach(function(k){var b=el('button',BTN+'width:64px;height:64px;font-size:34px',null,s);var sp=el('span','filter:brightness(0);opacity:.85',pool[k],b);b.dataset.k=k;ts.push(b);
      b.onclick=function(){if(g.dead||done[k]||sel<0)return;if(sel===k){done[k]=1;ok++;sp.style.filter='none';sp.style.opacity=1;b.style.background='rgba(80,200,110,.35)';ta.forEach(function(x){if(+x.dataset.k===k){x.style.opacity=.3;x.style.borderColor='rgba(255,255,255,.25)';}});sel=-1;C.sfx('pick');info.textContent=ok+' מתוך 4';if(ok>=4){C.sfx('ok');g.later(function(){g.win('כל הצעצועים מצאו את הצל שלהם.');},250);}}
        else{C.sfx('bad');info.textContent='זה לא הצל שלו. נסו שוב.';sel=-1;ta.forEach(function(x){x.style.borderColor='rgba(255,255,255,.25)';});}};});
    g.solve=function(){for(var k=0;k<4;k++){ta.filter(function(x){return +x.dataset.k===k;})[0].click();ts.filter(function(x){return +x.dataset.k===k;})[0].click();}};
  });

  /* ===== חפצים ===== */
  var gCone=new T.CylinderGeometry(.35,1,1,10);
  /* גלריית האבות: ציפור זהובה בכלוב על עמוד */
  try{var b1=gp(-2.3,0,-28.7,0),bd=new T.Group(),bj=0;
    ad(b1,gC,sm(0x3a2a1a,.6),.14,.03,.14,0,.015,0);ad(b1,gC,sm(0xd8a830,.4,.7),.02,1.3,.02,0,.65,0);
    for(var k=0;k<8;k++){var an=k/8*PI*2;ad(b1,gC,sm(0xd8a830,.3,.8),.004,.15,.004,Math.cos(an)*.16,1.5,Math.sin(an)*.16);}
    ad(b1,gC,sm(0xd8a830,.3,.8),.17,.012,.17,0,1.65,0);ad(b1,gC,sm(0xd8a830,.3,.8),.17,.012,.17,0,1.35,0);ad(b1,gS,sm(0xd8a830,.3,.8),.05,.05,.05,0,1.72,0);
    bd.position.set(0,1.42,0);b1.add(bd);ad(bd,gS,sm(0xf2c830,.6),.06,.05,.05,0,.05,0);ad(bd,gS,sm(0xf2c830,.6),.035,.035,.035,.05,.1,0);ad(bd,gB,sm(0xe07020,.5),.025,.01,.01,.095,.1,0);ad(bd,gB,sm(0xd8a020,.6),.05,.01,.04,-.05,.05,0);ad(b1,gC,sm(0x8a6a30,.6),.006,.006,.3,0,1.37,0).rotation.x=PI/2;
    anims.push(function(t){bj=Math.max(0,bj-.015);bd.position.y=1.42+Math.max(0,Math.sin(t*(2.5+bj*8)))*(.015+bj*.03);bd.rotation.y=Math.sin(t*.7)*.6;});
    item('f16_cage',-2.3,1.45,-28.7,.55,['ציפור זהובה בכלוב 🐤. היא שרה שיר חנוכה בלי מילים.','היא קופצת מאחיזה לאחיזה. הכלוב פתוח, אבל היא נשארת.','ציוץ קטן. אולי מישהו מהדיוקנאות מקשיב.'],function(){bj=2;snd(1500,1800,.12,'sine');snd(1700,1400,.12,'sine');});
    F('cage','f2_hall');}catch(e){}
  /* חדר המוזיקה: חצוצרה זהובה על עמוד */
  try{var b2=gp(6.0,0,-27.9,.5),tb2=new T.Group(),tp=0;
    ad(b2,gC,sm(0x3a2a1a,.6),.14,.03,.14,0,.015,0);ad(b2,gC,sm(0x4a3220,.8),.02,.9,.02,0,.45,0);ad(b2,gB,sm(0x7a1a24,.9),.22,.03,.22,0,.915,0);
    tb2.position.set(0,.98,0);b2.add(tb2);var br=sm(0xe0b030,.25,.9);
    ad(tb2,gC,br,.014,.2,.014,0,0,0).rotation.z=PI/2;ad(tb2,gCone,br,.07,.12,.07,.27,0,0).rotation.z=-PI/2;ad(tb2,gC,br,.025,.02,.025,-.2,.02,0);ad(tb2,gC,br,.012,.04,.012,-.05,.03,0);ad(tb2,gC,br,.012,.04,.012,0,.03,0);ad(tb2,gC,br,.012,.04,.012,.05,.03,0);
    anims.push(function(t){tp=Math.max(0,tp-.02);var s=1+tp*.12*Math.abs(Math.sin(t*25));tb2.scale.set(s,s,s);});
    item('f16_trumpet',6.0,1.0,-27.9,.45,['חצוצרה זהובה 🎺. הצליל שלה מעיר גם את הדובונים.','טה-ט-טה! היא מזכירה את התקיעה בכניסה לחג.','היא מבריקה כמו חנוכיה. תנו לה לנוח.'],function(){tp=1.4;snd(392,523,.25,'sawtooth');snd(659,0,.3,'sawtooth');});
    F('trumpet','f2_music');}catch(e){}
  /* חדר המשחקים: מגדל קלפים על שולחן עגול */
  try{var b3=gp(9.2,0,-32.0,0),cd=new T.Group(),cw3=0;
    ad(b3,gC,sm(0x6a4524,.7),.3,.025,.3,0,.65,0);ad(b3,gC,sm(0x4a3220,.8),.03,.64,.03,0,.32,0);ad(b3,gC,sm(0x4a3220,.8),.16,.02,.16,0,.01,0);
    cd.position.set(0,.665,0);b3.add(cd);var cm=sm(0xf4f0e0,.6),cr=sm(0xb02a2a,.6);
    for(var l=0;l<3;l++){var nn=3-l;for(var q=0;q<nn;q++){var xx=(q-(nn-1)/2)*.11,yy=l*.115+.055;ad(cd,gB,q%2?cr:cm,.005,.1,.07,xx-.025,yy,0).rotation.z=.25;ad(cd,gB,q%2?cm:cr,.005,.1,.07,xx+.025,yy,0).rotation.z=-.25;}
      if(l<2)ad(cd,gB,cm,.2-l*.02,.004,.07,0,l*.115+.112,0);}
    anims.push(function(t){cw3=Math.max(0,cw3-.012);cd.rotation.z=Math.sin(t*14)*cw3*.05;cd.rotation.x=Math.cos(t*11)*cw3*.03;});
    item('f16_cards',9.2,.9,-32.0,.45,['מגדל קלפים 🃏. אל תנשמו חזק.','הוא מתנדנד אבל עומד. מישהו בנה אותו בסבלנות של מכבים.','שלוש קומות של קלפים. מי שמפיל, בונה מחדש.'],function(){cw3=2;snd(300,260,.08,'square');});
    F('cards','f2_games');}catch(e){}
  /* חדר השינה: שידת לילה עם כוס תה מהבילה */
  try{var b5=gp(-6.0,0,-16.9,0),st=[],sw=0;
    ad(b5,gB,sm(0x6a4020,.7),.4,.55,.3,0,.275,0);ad(b5,gB,sm(0x4a2c14,.7),.34,.02,.01,0,.35,.155);ad(b5,gS,sm(0xd8a830,.4,.7),.015,.015,.015,0,.35,.16);
    ad(b5,gC,sm(0xf4f4f0,.4),.09,.012,.09,0,.56,0);ad(b5,gC,sm(0xf4f4f0,.4),.05,.05,.05,0,.6,0);ad(b5,gC,sm(0x8a4a20,.3),.043,.004,.043,0,.65,0);ad(b5,gB,sm(0xf4f4f0,.4),.012,.03,.012,.06,.6,0);
    var stm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false});
    for(var u=0;u<3;u++){st.push(ad(b5,gS,stm,.014,.014,.014,0,.7,0));}
    anims.push(function(t){sw=Math.max(0,sw-.01);for(var u=0;u<3;u++){var ph=((t*(.35+sw*.5)+u/3)%1);st[u].position.set(Math.sin(ph*6+u*2)*.02,.67+ph*.25,0);var s=.012+ph*.02;st[u].scale.set(s,s,s);}});
    item('f16_tea',-6.0,.65,-16.9,.4,['כוס תה מהבילה ☕. עם דבש, כמובן.','האדים מתפתלים כמו עשן מנר שכבה. עדיין חם.','מישהו הכין תה ושכח לשתות. הלילה ארוך.'],function(){sw=2;snd(220,330,.15,'sine');});
    F('tea','f2_master');}catch(e){}
  /* האמבטיה: ראש מקלחת מטפטף */
  try{var b6=gp(-11.62,0,-22.7,0),dp=[],dw=0;
    ad(b6,gC,sm(0xc8ccd4,.3,.9),.012,.7,.012,0,1.55,0);ad(b6,gC,sm(0xc8ccd4,.3,.9),.012,.14,.012,.07,1.9,0).rotation.z=PI/2;ad(b6,gCone,sm(0xd8dce4,.3,.9),.06,.03,.06,.14,1.86,0);
    ad(b6,gC,sm(0x7aa8d0,.2,.1,0x102030),.2,.004,.2,.14,.005,0);
    var dm=new T.MeshBasicMaterial({color:0x9ad0f0,transparent:true,opacity:.7,depthWrite:false});
    for(var u=0;u<4;u++)dp.push(ad(b6,gS,dm,.008,.014,.008,.14,1.8,0));
    anims.push(function(t){dw=Math.max(0,dw-.01);for(var u=0;u<4;u++){var ph=((t*(.9+dw*1.6)+u/4)%1);dp[u].position.set(.14+Math.sin(u*2.1)*.02,1.82-ph*ph*1.8,Math.cos(u*2.1)*.02);}});
    item('f16_shower',-11.4,1.7,-22.7,.5,['ראש מקלחת מטפטף 🚿. טיפ, טיפ, כמו שעון מים.','הטיפות נופלות בקצב קבוע. מישהו שכח לסגור.','מי הנס מטפטפים לאט. שמן אחד יספיק לשמונה ימים, אבל מים?'],function(){dw=2.5;snd(700,500,.1,'sine');snd(650,450,.1,'sine');});
    F('shower','f2_bath');}catch(e){}
  /* המרפסת: ינשוף על עמוד שמסובב ראש */
  try{var b7=gp(-6.8,0,-33.3,0),oh=new T.Group(),ob=0;
    ad(b7,gC,sm(0x4a3220,.9),.07,.9,.07,0,.45,0);ad(b7,gC,sm(0x5a4028,.9),.1,.02,.1,0,.91,0);
    var ow=sm(0x8a6a48,.9);ad(b7,gS,ow,.1,.15,.09,0,1.06,0);ad(b7,gS,sm(0xd8c8a8,.9),.06,.09,.02,0,1.04,.075);
    oh.position.set(0,1.24,0);b7.add(oh);ad(oh,gS,ow,.08,.07,.075,0,0,0);ad(oh,gB,ow,.02,.04,.02,-.05,.07,0);ad(oh,gB,ow,.02,.04,.02,.05,.07,0);
    ad(oh,gS,sm(0xf0d040,.3,0,0x403000),.025,.025,.012,-.032,.01,.065);ad(oh,gS,sm(0xf0d040,.3,0,0x403000),.025,.025,.012,.032,.01,.065);ad(oh,gB,sm(0xd08020,.5),.012,.02,.012,0,-.015,.075);
    anims.push(function(t){ob=Math.max(0,ob-.012);oh.rotation.y=Math.sin(t*.4)*.9+Math.sin(t*14)*ob*.3;});
    item('f16_owl',-6.8,1.1,-33.3,.5,['ינשוף על עמוד 🦉. הוא מסובב את הראש ומסתכל עליכם.','הו, הו. הוא יודע מי המתייוון, אבל לא מוכן לספר.','עיניים צהובות בלילה. אפילו היוונים היו נבהלים.'],function(){ob=2;snd(300,260,.3,'sine');snd(300,260,.3,'sine');});
    F('owl','f2_balc');}catch(e){}
});
