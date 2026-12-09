addWing('r6_floor2', function(C){
  /* ריצה 6: קומה שנייה. שלושה משחקי חדר חדשים (מתחלפים אקראית עם הקיימים) וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];
  function F(s){C.feats.push('r6:floor2:'+s);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r6force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    nf.isR6=true;C.roomGames[id]=nf;F('game-'+slug);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המוזיקה: חזרו על המנגינה (ארבע קשיות פסנתר, שלושה סיבובים שגדלים) */
  variant('f2_music','melody',function(box,g){
    head(box,'🎹 חזרו על המנגינה','הפסנתר מנגן רצף צלילים. חזרו עליו בדיוק. בכל סיבוב המנגינה מתארכת, ובסך הכול שלושה סיבובים.');
    var N=['דו','רה','מי','סול'],COL=['#d86a6a','#e8c23a','#6aa8e0','#8ad07a'],FQ=[262,294,330,392];
    var seq=[];for(var i=0;i<5;i++)seq.push(Math.floor(Math.random()*4));
    var round=0,need=3,pos=0,busy=true,keys=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:8px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box);
    function snd(k){try{if(typeof tone==='function')tone(FQ[k],.3,'triangle',.07,0);}catch(e){}}
    function flash(k){keys[k].style.filter='brightness(1.8)';snd(k);setTimeout(function(){keys[k].style.filter='';},260);}
    function play(){busy=true;pos=0;info.textContent='סיבוב '+(round+1)+' מתוך 3: הקשיבו...';
      for(var s=0;s<need;s++)(function(s){g.later(function(){flash(seq[s]);},500+s*600);})(s);
      g.later(function(){busy=false;info.textContent='עכשיו אתם: '+need+' צלילים.';},500+need*600);}
    N.forEach(function(n,k){var b=el('button',BTN+'width:66px;height:96px;font-size:16px;color:#222;background:'+COL[k],n,row);keys.push(b);
      b.onclick=function(){if(g.dead||busy)return;flash(k);
        if(k!==seq[pos]){C.sfx('bad');info.textContent='לא בדיוק. מקשיבים שוב.';pos=0;busy=true;g.later(play,900);return;}
        pos++;if(pos>=need){round++;C.sfx('ok');if(round>=3){g.later(function(){g.win('ניגנתם את המנגינה נכון, שלוש פעמים.');},300);busy=true;}else{need++;busy=true;if(g.fast)play0();else g.later(play,900);}}};});
    function play0(){busy=false;pos=0;}
    play();
    g.solve=function(){g.fast=true;g.tm.forEach(clearTimeout);busy=false;pos=0;var guard=0;while(!g.won&&round<3&&guard++<40){busy=false;for(var s=0;s<need&&round<3;s++){var r0=round;keys[seq[s]].click();if(round!==r0)break;}}};
  });
  /* הספרייה: אותיות מבולבלות (שלוש מילים של חג) */
  variant('f2_lib','scramble',function(box,g){
    head(box,'📚 אותיות מבולבלות','האותיות נפלו מהמדף ונתערבבו. הקישו עליהן לפי הסדר ושחזרו את המילה. שלוש מילים ברצף.');
    var W=shuf(['חנוכה','סביבון','מנורה','גבורה','נרות','שמנים','מכבים']).slice(0,3),wi=0,cur=[],bt=[];
    var slot=el('div','text-align:center;font-size:30px;letter-spacing:6px;min-height:46px;direction:rtl;color:#ffe9b0;border-bottom:2px dashed rgba(255,255,255,.3);margin:6px 24px',null,box);
    var tray=el('div','display:flex;flex-wrap:wrap;gap:8px;justify-content:center;direction:rtl;margin-top:10px',null,box);
    var info=el('div','text-align:center;font-size:14px;margin-top:10px;color:#bfe3ff',null,box);
    function scr(w){var a,k=0;do{a=shuf(w.split(''));k++;}while(a.join('')===w&&k<20);return a;}
    var used=[];
    function setup(){tray.textContent='';bt=[];cur=[];used=[];slot.textContent='';info.textContent='מילה '+(wi+1)+' מתוך 3';
      scr(W[wi]).forEach(function(ch,k){var b=el('button',BTN+'width:52px;height:52px;font-size:26px',ch,tray);bt.push(b);
        b.onclick=function(){if(g.dead||b.disabled)return;b.disabled=true;b.style.opacity=.3;cur.push(ch);slot.textContent=cur.join('');C.sfx('pick');
          if(cur.length===W[wi].length){if(cur.join('')===W[wi]){wi++;C.sfx('ok');if(wi>=3)g.later(function(){g.win('שלוש מילים של חג חזרו למדף.');},300);else g.later(setup,500);}else{C.sfx('bad');info.textContent='לא מדויק, מנסים שוב.';g.later(setup,600);}}};});}
    setup();
    g.solve=function(){var guard=0;while(!g.won&&wi<3&&guard++<4){var w=W[wi],k0=wi;for(var c=0;c<w.length;c++){var b=bt.filter(function(x){return !x.disabled&&x.textContent===w[c];})[0];if(b)b.click();}
      if(wi===k0&&!g.won){/* המילה הושלמה, ה-setup הבא מתוזמן: נבצע אותו מיד */wi=k0+1;if(wi>=3){g.win('שלוש מילים של חג חזרו למדף.');}else setup();}}};
  });
  /* חדר המשחקים: משחק הנרות (ניים). מי שלוקח את האחרון מנצח */
  variant('f2_games','nim',function(box,g){
    head(box,'🕯️ משחק הנרות','בכל תור לוקחים 1, 2 או 3 נרות מהערימה. מי שלוקח את הנר האחרון מנצח. אם ההפסדתם, הערימה מתחילה מחדש.');
    var start=[13,14,15,17][Math.floor(Math.random()*4)],n=start,busy=false;
    var pile=el('div','text-align:center;font-size:22px;line-height:1.5;min-height:70px;direction:ltr;word-break:break-all',null,box);
    var info=el('div','text-align:center;font-size:14px;margin:6px 0;color:#bfe3ff;min-height:20px',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center',null,box),bt=[];
    function draw(){pile.textContent='🕯️'.repeat(n);}
    function ai(){var take;if(n%4!==0&&Math.random()<.7)take=n%4;else take=1+Math.floor(Math.random()*Math.min(3,n));take=Math.min(take,n);n-=take;draw();
      if(n===0){C.sfx('bad');info.textContent='המחשב לקח את האחרון. מתחילים מחדש.';n=start;busy=false;g.later(draw,700);return;}
      info.textContent='המחשב לקח '+take+'. תורכם.';busy=false;}
    [1,2,3].forEach(function(k){var b=el('button',BTN+'width:78px;font-size:16px',null,row);b.textContent='קחו '+k;bt.push(b);
      b.onclick=function(){if(g.dead||busy||k>n)return;n-=k;C.sfx('pick');draw();
        if(n===0){C.sfx('ok');g.win('לקחתם את הנר האחרון, ניצחתם.');return;}
        busy=true;if(g.fast)ai();else g.later(ai,550);};});
    draw();
    g.solve=function(){g.fast=true;var guard=0;while(!g.won&&guard++<20){busy=false;var k=n%4||1;bt[k-1].click();}};
  });

  /* ===== חפצים ===== */
  /* חדר השינה: שעון קיר עם מטוטלת */
  try{var a1=gp(-11.65,0,-20.5,PI/2),pd=new T.Group();
    ad(a1,gB,sm(0x6a4524,.8),.4,.9,.12,0,1.9,0);ad(a1,gC,sm(0xf0e6c8,.6),.17,.03,.17,0,2.15,.07).rotation.x=PI/2;
    ad(a1,gB,sm(0x1a1a1a,.5),.012,.1,.01,0,2.19,.09);ad(a1,gB,sm(0x1a1a1a,.5),.08,.012,.01,.04,2.15,.09);
    pd.position.set(0,1.98,.07);a1.add(pd);ad(pd,gB,sm(0xb8923a,.3,.8),.01,.3,.01,0,-.15,0);ad(pd,gC,sm(0xb8923a,.3,.8),.05,.01,.05,0,-.32,0).rotation.x=PI/2;
    var kick=0;anims.push(function(t){kick=Math.max(0,kick-.01);pd.rotation.z=Math.sin(t*3.1)*(.22+kick*.3);});
    item('r6wallclock',-11.3,2.0,-20.5,.5,['שעון קיר עם מטוטלת 🕰️. טיק-טק. הזמן מתקתק גם בחנוכה.','השעון מראה שמונה, אבל נראה שזה שמונה נרות.','סבא תמיד אמר: "השעון הזה מקדים, אבל תמיד מגיע בזמן".'],function(){kick=1.5;blip(900,700,.05);});
    F('wallclock');}catch(e){}
  /* אמבטיה: כיור קטן עם ברז מטפטף */
  try{var a2=gp(-11.45,0,-24.7,PI/2);
    ad(a2,gB,sm(0xe8e8e8,.4),.5,.1,.35,0,.85,0);ad(a2,gC,sm(0xe0e0e4,.4),.06,.8,.06,0,.42,-.05);
    ad(a2,gC,sm(0xb8b8c0,.3,.8),.015,.14,.015,0,1.0,-.12);ad(a2,gB,sm(0xb8b8c0,.3,.8),.015,.015,.1,0,1.1,-.07);
    var dp=ad(a2,gS,new T.MeshBasicMaterial({color:0x8ac8f0}),.015,.025,.015,0,1.05,-.0);
    anims.push(function(t){var p=(t*1.1)%1;dp.position.y=1.08-p*p*.2;dp.visible=p<.85;});
    item('r6faucet',-11.2,.95,-24.7,.5,['ברז מטפטף 💧. טיפה אחת בכל שנייה, כמו מטרוֹנום.','סבתא ביקשה לתקן את הברז כבר שלוש חנוכות.','המים קרירים. מי שהתרחץ כאן בחורף הוא גיבור.'],function(){blip(1400,900,.05);});
    F('faucet');}catch(e){}
  /* סדנה: בובת חייט עם מטר מדידה */
  try{var a3=gp(-7.8,0,-29.3,0);
    ad(a3,gC,sm(0x6a4524,.8),.04,.75,.04,0,.4,0);ad(a3,gC,sm(0x6a4524,.8),.2,.03,.2,0,.03,0);
    ad(a3,gC,sm(0xc8a878,.9),.17,.3,.12,0,1.0,0);ad(a3,gS,sm(0xc8a878,.9),.1,.04,.08,0,1.3,0);ad(a3,gC,sm(0x6a4524,.8),.02,.08,.02,0,1.36,0);
    var tp=ad(a3,gB,sm(0xf0d040,.8),.18,.012,.012,0,1.12,.115);
    var tm=ad(a3,gB,sm(0xf0d040,.8),.012,.25,.01,.13,.95,.09);
    anims.push(function(t){tm.rotation.z=Math.sin(t*1.5)*.1;tm.position.x=.13+Math.sin(t*1.5)*.01;});
    item('r6mannequin',-7.8,1.0,-29.3,.6,['בובת חייט עם מטר צהוב 📏. היא נראית מאוד מרוצה מהמידות.','הבובה עומדת זקופה: "אני שומרת על הסוד של המידות".','על הכתף נעוצה סיכה. הבובה לא מתלוננת.'],function(){blip(600,500,.06);});
    F('mannequin');}catch(e){}
  /* מרפסת: טלסקופ על חצובה שמסתובב */
  try{var a4=gp(-10.4,0,-33.0,PI/2),ts=new T.Group();
    [[-.15,0],[.15,0],[0,.15]].forEach(function(l,i){var m=ad(a4,gC,sm(0x4a3220,.8),.015,.55,.015,l[0]*.9,.27,l[1]*.9);m.rotation.set(l[1]?-.18:0,0,l[0]*1.2);});
    ts.position.set(0,.62,0);a4.add(ts);
    var tb=ad(ts,gC,sm(0xb8923a,.4,.7),.05,.35,.05,0,0,0);tb.rotation.x=PI/2-.5;tb.position.set(0,.1,.1);
    ad(ts,gC,sm(0x2e2e32,.5,.5),.065,.05,.065,0,.2,.2).rotation.x=PI/2-.5;
    var sp=0;anims.push(function(t){sp=Math.max(0,sp-.01);ts.rotation.y=Math.sin(t*.25)*.4+sp*Math.sin(t*5)*.4;});
    item('r6telescope',-10.4,.75,-32.9,.6,['טלסקופ על חצובה 🔭. מעבר לגג, כוכב אחד נראה כמו שמש נרות.','דרך העדשה נראה הירח, ובו שבעה נרות. כנראה דמיון.','מישהו השאיר פתק ליד הטלסקופ: "הכוכבים מתחילים להבהב, אל תפספסו".'],function(){sp=1;blip(1700,2100,.1);});
    a4.visible=false; /* ויזואלי: טלסקופ כפול, כבר יש אחד על אותה מרפסת ב-0.4 מ׳ */
    F('telescope');}catch(e){}
});
