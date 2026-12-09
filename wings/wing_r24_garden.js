addWing('r24_garden', function(C){
  /* ריצה 24: גן. שני משחקי חדר (שורות הדחלילים, צובעים את הפרדס) וחמישה חפצים. בלי אורות ובלי צללים. */
  var T=C.THREE,PI=Math.PI,inG=false,hits=[],anims=[];
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r24:garden:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var grp=new T.Group();grp.name='r24g';grp.visible=false;C.scene.add(grp);
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};var h=C.mkHit(key,x,y,z,r);h.visible=false;hits.push(h);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};mix(id,f);F('game-'+slug);}
  var fr=0;
  C.winAnim.push(function(t){if(!inG)return;fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37&&cam.position.y<3;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};

  /* ===== משחקים ===== */
  /* ירק: שורות הדחלילים (4 מלכות על לוח 4x4: בלי שורה, טור או אלכסון משותפים) */
  def('g_veg','queens',function(box,g){
    head(box,'🌾 שורות הדחלילים','הציבו 4 דחלילים בגינה כך שאין שניים באותה שורה, באותו טור או על אותו אלכסון. לחצו שוב כדי להסיר.');
    var N=4,B=[],cs=[],info=el('div','text-align:center;font-size:14px;margin-top:8px;min-height:20px',null,box);
    for(var i=0;i<N;i++)B.push([0,0,0,0]);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:6px;justify-content:center;direction:ltr;margin:10px 0',null,box);
    function bad(r,c){for(var r2=0;r2<N;r2++)for(var c2=0;c2<N;c2++){if(!B[r2][c2]||(r2===r&&c2===c))continue;if(r2===r||c2===c||Math.abs(r2-r)===Math.abs(c2-c))return true;}return false;}
    function draw(){var cnt=0,conf=0;for(var r=0;r<N;r++)for(var c=0;c<N;c++){var b=cs[r*N+c];if(B[r][c]){cnt++;var x=bad(r,c);if(x)conf++;b.textContent='🌾';b.style.background=x?'rgba(220,60,60,.45)':'rgba(120,200,90,.4)';}else{b.textContent='';b.style.background=(r+c)%2?'rgba(255,255,255,.06)':'rgba(255,255,255,.14)';}}
      info.textContent=cnt+' מתוך 4 דחלילים'+(conf?' · יש התנגשות':'');return cnt===N&&!conf;}
    function tap(r,c){if(g.dead)return;B[r][c]=B[r][c]?0:1;C.sfx('pick');if(draw())g.win('ארבעה דחלילים, אף אחד לא מפריע לשני. העורבים מבולבלים.');}
    for(var r=0;r<N;r++)for(var c=0;c<N;c++)(function(r,c){var b=el('button',BTN+'width:56px;height:56px',null,grid);cs.push(b);b.onclick=function(){tap(r,c);};})(r,c);
    draw();
    g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)B[r][c]=0;
      var pos=[];(function bt(r){if(r===N)return true;for(var c=0;c<N;c++){var ok=true;for(var k=0;k<r;k++)if(pos[k]===c||Math.abs(pos[k]-c)===r-k)ok=false;if(!ok)continue;pos[r]=c;if(bt(r+1))return true;}return false;})(0);
      for(var r2=0;r2<N;r2++)tap(r2,pos[r2]);};
  });
  /* פרדס: מילוי הפרדס (Flood-it 5x5 בארבעה צבעים, מספר מהלכים מוגבל) */
  def('g_orchard','flood',function(box,g){
    head(box,'🍎 צובעים את הפרדס','כל לחיצה על צבע צובעת את כל האזור המחובר לפינה השמאלית העליונה. צבעו את כל הפרדס בצבע אחד לפני שנגמרים המהלכים.');
    var N=5,COL=['#e04a3a','#f0c030','#4aa84a','#4a7ad8'],NM=['אדום','צהוב','ירוק','כחול'],start,B,left,limit;
    function fill(b,c){var o=b[0][0];if(o===c)return;var st=[[0,0]];while(st.length){var p=st.pop(),r=p[0],cc=p[1];if(r<0||cc<0||r>=N||cc>=N||b[r][cc]!==o)continue;b[r][cc]=c;st.push([r+1,cc],[r-1,cc],[r,cc+1],[r,cc-1]);}}
    function done(b){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(b[r][c]!==b[0][0])return false;return true;}
    function greedy(b0){var b=b0.map(function(r){return r.slice();}),seq=[];while(!done(b)&&seq.length<40){var best=-1,bs=-1;
        for(var k=0;k<4;k++){if(k===b[0][0])continue;var t=b.map(function(r){return r.slice();});fill(t,k);var s=0,o=t[0][0],q=[[0,0]],vis={};vis[0]=1;while(q.length){var p=q.pop();s++;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var r=p[0]+d[0],c=p[1]+d[1];if(r<0||c<0||r>=N||c>=N||vis[r*N+c]||t[r][c]!==o)return;vis[r*N+c]=1;q.push([r,c]);});}
          if(s>bs){bs=s;best=k;}}
        fill(b,best);seq.push(best);}return seq;}
    function gen(){var b,s;do{b=[];for(var r=0;r<N;r++){b.push([]);for(var c=0;c<N;c++)b[r].push(Math.floor(Math.random()*4));}s=greedy(b);}while(s.length<5);start=b;limit=s.length+3;}
    gen();
    var info=el('div','text-align:center;font-size:15px;margin:6px 0;min-height:22px',null,box),
      grid=el('div','display:grid;grid-template-columns:repeat(5,44px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[],
      row=el('div','display:flex;gap:10px;justify-content:center;margin-top:8px',null,box);
    for(var i=0;i<N*N;i++)cs.push(el('div','width:44px;height:44px;border-radius:8px',null,grid));
    function draw(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)cs[r*N+c].style.background=COL[B[r][c]];info.textContent='נשארו '+left+' מהלכים';}
    function reset(){B=start.map(function(r){return r.slice();});left=limit;draw();}
    function pick(k){if(g.dead||k===B[0][0])return;fill(B,k);left--;C.sfx('pick');draw();
      if(done(B)){g.win('כל הפרדס באותו צבע. הפרדסן נרגש.');return;}
      if(left<=0){C.sfx('bad');info.textContent='נגמרו המהלכים. הפרדס מתאפס.';setTimeout(function(){if(!g.dead)reset();},900);}}
    COL.forEach(function(c,k){var b=el('button',BTN+'width:52px;height:52px;background:'+c,null,row);b.setAttribute('aria-label',NM[k]);b.onclick=function(){pick(k);};});
    reset();
    g.solve=function(){reset();greedy(B).forEach(function(k){pick(k);});};
  });

  /* ===== חפצים ===== */
  /* חצר: טחנת רוח מיניאטורית */
  try{var w1=gp(21.6,0,4.4,0),bl=new T.Group();bl.position.set(0,1.05,.18);w1.add(bl);var wd=sm(0x7a5230,.85);
    ad(w1,gC,sm(0xb8a888,.9),.3,.6,.3,0,.3,0);ad(w1,gC,sm(0x8a4a2a,.8),.22,.5,.22,0,.85,0);ad(w1,gB,sm(0x4a3220,.9),.1,.16,.02,0,.2,.28);
    for(var wi=0;wi<4;wi++){var wa=new T.Group();wa.rotation.z=wi*PI/2;bl.add(wa);ad(wa,gB,wd,.05,.5,.02,0,.28,0);ad(wa,gB,sm(0xf4ecd8,.9),.16,.34,.01,.1,.32,0);}
    var wsp=1;anims.push(function(t){wsp=Math.max(1,wsp-.02);bl.rotation.z=-t*.6*wsp;});
    item('r24g_windmill',21.6,.9,4.4,.6,['טחנת רוח קטנה 🌬️. היא טוחנת רק אוויר, אבל בנחישות.','הכנפיים מסתובבות מהר. בפנים מישהו צועק "חנוכה שמח" בקול דק.','על הדלת של הטחנה שלט: "קמח אזל, יש סופגניות".'],function(){wsp=6;blip(420,640,.2);});
    F('windmill');}catch(e){}
  /* גן ורדים: קרפדה שמנפחת את הגרון */
  try{var w2=gp(21.6,0,-5.0,-.6),th=new T.Group();w2.add(th);var tg=sm(0x7a6a3a,.95);
    ad(w2,gS,sm(0x8a8678,.95),.4,.14,.3,0,.06,0);ad(th,gS,tg,.14,.09,.1,0,.2,0);ad(th,gS,tg,.07,.06,.07,.1,.24,0);
    ad(th,gS,sm(0xffd060,.4,0,0x604010),.02,.02,.015,.11,.29,.04);ad(th,gS,sm(0xffd060,.4,0,0x604010),.02,.02,.015,.11,.29,-.04);
    var thr=ad(th,gS,sm(0xd8c8a0,.7),.05,.05,.05,.15,.17,0);
    var tp=0;anims.push(function(t){tp=Math.max(0,tp-.02);var k=1+.35*Math.max(0,Math.sin(t*1.6))+tp*.9;thr.scale.set(.05*k,.05*k,.05*k);th.position.y=tp*Math.abs(Math.sin(t*14))*.08;});
    item('r24g_toad',21.6,.25,-5.0,.5,['קרפדה 🐸 על אבן. הגרון שלה מתנפח ומתכווץ בקצב קבוע.','הקרפדה נבהלת וקופצת קפיצה קטנה. "קווארק".','אין לה כתר. בכל זאת, יש בה משהו מלכותי.'],function(){tp=1;blip(180,140,.2);});
    F('toad');}catch(e){}
  /* אגם: תנין עץ צף */
  try{var w3=gp(42.8,0.03,-2.9,0),cr=new T.Group();w3.add(cr);var cg=sm(0x4a7a3a,.8);
    ad(cr,gS,cg,.4,.06,.09,0,.04,0);ad(cr,gS,cg,.14,.04,.07,.4,.04,0);ad(cr,gS,cg,.18,.035,.07,-.45,.035,0);
    for(var ci=0;ci<4;ci++)ad(cr,gS,sm(0x3a6a2a,.8),.03,.03,.02,-.15+ci*.12,.1,0);
    ad(cr,gS,sm(0xffe070,.4,0,0x604010),.02,.02,.015,.36,.09,.04);ad(cr,gS,sm(0xffe070,.4,0,0x604010),.02,.02,.015,.36,.09,-.04);
    var cs2=0;anims.push(function(t){cs2=Math.max(0,cs2-.02);cr.position.set(Math.sin(t*.25)*.4,Math.sin(t*1.3)*.015,0);cr.rotation.y=Math.cos(t*.25)*.3;cr.rotation.z=cs2*Math.sin(t*16)*.12;});
    item('r24g_croc',42.8,.2,-2.9,.7,['גוש עץ בצורת תנין 🐊 צף לאט. הוא רק מעמיד פנים שהוא מסוכן.','הוא טבל קצת ונעלם, ואז צץ שוב. ברווזים מסתכלים בחשדנות.','בכיס שלו: פתק "אני לא אוכל סופגניות, אני אוכל בדיחות רעות".'],function(){cs2=1;blip(150,110,.25);});
    F('croc');}catch(e){}
  /* חממה: צמח טורף */
  try{var w4=gp(14.7,0,31.9,.5),fl=new T.Group();fl.position.y=.55;w4.add(fl);
    ad(w4,gC,sm(0xb85a30,.85),.14,.28,.14,0,.14,0);ad(w4,gC,sm(0x3a8a3a,.8),.025,.3,.025,0,.4,0);
    var jm=sm(0xcc3050,.6),jl=new T.Group(),ju=new T.Group();fl.add(jl);fl.add(ju);fl.position.y=.55;
    ad(jl,gS,jm,.12,.03,.09,.07,0,0);var u=ad(ju,gS,jm,.12,.03,.09,.07,0,0);ju.position.y=.01;
    for(var fi=0;fi<4;fi++)ad(ju,gB,sm(0xf4f0e0,.6),.008,.03,.008,.03+fi*.035,-.02,.05);
    ad(w4,gS,sm(0x3a8a3a,.8),.07,.02,.04,-.08,.2,0);
    var fa=0;anims.push(function(t){fa=Math.max(0,fa-.02);var o=Math.max(0,Math.sin(t*1.1))*.22+fa*.5;ju.rotation.z=o;});
    item('r24g_flytrap',14.7,.6,31.9,.5,['צמח טורף 🪴. הוא פותח פה וסוגר, פותח וסוגר. כנראה רעב.','טראח! הוא נטרק סגור על זבוב דמיוני.','שלט במדלעה: "לא להאכיל באצבעות. סופגניות בלבד".'],function(){fa=1;blip(260,120,.18);});
    F('flytrap');}catch(e){}
  /* אורווה: פנס חנוכה */
  try{var w5=gp(27.3,0,32.2,0);var fm=new T.MeshStandardMaterial({color:0xffb030,emissive:0xff8a10,emissiveIntensity:1,roughness:.5});
    ad(w5,gC,sm(0x4a3220,.9),.05,1.1,.05,0,.55,0);ad(w5,gB,sm(0x2a2a2a,.6,.5),.2,.04,.2,0,1.12,0);ad(w5,gB,sm(0x2a2a2a,.6,.5),.2,.04,.2,0,1.42,0);
    for(var li=0;li<4;li++)ad(w5,gB,sm(0x2a2a2a,.6,.5),.012,.3,.012,(li&1?.09:-.09),1.27,(li&2?.09:-.09));
    ad(w5,gS,fm,.05,.09,.05,0,1.24,0);ad(w5,gS,sm(0xfff0b0,.5,0,0x403010),.025,.04,.025,0,1.19,0);ad(w5,gC,sm(0x2a2a2a,.6,.5),.1,.05,.1,0,1.47,0);
    var lb=0;anims.push(function(t){lb=Math.max(0,lb-.02);fm.emissiveIntensity=.85+Math.sin(t*9)*.15+Math.sin(t*23)*.08+lb;});
    item('r24g_lantern',27.3,1.25,32.2,.55,['פנס חנוכה 🏮 על עמוד. הלהבה מרצדת ברוח, בלי שום אור שמסנוור.','הפנס הבהב חזק לרגע ואז חזר להתנדנד בנחת.','חרוט על הפנס: "אור קטן דוחה הרבה חושך".'],function(){lb=1.5;blip(880,1100,.15);});
    F('lantern');}catch(e){}
});
