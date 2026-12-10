/* wing_r47_garden: 2 משחקי חדר (g_veg משקל הירקות, g_green טבעות החממה; CASTLE.r47force=true כופה) + 4 עצמים (טווס, שועל, לבנדר ודבורים, ערימת קומפוסט). */
addWing('r47_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r47:garden:'+id);}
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
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F47(key,room){C.feat=C.feat||{};C.feat['garden_r47_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR47&&!C.r47force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR47=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r47games=C.r47games||{})[id]=nf;F47('game_'+key,id);
}




/* 1. g_veg: משקל הירקות - הניחו ירקות על הכף עד שהמשקל שווה ליעד */
variant('g_veg','vegscale',function(box,g){
  var w=[2,3,4,5,7,9],em=['🥕','🍅','🥔','🧅','🍆','🎃'],i,sel=[],bt=[],tg=0,n=0;
  while(n<2||tg<6){tg=0;n=0;for(i=0;i<6;i++)if(Math.random()<.45){tg+=w[i];n++;}}
  var info=head(box,'⚖️ משקל הירקות','סמנו ירקות כך שהמשקל על הכף שווה ליעד בדיוק. הירקות על הכף מסומנים.');
  var tgt=el('div','text-align:center;font-size:20px;color:#ffe9b0;margin:4px 0','יעד: '+tg+' ק"ג',box);
  var bar=el('div','position:relative;height:16px;max-width:260px;margin:12px auto;background:#2a2a38;border-radius:8px;border:2px solid rgba(255,255,255,.3);direction:ltr',null,box);
  var nd=el('div','position:absolute;top:-4px;bottom:-4px;left:50%;width:8px;margin-left:-4px;background:#ffe9b0;border-radius:4px;transition:left .2s',null,bar);
  var wrap=el('div','display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:300px;margin:8px auto;direction:ltr',null,box);
  function sum(){var s=0;for(var k=0;k<6;k++)if(sel[k])s+=w[k];return s;}
  function paint(){var s=sum();bt.forEach(function(b,k){b.style.background=sel[k]?'#2f7a3a':'#7a4a26';});
    nd.style.left=Math.max(5,Math.min(95,50+(s-tg)*5))+'%';info.textContent='על הכף: '+s+' ק"ג'+(s>tg?' (כבד מדי)':s<tg?' (קל מדי)':' - מאוזן!');}
  for(i=0;i<6;i++){sel[i]=false;(function(k){var b=el('button',BT+'width:88px;height:52px;font-size:17px',em[k]+' '+w[k],wrap);bt.push(b);
    b.onclick=function(){if(g.won)return;sel[k]=!sel[k];C.sfx('pick');tone(300+sum()*25,.08,'sine',.04);paint();
      if(sum()===tg)g.tm.push(setTimeout(function(){if(sum()===tg)g.win('המשקל מתאזן, והדחליל מצדיע בקש.');},350));};})(i);}
  paint();
  g.solve=function(){var s=0;for(var k=0;k<6;k++)sel[k]=false;
    (function f(k,r){if(r===0)return true;if(k>=6)return false;sel[k]=true;if(f(k+1,r-w[k]))return true;sel[k]=false;return f(k+1,r);})(0,tg);paint();g.win('המשקל מתאזן, והדחליל מצדיע בקש.');};
});

/* 2. g_green: טבעות החממה - לחיצה מסובבת טבעת ואת שכנתה, התאימו לתבנית המפתח */
variant('g_green','rings',function(box,g){
  var sy=['🌱','🌸','🍀','🌻','🍄'],m=sy.length,i,k,tg=[],st=[],bt=[];
  for(i=0;i<3;i++)tg.push(Math.floor(Math.random()*m));
  function tap(a,i){a[i]=(a[i]+1)%m;if(i<2)a[i+1]=(a[i+1]+1)%m;}
  function eq(){return st.every(function(v,j){return v===tg[j];});}
  do{st=tg.slice();for(k=0;k<7;k++)tap(st,Math.floor(Math.random()*3));}while(eq());
  var info=head(box,'🔓 טבעות החממה','כל לחיצה מסובבת את הטבעת ואת הטבעת שמימינה אליה. הגיעו לתבנית המפתח.');
  var key=el('div','text-align:center;font-size:30px;direction:ltr;margin:6px 0;opacity:.9',null,box);
  el('div','text-align:center;font-size:13px;opacity:.7','המפתח למעלה, הטבעות למטה',box);
  var wrap=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:10px 0',null,box);
  key.textContent=tg.map(function(v){return sy[v];}).join('  ');
  function paint(){bt.forEach(function(b,j){b.textContent=sy[st[j]];b.style.background=st[j]===tg[j]?'#2f7a3a':'#5a3a8a';});}
  for(i=0;i<3;i++)(function(j){var b=el('button',BT+'width:84px;height:84px;font-size:38px',null,wrap);bt.push(b);
    b.onclick=function(){if(g.won)return;tap(st,j);C.sfx('pick');tone(400+j*120,.1,'triangle',.04);paint();
      if(eq())g.tm.push(setTimeout(function(){g.win('הטבעות ננעלות במקומן, ודלת החממה נפתחת.');},350));};})(i);
  paint();
  g.solve=function(){st=tg.slice();paint();g.win('הטבעות ננעלות במקומן, ודלת החממה נפתחת.');};
});

/* 3. g_orchard: תרנגול הודו מתנפח */
(function(){
  var X=42.4,Z=3.4,g=G(X,0,Z,-1.2),bl=M(0x6a4220,.8),gn=M(0x8a5a2a,.8),gd=M(0xc03030,.6),dk=M(0x111111,.5),tl=new T.Group();
  El(g,.16,.14,.24,bl,0,.4,0);Cy(g,.03,.3,bl,0,.55,.2);El(g,.05,.05,.06,bl,0,.72,.22);Cn(g,.012,.04,gd,0,.72,.3).rotation.x=PI/2;
  Cy(g,.012,.25,dk,.05,.12,0);Cy(g,.012,.25,dk,-.05,.12,0);El(g,.006,.025,.006,gd,0,.8,.21);
  tl.position.set(0,.45,-.18);g.add(tl);var fan=[];
  for(var i=0;i<7;i++){var a=(i-3)/3*1.1,f=new T.Group();f.rotation.z=a;tl.add(f);El(f,.05,.28,.012,gn,0,.3,0);El(f,.025,.04,.014,gd,0,.52,.005);fan.push(f);}
  var pz=0;
  C.items.g47_turkey=function(){pz=gt+3;C.sfx('chat');C.toast('🦚 התרנגול הודו מתנפח ססגוני: "ככה נראה מי שלא צריך מפתחות."');tone(700,.15,'sawtooth',.015);tone(900,.2,'sawtooth',.015,.15);};
  hit('g47_turkey',X,.5,Z,.5);
  anim(function(t){var a=pz>t,s=a?1:.55+Math.sin(t*.6)*.04;tl.scale.set(s,s,s);fan.forEach(function(f,k){f.rotation.x=a?Math.sin(t*12+k)*.06:0;});});
  F47('orchard-turkey','g_orchard');
})();

/* 4. g_stable: שועל מציץ מחור */
(function(){
  var X=40.3,Z=32.6,g=G(X,0,Z,2.9),rd=M(0xc86a20,.85),wh=M(0xf4efe4,.8),dk=M(0x111111,.5),ea=M(0x3a2a1a,.9),sd=M(0x5a4228,.95);
  Cy(g,.4,.04,sd,0,.02,0);var hd=new T.Group();hd.position.set(0,.22,0);g.add(hd);
  El(hd,.14,.12,.12,rd,0,0,0);El(hd,.07,.05,.1,wh,0,-.05,.06);El(hd,.025,.025,.025,dk,0,-.02,.17);
  Cn(hd,.05,.12,rd,-.08,.14,0);Cn(hd,.05,.12,rd,.08,.14,0);El(hd,.014,.02,.01,dk,-.05,.03,.11);El(hd,.014,.02,.01,dk,.05,.03,.11);
  var fz=0;
  C.items.g47_fox=function(){fz=gt+2.5;C.sfx('chat');C.toast('🦊 שועל ערמומי מציץ מהמאורה: "ענבים? לא, אני מחפש את הגזר שהארנב החביא."');tone(600,.12,'square',.015);tone(800,.15,'square',.015,.14);};
  hit('g47_fox',X,.3,Z,.45);
  anim(function(t){var a=fz>t;hd.position.y=.22+(a?.12:Math.sin(t*.7)*.05);hd.rotation.y=Math.sin(t*(a?6:.8))*(a?.5:.35);});
  F47('stable-fox','g_stable');
})();

/* 5. g_green: שיח לבנדר ודבורים */
(function(){
  var X=22.8,Z=32.6,g=G(X,0,Z,0),gn=M(0x4a7a4a,.9),pu=M(0x8a5ac0,.7),yl=M(0xf0c020,.6),dk=M(0x111111,.5),bs=[];
  for(var i=0;i<9;i++){var a=i/9*PI*2,r=.15;Cy(g,.008,.45,gn,Math.cos(a)*r,.22,Math.sin(a)*r).rotation.z=Math.cos(a)*.25;El(g,.03,.09,.03,pu,Math.cos(a)*r*1.3,.5,Math.sin(a)*r*1.3);}
  El(g,.12,.05,.12,pu,0,.46,0);
  for(i=0;i<2;i++){var b=new T.Group();g.add(b);El(b,.035,.025,.025,yl,0,0,0);El(b,.012,.026,.026,dk,.01,0,0);bs.push(b);}
  var bz=0;
  C.items.g47_lavender=function(){bz=gt+2.5;C.sfx('chat');C.toast('🐝 הדבורים מזמזמות סביב הלבנדר: "ביזי ביזי! אנחנו מכינות דבש לסופגניות."');tone(220,.3,'sawtooth',.01);tone(240,.3,'sawtooth',.01,.2);};
  hit('g47_lavender',X,.35,Z,.45);
  anim(function(t){var f=bz>t?2.5:1;bs.forEach(function(b,k){var u=t*1.6*f+k*3;b.position.set(Math.cos(u)*.28,.55+Math.sin(u*2)*.05,Math.sin(u)*.28);b.rotation.y=-u;});});
  F47('green-lavender','g_green');
})();

/* 6. g_rose: ערימת קומפוסט עם תולעת */
(function(){
  var X=14,Z=-8.4,g=G(X,0,Z,.5),wd=M(0x6a4a2a,.9),cp=M(0x2a1c10,1),lf=M(0x4a8a2a,.9),pk=M(0xd88a8a,.7),st=[];
  Bx(g,.7,.04,.5,wd,0,.02,0);
  Bx(g,.03,.4,.5,wd,-.34,.22,0);Bx(g,.03,.4,.5,wd,.34,.22,0);Bx(g,.7,.4,.03,wd,0,.22,-.24);Bx(g,.7,.4,.03,wd,0,.22,.24);
  El(g,.3,.12,.2,cp,0,.4,0);El(g,.07,.01,.05,lf,-.1,.51,.05).rotation.z=.3;El(g,.06,.01,.04,lf,.12,.5,-.06);
  var w=El(g,.035,.012,.012,pk,0,.52,0);
  for(var i=0;i<3;i++)st.push(El(g,.03,.03,.03,M(0xcccccc,.5),(i-1)*.12,.6,0));
  var cz=0;
  C.items.g47_compost=function(){cz=gt+2.5;C.sfx('chat');C.toast('🪱 תולעת מציצה מהקומפוסט: "אל תצחקו, אני הסוד של הוורדים היפים."');tone(160,.2,'triangle',.03);tone(190,.2,'triangle',.03,.18);};
  hit('g47_compost',X,.4,Z,.5);
  anim(function(t){var a=cz>t;w.position.set(Math.sin(t*(a?4:1))*.1,.52+(a?.04:0),.02);w.rotation.z=Math.sin(t*3)*.4;
    st.forEach(function(s,k){var u=(t*.4+k*.33)%1;s.position.y=.55+u*.4;s.position.x=(k-1)*.12+Math.sin(t+k)*.03;var q=(1-u)*.03;s.scale.set(q,q,q);});});
  F47('rose-compost','g_rose');
})();
}catch(e){console.warn('r47_garden',e);}
});
