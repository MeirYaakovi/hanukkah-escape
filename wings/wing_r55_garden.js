/* wing_r55_garden: 2 משחקי חדר (g_court ספסל המאירים - היגיון ישיבה, g_green שלטי העציצים - רק שלט אחד אומר אמת; CASTLE.r55force=true כופה) + 4 עצמים (משאבת מים, מפל, אבן משחזת, סוכה). */
addWing('r55_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r55:garden:'+id);}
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
function F42(key,room){C.feat=C.feat||{};C.feat['garden_r55_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR55&&!C.r55force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR55=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r55games=C.r55games||{})[id]=nf;F42('game_'+key,id);
}




grp.userData.r55=true;
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* 1. g_court: "ספסל המאירים" - ארבעה ילדים על הספסל, מסדרים לפי רמזים */
variant('g_court','bench',function(box,g){
  var NM=['דנה','גיל','נועם','ליאור'],CL=['#d8402a','#3a7ac8','#4aa860','#e8b830'];
  head(box,'🪑 ספסל המאירים','ארבעה ילדים רוצים לשבת על הספסל ליד המזרקה. הרמזים כולם נכונים. בחרו ילד ואז מקום, וסדרו את כולם. המקומות נספרים מימין.');
  var perms=[];(function p(a,r){if(!a.length){perms.push(r);return;}a.forEach(function(x,i){p(a.filter(function(_,k){return k!==i;}),r.concat([x]));});})([0,1,2,3],[]);
  function pos(pm,c){return pm.indexOf(c);}
  var sol,clues,place,sel=-1,slotB=[],chipB=[],cluesEl,msg;
  function mk(){
    sol=perms[R(24)];var all=[],a,b;
    for(a=0;a<4;a++){all.push({t:'p',a:a,k:pos(sol,a),s:NM[a]+' יושב/ת במקום '+(pos(sol,a)+1)});
      if(pos(sol,a)%3!==0)all.push({t:'ne',a:a,s:NM[a]+' לא יושב/ת בקצה הספסל'});
      for(b=0;b<4;b++)if(a!==b){
        if(pos(sol,a)<pos(sol,b))all.push({t:'r',a:a,b:b,s:NM[a]+' יושב/ת מימין ל'+NM[b]+' (לא בהכרח צמוד)'});
        if(a<b&&Math.abs(pos(sol,a)-pos(sol,b))===1)all.push({t:'adj',a:a,b:b,s:NM[a]+' ו'+NM[b]+' יושבים זה ליד זה'});
        if(a<b&&Math.abs(pos(sol,a)-pos(sol,b))>1)all.push({t:'far',a:a,b:b,s:NM[a]+' ו'+NM[b]+' לא יושבים זה ליד זה'});}}
    function ok(pm,c){var q=pos(pm,c.a),w=c.b!=null?pos(pm,c.b):0;
      return c.t==='p'?q===c.k:c.t==='ne'?(q%3!==0):c.t==='r'?q<w:c.t==='adj'?Math.abs(q-w)===1:Math.abs(q-w)>1;}
    function cnt(cs){return perms.filter(function(pm){return cs.every(function(c){return ok(pm,c);});}).length;}
    shuf(all);clues=[];
    for(var i=0;i<all.length&&cnt(clues)>1;i++){var t=clues.concat([all[i]]);if(cnt(t)<cnt(clues))clues=t;}
    for(i=clues.length-1;i>=0;i--){var u=clues.filter(function(_,k){return k!==i;});if(cnt(u)===1)clues=u;}
  }
  mk();place=[-1,-1,-1,-1];
  cluesEl=el('div','background:rgba(0,0,0,.28);border-radius:12px;padding:8px 12px;margin:6px 0;font-size:14px;line-height:1.7;text-align:right',null,box);
  clues.forEach(function(c){el('div','',c.s,cluesEl);});
  var chips=el('div','display:flex;gap:6px;justify-content:center;margin:8px 0;flex-wrap:wrap',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:rtl;margin:8px 0',null,box);
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  function draw(){
    chipB.forEach(function(b,i){var used=place.indexOf(i)>=0;b.style.opacity=used?.35:1;b.style.outline=sel===i?'3px solid #fff':'none';});
    slotB.forEach(function(b,k){var c=place[k];b.textContent=c<0?(k+1):NM[c];b.style.background=c<0?'#3a2a1a':CL[c];});
  }
  NM.forEach(function(n,i){var b=el('button',BT+'min-width:70px;height:48px;font-size:16px;font-weight:bold;background:'+CL[i],n,chips);chipB.push(b);
    b.onclick=function(){if(g.won)return;sel=sel===i?-1:i;draw();};});
  for(var k=0;k<4;k++)(function(k){var b=el('button',BT+'width:70px;height:56px;font-size:16px;font-weight:bold;border-style:dashed',null,row);slotB.push(b);
    b.onclick=function(){if(g.won)return;if(sel>=0){var o=place.indexOf(sel);if(o>=0)place[o]=-1;place[k]=sel;sel=-1;C.sfx('pick');}else place[k]=-1;draw();};})(k);
  var ck=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;font-weight:bold;background:#2a6a4a','🔍 בדקו',box);
  ck.onclick=function(){if(g.won)return;if(place.indexOf(-1)>=0){msg.textContent='עוד לא כולם ישבו.';return;}
    if(place.every(function(c,k){return c===sol[k];}))g.win('כולם יושבים! המזרקה מנצנצת לכבודם.');
    else{msg.textContent='משהו לא מסתדר עם הרמזים.';tone(200,.2,'square',.03);}};
  draw();
  g.solve=function(){g.win('כולם יושבים! המזרקה מנצנצת לכבודם.');};
});

/* 2. g_green: "שלטי העציצים" - רק שלט אחד אומר אמת */
variant('g_green','potsigns',function(box,g){
  var rd=0,bt=[],loc=0,LB=['א','ב','ג','ד'];
  head(box,'🪴 שלטי העציצים','הגנן הטמין חבילת זרעים בעציץ אחד. על כל עציץ שלט, ובדיוק שלט אחד אומר אמת. בחרו את העציץ עם הזרעים. שלוש שאלות.');
  var info=el('div','text-align:center;font-size:13px;opacity:.8;margin:2px 0',null,box);
  var wrap=el('div','display:flex;flex-direction:column;gap:8px;max-width:330px;margin:8px auto',null,box);
  function gen(){
    var n=rd===0?3:4,s,l,cnt,sg,tries=0;
    do{sg=[];for(var i=0;i<n;i++)sg.push({neg:R(2)===0,x:R(n)});
      var okL=[];for(l=0;l<n;l++){cnt=0;sg.forEach(function(q){if((q.x===l)!==q.neg)cnt++;});if(cnt===1)okL.push(l);}
      tries++;}while(okL.length!==1&&tries<500);
    loc=okL[0]!=null?okL[0]:0;
    info.textContent='שאלה '+(rd+1)+' מתוך 3';wrap.textContent='';bt=[];
    sg.forEach(function(q,i){var b=el('button',BT+'min-height:52px;font-size:15px;background:#4a3a22;padding:6px 10px;line-height:1.3','עציץ '+LB[i]+': "הזרעים '+(q.neg?'לא ':'')+'בעציץ '+LB[q.x]+'"',wrap);
      b.onclick=function(){if(g.won)return;if(i===loc){C.sfx('pick');rd++;if(rd>=3)g.win('הזרעים נמצאו! החממה פורחת.');else gen();}
        else{b.style.opacity=.4;b.disabled=true;C.toast('אין שם זרעים. בדקו שוב את השלטים.');tone(200,.2,'square',.03);}};bt.push(b);});
  }
  gen();
  g.solve=function(){g.win('הזרעים נמצאו! החממה פורחת.');};
});

/* 3. g_court: משאבת מים ידנית עם ידית מתנדנדת וטיפות */
(function(){
  var X=22.9,Z=5.7,g=G(X,0,Z,-PI/2),ir=M(0x3a4a52,.5),rd=M(0x9a2a22,.6),st=M(0x7a7a72,.95),
    wt=new T.MeshBasicMaterial({color:0x9fd4ec,transparent:true,opacity:.75,depthWrite:false});
  Cy(g,.3,.1,st,0,.05,0);Cy(g,.1,.9,ir,0,.55,0);Cy(g,.14,.12,rd,0,1.05,0);
  Bx(g,.14,.1,.34,ir,0,.85,.2);Bx(g,.1,.04,.1,ir,0,.76,.38);
  var hd=new T.Group();hd.position.set(0,1.1,0);g.add(hd);
  var arm=Bx(hd,.05,.05,.6,ir,0,.08,-.22);arm.rotation.x=-.25;Bx(hd,.07,.07,.12,rd,0,.16,-.5);
  var dr=[0,1,2].map(function(i){return El(g,.025,.04,.025,wt,0,.7,.4);});
  var pool=El(g,.12,.01,.12,wt,0,.12,.4);
  C.items.g55_pump=function(){bz=gt+3;C.sfx('chat');C.toast('🚰 משאבת מים ישנה. כמה עליות וירידות של הידית, ומים קרים וצלולים זורמים החוצה.');tone(180,.1,'triangle',.03);tone(240,.1,'triangle',.03,.25);tone(1500,.06,'sine',.012,.4);};
  var bz=0;hit('g55_pump',X,.7,Z,.7);
  anim(function(t){var a=bz>t;hd.rotation.x=a?Math.sin(t*5)*.35:Math.sin(t*.8)*.03;
    for(var i=0;i<3;i++){var f=(t*(a?1.8:.25)+i/3)%1;dr[i].visible=a||f<.3;dr[i].position.y=.7-f*f*.58;dr[i].position.z=.4+f*.04;}
    pool.scale.x=pool.scale.z=.12*(1+Math.sin(t*4)*.05)*(a?1.5:1);});
  F42('court-pump','g_court');
})();

/* 4. g_pond: מפל מיני מסלעים */
(function(){
  var X=42,Z=-8.8,g=G(X,0,Z,0),rk=M(0x77746c,.95),rk2=M(0x5a5850,.95),wt=new T.MeshBasicMaterial({color:0x9fd4ec,transparent:true,opacity:.7,depthWrite:false});
  El(g,.5,.35,.4,rk,0,.2,0);El(g,.4,.5,.35,rk2,.1,.55,-.1);El(g,.35,.3,.3,rk,-.15,.85,-.12);El(g,.5,.1,.45,rk2,.1,.04,.5);
  var dr=[0,1,2,3].map(function(i){return Bx(g,.04,.12,.04,wt,-.12+i*.04,.6,.1+i*.02);});
  var pool=El(g,.5,.02,.4,wt,.1,.05,.55);
  C.items.g55_fall=function(){bz=gt+3;C.sfx('chat');C.toast('💧 מפל קטן בין הסלעים. המים קרירים וצלולים, והצפרדעים אוהבות אותו.');tone(1500,.05,'sine',.012);tone(1800,.05,'sine',.012,.08);tone(1300,.05,'sine',.012,.16);};
  var bz=0;hit('g55_fall',X,.5,Z+.2,.7);
  anim(function(t){var a=bz>t?2:1;for(var i=0;i<4;i++){var f=(t*1.4*a+i*.25)%1;dr[i].position.y=1-f*.9;dr[i].position.z=.05+f*.5+i*.02;dr[i].scale.y=.12+(1-f)*.1;}pool.scale.x=.5*(1+Math.sin(t*5)*.04);});
  F42('pond-fall','g_pond');
})();

/* 6. g_veg: סוכה קטנה עם פנס מתנדנד */
(function(){
  var X=25.9,Z=-1.4,g=G(X,0,Z,PI/2);g.scale.setScalar(.55),wd=M(0x7a5a34,.9),lf=M(0x4a8a3a,.9),gl=new T.MeshBasicMaterial({color:0xffc860}),mt=M(0xc8a040,.5);
  var px=[-.8,.8],pz=[-.7,.7];
  px.forEach(function(x){pz.forEach(function(z){Cy(g,.045,2,wd,x,1,z);});});
  Bx(g,1.8,.04,.04,wd,0,2,-.7);Bx(g,1.8,.04,.04,wd,0,2,.7);
  for(var i=0;i<6;i++){var s=Bx(g,1.9,.03,.12,lf,0,2.05+(i%2)*.02,-.6+i*.24);s.rotation.z=(i%2?.05:-.05);}
  Bx(g,1.7,1.4,.04,M(0xe8dcb8,.95),0,.7,-.72);
  var pv=new T.Group();pv.position.set(0,2,0);g.add(pv);
  Cy(pv,.005,.4,mt,0,-.2,0);
  var lm=Bx(pv,.14,.2,.14,gl,0,-.5,0);Bx(pv,.18,.03,.18,mt,0,-.38,0);Bx(pv,.18,.03,.18,mt,0,-.62,0);
  C.items.g55_sukkah=function(){bz=gt+4;C.sfx('chat');C.toast('🏕️ סוכה קטנה עם סכך ירוק ופנס זהב. מתחת לכוכבים אפשר לשבת בה עם סופגנייה.');tone(520,.08,'triangle',.025);tone(780,.1,'triangle',.025,.1);};
  var bz=0;hit('g55_sukkah',X,.6,Z,.6);
  anim(function(t){var a=bz>t;pv.rotation.z=Math.sin(t*(a?3.5:1.1))*(a?.3:.07);pv.rotation.x=Math.cos(t*(a?2.7:.9))*(a?.15:.04);});
  F42('veg-sukkah','g_veg');
})();
}catch(e){console.warn('r55_garden',e);}
});
