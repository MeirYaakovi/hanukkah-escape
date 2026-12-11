/* wing_r62_garden: 2 משחקי חדר (g_pond שרטון הסרטנים, g_veg משוואות הירקות; CASTLE.r62force=true כופה) + 4 עצמים (שקנאי, טופיארי ארנב, חתלתול בסל, אבטיח). */
addWing('r62_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.userData.r62skip=true;grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r62:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var PELX=43.5,PELZ=-6.5,PELR=PI,TOPX=17.0,TOPZ=-2.2,TOPR=-1.0,KITX=17.3,KITZ=23.5,KITR=-1,WMX=32.3,WMZ=-4.35,WMR=0;
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F62(key,room){C.feat=C.feat||{};C.feat['garden_r62_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR62&&!C.r62force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR62=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r62games=C.r62games||{})[id]=nf;F62('game_'+key,id);
}






/* 1. g_pond: שרטון הסרטנים - מוצאים את כל החולות הבטוחים (שולה מוקשים) */
variant('g_pond','crabflats',function(box,g){
  var W=5,H=5,NC=4,cr=[],op=[],fl=[],first=true,flagMode=false,cells=[],left=0;
  head(box,'🦀 שרטון הסרטנים','ארבעה סרטנים חבויים בחול. מספר מראה כמה סרטנים צמודים לתא (גם באלכסון). חשפו את כל התאים הבטוחים, ובלי לדרוך על סרטן!');
  var info=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0;color:#ffe9b0',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:5px;justify-content:center;margin:8px auto',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0',null,box);
  var fb=el('button',BT+'padding:10px 16px;font-size:16px;background:#6a4a2a','🚩 מצב סימון: כבוי',row);
  var COL=['','#7ad','#7c7','#e87','#c8e','#e66','#6cc','#ccc','#ccc'];
  function R(n){return Math.floor(Math.random()*n);}
  function nb(i,f){var x=i%W,y=(i-x)/W;for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;var a=x+dx,b=y+dy;if(a>=0&&a<W&&b>=0&&b<H)f(b*W+a);}}
  function cnt(i){var n=0;nb(i,function(j){if(cr[j])n++;});return n;}
  function reset(){cr=[];op=[];fl=[];first=true;left=W*H-NC;for(var i=0;i<W*H;i++){cr.push(0);op.push(0);fl.push(0);}paint();info.textContent='תאים בטוחים שנותרו: '+left;}
  function place(safe){var ex={};ex[safe]=1;nb(safe,function(j){ex[j]=1;});var n=0;while(n<NC){var k=R(W*H);if(ex[k]||cr[k])continue;cr[k]=1;n++;}}
  function paint(){cells.forEach(function(b,i){var t='',bg='#b89a5a';
    if(op[i]){bg=cr[i]?'#c0392b':'#7a6a40';t=cr[i]?'🦀':(cnt(i)||'');b.style.color=COL[cnt(i)]||'#fff';}else if(fl[i]){t='🚩';}
    b.textContent=t;b.style.background=bg;});}
  function openC(i){if(op[i]||fl[i])return;op[i]=1;if(!cr[i]){left--;if(!cnt(i))nb(i,function(j){if(!op[j]&&!cr[j]){fl[j]=0;openC(j);}});}}
  for(var i=0;i<W*H;i++)(function(i){var b=el('button',BT+'width:48px;height:48px;font-size:20px;font-weight:bold',null,wrap);cells.push(b);
    b.onclick=function(){if(g.won)return;
      if(flagMode){if(!op[i]){fl[i]=fl[i]?0:1;paint();}return;}
      if(op[i]||fl[i])return;
      if(first){place(i);first=false;}
      if(cr[i]){op[i]=1;paint();C.toast('🦀 אאוץ׳! סרטן צבט. החול מתערבל מחדש.');tone(200,.25,'square',.04);g.tm.push(setTimeout(function(){if(!g.dead)reset();},700));return;}
      openC(i);tone(500+left*10,.05,'triangle',.03);paint();info.textContent='תאים בטוחים שנותרו: '+left;
      if(left<=0){C.sfx('pick');g.win('כל החולות נוקו! הסרטנים חוזרים בשלום למים.');}};})(i);
  fb.onclick=function(){flagMode=!flagMode;fb.textContent='🚩 מצב סימון: '+(flagMode?'פועל':'כבוי');fb.style.background=flagMode?'#9a3a2a':'#6a4a2a';};
  reset();
  g.solve=function(){g.win('כל החולות נוקו! הסרטנים חוזרים בשלום למים.');};
});

/* 2. g_veg: משוואות הירקות - ערכי ירקות ממשוואות */
variant('g_veg','vegequations',function(box,g){
  var E=['🥕','🥔','🍅'],val=[0,0,0],sol=[0,0,0],rd=0,vs=[];
  head(box,'🥕 משוואות הירקות','לכל ירק משקל קבוע בין 1 ל-9. מהמשוואות גלו כמה שוקל כל ירק, כוונו את המספרים ולחצו "בדקו". שתי חידות.');
  var st=el('div','direction:rtl;font-size:20px;line-height:1.9;background:rgba(0,0,0,.25);border-radius:12px;padding:8px 10px;margin:8px 4px;text-align:center',null,box);
  var wrap=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box);
  var ck=el('button',BT+'display:block;margin:8px auto;padding:10px 22px;font-size:17px;background:#3a7a4a','✔ בדקו',box);
  function R(n,a){return a+Math.floor(Math.random()*n);}
  function rep(e,k){var a=[];for(var i=0;i<k;i++)a.push(e);return a.join(' + ');}
  function gen(){var k1=R(2,2),k2=R(2,2),k3=R(2,2);sol=[R(9,1),R(9,1),R(9,1)];val=[1,1,1];
    st.textContent='';
    el('div','',rep(E[0],k1)+' = '+k1*sol[0],st);
    el('div','',E[0]+' + '+rep(E[1],k2)+' = '+(sol[0]+k2*sol[1]),st);
    el('div','',E[1]+' + '+rep(E[2],k3)+' = '+(sol[1]+k3*sol[2]),st);
    paint();}
  function paint(){vs.forEach(function(v,i){v.textContent=val[i];});}
  for(var i=0;i<3;i++)(function(i){var c=el('div','display:flex;flex-direction:column;align-items:center;gap:4px',null,wrap);
    el('div','font-size:26px',E[i],c);
    var up=el('button',BT+'width:46px;height:40px;font-size:22px;background:#4a6a8a','+',c);
    var v=el('div','font-size:24px;font-weight:bold;color:#ffe9b0;min-width:30px;text-align:center',null,c);vs.push(v);
    var dn=el('button',BT+'width:46px;height:40px;font-size:22px;background:#8a4a4a','−',c);
    up.onclick=function(){if(g.won)return;val[i]=Math.min(9,val[i]+1);paint();tone(400+val[i]*40,.05,'triangle',.03);};
    dn.onclick=function(){if(g.won)return;val[i]=Math.max(1,val[i]-1);paint();tone(400+val[i]*40,.05,'triangle',.03);};})(i);
  ck.onclick=function(){if(g.won)return;
    if(val[0]===sol[0]&&val[1]===sol[1]&&val[2]===sol[2]){C.sfx('pick');rd++;if(rd>=2)g.win('המשקלים נפתרו! השוק מוכן והקופה מאוזנת.');else{C.toast('נכון! עוד חידה אחת.');gen();}}
    else{C.toast('הערכים לא מתאימים לכל המשוואות. נסו שוב');tone(200,.2,'square',.03);}};
  gen();
  g.solve=function(){g.win('המשקלים נפתרו! השוק מוכן והקופה מאוזנת.');};
});


/* 4. g_rose: טופיארי ארנב */
(function(){
  var X=TOPX,Z=TOPZ,g=G(X,0,Z,TOPR),pt=M(0xa8603a,.9),gr=M(0x2f6a2a,.9),gr2=M(0x3a7a32,.9),bk=M(0x111111,.6),ps=M(0xf0b0c0,.8);
  Cy(g,.2,.3,pt,0,.15,0);Cy(g,.22,.04,pt,0,.3,0);
  El(g,.24,.2,.2,gr,0,.5,0);
  El(g,.15,.15,.15,gr2,.2,.75,0);
  El(g,.07,.07,.07,gr2,-.26,.55,0);
  var e1=new T.Group(),e2=new T.Group();e1.position.set(.18,.88,.06);e2.position.set(.18,.88,-.06);g.add(e1);g.add(e2);
  El(e1,.04,.17,.025,gr2,0,.15,0);El(e2,.04,.17,.025,gr2,0,.15,0);El(e1,.02,.1,.01,ps,.01,.15,.02);El(e2,.02,.1,.01,ps,.01,.15,-.02);
  El(g,.02,.02,.02,bk,.33,.8,.06);El(g,.02,.02,.02,bk,.33,.8,-.06);
  var wg=0;C.items.g62_topiary=function(){wg=gt+3;C.sfx('chat');C.toast('🐰 ארנב גזום מושלם מעצי אשכרוע. הגנן עבד עליו שבוע ולא מרשה לגעת.');tone(900,.06,'triangle',.025);tone(1100,.06,'triangle',.025,.08);};
  g.scale.set(1.2,1.2,1.2);hit('g62_topiary',X,.7,Z,.65);
  anim(function(t){var w=wg>t,a=w?Math.sin(t*14)*.35:Math.sin(t*.8)*.05;e1.rotation.x=a;e2.rotation.x=-a;e1.rotation.z=-.15+(w?-.2:0);e2.rotation.z=-.15+(w?-.2:0);});
  F62('rose-topiary','g_rose');
})();

/* 5. g_green: חתלתול ישן בסל */
(function(){
  var X=KITX,Z=KITZ,g=G(X,0,Z,KITR),wv=M(0x7a4a22,.95),fr=M(0xc8702a,.85),fr2=M(0xf0e0c8,.85),bk=M(0x111111,.6),ps=M(0xe8a0a0,.8),bl=M(0x8a3a3a,.9);
  Cy(g,.3,.22,wv,0,.11,0);Cy(g,.26,.02,bl,0,.2,0);
  var by=new T.Group();by.position.set(0,.26,0);g.add(by);
  El(by,.2,.1,.15,fr,0,.02,0);El(by,.1,.07,.1,fr2,.1,.0,0);
  var hd=new T.Group();hd.position.set(.17,.06,0);by.add(hd);El(hd,.08,.07,.07,fr,0,0,0);
  var ea=El(hd,.025,.04,.015,fr,-.01,.08,.045),eb=El(hd,.025,.04,.015,fr,-.01,.08,-.045);
  El(hd,.02,.004,.012,bk,.065,.01,.03);El(hd,.02,.004,.012,bk,.065,.01,-.03);El(hd,.012,.01,.012,ps,.08,-.01,0);
  var tl=new T.Group();tl.position.set(-.18,.0,.0);by.add(tl);El(tl,.1,.02,.025,fr,-.08,0,0);
  var aw=0;C.items.g62_kitten=function(){aw=gt+3;C.sfx('chat');C.toast('🐱 חתלתול ישן בסל. אוזן אחת זזה, עין אחת נפקחה, ומיאו קטן.');tone(700,.12,'sine',.03);tone(900,.18,'sine',.03,.12);};
  hit('g62_kitten',X,.4,Z,.5);
  anim(function(t){var a=aw>t;by.scale.y=1+Math.sin(t*1.8)*.05;by.scale.x=1+Math.sin(t*1.8)*.02;hd.rotation.z=a?.25:Math.sin(t*.7)*.02;ea.rotation.z=a?Math.sin(t*25)*.35:0;eb.rotation.z=0;tl.rotation.y=Math.sin(t*(a?7:1.2))*.3;});
  F62('green-kitten','g_green');
})();

/* 6. g_veg: אבטיח עם פלח */
(function(){
  var X=WMX,Z=WMZ,g=G(X,0,Z,WMR),gn=M(0x2a7a34,.5),dk=M(0x0f3a18,.5),rd=M(0xe03a4a,.6),wt=M(0xf0f0d0,.7),bk=M(0x111111,.6),cr=M(0x9a7040,.9);
  Bx(g,.8,.04,.6,cr,0,.02,0);
  var wm=new T.Group();wm.position.set(-.14,.23,0);wm.scale.set(1.3,1.3,1.3);g.add(wm);
  El(wm,.2,.17,.17,gn,0,0,0);for(var q=0;q<3;q++){var st=El(wm,.206,.174,.012,dk,0,0,0);st.rotation.y=q*PI/3;}
  var wg=new T.Group();wg.position.set(.22,.06,0);wg.scale.set(1.4,1.4,1.4);g.add(wg);
  Bx(wg,.16,.1,.02,rd,0,.05,0);Bx(wg,.16,.012,.02,wt,0,.0,.0);Bx(wg,.16,.02,.021,gn,0,.095,0);
  var sd=new T.SphereGeometry(1,4,3);
  for(var i=0;i<4;i++){var s=new T.Mesh(sd,bk);s.scale.set(.008,.012,.004);s.position.set(-.05+i*.035,.04+(i%2)*.025,.012);wg.add(s);}
  var hp=0;C.items.g62_watermelon=function(){hp=gt+2;C.sfx('chat');C.toast('🍉 אבטיח בשל! הפלח קופץ מהארגז. תתכוננו לגרעינים.');tone(500,.08,'triangle',.03);tone(700,.1,'triangle',.03,.1);};
  hit('g62_watermelon',X,.25,Z,.55);
  anim(function(t){var u=hp-t;if(u>0){var k=2-u;wg.position.y=.06+Math.sin(Math.min(1,k/1.2)*PI)*.35;wg.rotation.z=k*PI*1.6;}else{wg.position.y=.06;wg.rotation.z*=.9;}wm.rotation.y=Math.sin(t*.3)*.03;});
  F62('veg-watermelon','g_veg');
})();
}catch(e){console.warn('r62_garden',e);}
});
