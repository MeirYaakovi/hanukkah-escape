addWing('r57_floor2',function(C){
  /* ריצה 52: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r57force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r57_'+k]=room;C.feats.push('r57:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r57=1;C.scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r57force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR52=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r57games=C.r57games||{};C.r57games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המוזיקה: "קפיצות על הקלידים" - בכל קליד מספר: קופצים בדיוק כמה קלידים שכתוב, ימינה או שמאלה, עד הקליד האחרון */
  variant('f2_music','keyjump',function(box,g){
    head(box,'🎹 קפיצות על הקלידים','התחילו בקליד הראשון. בכל קפיצה עוברים בדיוק כמה קלידים שכתוב על הקליד שאתם עליו, ימינה או שמאלה. הגיעו לקליד האחרון. נתקעתם? איפוס.');
    var N=8,nums,sol,pos,steps=0;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:3px;justify-content:center;margin:10px 0;direction:ltr',null,box),ks=[];
    function bfs(a){var d=[],pr=[],q=[0],i;for(i=0;i<N;i++){d.push(-1);pr.push(-1);}d[0]=0;
      while(q.length){var c=q.shift();[c-a[c],c+a[c]].forEach(function(n){if(n>=0&&n<N&&d[n]<0){d[n]=d[c]+1;pr[n]=c;q.push(n);}});}
      if(d[N-1]<0)return null;var p=[],c2=N-1;while(c2>=0){p.unshift(c2);c2=pr[c2];}return {n:d[N-1],path:p};}
    var tries=0,r;do{nums=[];for(var i=0;i<N;i++)nums.push(ri(1,3));r=bfs(nums);tries++;}while((!r||r.n<4||r.n>6)&&tries<400);
    if(!r){nums=[2,1,3,2,1,2,3,1];r=bfs(nums);}
    sol=r.path;
    for(var i2=0;i2<N;i2++)(function(i){var b=el('button',BTN+'flex:1 1 0;min-width:0;max-width:40px;height:92px;border-radius:4px 4px 10px 10px;background:#f4efe2;color:#222;font-size:20px;font-weight:bold;display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px','',row);ks.push(b);b.onclick=function(){go(i);};})(i2);
    function paint(){for(var i=0;i<N;i++){ks[i].textContent=pos===i?'🎵':nums[i];ks[i].style.background=pos===i?'#ffd86a':(i===N-1?'#cfe6c8':'#f4efe2');}}
    function reset(){pos=0;steps=0;paint();info.textContent='';}
    function dead(){return pos-nums[pos]<0&&pos+nums[pos]>=N;}
    function go(i){if(g.dead)return;if(i!==pos-nums[pos]&&i!==pos+nums[pos]){info.textContent='משם אי אפשר להגיע לשם.';snd(200,0,.08,'square');return;}
      pos=i;steps++;paint();snd(300+i*50,0,.1,'triangle');
      if(pos===N-1){info.textContent='הגעתם לקליד האחרון!';C.sfx('ok');g.later(function(){g.win('הקפיצות הגיעו עד הסוף.');},400);}
      else info.textContent=dead()?'אין לאן לקפוץ מכאן. אפסו.':'';}
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px;font-size:15px','איפוס',box);rs.onclick=function(){if(!g.dead)reset();};
    reset();
    g.solve=function(){reset();sol.slice(1).forEach(go);};
  });
  /* המרפסת: "אבני הליכה" - עוברים על כל האבנים בדיוק פעם אחת, מהאבן המסומנת */
  variant('f2_balc','stepstones',function(box,g){
    head(box,'🪨 אבני הליכה','התחילו באבן עם הנר 🕯️ ועברו לאבן סמוכה, למעלה, למטה או הצידה. דרכו על כל האבנים בדיוק פעם אחת, בלי לדרוך על המים. לחיצה על האבן האחרונה מחזירה צעד.');
    var W=4,H=4,L=10,path,stone,vis;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:5px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    function nb(p){var x=p%W,y=Math.floor(p/W),o=[];if(x>0)o.push(p-1);if(x<W-1)o.push(p+1);if(y>0)o.push(p-W);if(y<H-1)o.push(p+W);return o;}
    function walk(){var cur=[ri(0,W*H-1)];
      (function rec(){if(cur.length===L)return true;var o=nb(cur[cur.length-1]).filter(function(n){return cur.indexOf(n)<0;});o.sort(function(){return Math.random()-.5;});
        for(var i=0;i<o.length;i++){cur.push(o[i]);if(rec())return true;cur.pop();}return false;})();
      return cur;}
    path=walk();while(path.length<L)path=walk();
    stone=[];for(var i=0;i<W*H;i++)stone.push(path.indexOf(i)>=0);
    function paint(){for(var i=0;i<W*H;i++){var b=cells[i],v=vis.indexOf(i);
        b.textContent=!stone[i]?'🌊':(i===path[0]?'🕯️':(v>=0?'👣':''));
        b.style.background=!stone[i]?'rgba(40,90,170,.45)':(v>=0?'rgba(255,233,176,.45)':'rgba(160,160,150,.45)');}}
    function reset(){vis=[path[0]];paint();info.textContent='';}
    function step(i){if(g.dead||!stone[i])return;var last=vis[vis.length-1];
      if(i===last&&vis.length>1){vis.pop();paint();return;}
      if(vis.indexOf(i)>=0||nb(last).indexOf(i)<0)return;
      vis.push(i);paint();snd(260+vis.length*40,0,.08,'triangle');
      if(vis.length===L){info.textContent='עברתם על כל האבנים!';C.sfx('ok');g.later(function(){g.win('המרפסת נחצתה על האבנים.');},400);}
      else{var more=nb(i).some(function(n){return stone[n]&&vis.indexOf(n)<0;});info.textContent=more?'':'אין לאן להמשיך. חזרו צעד או אפסו.';}}
    for(var j=0;j<W*H;j++)(function(i){var b=el('button',BTN+'width:56px;height:56px;font-size:26px','',grid);cells.push(b);b.onclick=function(){step(i);};})(j);
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px;font-size:15px','איפוס',box);rs.onclick=function(){if(!g.dead)reset();};
    reset();
    g.solve=function(){reset();path.slice(1).forEach(step);};
  });

  /* ===== חפצים ===== */
  var brass=sm(0xc8a040,.35,.7),shine=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthWrite:false});
  /* גלריית האבות: מגן וחרבות צולבות על הקיר עם הברקה שעוברת על הלהבים */
  try{var s1=gp(2.92,1.9,-26.0,-PI/2),sv=0,sh=[];
    ad(s1,gB,sm(0x5a3a22,.8),.5,.6,.03,0,0,-.01);
    [.8,-.8].forEach(function(a){var sw=new T.Group();sw.rotation.z=a;s1.add(sw);ad(sw,gB,sm(0xb8c0c8,.25,.8),.04,1.05,.015,0,0,.03);ad(sw,gB,brass,.2,.03,.03,0,-.4,.03);ad(sw,gC,sm(0x3a2418,.8),.016,.14,.016,0,-.52,.03);sh.push(ad(sw,gB,shine,.045,.1,.02,0,0,.045));});
    ad(s1,gS,sm(0x9a1a22,.5),.2,.26,.04,0,0,.05);ad(s1,gB,brass,.04,.38,.015,0,0,.095);ad(s1,gB,brass,.26,.04,.015,0,.04,.095);
    anims.push(function(t){sv=Math.max(0,sv-.006);var k=(t*(.35+sv*1.5))%2;for(var i=0;i<2;i++){var u=k-.5-i*.2;sh[i].visible=u>0&&u<1;sh[i].position.y=-.5+u;}});
    item('f57_swords',2.9,1.9,-26.0,.6,['חרבות צולבות מאחורי מגן אדום ⚔️ הברק עובר לאט על הלהבים.','אף אחד לא זוכר מי נלחם בהן. הן כנראה רק קישוט.','המגן מבריק יותר מהאבות בציורים.'],function(){sv=1;snd(900,1200,.08,'triangle');});
    F('swords','f2_hall');}catch(e){}
  /* חדר השינה: כוס תה מהבילה על שידת לילה */
  try{var e1=gp(-4.3,0,-16.8,0),st=[],tv=0,sm2=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.28,depthWrite:false});
    ad(e1,gC,sm(0x5a3a22,.8),.26,.5,.26,0,.25,0);ad(e1,gC,sm(0x6a4a2e,.7),.3,.03,.3,0,.51,0);
    ad(e1,gC,sm(0xf2eee4,.3),.1,.012,.1,0,.54,0);ad(e1,gC,sm(0xf2eee4,.3),.06,.05,.06,0,.58,0);ad(e1,gC,sm(0x7a3a12,.3),.05,.004,.05,0,.605,0);
    ad(e1,gB,sm(0xf2eee4,.3),.03,.02,.01,.075,.585,0);
    for(var i2=0;i2<3;i2++)st.push(ad(e1,gS,sm2,.025,.025,.025,0,.65,0));
    anims.push(function(t){tv=Math.max(0,tv-.006);for(var i=0;i<3;i++){var u=((t*(.25+tv*.5)+i/3)%1);st[i].position.set(Math.sin(u*6+i)*.02*(1+tv),.62+u*.28,Math.cos(u*5+i)*.02);var s=.02+u*.03;st[i].scale.set(s,s,s);}});
    item('f57_tea',-4.3,.6,-16.8,.55,['כוס תה חמה על שידת הלילה ☕ אדים עולים ממנה עדיין.','מישהו חיכה שהתה יתקרר ונרדם. התה לא מסכים להתקרר.','ריח של נענע ממלא את החדר.'],function(){tv=1;snd(330,0,.12,'sine');});
    F('tea','f2_master');}catch(e){}
  /* המרפסת: מפת כוכבים מגולגלת על מעמד, נפתחת ונסגרת */
  try{var c1=gp(-8.6,0,-30.9,PI),op=0,ot=1,sc=null,rl=[],rr=null;
    ad(c1,gB,sm(0x4a2c18,.8),.08,.7,.08,-.3,.35,.25);ad(c1,gB,sm(0x4a2c18,.8),.08,.7,.08,.3,.35,.25);ad(c1,gB,sm(0x4a2c18,.8),.8,.05,.55,0,.72,.0);
    sc=ad(c1,gB,sm(0xeadfba,.9),.5,.01,.3,0,.75,0);rl[0]=ad(c1,gC,sm(0x7a4a22,.7),.03,.34,.03,-.25,.77,0);rl[1]=ad(c1,gC,sm(0x7a4a22,.7),.03,.34,.03,.25,.77,0);
    rl[0].rotation.x=rl[1].rotation.x=PI/2;
    var ln=[];for(var i3=0;i3<4;i3++)ln.push(ad(c1,gB,sm(0x2a2218,.9),.2,.002,.008,0,.757,-.09+i3*.06));
    anims.push(function(t){op+=(ot-op)*.03;var w=.1+.4*(.5+.5*op)*(1+.03*Math.sin(t*1.3));sc.scale.x=w;rl[0].position.x=-w/2;rl[1].position.x=w/2;for(var i=0;i<4;i++){ln[i].scale.x=Math.max(.001,w-.1);ln[i].visible=w>.2;}});
    item('f57_scroll',-8.6,.8,-30.9,.7,['מפת כוכבים ישנה על מעמד 📜 היא נפתחת לאט ונסגרת שוב, כאילו נושמת.','הדיו דהוי. כנראה הכוכבים כבר זזו ממקומם.','מפה פתוחה נראית חכמה יותר מסגורה.'],function(){ot=ot>0?0:1;snd(420,300,.1,'triangle');});
    F('scroll','f2_balc');}catch(e){}
  /* חדר הילדים: רובוט מתפתל עם מפתח בגב */
  try{var b1=gp(6.2,0,-18.4,0),rb=new T.Group(),rv=0,rk=null,lg=[];
    b1.add(rb);ad(rb,gB,sm(0x4a8ad0,.4,.3),.16,.18,.1,0,.2,0);ad(rb,gB,sm(0xc0c8d0,.4,.4),.12,.1,.09,0,.34,0);
    ad(rb,gS,sm(0xffe060,.3,0,0x443300),.014,.014,.014,-.03,.35,.05);ad(rb,gS,sm(0xffe060,.3,0,0x443300),.014,.014,.014,.03,.35,.05);
    ad(rb,gC,sm(0xaa2222,.5),.008,.06,.008,0,.43,0);ad(rb,gS,sm(0xcc2222,.4),.02,.02,.02,0,.49,0);
    rk=new T.Group();rk.position.set(0,.22,-.06);rb.add(rk);ad(rk,gB,brass,.1,.012,.012,0,0,0);ad(rk,gS,brass,.02,.02,.02,.05,0,0);ad(rk,gS,brass,.02,.02,.02,-.05,0,0);
    for(var i4=0;i4<2;i4++)lg.push(ad(rb,gB,sm(0x3a6ab0,.5),.05,.1,.06,-.04+i4*.08,.06,0));
    anims.push(function(t){rv=Math.max(0,rv-.0025);var m=Math.min(1,rv*3);rb.position.x=Math.sin(t*1.6)*.45*m;rb.rotation.y=Math.cos(t*1.6)>0?PI/2*.8*m:-PI/2*.8*m;
      rk.rotation.z=t*(.4+m*6);lg[0].rotation.x=Math.sin(t*9)*.5*m;lg[1].rotation.x=-Math.sin(t*9)*.5*m;rb.position.y=Math.abs(Math.sin(t*9))*.01*m;});
    item('f57_robot',6.2,.3,-18.4,.6,['רובוט צעצוע 🤖 מסובבים לו את המפתח והוא הולך הלוך וחזור.','הוא הולך עד שהקפיץ נגמר ואז עומד ומסתכל עליכם.','ביפ. הוא אומר שהוא לא בעד מסדרים את הצעצועים.'],function(){rv=1;snd(250,330,.06,'square');});
    F('robot','f2_nurs');}catch(e){}
});
