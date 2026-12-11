addWing('r61_floor2',function(C){
  /* ריצה 61: קומה שנייה. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r61force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,Y0=3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r61_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r61_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r61:floor2:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r61=1;g.userData.g14=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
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
      if(old&&!old.isR14&&!C.r61force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r61games=C.r61games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[],lastT=0;C.winAnim.push(function(t){var dt=Math.min(.1,Math.max(0,t-lastT));lastT=t;for(var i=0;i<anims.length;i++)anims[i](t,dt);});

  /* ===== משחקים ===== */
  /* האמבטיה: "פקקי הסבון" - ניים נגד המחשב, מי שלוקח את האחרון מנצח */
  try{variant('f2_bath','soapnim',function(box,g){
    head(box,'🧼 פקקי הסבון','בכל תור לוחצים על פקק, וכל הפקקים מאותו פקק ועד סוף השורה נאספים. מי שאוסף את האחרון מנצח. אתם מתחילים, והמחשב משחק חכם.');
    var starts=[[3,4,5],[1,4,5],[2,3,4],[1,2,4],[3,5,6],[2,4,7]].filter(function(s){return (s[0]^s[1]^s[2])!==0;});
    var piles,info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box),area=el('div','display:flex;flex-direction:column;gap:6px;align-items:center;direction:ltr;margin:6px 0;max-width:100%;box-sizing:border-box',null,box),busy=false;
    function reset(){piles=starts[Math.floor(Math.random()*starts.length)].slice();busy=false;paint();info.textContent='התור שלכם';}
    function best(){var x=piles[0]^piles[1]^piles[2],k;if(x){for(k=0;k<3;k++){var t=piles[k]^x;if(t<piles[k])return [k,t];}}
      var m=0;for(k=1;k<3;k++)if(piles[k]>piles[m])m=k;return [m,piles[m]-1];}
    function total(){return piles[0]+piles[1]+piles[2];}
    function paint(){area.textContent='';for(var k=0;k<3;k++){var row=el('div','display:flex;flex-wrap:wrap;justify-content:center;max-width:100%;gap:4px;min-height:48px',null,area);
      for(var j=0;j<piles[k];j++)(function(k,j){var b=el('button',BTN+'width:48px;height:48px;border-radius:50%;font-size:24px;background:rgba(120,200,240,.3)','🧼',row);
        b.onclick=function(){take(k,j);};})(k,j);}}
    function take(k,j){if(g.dead||busy||g.won)return;piles[k]=j;C.sfx('pick');blip(300+j*40,0,.06);paint();
      if(total()===0){info.textContent='אספתם את האחרון!';C.sfx('ok');g.later(function(){g.win('הפקק האחרון אצלכם. הארגז נפתח.');},400);return;}
      busy=true;info.textContent='המחשב חושב...';
      g.later(function(){var m=best();piles[m[0]]=m[1];paint();blip(220,0,.08);busy=false;
        if(total()===0){info.textContent='המחשב לקח את האחרון. מתחילים מחדש.';busy=true;g.later(reset,1100);}else info.textContent='התור שלכם';},600);}
    reset();
    g.solve=function(){var n=0;while(total()>0&&n<30){var m=best();piles[m[0]]=m[1];n++;if(total()>0){var o=0;for(var k=0;k<3;k++)if(piles[k]>0){o=k;break;}piles[o]=0;}}piles=[0,0,0];paint();g.win('הפקק האחרון אצלכם. הארגז נפתח.');};
  });}catch(e){ERR('soapnim',e);}
  /* הסדנה: "צביעת הבד" - הצפת צבע מהפינה עד שכל הבד באותו צבע, בכמות מוגבלת של מהלכים */
  try{variant('f2_work','dyeflood',function(box,g){
    head(box,'🎨 צביעת הבד','הצבע מתחיל בפינה השמאלית העליונה. לחצו על צבע, והוא יקיף את כל האזור הצמוד אליו. צבעו את כל הבד בצבע אחד בלי לחרוג ממספר המהלכים.');
    var N=5,cols=['#d8433a','#2a6ab8','#f2c41d','#2f8a4a'],bd,orig,used=0,limit=0,plan=[],i,j,k;
    function cp(a){return a.slice();}
    function fl(b,c){var t=b[0];if(t===c)return;var st=[0],seen={0:1};while(st.length){var p=st.pop();b[p]=c;var r=(p/N)|0,q=p%N,nb=[];if(r>0)nb.push(p-N);if(r<N-1)nb.push(p+N);if(q>0)nb.push(p-1);if(q<N-1)nb.push(p+1);
      nb.forEach(function(n){if(!seen[n]&&b[n]===t){seen[n]=1;st.push(n);}});}}
    function reg(b){var t=b[0],st=[0],seen={0:1},n=0;while(st.length){var p=st.pop();n++;var r=(p/N)|0,q=p%N,nb=[];if(r>0)nb.push(p-N);if(r<N-1)nb.push(p+N);if(q>0)nb.push(p-1);if(q<N-1)nb.push(p+1);
      nb.forEach(function(x){if(!seen[x]&&b[x]===t){seen[x]=1;st.push(x);}});}return n;}
    function done(b){for(var x=1;x<N*N;x++)if(b[x]!==b[0])return false;return true;}
    function greedy(b0){var b=cp(b0),mv=[],n=0;while(!done(b)&&n<40){var bc=-1,bs=-1;for(var c=0;c<4;c++){if(c===b[0])continue;var t=cp(b);fl(t,c);var s=reg(t);if(s>bs){bs=s;bc=c;}}fl(b,bc);mv.push(bc);n++;}return mv;}
    var tries=0;do{bd=[];for(i=0;i<N*N;i++)bd.push(Math.floor(Math.random()*4));plan=greedy(bd);tries++;}while((plan.length<5||plan.length>8)&&tries<60);
    orig=cp(bd);limit=plan.length+2;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#ffd9a0;margin:2px 0',null,box);
    var area=el('div','display:grid;grid-template-columns:repeat('+N+',48px);gap:3px;justify-content:center;margin:6px auto;direction:ltr',null,box),cells=[];
    for(i=0;i<N*N;i++)cells.push(el('div','width:48px;height:48px;border-radius:8px;box-sizing:border-box;border:2px solid rgba(255,255,255,.25)',null,area));
    var pal=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    cols.forEach(function(c,ci){var b=el('button',BTN+'width:56px;height:56px;background:'+c,null,pal);b.onclick=function(){mv(ci);};});
    function draw(){for(var x=0;x<N*N;x++)cells[x].style.background=cols[bd[x]];info.textContent='מהלכים: '+used+' מתוך '+limit;}
    function mv(c){if(g.dead||g.won||g.busy||c===bd[0])return;fl(bd,c);used++;C.sfx('pick');blip(300+c*80,0,.06);draw();
      if(done(bd)){info.textContent='כל הבד צבוע!';C.sfx('ok');g.busy=true;g.later(function(){g.win('הבד צבוע בצבע אחד. הארגז נפתח.');},400);}
      else if(used>=limit){info.textContent='נגמרו המהלכים. הבד חוזר למצב ההתחלה.';g.busy=true;g.later(function(){bd=cp(orig);used=0;g.busy=false;draw();},1100);}}
    draw();
    g.solve=function(){plan.forEach(function(c){fl(bd,c);});draw();g.win('הבד צבוע בצבע אחד. הארגז נפתח.');};
  });}catch(e){ERR('dyeflood',e);}

  /* ===== חפצים ===== */
  /* גלריית האבות: מטוטלת פליז תלויה */
  try{var o1=gp(-2.4,0,-27,0),pen=new T.Group(),pw=0,pa=0;
    ad(o1,gC,sm(0x3a3a3a,.5,.6),.05,.03,.05,0,3.32,0);
    o1.add(pen);pen.position.set(0,3.3,0);
    ad(pen,gC,sm(0xcccccc,.4,.6),.004,1.1,.004,0,-.55,0);ad(pen,gS,sm(0xc9a24a,.3,.7),.13,.13,.13,0,-1.15,0);
    ad(o1,gC,sm(0x3a2a1a,.7),.4,.02,.4,0,.01,0);
    anims.push(function(t,dt){if(!inRoom('f2_hall'))return;pw=Math.max(0,pw-dt*.25);var a=.28+pw*.5;pen.rotation.x=Math.sin(t*1.5)*a;pen.rotation.z=Math.cos(t*1.5)*a*.4;});
    item('f61_pendulum',-2.4,1.2,-27,.55,['מטוטלת פליז תלויה ⚖️ מתנדנדת לאט מעל טבעת העץ. היא סופרת את הזמן של כל האבות.','היא התנדנדה רחוק יותר. הרצפה כבר כמעט זזה.','פוקו הוכיח בעזרתה שכדור הארץ מסתובב. אתם רק מתנדנדים מהצד.'],function(){pw=1.2;blip(440,330,.2);});
    F('pendulum','f2_hall');}catch(e){ERR('pendulum',e);}
  /* הספרייה: ספר פתוח על מעמד, העמודים מתהפכים */
  try{var o2=gp(6.4,0,-23.6,PI/2),pg=new T.Group(),pf=0,flip=null;
        var top=new T.Group();top.position.set(0,.04,0);top.rotation.x=0;o2.add(top);
    ad(top,gB,sm(0x6a2020,.7),.5,.02,.34,0,-.015,0);ad(top,gB,sm(0xf2ead2,.9),.22,.02,.3,-.12,.01,0);ad(top,gB,sm(0xf2ead2,.9),.22,.02,.3,.12,.01,0);
    top.add(pg);pg.position.set(0,.02,0);flip=new T.Mesh(gB,sm(0xf8f0da,.9));flip.scale.set(.22,.006,.3);flip.position.set(.11,0,0);pg.add(flip);
    anims.push(function(t,dt){if(!inRoom('f2_lib'))return;pf=Math.max(0,pf-dt*.9);var k=pf>0?1-pf:(t*.3)%1;pg.rotation.z=k<.35?(k/.35)*PI*.98:0;});
    item('f61_pagebook',6.4,.15,-23.6,.4,['ספר פתוח על השטיח 📖. עמוד אחד מתהפך מדי פעם, כאילו מישהו קורא בשקט.','הרוח הפכה עוד עמוד. עד היום איש לא ידע איך.','כתוב שם: "וגם זה יעבור". כנראה על התור בקופה.'],function(){pf=1;blip(500,620,.1);});
    F('pagebook','f2_lib');}catch(e){ERR('pagebook',e);}
  /* חדר המשחקים: בית קלפים מתנדנד */
  try{var o3=gp(10.9,0,-31.4,0),cr=new T.Group(),cs=0;
    ad(o3,gB,sm(0x2a5a3a,.9),.9,.04,.7,0,.76,0);ad(o3,gB,sm(0x5a3a1a,.7),.06,.76,.06,-.38,.38,-.28);ad(o3,gB,sm(0x5a3a1a,.7),.06,.76,.06,.38,.38,-.28);ad(o3,gB,sm(0x5a3a1a,.7),.06,.76,.06,-.38,.38,.28);ad(o3,gB,sm(0x5a3a1a,.7),.06,.76,.06,.38,.38,.28);
    o3.add(cr);cr.position.set(0,.8,0);var cw=sm(0xf5f0e0,.8),cx=sm(0xc0392b,.7);
    [[-.14,0,.25],[.14,0,-.25],[-.07,.2,.25],[.07,.2,-.25]].forEach(function(d,i){var c=ad(cr,gB,i%2?cx:cw,.14,.2,.008,d[0],.1+d[1],0);c.rotation.z=d[2];});
    ad(cr,gB,cw,.3,.008,.14,0,.2,0);
    anims.push(function(t,dt){if(!inRoom('f2_games'))return;cs=Math.max(0,cs-dt*.8);cr.rotation.z=Math.sin(t*(2+cs*8))*(.01+cs*.12);cr.position.y=.8;});
    item('f61_cardhouse',10.9,.95,-31.4,.55,['בית קלפים 🃏 על שולחן ירוק. הוא רועד קצת. אל תנשמו חזק.','הבית התנדנד בחוזקה, ואז נרגע. רק רוח של מזל.','ארבעה קלפים חזקים יותר מכל החוקים.'],function(){cs=1.2;blip(240,180,.2);});
    F('cardhouse','f2_games');}catch(e){ERR('cardhouse',e);}
  /* חדר השינה: קופסת קונפטי */
  try{var o4=gp(-4.9,0,-19.9,0),kon=[],ks=0,kt=0;
    ad(o4,gB,sm(0x7a3a8a,.7),.4,.26,.4,0,.13,0);ad(o4,gB,sm(0xf2c41d,.5,.4),.42,.04,.42,0,.28,0);
    [0xd8433a,0x2a6ab8,0xf2c41d,0x2f8a4a,0xe87aa8,0xffffff].forEach(function(c,i){var m=ad(o4,gB,sm(c,.7),.05,.05,.008,0,.3,0);m.visible=false;m.userData.v=[Math.cos(i*1.7)*.35,2+i*.25,Math.sin(i*1.7)*.35];kon.push(m);});
    for(var q=0;q<6;q++){var m2=ad(o4,gB,sm([0xd8433a,0x2a6ab8,0xf2c41d,0x2f8a4a,0xe87aa8,0xffffff][q],.7),.05,.05,.008,0,.3,0);m2.visible=false;m2.userData.v=[Math.cos(q*1.7+.9)*.5,2.6-q*.15,Math.sin(q*1.7+.9)*.5];kon.push(m2);}
    anims.push(function(t,dt){if(ks<=0||!inRoom('f2_master'))return;ks-=dt;kt+=dt;if(ks<=0){kon.forEach(function(m){m.visible=false;});return;}
      kon.forEach(function(m){var v=m.userData.v;m.visible=true;m.position.set(v[0]*kt*.6,.3+v[1]*kt-3.2*kt*kt,v[2]*kt*.6);m.rotation.set(kt*6,kt*8,kt*3);});});
    item('f61_confetti',-4.9,.3,-19.9,.4,['קופסת קונפטי 🎊 סגורה בסרט זהב. מישהו שמר אותה לרגע המתאים.','פוף! נשפך קונפטי צבעוני, ואף אחד לא יטאטא אותו.','שמונה ימים, שמונה פעמים קונפטי. כך נהוג.'],function(){ks=1.1;kt=0;blip(700,900,.12);});
    F('confetti','f2_master');}catch(e){ERR('confetti',e);}
  }catch(e){console.error('r61_floor2',e);}
});
