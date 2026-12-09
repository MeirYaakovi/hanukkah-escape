addWing('r25_floor2',function(C){
  /* ריצה 15: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r25force=true כופה) וחמישה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r25_'+k]=room;C.feats.push('r25:floor2-'+k);}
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
      if(old&&!C.r25force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המוזיקה: "סדרו לפי גובה הצליל" - ארבעה כפתורים, מנגנים מהנמוך אל הגבוה */
  variant('f2_music','pitchsort',function(box,g){
    head(box,'🎼 סדרו לפי גובה הצליל','כל כפתור משמיע צליל אחר. לחצו עליהם לפי הסדר, מהצליל הנמוך אל הגבוה. טעות מתחילה את הסדר מחדש.');
    var notes=shuf([262,294,330,349,392,440,494,523]).slice(0,4),order=notes.map(function(f,i){return i;}).sort(function(a,b){return notes[a]-notes[b];}),pos=0,btns=[],fails=0;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','צליל 1 מתוך 4',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:10px;justify-content:center;direction:ltr',null,box);
    var bars=el('div','display:flex;gap:10px;justify-content:center;align-items:flex-end;height:60px;margin-top:10px;direction:ltr',null,box);
    function mark(){btns.forEach(function(b,i){var k=order.indexOf(i);b.style.background=k<pos?'rgba(120,220,140,.35)':'rgba(255,255,255,.1)';});}
    function pick(i){if(g.dead)return;snd(notes[i],0,.45,'sine');
      if(i==order[pos]){pos++;C.sfx('pick');info.textContent='צליל '+Math.min(pos+1,4)+' מתוך 4';mark();
        if(pos>=4){C.sfx('ok');g.later(function(){g.win('המנגינה מסודרת.');},350);}}
      else{C.sfx('bad');pos=0;fails++;info.textContent='לא מסודר. מתחילים שוב.';mark();
        if(fails>=2&&!bars.firstChild)notes.forEach(function(f,k){el('div','width:64px;background:rgba(255,220,120,.5);border-radius:6px;height:'+Math.round((f-240)/5)+'px',null,bars);});}}
    notes.forEach(function(f,i){var b=el('button',BTN+'width:64px;height:64px;font-size:26px','🔔',grid);btns.push(b);b.onclick=function(){pick(i);};});
    g.solve=function(){pos=0;order.forEach(function(i){btns[i].click();});};
  });
  /* סדנת התפירה: "הרקמה הסימטרית" - משלימים את החצי הימני כהשתקפות של השמאלי */
  variant('f2_work','mirrorstitch',function(box,g){
    head(box,'🪡 הרקמה הסימטרית','החצי השמאלי של הרקמה נתון. לחצו על משבצות בצד ימין כדי ליצור את ההשתקפות שלו, כמו במראה.');
    var R=4,pat=[],cells=[],mine=[];
    do{pat=[];var n=0;for(var r=0;r<R;r++){pat[r]=[];for(var c=0;c<2;c++){pat[r][c]=Math.random()<.5?1:0;n+=pat[r][c];}}}while(n<3||n>6);
    for(var r=0;r<R;r++)mine[r]=[0,0];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,60px);gap:6px;justify-content:center;direction:ltr',null,box);
    function ok(){for(var r=0;r<R;r++)for(var c=0;c<2;c++)if(mine[r][c]!=pat[r][1-c])return false;return true;}
    function draw(){for(var r=0;r<R;r++)for(var c=0;c<4;c++){var b=cells[r*4+c],on=c<2?pat[r][c]:mine[r][c-2];b.style.background=c<2?(on?'rgba(255,200,90,.7)':'rgba(255,255,255,.08)'):(on?'rgba(110,190,255,.7)':'rgba(255,255,255,.12)');b.style.borderColor=c==1||c==2?'#fff':'rgba(255,255,255,.25)';}}
    for(var r=0;r<R;r++)for(var c=0;c<4;c++)(function(r,c){var b=el('button',BTN+'width:60px;height:60px;font-size:22px',null,grid);cells.push(b);
      b.onclick=function(){if(g.dead||c<2)return;mine[r][c-2]^=1;C.sfx('pick');draw();if(ok()){C.sfx('ok');g.later(function(){g.win('הרקמה סימטרית.');},300);}else info.textContent='';};})(r,c);
    draw();
    g.solve=function(){for(var r=0;r<R;r++)for(var c=0;c<2;c++)if(mine[r][c]!=pat[r][1-c])cells[r*4+c+2].click();};
  });

  /* ===== חפצים ===== */
  /* חדר המוזיקה: פעמוני צינור תלויים מהתקרה */
  try{var b1=gp(7.6,0,-28.4,0),ch=[];
    ad(b1,gB,sm(0x5a3a1a,.6),.55,.04,.06,0,3.05,0);
    for(var k=0;k<5;k++){var tb=new T.Group();tb.position.set(-.2+k*.1,3.02,0);b1.add(tb);var L=.35+(k%3)*.1;ad(tb,gC,sm(0xc8a850,.25,.8),.03,L,.03,0,-L/2-.02,0);ad(tb,gC,sm(0x4a3a20,.8),.002,.1,.002,0,.05,0);ch.push(tb);}
    var cv=0;anims.push(function(t){cv=Math.max(0,cv-.008);for(var k=0;k<5;k++)ch[k].rotation.z=Math.sin(t*(2+k*.4)+k)*(.015+cv*.3);});
    item('f25_chimes',7.6,2.5,-28.4,.6,['פעמוני צינור 🎐. כל צינור צלצול אחר, כמו חנוכייה של צלילים.','הפעמונים מתנדנדים ומצלצלים לאט. מישהו שוב עבר ליד.','צליל נקי של מתכת זהובה. החדר כולו הרים את הראש.'],function(){cv=2;snd(880,1320,.5,'sine');snd(1100,1650,.5,'sine');});
    F('chimes','f2_music');}catch(e){}
  /* חדר הילדים: קשת בענן מקרטון על הקיר עם ענן */
  try{var b2=gp(7.6,0,-20.72,0),rb=new T.Group(),rbc=[0xe04040,0xf09030,0xf0d040,0x50b060,0x4a80d0,0x8a5ac0];
    rb.position.set(0,2.2,0);b2.add(rb);
    for(var k=0;k<6;k++){var rr=.8-k*.09;for(var s=0;s<=18;s++){var a=PI*s/18;ad(rb,gB,sm(rbc[k],.7,0,0x080808),.1,.095,.02,Math.cos(a)*rr,Math.sin(a)*rr*.9,0).rotation.z=a+PI/2;}}
    ad(rb,gS,sm(0xffffff,.9),.2,.12,.04,-.8,0,0);ad(rb,gS,sm(0xffffff,.9),.18,.1,.04,.8,0,0);ad(rb,gS,sm(0xffffff,.9),.15,.09,.04,-.68,.07,0);
    var rv=0;anims.push(function(t){rv=Math.max(0,rv-.02);rb.position.y=2.2+Math.sin(t*1.2)*.015+rv*.05;rb.scale.setScalar(1+rv*.06);});
    item('f25_rainbow',7.6,2.4,-20.6,.9,['קשת בענן מקרטון 🌈. שש פסים, והם כולם ממוינים לפי צבע.','הענן הקטן מחייך. אפילו קשת צריכה פינה בחדר הילדים.','כל הצבעים בקיר אחד. הילדים בחרו לא לצייר עליו.'],function(){rv=1;snd(520,780,.2,'triangle');});
    F('rainbow','f2_nurs');}catch(e){}
  /* הספרייה: נברשת נורות זכוכית מתנדנדת */
  try{var b3=gp(10.1,0,-22.7,0),cg=new T.Group(),bulbM=sm(0xffe8a0,.3,0,0xffd070);
    ad(b3,gC,sm(0x3a3a3a,.5,.5),.008,.35,.008,0,3.02,0);cg.position.set(0,2.86,0);b3.add(cg);
    ad(cg,gC,sm(0xb08a40,.4,.7),.1,.03,.1,0,0,0);
    for(var k=0;k<5;k++){var a=k*PI*2/5,x=Math.cos(a)*.18,z=Math.sin(a)*.18;ad(cg,gC,sm(0x3a3a3a,.5,.5),.004,.1,.004,x/2,-.04,z/2).rotation.z=0;ad(cg,gS,bulbM,.045,.06,.045,x,-.13,z);}
    var cw=0;anims.push(function(t){cw=Math.max(0,cw-.01);cg.rotation.z=Math.sin(t*1.3)*(.03+cw*.12);cg.rotation.x=Math.cos(t*1.1)*(.025+cw*.1);});
    item('f25_bulbs',10.1,2.7,-22.7,.6,['נברשת נורות 💡. חמש נורות והרבה רעיונות.','האור מתנדנד לאט. הצללים של הספרים רוקדים.','בספרייה גם התאורה קוראת בין השורות.'],function(){cw=2;snd(600,800,.12,'triangle');});
    F('bulbs','f2_lib');}catch(e){}
  /* חדר המשחקים: שרשרת פנסי נייר אדומים מתנדנדים */
  try{var b4=gp(7.6,0,-32.2,0),ln=[];
    ad(b4,gC,sm(0x6a5a3a,.8),.004,.01,.004,0,3.1,0).scale.set(.004,1,.004);
    for(var k=0;k<4;k++){var g4=new T.Group();g4.position.set(-.45+k*.3,3.08-(k%2)*.12,0);b4.add(g4);ad(g4,gC,sm(0x6a5a3a,.8),.003,.1,.003,0,-.05,0);ad(g4,gS,sm(k%2?0xe03030:0xf0a030,.6,0,k%2?0x400808:0x402808),.09,.11,.09,0,-.17,0);ad(g4,gC,sm(0xd8b040,.4,.5),.04,.012,.04,0,-.28,0);ln.push(g4);}
    var lw=0;anims.push(function(t){lw=Math.max(0,lw-.01);for(var k=0;k<4;k++)ln[k].rotation.z=Math.sin(t*1.4+k*1.3)*(.05+lw*.2);});
    item('f25_lanterns',7.6,2.7,-32.2,.9,['פנסי נייר 🏮. אדום וכתום, וכולם מתנדנדים בקצב אחד של שמחה.','שרשרת פנסים מעל השולחנות. המשחקים נראים חגיגיים יותר.','הפנסים מתנדנדים. מישהו ניצח ושמח בקול.'],function(){lw=2;snd(500,700,.12,'triangle');});
    F('lanterns','f2_games');}catch(e){}
  /* המרפסת: להקת ציפורים חולפת בשמיים */
  try{var b5=gp(-7.6,0,-34.0,0),bd=[],bp=0,bn=3;
    for(var k=0;k<4;k++){var br=new T.Group();ad(br,gS,sm(0x14141c,.9),.04,.015,.015,0,0,0);var w1=ad(br,gB,sm(0x14141c,.9),.05,.004,.02,0,0,.025),w2=ad(br,gB,sm(0x14141c,.9),.05,.004,.02,0,0,-.025);br.userData.w=[w1,w2];br.visible=false;b5.add(br);bd.push(br);}
    anims.push(function(t){if(bp<=0){if(t>bn){bp=1;bn=t+14;bd.forEach(function(b){b.visible=true;});}return;}bp-=.004;
      if(bp<=0){bd.forEach(function(b){b.visible=false;});return;}
      for(var k=0;k<4;k++){var b=bd[k],f=Math.sin(t*14+k)*.5;b.position.set(2.6-(1-bp)*5.2+k*.18,2.6+k*.12+Math.sin(t*2+k)*.04,0);b.userData.w[0].rotation.z=f;b.userData.w[1].rotation.z=-f;}});
    item('f25_birds',-7.6,2.5,-33.8,1.0,['להקת ציפורים 🐦. חוצות את הלילה בדרך למקום חם יותר.','כנפיים שחורות על שמי הכוכבים. הן לא עוצרות לאכול סופגניות.','ציפורי לילה. אפילו הן יודעות שהחג הגיע.'],function(){bp=1;bd.forEach(function(b){b.visible=true;});bn=-1+14;snd(1200,1500,.15,'sine');});
    F('birds','f2_balc');}catch(e){}
});
