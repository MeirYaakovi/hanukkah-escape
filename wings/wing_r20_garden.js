addWing('r20_garden', function(C){
  /* ריצה 9: גן. שני משחקי חדר (אבני המזרקה, הפרפרים והדבורים) ושישה חפצים. בלי אורות ובלי צללים. */
  var T=C.THREE,PI=Math.PI,inG=false,hits=[],anims=[];
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r20:garden:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var grp=new T.Group();grp.visible=false;C.scene.add(grp);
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
  /* חצר: אבני המזרקה (ניים, 13 אבנים, לוקחים 1-3, מי שלוקח את האחרונה מנצח) */
  def('g_court','nim',function(box,g){
    head(box,'⛲ אבני המזרקה','על שפת המזרקה 13 אבנים. כל תור לוקחים 1, 2 או 3 אבנים, ואתם מתחילים. מי שלוקח את האבן האחרונה מנצח. שימו לב: הגנן חכם.');
    var n=13,info=el('div','text-align:center;font-size:26px;letter-spacing:2px;margin:8px 0;min-height:34px;word-break:break-all',null,box),msg=el('div','text-align:center;font-size:14px;min-height:20px',null,box),row=el('div','display:flex;gap:10px;justify-content:center;margin-top:8px',null,box);
    function draw(){info.textContent='🪨'.repeat(n)||'—';msg.textContent='נשארו '+n+' אבנים';}
    function take(k){if(g.dead||k>n)return;n-=k;C.sfx('pick');draw();
      if(n===0){g.win('לקחתם את האבן האחרונה. המזרקה שלכם.');return;}
      var m=n%4||1;n-=m;C.sfx('bad');
      if(n===0){draw();msg.textContent='הגנן לקח את האחרונה. נסו שוב.';n=13;setTimeout(function(){if(!g.dead)draw();},900);return;}
      draw();msg.textContent='הגנן לקח '+m+'. נשארו '+n;}
    [1,2,3].forEach(function(k){var b=el('button',BTN+'width:80px;font-size:18px',k+' 🪨',row);b.onclick=function(){take(k);};});
    draw();
    g.solve=function(){var c=0;while(!g.won&&c++<20)take(n%4||1);};
  });
  /* גן ורדים: הפרפרים והדבורים (חילוף מקומות עם דילוג, 3+3 על 7 עלים) */
  def('g_rose','swap',function(box,g){
    head(box,'🦋 הפרפרים והדבורים','הדבורים 🐝 מימין, הפרפרים 🦋 משמאל. כל אחד זז צעד קדימה אל משבצת ריקה או מדלג מעל אחד אחר. החליפו את הצדדים: בסוף הדבורים משמאל והפרפרים מימין. אי אפשר לחזור אחורה.');
    var S=['Y','Y','Y','_','B','B','B'];/* פרפרים משמאל נעים ימינה, דבורים מימין נעים שמאלה */
    var moves=0;
    var row=el('div','display:flex;gap:4px;justify-content:center;direction:ltr;margin:10px 0',null,box),cs=[],info=el('div','text-align:center;font-size:14px;margin-top:6px',null,box);
    function legal(i){var d=S[i]==='Y'?1:S[i]==='B'?-1:0;if(!d)return 0;var j=i+d;if(j>=0&&j<7&&S[j]==='_')return d;j=i+2*d;if(j>=0&&j<7&&S[j]==='_'&&S[i+d]!=='_')return 2*d;return 0;}
    function draw(){S.forEach(function(v,i){cs[i].textContent=v==='Y'?'🦋':v==='B'?'🐝':'🌿';});info.textContent='מהלכים: '+moves;}
    function tap(i){if(g.dead)return;var d=legal(i);if(!d){C.sfx('bad');return;}S[i+d]=S[i];S[i]='_';moves++;C.sfx('pick');draw();
      if(S.join('')==='BBB_YYY')g.win('הצדדים הוחלפו ב-'+moves+' מהלכים. הגן שמח.');}
    for(var i=0;i<7;i++)(function(i){var b=el('button',BTN+'width:44px;min-width:44px;min-height:56px;font-size:24px',null,row);b.onclick=function(){tap(i);};cs.push(b);})(i);
    draw();
    g.solve=function(){      var q=[[S.join(''),[]]],vis={};vis[S.join('')]=1;
      while(q.length){var s=q.shift(),st=s[0].split('');if(s[0]==='BBB_YYY'){s[1].forEach(tap);return;}
        for(var k=0;k<7;k++){var d=st[k]==='Y'?1:st[k]==='B'?-1:0;if(!d)continue;var t=0;
          if(st[k+d]==='_')t=d;else if(st[k+2*d]==='_'&&st[k+d]!=='_'&&k+2*d>=0&&k+2*d<7)t=2*d;
          if(!t||k+t<0||k+t>6)continue;var n2=st.slice();n2[k+t]=n2[k];n2[k]='_';var key=n2.join('');if(vis[key])continue;vis[key]=1;q.push([key,s[1].concat([k])]);}}};
  });

  /* ===== חפצים ===== */
  /* חצר: שעון שמש */
  try{var s1=gp(20.3,0,11.6,0),gn=ad(s1,gB,sm(0x3a3a3a,.5,.5),.012,.12,.2,0,.84,0);gn.rotation.x=-.6;
    ad(s1,gC,sm(0xb8b2a4,.9),.17,.7,.17,0,.35,0);ad(s1,gC,sm(0xc8c2b4,.9),.3,.06,.3,0,.73,0);
    var sdg=0;anims.push(function(t){sdg=Math.max(0,sdg-.015);s1.rotation.y=Math.sin(t*(sdg>0?8:0))*.15*sdg;});
    item('r20g_sundial',20.3,.8,11.6,.6,['שעון שמש ☀️. הצל מראה שעה שלא מופיעה בלוח של הטירה.','חרוט על השעון: "אני סופר רק שעות של אור".','הצל ליד מספר 8. במקרה או לא, זה בדיוק מספר הנרות.'],function(){sdg=1;blip(700,900,.12);});
    F('sundial');}catch(e){}
  /* ירק: חילזון על אבן */
  try{var s2=gp(29.4,0,-3.7,0),sn=new T.Group();s2.add(sn);var sh=sm(0xb08040,.7);
    ad(sn,gS,sm(0xc8b88a,.8),.12,.04,.05,0,.04,0);ad(sn,gS,sh,.05,.05,.04,-.03,.09,0);ad(sn,gB,sm(0xc8b88a,.8),.01,.05,.01,.07,.1,.015);ad(sn,gB,sm(0xc8b88a,.8),.01,.05,.01,.07,.1,-.015);
    ad(s2,gS,sm(0x8a8678,.95),.3,.12,.22,0,.05,0);
    var sp=1;anims.push(function(t){sp=Math.max(1,sp-.01);sn.position.set(Math.sin(t*.1*sp)*.18,.1,Math.cos(t*.07)*.05);sn.rotation.y=Math.cos(t*.1*sp)>0?0:PI;});
    item('r20g_snail',29.4,.15,-3.7,.5,['חילזון 🐌. הוא בדרך לשער הגינה כבר שלושה ימים.','החילזון נבהל ומזדרז, עכשיו הוא רץ כמעט שנייה שלמה.','על הקונכייה כתוב בעיפרון: "לא הפסדתי, פשוט לא הגעתי עדיין".'],function(){sp=6;blip(300,260,.15);});
    F('snail');}catch(e){}
  /* אגם: ברבור שוחה בעיגול */
  try{var s3=gp(40.8,0.04,-4.4,0),sw=new T.Group();s3.add(sw);var wh=sm(0xf6f6f0,.5);
    ad(sw,gS,wh,.2,.1,.12,0,.08,0);ad(sw,gC,wh,.03,.2,.03,.16,.2,0);ad(sw,gS,wh,.05,.04,.04,.18,.3,0);ad(sw,gB,sm(0xf09030,.6),.05,.015,.02,.25,.3,0);ad(sw,gS,wh,.1,.07,.07,-.12,.14,0);
    var sk=0;anims.push(function(t){var a=t*.3*(1+sk*3);sk=Math.max(0,sk-.015);sw.position.set(Math.cos(a)*.7,0,Math.sin(a)*.6);sw.rotation.y=-a-PI/2;});
    item('r20g_swan',40.8,.3,-4.4,.9,['ברבור לבן 🦢. הוא שוט בעיגול ומתעלם מכולם בתנועה מלכותית.','הברבור מצפצף בבוז ומתרחק. הברווזים צוחקים.','על הצוואר שלו קשורה סרט כחול: "מנצח תחרות השחייה השנתית".'],function(){sk=1;blip(520,420,.15);});
    F('swan');}catch(e){}
  /* פרדס: ינשוף על עמוד */
  try{var s4=gp(43.3,0,3.4,PI/2),ow=new T.Group();ow.position.y=1.1;s4.add(ow);var br=sm(0x8a6a44,.9);
    ad(s4,gC,sm(0x6a4a2a,.9),.07,1.05,.07,0,.52,0);ad(ow,gS,br,.1,.15,.09,0,.12,0);var hd=new T.Group();hd.position.y=.3;ow.add(hd);
    ad(hd,gS,br,.09,.08,.08,0,0,0);ad(hd,gS,sm(0xffe070,.4,0,0x806010),.025,.025,.01,-.04,.02,.075);ad(hd,gS,sm(0xffe070,.4,0,0x806010),.025,.025,.01,.04,.02,.075);ad(hd,gB,sm(0x303030),.012,.03,.012,0,-.01,.08);
    var tw=0;anims.push(function(t){hd.rotation.y=Math.sin(t*.5)*.5+tw*Math.sin(t*10)*.6;tw=Math.max(0,tw-.02);});
    item('r20g_owl',43.3,1.3,3.4,.55,['ינשוף 🦉 על עמוד. הוא מסובב את הראש ובוחן אתכם.','הוא מסתכל עליכם בעיניים צהובות. "הוּ".','הינשוף מכיר את כל התשובות, אבל חוק הינשופים אוסר לגלות.'],function(){tw=1;blip(330,280,.2);});
    F('owlpost');}catch(e){}
  /* חממה: דלי באר עולה ויורד */
  try{var s5=gp(21.4,0,28.9,0),bu=new T.Group();s5.add(bu);var wd=sm(0x7a5230,.85);
    ad(s5,gB,wd,.08,1.4,.08,-.35,.7,0);ad(s5,gB,wd,.08,1.4,.08,.35,.7,0);ad(s5,gB,wd,.8,.08,.08,0,1.4,0);
    ad(bu,gC,sm(0x6a6a70,.5,.6),.1,.14,.1,0,0,0);var rp=ad(s5,gB,sm(0xc8b890,.9),.01,1,.01,0,.9,0);
    var kk=0;anims.push(function(t){kk=Math.max(0,kk-.012);var y=.8+Math.sin(t*(.5+kk*3))*.25;bu.position.y=y;rp.scale.y=1.4-y;rp.position.y=(1.4+y)/2;});
    item('r20g_bucket',21.4,.8,28.9,.7,['דלי עץ על חבל 🪣. הוא עולה ויורד לבד, כנראה קסם הבאר.','מישהו משך בחבל. הדלי קופץ ומרשרש בשמחה.','מהבאר נשמע הד: "שלום... שלום... שלוםםם".'],function(){kk=1;blip(250,350,.15);});
    F('bucket');}catch(e){}
  /* אורווה: פעמון ארוחה על עמוד */
  try{var s6=gp(29.9,0,26.0,0),bl=new T.Group();bl.position.y=1.5;s6.add(bl);
    ad(s6,gC,sm(0x6a4a2a,.9),.06,1.6,.06,0,.8,0);ad(s6,gB,sm(0x6a4a2a,.9),.45,.05,.05,.2,1.55,0);
    ad(bl,gC,sm(0xd8b040,.3,.8),.08,.12,.08,.4,-.1,0);ad(bl,gS,sm(0xd8b040,.3,.8),.08,.06,.08,.4,-.17,0);
    var rg=0;anims.push(function(t){rg=Math.max(0,rg-.015);bl.rotation.z=Math.sin(t*22)*rg*.5;});
    item('r20g_bell',29.9,1.4,26.0,.6,['פעמון ארוחה 🔔. כל החיות באורווה מרימות ראש.','דינג־דונג! הסוס צוהל, האווזים רצים, התרנגולת מתעלמת.','ליד הפעמון פתק: "ארוחת ערב בשש. ללא סופגניות בשביל הסוס".'],function(){rg=1;blip(1300,1600,.25);});
    F('mealbell');}catch(e){}
});
