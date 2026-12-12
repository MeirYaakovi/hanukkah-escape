addWing('r80_floor2',function(C){
  /* ריצה 80: קומה שנייה. שני משחקים (מבחנות הנצנוץ בחדר המשחקים, תחנת הצעצועים בחדר הילדים) וארבעה חפצים (קואלה, שחף, פנדה, מגדל פיזה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r80_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r80_'+k]=room;C.feats=C.feats||[];C.feats.push('r80:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r80=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  function sub(p,x,y,z){var g=new T.Group();g.position.set(x,y,z);p.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r80force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR80=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r80games=C.r80games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  var KX=6.6,KZ=-28.7,KR=0,SX=-8.7,SZ=-33.1,SR=.3,PX=8.0,PZ=-17.6,PR=PI;
  /* ===== משחקים ===== */
  /* חדר המשחקים: מבחנות הנצנוץ. שלושה צבעים, חמש מבחנות, מעבירים כדור עליון למבחנה ריקה או לכדור באותו צבע */
  try{variant('f2_games','tubes',function(box,g){
    head(box,'🧪 מבחנות הנצנוץ','שלוש מבחנות מלאות כדורים ושתיים ריקות. הקישו על מבחנה ואז על מבחנה אחרת כדי להעביר את הכדור העליון. מותר להניח רק על מבחנה ריקה או על כדור באותו צבע, ובכל מבחנה יש מקום לארבעה. כל צבע צריך להגיע למבחנה משלו.');
    var CAP=4,NT=5,COL=['#e74c3c','#3498db','#2ecc71'],SYM=['●','▲','■'],t0=[],tb=[],sel=-1,mv=0,plan=[],i;
    function key(t){return t.map(function(x){return x.join('');}).join('|');}
    function can(t,a,b){return a!==b&&t[a].length>0&&t[b].length<CAP&&(!t[b].length||t[b][t[b].length-1]===t[a][t[a].length-1]);}
    function done(t){return t.every(function(x){return !x.length||(x.length===CAP&&x.every(function(c){return c===x[0];}));});}
    function bfs(s){var seen={},q=[[s,[]]],h=0;seen[key(s)]=1;
      while(h<q.length&&q.length<120000){var cur=q[h++],t=cur[0];if(done(t))return cur[1];
        for(var a=0;a<NT;a++)for(var b=0;b<NT;b++)if(can(t,a,b)){var n=t.map(function(x){return x.slice();});n[b].push(n[a].pop());var k=key(n);if(!seen[k]){seen[k]=1;q.push([n,cur[1].concat([[a,b]])]);}}}
      return null;}
    function gen(){for(var k=0;k<60;k++){var balls=[];for(i=0;i<12;i++)balls.push(Math.floor(i/4));
      for(i=11;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=balls[i];balls[i]=balls[j];balls[j]=x;}
      var t=[[],[],[],[],[]];for(i=0;i<12;i++)t[Math.floor(i/4)].push(balls[i]);
      if(done(t))continue;var p=bfs(t);if(p&&p.length>=8){t0=t;plan=p;return;}}
      t0=[[0,1,0,1],[1,0,1,0],[2,2,2,2],[],[]];plan=bfs(t0)||[];}
    gen();tb=t0.map(function(x){return x.slice();});
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:4px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box),bs=[];
    for(i=0;i<NT;i++){(function(i){var b=el('button',BTN+'width:56px;height:140px;padding:4px 0;display:flex;flex-direction:column-reverse;align-items:center;gap:3px;border-radius:10px 10px 24px 24px',null,row);b.setAttribute('aria-label','מבחנה '+(i+1));bs.push(b);b.onclick=function(){if(!g.dead)tap(i);};})(i);}
    el('div','text-align:center;margin-top:6px',null,box);
    var rs=el('button',BTN+'display:block;margin:8px auto;padding:0 18px;font-size:16px','↺ מההתחלה',box);
    rs.onclick=function(){if(g.dead)return;tb=t0.map(function(x){return x.slice();});sel=-1;mv=0;paint();};
    function paint(){bs.forEach(function(b,k){b.textContent='';b.style.background=k===sel?'rgba(255,212,90,.45)':'rgba(255,255,255,.1)';
      tb[k].forEach(function(c){el('div','width:36px;height:28px;border-radius:50%;background:'+COL[c]+';color:#fff;font-size:15px;line-height:28px;text-align:center;border:2px solid rgba(0,0,0,.35)',SYM[c],b);});});
      info.textContent='מהלכים: '+mv;}
    function mvIt(a,b){tb[b].push(tb[a].pop());mv++;snd(300+tb[b].length*80,0,.07,'triangle');paint();
      if(done(tb)){C.sfx('ok');g.fin(function(){g.win('כל צבע במבחנה משלו. הארגז נפתח.');},400);}}
    function tap(k){if(sel<0){if(tb[k].length){sel=k;snd(330,0,.05);paint();}return;}
      if(sel===k){sel=-1;paint();return;}
      if(can(tb,sel,k)){var a=sel;sel=-1;mvIt(a,k);}else{C.sfx('bad');sel=tb[k].length?k:-1;paint();}}
    g.solve=function(){g.fast=true;tb=t0.map(function(x){return x.slice();});sel=-1;mv=0;plan.forEach(function(p){if(!g.won)mvIt(p[0],p[1]);});};
    paint();
  });}catch(e){ERR('tubes',e);}
  /* חדר הילדים: תחנת הצעצועים. ששה קרונות, מסילה צדדית אחת שעובדת כמו מחסנית, מוציאים בסדר עולה */
  try{variant('f2_nurs','siding',function(box,g){
    head(box,'🚂 תחנת הצעצועים','שישה קרונות מחכים בתור. אפשר להכניס את הראשון בתור למסילה הצדדית, או להוציא את האחרון שנכנס אליה אל היציאה. הוציאו את הקרונות לפי הסדר 1, 2, 3 ועד 6. טעות מחזירה את הרכבת להתחלה.');
    var N=6,inp=[],orig=[],st=[],out=[],i;
    function ok(p){var s=[],need=1,q=p.slice(),dep=0;while(need<=N){if(s.length&&s[s.length-1]===need){s.pop();need++;}else if(q.length){s.push(q.shift());if(s.length>dep)dep=s.length;}else return 0;}return dep;}
    function gen(){for(var k=0;k<2000;k++){var p=[1,2,3,4,5,6];for(var a=N-1;a>0;a--){var b=Math.floor(Math.random()*(a+1)),t=p[a];p[a]=p[b];p[b]=t;}
      if(ok(p)>=3){orig=p;return;}}orig=[2,3,1,5,6,4];}
    gen();
    var COL=['#e74c3c','#f39c12','#f1c40f','#2ecc71','#3498db','#9b59b6'];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:4px',null,box);
    function row(t){el('div','font-size:13px;opacity:.8;margin:6px 0 2px;text-align:center',t,box);return el('div','display:flex;gap:4px;justify-content:center;min-height:42px;direction:ltr;flex-wrap:wrap',null,box);}
    var rI=row('תור הכניסה (הראשון בתור משמאל)'),rS=row('המסילה הצדדית (האחרון שנכנס מימין)'),rO=row('היציאה');
    var bw=el('div','display:flex;gap:8px;margin-top:10px;flex-wrap:wrap',null,box);
    var bPush=el('button',BTN+'flex:1 1 130px;font-size:16px;padding:4px 8px','⬇ אל המסילה הצדדית',bw),bPop=el('button',BTN+'flex:1 1 130px;font-size:16px;padding:4px 8px','⬆ אל היציאה',bw),bRst=el('button',BTN+'flex:1 1 100px;font-size:16px;padding:4px 8px','↺ מההתחלה',bw);
    function chips(par,a){par.textContent='';a.forEach(function(n){el('div','width:40px;height:40px;border-radius:8px;background:'+COL[n-1]+';color:#fff;font-weight:bold;font-size:20px;line-height:40px;text-align:center;text-shadow:0 1px 2px #000;border:2px solid rgba(0,0,0,.35)',String(n),par);});}
    function reset(){inp=orig.slice();st=[];out=[];paint();}
    function paint(){chips(rI,inp);chips(rS,st);chips(rO,out);info.textContent='יצאו: '+out.length+' מתוך '+N;}
    function push(){if(g.dead||!inp.length)return false;st.push(inp.shift());snd(300,0,.06,'triangle');paint();return true;}
    function pop(){if(g.dead||!st.length)return false;var n=st.pop();
      if(n!==out.length+1){C.sfx('bad');snd(150,110,.2,'sawtooth');info.textContent='קרון '+n+' יצא מוקדם מדי. הרכבת חוזרת להתחלה.';var wr=function(){if(!g.dead){inp=orig.slice();st=[];out=[];paint();}};if(g.fast)wr();else g.later(wr,900);st.push(n);paint();return false;}
      out.push(n);snd(440+n*40,0,.08);paint();
      if(out.length===N){C.sfx('ok');g.fin(function(){g.win('כל הקרונות יצאו בסדר. הארגז נפתח.');},400);}return true;}
    bPush.onclick=push;bPop.onclick=pop;bRst.onclick=function(){if(!g.dead)reset();};
    g.solve=function(){g.fast=true;reset();var guard=0;while(out.length<N&&guard++<60&&!g.dead){if(st.length&&st[st.length-1]===out.length+1)pop();else push();}};
    reset();
  });}catch(e){ERR('siding',e);}

  /* ===== חפצים ===== */
  /* חדר המוזיקה: קואלה על גזע, ממצמצת ומנענעת ראש, לחיצה: היא מתכרבלת ומנמנמת */
  try{var o5=gp(KX,0,KZ,KR),kh,kl=[],kn=0,kyL,kyR;
    var kg=sm(0x8a8f96,.95),kd=sm(0x2a2a2e,.8),kw=sm(0xd8d4cc,.95),bk2=sm(0x6a4a2a,.9),lf=sm(0x4a8a5a,.7);
    ad(o5,gC,bk2,.18,.04,.18,0,.02,0);ad(o5,gC,bk2,.05,1.1,.05,0,.55,0);ad(o5,gB,bk2,.4,.035,.035,-.2,.95,0).rotation.z=-.2;
    for(var i=0;i<3;i++){var l=ad(o5,gS,lf,.07,.02,.04,-.3-i*.06,1.0+i*.05,.03*(i-1));kl.push(l);}
    var kb=sub(o5,0,.62,.1);ad(kb,gS,kg,.1,.14,.09,0,0,0);ad(kb,gS,kw,.07,.1,.03,0,-.02,.07);
    [-1,1].forEach(function(s){ad(kb,gC,kg,.02,.14,.02,s*.1,.03,-.0).rotation.z=-s*.2;ad(kb,gS,kg,.03,.03,.03,s*.1,.12,-.02);});
    kh=sub(kb,0,.2,.02);ad(kh,gS,kg,.09,.08,.08,0,0,0);ad(kh,gS,kg,.04,.04,.015,-.09,.05,0);ad(kh,gS,kg,.04,.04,.015,.09,.05,0);
    ad(kh,gS,kw,.025,.025,.01,-.09,.05,.01);ad(kh,gS,kw,.025,.025,.01,.09,.05,.01);
    ad(kh,gS,kd,.025,.04,.02,0,-.005,.075);
    kyL=ad(kh,gS,kd,.012,.012,.01,-.035,.02,.075);kyR=ad(kh,gS,kd,.012,.012,.01,.035,.02,.075);
    anims.push(function(t){kn=Math.max(0,kn-.006);var bl=(t%4)<.15||kn>0?.1:1;kyL.scale.y=kyR.scale.y=.012*bl;
      kh.rotation.z=Math.sin(t*.8)*.08+kn*.35*Math.sin(t*3);kh.rotation.x=kn>0?.4:Math.sin(t*.5)*.04;
      for(var i=0;i<3;i++)kl[i].rotation.z=Math.sin(t*1.3+i)*.2;});
    item('f80_koala',KX,.9,KZ,.5,['קואלה 🐨 מחבקת גזע עץ. היא ישנה 20 שעות ביום, ועכשיו זו ההפסקה.','הקואלה הנהנה בעייפות והעיניים נעצמו. עוד חמש דקות.','היא אוכלת רק אקליפטוס. הוא כאן מקושט בכמה עלים של שמחה.'],function(){kn=2.5;snd(300,240,.14,'sine');});
    F('koala','f2_music');}catch(e){ERR('koala',e);}
  /* המרפסת: שחף על עמוד עגינה, מסובב ראש בקפיצות. לחיצה: מנפנף בכנפיים */
  try{var o6=gp(SX,0,SZ,SR),sgh,wl,wr,fp2=0;
    var sw=sm(0xf4f4f0,.8),sgy=sm(0x9aa4b0,.8),sy=sm(0xf0b020,.6),so=sm(0xe07030,.7),sp3=sm(0x5a4a38,.9);
    ad(o6,gC,sp3,.07,.5,.07,0,.25,0);ad(o6,gC,sp3,.09,.03,.09,0,.51,0);
    var sb=sub(o6,0,.65,0);ad(sb,gS,sw,.09,.08,.17,0,0,0);ad(sb,gB,sgy,.1,.01,.1,0,.07,-.02);ad(sb,gS,sw,.03,.03,.07,0,.01,-.18).rotation.x=-.3;
    wl=sub(sb,-.08,.03,0);ad(wl,gB,sgy,.01,.04,.18,-.01,0,0);wr=sub(sb,.08,.03,0);ad(wr,gB,sgy,.01,.04,.18,.01,0,0);
    ad(sb,gC,so,.008,.08,.008,-.03,-.1,.02);ad(sb,gC,so,.008,.08,.008,.03,-.1,.02);
    sgh=sub(sb,0,.07,.13);ad(sgh,gS,sw,.045,.045,.045,0,.03,0);ad(sgh,gB,sy,.012,.012,.06,0,.025,.05);ad(sgh,gS,sgy,.008,.008,.008,.025,.04,.025);
    anims.push(function(t){fp2=Math.max(0,fp2-.012);var s=Math.sin(t*.9);sgh.rotation.y=(s>.6?.7:s<-.6?-.7:0)*.8;
      var f=fp2>0?Math.sin(t*22)*.9*Math.min(1,fp2*3):0;wl.rotation.z=.15+f;wr.rotation.z=-.15-f;sb.position.y=.65+(fp2>0?Math.abs(Math.sin(t*11))*.03:0);});
    item('f80_seagull',SX,.8,SZ,.5,['שחף 🕊️ על עמוד עגינה. עומד שם כאילו הים ממש מאחורי הקיר.','השחף נפנף בכנפיים ועמד שוב. אפילו הרוח לא שכנעה אותו.','הוא מחפש סופגניות. בינתיים נמצא רק ירח.'],function(){fp2=1.2;snd(780,560,.1,'triangle');});
    F('seagull','f2_balc');}catch(e){ERR('seagull',e);}
  /* חדר הילדים: פנדה מבד יושב ולועס במבוק. לחיצה: הוא לועס מהר */
  try{var o7=gp(PX,0,PZ,PR),pbm,pbh,pch=0;
    var pw=sm(0xf4f2ee,.95),pbk=sm(0x1c1c20,.9),pgr=sm(0x5aa04a,.7);
    var pb2=sub(o7,0,.3,0);ad(pb2,gS,pw,.2,.22,.17,0,0,0);
    [-1,1].forEach(function(s){ad(pb2,gS,pbk,.07,.07,.09,s*.14,-.17,.14);ad(pb2,gS,pbk,.05,.12,.05,s*.2,.02,.07);});
    var ph=sub(pb2,0,.3,.04);ad(ph,gS,pw,.15,.13,.12,0,0,0);
    [-1,1].forEach(function(s){ad(ph,gS,pbk,.045,.045,.02,s*.11,.11,0);ad(ph,gS,pbk,.04,.05,.015,s*.06,.01,.11).rotation.z=s*.5;ad(ph,gS,pw,.012,.012,.008,s*.06,.015,.125);});
    ad(ph,gS,pbk,.025,.018,.015,0,-.03,.115);
    pbh=ph;
    pbm=sub(o7,0,.45,.2);ad(pbm,gC,pgr,.012,.3,.012,0,.15,0);ad(pbm,gS,pgr,.03,.02,.012,.025,.28,0);
    anims.push(function(t){pch=Math.max(0,pch-.01);var sp=4+pch*10,c=Math.sin(t*sp);pbh.scale.y=1+c*.03*(1+pch);pbh.rotation.z=Math.sin(t*.7)*.05;pbm.position.y=.45+Math.max(0,c)*.03*(1+pch);pbm.rotation.z=Math.sin(t*sp)*.08;});
    item('f80_panda',PX,.6,PZ,.5,['פנדה מבד 🐼 יושבת עם גבעול במבוק. לועסת בשלווה גמורה.','הפנדה לעסה מהר מאוד. כנראה שמעה שמישהו הולך להוציא ממנה בעוד דקה.','פנדה אוכלת עד 12 שעות ביום. כאן היא עושה את זה בלי להיעלב.'],function(){pch=2.5;snd(220,260,.06,'triangle');});
    F('panda','f2_nurs');}catch(e){ERR('panda',e);}
  /* ספריית העיון: דגם מגדל פיזה מעץ על בסיס. הדגל מתנופף, לחיצה: המגדל נוטה עוד ומתיישר בקפיצות */
  try{var o3=gp(7.0,0,-22.2,-PI/2),pt,pfl,ptl=0,pw=sm(0xece4d0,.8),pr=sm(0xb8a888,.8),pbs=sm(0x6a4a2a,.7),prf=sm(0xc0392b,.6);
    ad(o3,gC,pbs,.2,.04,.2,0,.02,0);ad(o3,gC,pbs,.17,.05,.17,0,.065,0);
    pt=sub(o3,0,.09,0);
    for(var i=0;i<6;i++){ad(pt,gC,pw,.1-i*.004,.15,.1-i*.004,0,.075+i*.17,0);ad(pt,gC,pr,.115-i*.004,.018,.115-i*.004,0,.16+i*.17,0);}
    ad(pt,gC,pw,.075,.12,.075,0,1.1,0);ad(pt,gC,prf,.09,.02,.09,0,1.18,0);ad(pt,gC,pbs,.006,.16,.006,0,1.27,0);
    pfl=sub(pt,0,1.31,0);ad(pfl,gB,prf,.1,.05,.004,.05,0,0);
    anims.push(function(t){ptl=Math.max(0,ptl-.008);pt.rotation.z=-.09-Math.abs(Math.sin(Math.min(1,ptl)*PI*3))*.12*Math.min(1,ptl*3)+Math.sin(t*.8)*.004;pfl.rotation.y=Math.sin(t*5)*.5;});
    item('f80_pisa',7.0,.7,-22.2,.5,['דגם מגדל פיזה 🗼 מעץ. הוא נוטה בכוונה, וגם הדגל קצת מעוקם.','המגדל נטה עוד קצת ועמד. הדגל מנופף בגאווה על כך.','מהנדס אמר: "אחרי כמה מאות שנים נתקן". הדגם הזה עמד בזה כבר שבע שנים.'],function(){ptl=2.2;snd(240,300,.12,'triangle');});
    F('pisa','f2_lib');}catch(e){ERR('pisa',e);}
  C.r80force=C.r80force||false;
});
