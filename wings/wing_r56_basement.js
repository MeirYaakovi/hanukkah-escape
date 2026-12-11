addWing('r56_basement',function(C){
  /* ריצה 56: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r56force=true כופה) וארבעה חפצים: גלגלי שיניים, עש ליד פנס, חלון גשם ומגדלור צעצוע. */
  try{
  var FBX=6.1,FBZ=24.2;
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r56_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r56_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r56:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gTo=new T.TorusGeometry(1,.05,5,16);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r56=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r56force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r56games=C.r56games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* המעבר הסודי: "ציור הקיר" - נונוגרם 5x5 לפי רמזי שורות ועמודות */
  try{variant('b_secret','wallnono',function(box,g){
    var SOL=['10101','10101','11111','00100','01110'],N=5,r,c,cell=[];
    function runs(a){var o=[],n=0;a.forEach(function(v){if(v){n++;}else if(n){o.push(n);n=0;}});if(n)o.push(n);return o.length?o:[0];}
    var RC=[],CC=[];
    for(r=0;r<N;r++)RC.push(runs(SOL[r].split('').map(Number)));
    for(c=0;c<N;c++)CC.push(runs(SOL.map(function(x){return +x[c];})));
    head(box,'🎨 ציור הקיר','צבעו משבצות כך שבכל שורה ובכל עמודה יופיעו קבוצות רצופות באורכים שבמספרים, לפי הסדר. הציור הנסתר הוא חנוכייה.');
    var st=[];for(r=0;r<N;r++)st.push([0,0,0,0,0]);
    var tb=el('div','display:grid;grid-template-columns:54px repeat(5,44px);gap:3px;justify-content:center;direction:ltr;margin:6px auto',null,box);
    el('div','',null,tb);
    for(c=0;c<N;c++)el('div','font-size:14px;color:#ffd9a0;text-align:center;line-height:1.1;display:flex;flex-direction:column;justify-content:flex-end',CC[c].join('\n'),tb).style.whiteSpace='pre';
    var msg=el('div','text-align:center;font-size:15px;color:#ffd9a0;min-height:22px;margin:4px',null,box);
    function ok(){for(var i=0;i<N;i++){if(runs(st[i]).join()!==RC[i].join())return false;var col=st.map(function(q){return q[i];});if(runs(col).join()!==CC[i].join())return false;}return true;}
    function paint(){cell.forEach(function(b){b.style.background=st[b._r][b._c]?'#c9962a':'rgba(255,255,255,.1)';});}
    function chk(){paint();if(ok()){msg.textContent='הציור הושלם!';C.sfx('ok');g.later(function(){g.win('החנוכייה הופיעה על הקיר.');},500);}}
    for(r=0;r<N;r++){el('div','font-size:14px;color:#ffd9a0;display:flex;align-items:center;justify-content:flex-end;padding-right:4px',RC[r].join(' '),tb);
      for(c=0;c<N;c++){(function(r,c){var b=el('button',BTN+'min-width:0;min-height:44px;',null,tb);b._r=r;b._c=c;b.onclick=function(){if(g.dead)return;st[r][c]=1-st[r][c];C.sfx('pick');chk();};cell.push(b);})(r,c);}}
    g.solve=function(){for(var i=0;i<N;i++)for(var j=0;j<N;j++)st[i][j]=+SOL[i][j];chk();};
  });}catch(e){ERR('wallnono',e);}

  /* מחסן חנוכה: "ארזו את התיק" - תרמיל עם משקל מרבי וערך מינימלי */
  try{variant('b_storage','packbag',function(box,g){
    var IT=[{n:'חבית שמן',e:'🫒',w:6,v:11},{n:'סביבונים',e:'🪀',w:5,v:9},{n:'נרות',e:'🕯️',w:4,v:7},{n:'סופגניות',e:'🍩',w:3,v:5},{n:'גלילי חוט',e:'🧶',w:2,v:3}],CAP=10,k,sel={};
    var best=0;for(k=0;k<32;k++){var w=0,v=0;IT.forEach(function(x,i){if(k>>i&1){w+=x.w;v+=x.v;}});if(w<=CAP&&v>best)best=v;}
    head(box,'🎒 ארזו את התיק','התיק מחזיק עד '+CAP+' ק"ג. לכל פריט משקל וערך. אספו ערך של לפחות '+best+' בלי לעבור את המשקל.');
    var info=el('div','text-align:center;font-size:17px;color:#ffd9a0;margin:6px;min-height:24px',null,box);
    var w0=el('div','display:flex;flex-direction:column;gap:6px;align-items:center',null,box);
    var bs=[];
    function upd(){var w=0,v=0;IT.forEach(function(x,i){if(sel[i]){w+=x.w;v+=x.v;}bs[i].style.background=sel[i]?'#6a5320':'rgba(255,255,255,.1)';bs[i].style.borderColor=sel[i]?'#ffd070':'rgba(255,255,255,.25)';});
      info.textContent='משקל '+w+'/'+CAP+' · ערך '+v+'/'+best;info.style.color=w>CAP?'#ff8a8a':'#ffd9a0';
      if(w<=CAP&&v>=best&&!g.won){C.sfx('ok');g.later(function(){g.win('התיק ארוז ומוכן לדרך.');},450);}}
    IT.forEach(function(x,i){var b=el('button',BTN+'width:260px;font-size:17px',x.e+' '+x.n+' · משקל '+x.w+' · ערך '+x.v,w0);bs.push(b);b.onclick=function(){if(g.dead)return;sel[i]=!sel[i];C.sfx('pick');upd();};});
    upd();
    g.solve=function(){var bk=0;for(k=0;k<32;k++){var w=0,v=0;IT.forEach(function(x,i){if(k>>i&1){w+=x.w;v+=x.v;}});if(w<=CAP&&v>=best){bk=k;break;}}sel={};IT.forEach(function(x,i){if(bk>>i&1)sel[i]=true;});upd();};
  });}catch(e){ERR('packbag',e);}

  /* ===== חפצים ===== */
  /* המעבר הסודי: שלושה גלגלי שיניים משולבים על הקיר */
  try{var a1=gp(7.2,0,36.7,PI),gr=[],gd=[[0,1.7,.22,1],[.36,1.45,.15,-1.47],[-.3,1.32,.13,-1.7]],q1,q2,gm=sm(0xb8923a,.4,.7);
    ad(a1,gB,sm(0x3a2a1a,.85),1.1,.9,.04,0,1.55,-.02);
    gd.forEach(function(d){var g1=new T.Group();g1.position.set(d[0],d[1],.02);a1.add(g1);ad(g1,gC,gm,d[2],.03,d[2],0,0,0).rotation.x=PI/2;
      for(q1=0;q1<6;q1++){var t1=ad(g1,gB,gm,.04,.04,.03,Math.cos(q1*PI/3)*d[2],Math.sin(q1*PI/3)*d[2],0);t1.rotation.z=q1*PI/3;}
      ad(g1,gB,sm(0x4a3a20,.6),d[2]*1.7,.02,.04,0,0,.02);d[4]=g1;gr.push(g1);});
    ad(a1,gB,sm(0x3a2a1a,.85),.06,1.1,.06,-.5,.55,-.05);ad(a1,gB,sm(0x3a2a1a,.85),.06,1.1,.06,.5,.55,-.05);ad(a1,gB,sm(0x3a2a1a,.85),1.2,.04,.3,0,.02,-.05);a1.userData.r56=1;a1.scale.setScalar(.85);
    anims.push(function(t){if(!inRoom('b_secret'))return;gr[0].rotation.z=t*.9;gr[1].rotation.z=-t*.9*1.47+.4;gr[2].rotation.z=t*.9*1.7+.8;});
    item('b56_gears',7.2,1.3,36.6,.6,['גלגלי שיניים מפליז ⚙️. אחד מסובב את השני, והשני את השלישי.','המנגנון הזה לא עושה שום דבר חוץ מלהסתובב. לפעמים זה מספיק.','מישהו שכח לספר לגלגלים שהם בחופש חנוכה.']);
    F('obj_gears','b_secret');}catch(e){ERR('gears',e);}
  /* היקב: עש מסתובב סביב פנס על ארגז */
  try{var a2=gp(-11.2,0,23.4,0),mo=[],m2;
    ad(a2,gB,sm(0x5a3a1a,.85),.5,.4,.5,0,.2,0);ad(a2,gB,sm(0x2a2a30,.6),.3,.03,.3,0,.42,0);
    ad(a2,gC,new T.MeshStandardMaterial({color:0xffe0a0,roughness:.3,emissive:0xffa030,emissiveIntensity:.7,transparent:true,opacity:.8}),.09,.14,.09,0,.52,0);
    ad(a2,gC,sm(0x2a2a30,.6),.1,.015,.1,0,.67,0);ad(a2,gTo,sm(0x2a2a30,.6),.05,.05,.05,0,.7,0);
    for(m2=0;m2<2;m2++){var mg=new T.Group();a2.add(mg);ad(mg,gB,sm(0xd8c8a8,.9),.05,.008,.03,-.025,0,0);ad(mg,gB,sm(0xd8c8a8,.9),.05,.008,.03,.025,0,0);mo.push(mg);}
    a2.userData.r56=1;
    anims.push(function(t){if(!inRoom('b_cellar'))return;for(var k=0;k<2;k++){var a=t*(2.2+k*.7)+k*3,r=.2+.05*Math.sin(t*3+k);mo[k].position.set(Math.cos(a)*r,.55+Math.sin(t*1.7+k)*.12,Math.sin(a)*r);mo[k].rotation.y=-a;mo[k].rotation.z=Math.sin(t*30+k)*.5;}});
    item('b56_moth',-11.2,.6,23.4,.6,['פנס שמן על ארגז, ועש שמסתובב סביבו 🦋. הוא בטוח שזה הירח.','העש מנסה להגיע לאור כבר שעה. אפילו חנוכה לא מרגיעה אותו.','תנו לו נר שמש, והוא יעזוב. אבל אין נר.']);
    F('obj_moth','b_cellar');}catch(e){ERR('moth',e);}
  /* הכביסה: חלון מרתף צר עם גשם יורד */
  try{var a3=gp(-5.85,0,37.88,PI),dr=[],d3;
    ad(a3,gB,sm(0x3a2a1a,.85),.9,.6,.06,0,2.0,0);
    ad(a3,gB,new T.MeshStandardMaterial({color:0x1a2a4a,roughness:.3,emissive:0x0a1830,emissiveIntensity:.8}),.78,.48,.02,0,2.0,.04);
    ad(a3,gB,sm(0x3a2a1a,.85),.03,.48,.03,0,2.0,.06);ad(a3,gB,sm(0x3a2a1a,.85),.78,.03,.03,0,2.0,.06);
    ad(a3,gB,sm(0x6a6a72,.7),.9,.03,.12,0,1.68,.05);
    var rm=new T.MeshBasicMaterial({color:0x9fc4e8,transparent:true,opacity:.7});
    for(d3=0;d3<6;d3++)dr.push(ad(a3,gB,rm,.006,.07,.004,-.32+d3*.128,2,.065));
    a3.userData.r56=1;
    anims.push(function(t){if(!inRoom('b_laundry'))return;for(var k=0;k<6;k++){var u=(t*.9+k*.37)%1;dr[k].position.y=2.2-u*.4;dr[k].visible=u>.05&&u<.95;}});
    item('b56_rainwin',-5.85,2.0,37.6,.7,['חלון מרתף צר, ומאחוריו גשם יורד 🌧️. נעים להיות בפנים.','הטיפות רצות על הזכוכית. הכביסה בכל זאת לא תתייבש.','בחוץ גשם של חורף, בפנים ריח של סבון. החג כבר כאן.']);
    F('obj_rainwin','b_laundry');}catch(e){ERR('rainwin',e);}
  /* הכספת: מגדלור צעצוע עם קרן מסתובבת */
  try{var a4=gp(4.05,0,35.6,0),bm;
    ad(a4,gB,sm(0x4a3a2a,.85),.4,.2,.4,0,.1,0);
    var lc=ad(a4,gC,sm(0xf0f0f0,.7),.07,.2,.1,0,.4,0);lc.scale.set(.1,.4,.1);lc.position.y=.4;
    ad(a4,gC,sm(0xc03030,.7),.103,.06,.103,0,.35,0);ad(a4,gC,sm(0xc03030,.7),.088,.06,.088,0,.52,0);
    ad(a4,gC,new T.MeshStandardMaterial({color:0xfff0a0,emissive:0xffd040,emissiveIntensity:.9}),.06,.06,.06,0,.66,0);
    ad(a4,gC,sm(0x2a2a30,.6),.09,.015,.09,0,.72,0);
    bm=new T.Mesh(gB,new T.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.35,depthWrite:false,side:T.DoubleSide}));bm.scale.set(.04,.015,.7);bm.position.set(0,.66,0);
    var bg=new T.Group();bg.position.set(0,.66,0);bg.add(bm);bm.position.set(0,0,-.35);a4.add(bg);
    a4.userData.r56=1;
    anims.push(function(t){if(!inRoom('b_vault'))return;bg.rotation.y=t*1.6;});
    item('b56_lighthouse',4.05,.45,35.6,.6,['מגדלור צעצוע עם קרן מסתובבת 🗼. הוא מאיר את הדרך לספינות במרתף.','אין כאן ים, אבל המגדלור לא מוותר. מקצוען.','הקרן עוברת ומאירה את הכספת. הזהב מקרצף בעיניים.']);
    F('obj_lighthouse','b_vault');}catch(e){ERR('lighthouse',e);}
  }catch(e){console.error('r56_basement',e);}
});
