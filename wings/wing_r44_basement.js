addWing('r44_basement',function(C){
  /* ריצה 40: מרתף. שני משחקים חדשים (50/50; CASTLE.r44force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r44_'+k]=room;C.feats.push('r44:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r44=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r44force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR44=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* יקב: "פסיפס היקב" - נונוגרם 5x5 */
  variant('b_cellar','mosaic',function(box,g){
    head(box,'🧩 פסיפס היקב','המספרים מראים כמה אריחים רצופים צבועים בכל שורה ועמודה. לחצו על משבצת כדי לצבוע אותה.');
    var N=5,sol,cell,bt=[],info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:30px repeat(5,minmax(0,44px));gap:3px;justify-content:center;margin:6px auto;max-width:100%;box-sizing:border-box',null,box);
    function runs(a){var r=[],c=0;for(var i=0;i<a.length;i++){if(a[i])c++;else if(c){r.push(c);c=0;}}if(c)r.push(c);return r.length?r:[0];}
    function rowOf(m,y){return m.slice(y*N,y*N+N);}function colOf(m,x){var a=[];for(var y=0;y<N;y++)a.push(m[y*N+x]);return a;}
    var rc=[],cc=[];
    function fresh(){sol=[];for(var i=0;i<N*N;i++)sol.push(Math.random()<.55?1:0);if(sol.every(function(v){return !v;}))sol[12]=1;
      cell=[];for(i=0;i<N*N;i++)cell.push(0);rc=[];cc=[];for(var k=0;k<N;k++){rc.push(runs(rowOf(sol,k)));cc.push(runs(colOf(sol,k)));}
      info.textContent='';ref();}
    function ref(){grid.textContent='';el('div','',null,grid);
      for(var x=0;x<N;x++)el('div','font-size:14px;color:#ffe9b0;text-align:center;white-space:pre-line;display:flex;align-items:flex-end;justify-content:center;line-height:1.1',cc[x].join('\n'),grid);
      bt=[];for(var y=0;y<N;y++){el('div','font-size:14px;color:#ffe9b0;display:flex;align-items:center;justify-content:center;direction:ltr',rc[y].join(' '),grid);
        for(x=0;x<N;x++){(function(i){var b=el('button',BTN+'width:100%;min-width:0;height:48px;font-size:20px;background:'+(cell[i]?'#c9962b':'rgba(255,255,255,.1)'),cell[i]?'■':'',grid);bt.push(b);
          b.onclick=function(){if(g.dead)return;C.sfx('pick');cell[i]=cell[i]?0:1;blip(300+i*15,0,.05);ref();chk();};})(y*N+x);}}}
    function chk(){for(var k=0;k<N;k++){if(runs(rowOf(cell,k)).join()!==rc[k].join()||runs(colOf(cell,k)).join()!==cc[k].join())return;}
      info.textContent='הפסיפס הושלם!';blip(600,900,.15);g.later(function(){g.win('הפסיפס הושלם.');},400);}
    fresh();
    g.solve=function(){for(var i=0;i<N*N;i++){if(cell[i]!==sol[i]){cell[i]=sol[i];}}ref();chk();};
  });
  /* מסדרון: "מנעול המספרים" - ניחוש מספר עם רמזי גבוה/נמוך */
  variant('basement_hall','numlock',function(box,g){
    head(box,'🔢 מנעול הקטקומבות','מספר נסתר בין 1 ל-64. יש לכם שש נסיונות. אחרי כל ניחוש תקבלו רמז: גבוה יותר או נמוך יותר.');
    var sec,val,tries,lo,hi;
    var info=el('div','text-align:center;font-size:15px;min-height:40px;color:#bfe3ff;margin:4px 0;line-height:1.4','',box);
    var disp=el('div','text-align:center;font-size:38px;font-weight:bold;color:#ffe9b0;margin:6px 0','',box);
    var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0',null,box);
    var gb=el('button',BTN+'width:150px;height:52px;font-size:18px;margin:6px auto;display:block','🔓 נחשו',box);
    function ref(){disp.textContent=val;gb.textContent='🔓 נחשו ('+tries+')';}
    function fresh(){sec=1+Math.floor(Math.random()*64);val=32;tries=6;info.textContent='';ref();}
    [['-10',-10],['-1',-1],['+1',1],['+10',10]].forEach(function(p){var b=el('button',BTN+'width:64px;height:52px;font-size:18px;direction:ltr',p[0],row);
      b.onclick=function(){if(g.dead)return;val=Math.max(1,Math.min(64,val+p[1]));blip(250+val*6,0,.04);ref();};});
    gb.onclick=function(){if(g.dead)return;C.sfx('pick');
      if(val===sec){info.textContent='המנעול נפתח!';blip(600,900,.15);g.later(function(){g.win('המנעול נפתח.');},400);return;}
      tries--;info.textContent=(val<sec?'⬆️ המספר גבוה יותר מ-':'⬇️ המספר נמוך יותר מ-')+val;C.sfx('bad');blip(200,160,.1);
      if(tries<=0){info.textContent='נגמרו הנסיונות. מספר חדש הוגרל.';g.later(fresh,1100);}ref();};
    fresh();
    g.solve=function(){fresh();var l=1,h=64;while(true){val=Math.floor((l+h)/2);if(val===sec){gb.click();return;}if(val<sec)l=val+1;else h=val-1;gb.click();}};
  });

  /* ===== חפצים ===== */
  /* יקב: אשכול ענבים תלוי מתנדנד */
  try{var q1=gp(-6.15,0,24.3,-PI/2),gr;
    ad(q1,gB,sm(0x5a3a1a,.8),.5,.04,.04,0,2.4,0);ad(q1,gB,sm(0x5a3a1a,.8),.04,.4,.04,.22,2.2,0);
    gr=new T.Group();gr.position.set(-.1,2.35,0);q1.add(gr);
    for(var i=0;i<7;i++){ad(gr,gS,sm(0x5a2a7a,.4,.1),.06,.06,.06,((i%3)-1)*.06,-.06-Math.floor(i/3)*.09,(i%2)*.03);}
    ad(gr,gS,sm(0x5a2a7a,.4,.1),.06,.06,.06,0,-.32,0);
    anims.push(function(t){if(!inRoom('b_cellar'))return;gr.rotation.z=Math.sin(t*1.4)*.12;});
    item('b44_grapes',-6.25,1.9,24.3,.7,['אשכול ענבים 🍇 תלוי מהקורה. מהם עושים יין, או לפחות מנסים.','הענבים מתנדנדים. עוד קצת והם יהפכו ליין חנוכה.','מישהו כבר טעם ענב אחד. קוראים לזה בקרת איכות.'],function(){blip(500,700,.08);});
    F('grapes','b_cellar');}catch(e){}
  /* כספת: יהלום מסתובב מעל כן */
  try{var q2=gp(3.7,0,36.6,0),dm;
    ad(q2,gC,sm(0x4a4a52,.5,.3),.18,.5,.18,0,.25,0);ad(q2,gC,sm(0x2a2a30,.5,.3),.22,.04,.22,0,.52,0);
    dm=ad(q2,gK,new T.MeshStandardMaterial({color:0x66e0ff,roughness:.1,metalness:.3,emissive:0x114455}),.1,.12,.1,0,.68,0);
    var dm2=ad(q2,gK,new T.MeshStandardMaterial({color:0x66e0ff,roughness:.1,metalness:.3,emissive:0x114455}),.1,.08,.1,0,.58,0);dm2.rotation.x=PI;dm.rotation.y=0;
    anims.push(function(t){if(!inRoom('b_vault'))return;q2.children[2].rotation.y=t*1.5;dm2.rotation.y=t*1.5;q2.children[2].position.y=.69+Math.sin(t*2)*.02;dm2.position.y=.59+Math.sin(t*2)*.02;});
    item('b44_diamond',3.7,.7,36.6,.7,['יהלום כחול 💎 מסתובב על כן. הוא אמיתי, או שהוא זכוכית מאוד בטוחה בעצמה.','היהלום נוצץ. לא כדאי לנסות לקחת אותו, הכספת זוכרת.','הוא מסתובב לאט, כדי שתראו אותו מכל הכיוונים.'],function(){blip(1000,1400,.08);});
    F('diamond','b_vault');}catch(e){}
  /* דוודים: צינור מאדה עם ענני קיטור עולים */
  try{var q3=gp(4.3,0,22.5,0),pf=[];
    ad(q3,gC,sm(0x7a5a3a,.5,.6),.07,.6,.07,0,.3,0);ad(q3,gC,sm(0x6a4a2a,.5,.6),.1,.04,.1,0,.62,0);
    var sMat=new T.MeshBasicMaterial({color:0xeeeeee,transparent:true,opacity:.5});
    for(var j=0;j<3;j++)pf.push(ad(q3,gS,sMat,.08,.08,.08,0,.7,0));
    anims.push(function(t){if(!inRoom('b_boiler'))return;for(var j=0;j<3;j++){var p=((t*.5)+j/3)%1;pf[j].position.set(Math.sin(p*5+j)*.05,.7+p*.9,0);var s=.05+p*.12;pf[j].scale.set(s,s,s);}});
    item('b44_steam',4.3,.7,22.5,.7,['צינור קיטור ♨️ שמפריח עננים קטנים. אל תניחו עליו יד.','פששש! הוא נושף כמו דרקון קטן וביישן.','הקיטור עולה ונעלם. כמו הסבלנות של הדוודן.'],function(){blip(250,180,.2);});
    F('steam','b_boiler');}catch(e){}
  /* כביסה: קרש כביסה נשען על דלי עם קצף שמתנפח */
  try{var q4=gp(-6.5,0,36.5,-PI/2),fm=[],fmat=new T.MeshBasicMaterial({color:0xf4fbff,transparent:true,opacity:.8});
    ad(q4,gB,sm(0x8a6a3a,.8),.4,.04,.04,0,.8,-.3).rotation.x=0;
    var bd=ad(q4,gB,sm(0x9a7a4a,.8),.4,.7,.03,0,.4,0);bd.rotation.x=-.3;
    for(var j=0;j<6;j++){var rb=ad(q4,gB,sm(0x6a6a70,.4,.6),.34,.012,.02,0,.12+j*.095,.06-j*.03);rb.rotation.x=-.3;}
    ad(q4,gC,sm(0x3a6aa0,.6),.2,.12,.2,0,.06,.45);
    for(var k=0;k<3;k++)fm.push(ad(q4,gS,fmat,.08,.08,.08,(k-1)*.07,.14,.45));
    anims.push(function(t){if(!inRoom('b_laundry'))return;for(var k=0;k<3;k++){var s=.08+.03*(1+Math.sin(t*2+k*2));fm[k].scale.set(s,s,s);fm[k].position.y=.14+.02*Math.sin(t*2+k*2);}});
    item('b44_washboard',-6.5,.6,36.5,.8,['קרש כביסה 🧼 עם גלים מתכתיים ודלי קצף. כך כיבסו פעם, בלי כפתורים.','מישהו קרצף כאן חולצה בשקדנות. הקצף עדיין מתנפח.','קרש כביסה: גם כלי נגינה בתזמורות פולק, אבל לא בלילה.'],function(){blip(500,350,.08);});
    F('washboard','b_laundry');}catch(e){}
  }catch(e){console.error('r44_basement',e);}
});
