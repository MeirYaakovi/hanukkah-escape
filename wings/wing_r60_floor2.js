addWing('r60_floor2',function(C){
  /* ריצה 56: קומה שנייה. שני משחקים (חיצי הרוח במרפסת, שורת הבשמים בחדר השינה) וארבעה חפצים (ג׳נגה, נבל, מפזר ריח, עגלת תה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r60_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r60_'+k]=room;C.feats=C.feats||[];C.feats.push('r60:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r60=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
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
      if(old&&!C.r60force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR60=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r60games=C.r60games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* המרפסת: חיצי הרוח. תשעה כלי רוח, לחיצה מסובבת אותו ואת שכניו, מכוונים הכול צפונה */
  try{variant('f2_balc','vanes',function(box,g){
    head(box,'🌬️ כלי הרוח','תשעה כלי רוח על המעקה. הקשה על אחד מסובבת אותו ואת שכניו הישירים רבע סיבוב עם כיוון השעון. כוונו את כולם צפונה (חץ למעלה).');
    var s,ang=[],bs=[],pr,mv=0;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:4px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;margin:8px auto;direction:ltr',null,box);
    function nb(i){var r=Math.floor(i/3),c=i%3,a=[i];if(r>0)a.push(i-3);if(r<2)a.push(i+3);if(c>0)a.push(i-1);if(c<2)a.push(i+1);return a;}
    function gen(){for(var k=0;k<50;k++){s=[0,0,0,0,0,0,0,0,0];pr=[];for(var i=0;i<9;i++)pr.push(Math.floor(Math.random()*4));
      for(i=0;i<9;i++)for(var n=0;n<pr[i];n++)nb(i).forEach(function(c){s[c]=(s[c]+1)%4;});
      if(s.filter(function(v){return v;}).length>=4)return;}}
    gen();for(var q=0;q<9;q++)ang.push(s[q]*90);
    var sp=[];
    for(var i=0;i<9;i++){(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:30px;line-height:1',null,grid);
      var a=el('span','display:block;transition:transform .2s;transform:rotate('+ang[i]+'deg)','↑',b);sp.push(a);bs.push(b);
      b.onclick=function(){if(g.dead)return;tap(i);};})(i);}
    function paint(){sp.forEach(function(a,i){a.style.transform='rotate('+ang[i]+'deg)';bs[i].style.background=s[i]?'rgba(255,255,255,.1)':'rgba(120,220,140,.35)';});
      info.textContent='מכוונים: '+s.filter(function(v){return !v;}).length+' מתוך 9 · מהלכים: '+mv;}
    function tap(i){mv++;nb(i).forEach(function(c){s[c]=(s[c]+1)%4;ang[c]+=90;});snd(300+i*40,0,.07,'triangle');paint();
      if(s.every(function(v){return !v;})){C.sfx('ok');g.fin(function(){g.win('כל כלי הרוח מכוונים צפונה. הארגז נפתח.');},400);}}
    g.solve=function(){g.fast=true;for(var i=0;i<9;i++){var n=(4-pr[i])%4;for(var k=0;k<n&&!g.won;k++)tap(i);}};
    paint();
  });}catch(e){ERR('vanes',e);}
  /* חדר השינה: שורת הבשמים. סידור חמישה בקבוקים לפי רמזים, החלפה בהקשה על שניים */
  try{variant('f2_master','perfumes',function(box,g){
    head(box,'🧴 שורת הבשמים','חמישה בקבוקי בושם על שולחן האיפור. הקישו על בקבוק ואז על בקבוק אחר כדי להחליף ביניהם, עד שכל הרמזים מתקיימים. שמאל וימין הם כמו שאתם רואים על המסך.');
    var N=['🌹 ורד','🪻 לבנדר','🍋 לימון','🌼 יסמין','🌿 מרווה'],sol=[],cl=[],ord=[],sel=-1;
    function perms(a){if(a.length<2)return [a];var r=[];a.forEach(function(x,i){perms(a.slice(0,i).concat(a.slice(i+1))).forEach(function(p){r.push([x].concat(p));});});return r;}
    var ALL=perms([0,1,2,3,4]);/* ord[pos]=bottle */
    function posOf(o,b){return o.indexOf(b);}
    function holds(c,o){var p=posOf(o,c[1]),q=c[2]==null?0:posOf(o,c[2]);
      switch(c[0]){case 'L':return p<q;case 'A':return Math.abs(p-q)===1;case 'N':return Math.abs(p-q)!==1;case 'E0':return p===0;case 'E4':return p===4;case 'M':return p===2;case 'X':return p!==0&&p!==4;}return false;}
    function txt(c){var a=N[c[1]].split(' ')[1],b=c[2]==null?'':N[c[2]].split(' ')[1];
      switch(c[0]){case 'L':return a+' נמצא משמאל אל '+b;case 'A':return a+' צמוד אל '+b;case 'N':return a+' לא צמוד אל '+b;case 'E0':return a+' בקצה השמאלי';case 'E4':return a+' בקצה הימני';case 'M':return a+' באמצע השורה';case 'X':return a+' לא בקצה';}}
    function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
    function cnt(cs){var n=0;ALL.forEach(function(o){if(cs.every(function(c){return holds(c,o);}))n++;});return n;}
    function gen(){for(var tr=0;tr<40;tr++){sol=shuf([0,1,2,3,4]);var pool=[];
      for(var a=0;a<5;a++){pool.push(['X',a]);pool.push(['E0',a]);pool.push(['E4',a]);pool.push(['M',a]);
        for(var b=0;b<5;b++)if(a!==b){pool.push(['L',a,b]);if(a<b){pool.push(['A',a,b]);pool.push(['N',a,b]);}}}
      pool=shuf(pool.filter(function(c){return holds(c,sol);}));
      var cs=[];for(var i=0;i<pool.length&&cnt(cs)>1;i++)cs.push(pool[i]);
      if(cnt(cs)!==1)continue;
      for(i=cs.length-1;i>=0;i--){var t=cs.slice();t.splice(i,1);if(cnt(t)===1)cs=t;}
      if(cs.length<=7){cl=cs;return;}}
      cl=[['E0',sol[0]],['E4',sol[4]],['M',sol[2]],['L',sol[1],sol[3]]];}
    gen();
    do{ord=shuf([0,1,2,3,4]);}while(cl.every(function(c){return holds(c,ord);}));
    var info=el('div','text-align:center;font-size:14px;min-height:20px;color:#bfe3ff;margin-bottom:4px',null,box);
    var row=el('div','display:flex;gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box),bs=[];
    for(var i=0;i<5;i++){(function(i){var b=el('button',BTN+'width:60px;height:78px;font-size:13px;line-height:1.3;padding:2px',null,row);bs.push(b);b.onclick=function(){if(g.dead)return;tap(i);};})(i);}
    var list=el('div','font-size:15px;line-height:1.7;text-align:right;color:#ffe9b0',null,box);
    function paint(){bs.forEach(function(b,i){var n=N[ord[i]].split(' ');b.textContent='';el('div','font-size:26px',n[0],b);el('div','',n[1],b);b.style.background=i===sel?'rgba(255,212,90,.5)':'rgba(255,255,255,.1)';});
      list.textContent='';var ok=0;cl.forEach(function(c){var h=holds(c,ord);if(h)ok++;el('div','color:'+(h?'#9be7a8':'#ffe9b0'),(h?'✓ ':'• ')+txt(c),list);});
      info.textContent='רמזים שמתקיימים: '+ok+' מתוך '+cl.length;return ok===cl.length;}
    function tap(i){if(sel<0){sel=i;snd(330,0,.06);paint();return;}
      if(sel!==i){var t=ord[sel];ord[sel]=ord[i];ord[i]=t;snd(420,0,.06,'triangle');}
      sel=-1;if(paint()){C.sfx('ok');g.fin(function(){g.win('הבשמים בסדר הנכון. הארגז נפתח.');},400);}}
    g.solve=function(){g.fast=true;ord=sol.slice();sel=-1;if(paint())g.win('הבשמים בסדר הנכון. הארגז נפתח.');};
    paint();
  });}catch(e){ERR('perfumes',e);}

  /* ===== חפצים ===== */
  /* עזר: מוט בין שתי נקודות במישור x-y של הקבוצה */
  function bar(p,m,x1,y1,x2,y2,th,dp){var L=Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1));var o=ad(p,gB,m,L,th,dp,(x1+x2)/2,(y1+y2)/2,0);o.rotation.z=Math.atan2(y2-y1,x2-x1);return o;}
  /* חדר המשחקים: מגדל ג׳נגה על שולחן עגול. לחיצה: קוביה יוצאת ונכנסת והמגדל מתנדנד */
  try{var o1=gp(5.8,0,-31.2,0),jt=new T.Group(),jb,jw=0,jx=0;
    var wo=sm(0x6a4524,.7);
    ad(o1,gC,wo,.3,.04,.3,0,.6,0);ad(o1,gC,wo,.05,.58,.05,0,.3,0);ad(o1,gC,wo,.2,.03,.2,0,.015,0);
    o1.add(jt);jt.position.set(0,.62,0);
    var jtex=C.canvasTex(96,32,function(c,w,h){c.fillStyle='#c89a5a';c.fillRect(0,0,w,h);for(var k=0;k<3;k++){c.fillStyle=k%2?'#b8884a':'#d4a868';c.fillRect(k*32+1,0,30,h);}c.strokeStyle='#5a3a1a';c.lineWidth=2;c.strokeRect(0,0,w,h);c.beginPath();c.moveTo(32,0);c.lineTo(32,h);c.moveTo(64,0);c.lineTo(64,h);c.stroke();});
    var jm=new T.MeshStandardMaterial({map:jtex,roughness:.8});
    for(var i=0;i<9;i++){var lay=ad(jt,gB,jm,.24,.06,.24,0,.03+i*.06,0);lay.rotation.y=i%2?PI/2:0;}
    jb=ad(jt,gB,jm,.0745,.054,.236,0,.03+4*.06,0);
    anims.push(function(t){jw=Math.max(0,jw-.008);jt.rotation.z=Math.sin(t*(2+jw))*(.005+.04*jw);jt.rotation.x=Math.cos(t*1.7)*.003*(1+jw*6);jb.position.z=jx>0?Math.sin(Math.min(1,jx)*PI)*.1:0;if(jx>0)jx=Math.max(0,jx-.012);});
    item('f60_jenga',5.8,1.0,-31.2,.5,['מגדל ג׳נגה 🧱 על שולחן עגול. כל שכבה בכיוון אחר, כמו תמיד.','משכתם קוביה אחת בעדינות. המגדל התנדנד ועמד.','שלושה אנשים כבר הפילו אותו היום. אתם ממשיכים לנסות.'],function(){jw=3;jx=1;snd(260,200,.1,'triangle');});
    F('jenga','f2_games');}catch(e){ERR('jenga',e);}
  /* חדר המוזיקה: נבל רצפה עם שבע מיתרים, לחיצה פורטת גליסנדו */
  try{var o2=gp(10.2,0,-27.7,PI/2),hs=[],hv=[],hg=0,hn=0;
    var hw=sm(0x6a3a1a,.5),hgd=sm(0xd4a030,.3,.6),hst=sm(0xf4ecd0,.4);
    ad(o2,gB,hw,.62,.04,.16,0,.02,0);
    bar(o2,hgd,.25,.04,.25,1.12,.05,.07);
    bar(o2,hw,.25,1.12,-.17,.93,.05,.07);
    bar(o2,hw,.25,.06,-.2,.68,.1,.1);
    ad(o2,gC,hgd,.05,.07,.05,.25,1.14,0);
    for(var i=0;i<7;i++){var sx=.2-i*.055,tp=1.12-(.25-sx)*(.19/.42)*1-.0,bt=.06+(.25-sx)*(.62/.45);
      var sg=ad(o2,gB,hst,.006,tp-bt-.02,.006,sx,(tp+bt)/2,0);sg.userData.w=0;hs.push(sg);hv.push(0);}
    anims.push(function(t){hg=Math.max(0,hg-.0);for(var i=0;i<7;i++){if(hv[i]>0){hv[i]=Math.max(0,hv[i]-.015);var v=hv[i];hs[i].scale.x=.006*(1+v*5);hs[i].position.z=Math.sin(t*60+i)*.01*v;}else if(hs[i].scale.x!==.006){hs[i].scale.x=.006;hs[i].position.z=0;}}});
    item('f60_harp',10.2,.7,-27.7,.55,['נבל רצפה ✨ בעל שבעה מיתרים דקים. הוא עומד ליד החלון.','הרוח של הערב פרטה על המיתרים. צליל רך.','נבל נשמע הכי יפה כשאף אחד לא מנסה לנגן עליו שירי חנוכה.'],function(){var nt=[392,440,494,587,659,784,880];for(var i=0;i<7;i++){(function(i){setTimeout(function(){hv[i]=1;snd(nt[i],0,.5,'sine');},i*90);})(i);}});
    F('harp','f2_music');}catch(e){ERR('harp',e);}
  /* חדר האמבטיה: מפזר ריח על עמוד, אדים סגולים עולים */
  try{var o3=gp(-10.4,0,-24.9,0),mp=[];
    var cr=sm(0xe8e0d4,.5),gl=sm(0xc8a0e8,.3,0,0x5a2a7a),rd=sm(0x7a4a2a,.7);
    var mist=new T.MeshBasicMaterial({color:0xe0c8ff,transparent:true,opacity:.35,depthWrite:false});
    ad(o3,gC,cr,.16,.05,.16,0,.025,0);ad(o3,gC,cr,.06,.6,.06,0,.32,0);ad(o3,gC,cr,.15,.04,.15,0,.64,0);
    ad(o3,gS,gl,.1,.12,.1,0,.78,0);ad(o3,gC,cr,.035,.04,.035,0,.9,0);
    [-.012,0,.012].forEach(function(d,i){var r=ad(o3,gC,rd,.004,.2,.004,d*2,1.0,d*(i-1)*3);r.rotation.z=d*5;});
    for(var i=0;i<4;i++){var pf=ad(o3,gS,mist,.06,.06,.06,0,1.0,0);pf.userData.k=i;mp.push(pf);}
    anims.push(function(t){for(var i=0;i<4;i++){var k=((t*.25+i*.25)%1),p=mp[i];p.position.y=.98+k*.7;p.position.x=Math.sin(t+i*1.7)*.08*k;p.position.z=Math.cos(t*.8+i)*.05*k;var s=.03+k*.09;p.scale.set(s,s,s);}});
    item('f60_diffuser',-10.4,.8,-24.9,.5,['מפזר ריח 🪻 עם מקלות במבוק. ריח לבנדר עדין ואדים סגולים עולים ממנו.','ניחוח של לבנדר ושל סבון חדש. אפשר להישאר כאן עוד קצת.','המים בכד כמעט נגמרו. מישהו ימלא אותו מחר.'],function(){snd(520,780,.12,'sine');});
    F('diffuser','f2_bath');}catch(e){ERR('diffuser',e);}
  /* גלריית האבות: עגלת תה עם קומקום מהביל. לחיצה: העגלה מתגלגלת קצת והמכסה קופץ */
  try{var o4=gp(2.35,0,-26.0,PI/2),tcg=new T.Group(),lid,tk=0,sm1=[];
    var tw2=sm(0x8a5a2a,.5),tm=sm(0xd0d4dc,.3,.7),tc=sm(0xf2f2ee,.4),tt=sm(0x2a62b8,.4),cke=sm(0xe8a8b8,.5);
    var stm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false});
    o4.add(tcg);
    ad(tcg,gB,tw2,.8,.035,.45,0,.78,0);ad(tcg,gB,tw2,.8,.03,.45,0,.28,0);
    [[-.37,-.2],[.37,-.2],[-.37,.2],[.37,.2]].forEach(function(p){ad(tcg,gC,tw2,.015,.75,.015,p[0],.42,p[1]);var w=ad(tcg,gC,tm,.05,.025,.05,p[0],.05,p[1]*1.15);w.rotation.x=PI/2;});
    bar(tcg,tw2,.4,.8,.5,1.0,.025,.025).position.z=.2;bar(tcg,tw2,.4,.8,.5,1.0,.025,.025).position.z=-.2;
    ad(tcg,gB,tw2,.025,.025,.42,.5,1.0,0);
    ad(tcg,gS,tt,.1,.085,.1,-.2,.88,0);ad(tcg,gC,tt,.04,.03,.04,-.2,.8,0);
    var sp2=ad(tcg,gB,tt,.07,.015,.015,-.31,.9,0);sp2.rotation.z=.6;
    lid=ad(tcg,gS,tc,.05,.03,.05,-.2,.97,0);
    [.05,.2].forEach(function(d,i){ad(tcg,gC,tc,.035,.03,.035,d,.815,.1-i*.2);});
    ad(tcg,gC,tc,.1,.012,.1,.12,.808,-.08);ad(tcg,gS,cke,.06,.035,.06,.12,.84,-.08);
    for(var i=0;i<3;i++){var pf=ad(tcg,gS,stm,.03,.03,.03,-.33,1.0,0);sm1.push(pf);}
    anims.push(function(t){tk=Math.max(0,tk-.01);tcg.position.x=Math.sin(tk*PI*4)*.1*tk;lid.position.y=.97+Math.max(0,Math.sin(t*14))*.012*Math.min(1,tk*3);
      for(var i=0;i<3;i++){var k=((t*.3+i/3)%1),p=sm1[i];p.position.set(-.33-k*.05+Math.sin(t*2+i)*.02,.96+k*.4,0);var s=.02+k*.05;p.scale.set(s,s,s);}});
    item('f60_teacart',2.35,.9,-26.0,.55,['עגלת תה ☕ עם קומקום כחול, שתי כוסות וחתיכת עוגה. אדים עולים מהפיה.','העגלה התגלגלה קצת והמכסה רקד. התה עוד חם.','כבר כמה דורות העגלה הזו עוברת במסדרון בשעה ארבע.'],function(){tk=3;snd(700,900,.06,'triangle');});
    F('teacart','f2_hall');}catch(e){ERR('teacart',e);}
  C.r60force=C.r60force||false;
});
