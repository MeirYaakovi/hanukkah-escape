/* wing_r61_garden: 2 משחקי חדר (g_pond דגי הקוי החבויים, g_rose משוואת הפרחים; CASTLE.r61force=true כופה) + 4 עצמים (שפירית, סביבון אבן, עכבר בדלעת, חבית גשם). */
addWing('r61_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.userData.r61skip=true;grp.userData.r61=1;grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r61:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;g.userData.r61=1;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
function anim(room,f){C.winAnim.push(function(t){gt=t;if(inG&&inRoom(room))f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F61(key,room){C.feat=C.feat||{};C.feat['garden_r61_'+key]=room;feat(key);}
function R(n){return Math.floor(Math.random()*n);}
function variant(id,key,fn){
  var old=null,last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!C.r61force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR61=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  function inst(){var c=C.roomGames[id];C.r61games=C.r61games||{};C.r61games[id]=nf;if(c!==nf){old=c&&!c.isR61?c:old;C.roomGames[id]=nf;}}
  C.roomGames=C.roomGames||{};inst();F61('game_'+key,id);
  function re(){setTimeout(inst,80);}
  if(document.readyState==='complete')re();else window.addEventListener('load',re);
}

/* 1. g_pond: דגי הקוי החבויים - רשת 5x5, ארבעה דגים; כל נגיעה בריבוע ריק מגלה כמה דגים בשמונת שכניו. יש 13 נגיעות */
variant('g_pond','hiddenkoi',function(box,g){
  var N=5,MAXT=13,koi,seen,used,caught,cells=[];
  var st=head(box,'🐟 דגי הקוי החבויים','ארבעה דגי קוי מסתתרים באגם. נגיעה בריבוע ריק מגלה כמה דגים יש בשמונת שכניו. לדגים צריך להגיע ב-13 נגיעות לכל היותר.');
  var wrap=el('div','display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:290px;margin:8px auto',null,box);
  var rb=el('button',BT+'display:block;margin:8px auto;padding:10px 18px;min-height:48px;font-size:16px;background:#3a6a8a','🔄 התחלה מחדש',box);
  function gen(){koi={};var n=0;while(n<4){var k=R(25);if(!koi[k]){koi[k]=1;n++;}}seen={};used=0;caught=0;paint();}
  function nb(k){var r=(k/N)|0,c=k%N,n=0;for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){if(!a&&!b)continue;var rr=r+a,cc=c+b;if(rr>=0&&rr<N&&cc>=0&&cc<N&&koi[rr*N+cc])n++;}return n;}
  function paint(){cells.forEach(function(b,k){var s=seen[k];b.textContent=s==null?'':koi[k]?'🐟':(s||'·');b.style.background=s==null?'#2a6a8a':koi[k]?'#c8702a':'#1a4a5a';});
    st.textContent='דגים שנתפסו: '+caught+'/4  |  נגיעות שנותרו: '+(MAXT-used);}
  for(var i=0;i<25;i++)(function(k){var b=el('button',BT+'height:52px;font-size:20px;font-weight:bold',null,wrap);cells.push(b);
    b.onclick=function(){if(g.won||seen[k]!=null)return;used++;
      if(koi[k]){seen[k]=0;caught++;C.sfx('pick');tone(660,.12,'sine',.04);}else{seen[k]=nb(k);tone(300+seen[k]*60,.08,'triangle',.03);}
      paint();
      if(caught>=4){g.win('כל ארבעת הקוי נתפסו! האגם מתנצנץ בכתום.');return;}
      if(used>=MAXT){C.toast('נגמרו הנגיעות. הדגים התפזרו, מתחילים מחדש.');gen();}};})(i);
  rb.onclick=function(){if(!g.won)gen();};
  gen();
  g.solve=function(){g.win('כל ארבעת הקוי נתפסו! האגם מתנצנץ בכתום.');};
});

/* 2. g_rose: משוואת הפרחים - שלושה פרחים, לכל אחד ערך סודי; מפענחים מרמזים ואומרים כמה שווה סכום כולם */
variant('g_rose','flowereq',function(box,g){
  var E=['🌹','🌻','🌷'],v=[],guess=[5,5,5],tot,vb=[];
  var st=head(box,'🌹 משוואת הפרחים','לכל פרח ערך סודי בין 1 ל-9. פענחו את הערכים מהרמזים, כוונו את שלושת המספרים ולחצו "בדוק".');
  var clues=el('div','direction:rtl;font-size:17px;line-height:1.8;background:rgba(0,0,0,.25);border-radius:12px;padding:8px 12px;margin:8px 4px;text-align:center',null,box);
  var row=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box);
  function gen(){var a,b,c;do{a=1+R(9);b=1+R(9);c=1+R(9);}while(a===b||b===c||a===c);v=[a,b,c];tot=a+b+c;
    clues.textContent='';[E[0]+'+'+E[0]+'+'+E[0]+' = '+(3*a),E[0]+'+'+E[1]+'+'+E[1]+' = '+(a+2*b),E[1]+'+'+E[2]+'+'+E[2]+' = '+(b+2*c)].forEach(function(t){el('div','',t,clues);});
    guess=[5,5,5];paintV();}
  function paintV(){vb.forEach(function(x,i){x.textContent=guess[i];});}
  for(var i=0;i<3;i++)(function(i){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:6px',null,row);
    el('div','font-size:26px',E[i],col);
    var up=el('button',BT+'width:56px;height:48px;font-size:22px;background:#4a7a3a','▲',col),n=el('div','font-size:24px;font-weight:bold;min-width:56px;text-align:center;background:rgba(0,0,0,.3);border-radius:10px;padding:6px 0',null,col),dn=el('button',BT+'width:56px;height:48px;font-size:22px;background:#8a3a3a','▼',col);
    vb.push(n);up.onclick=function(){if(g.won)return;guess[i]=guess[i]>=9?1:guess[i]+1;paintV();};dn.onclick=function(){if(g.won)return;guess[i]=guess[i]<=1?9:guess[i]-1;paintV();};})(i);
  var ck=el('button',BT+'display:block;margin:10px auto;padding:10px 24px;min-height:48px;font-size:17px;background:#8a4a2a','✔ בדוק',box);
  ck.onclick=function(){if(g.won)return;if(guess[0]===v[0]&&guess[1]===v[1]&&guess[2]===v[2]){C.sfx('pick');g.win('הערכים נפוצחו! ערוגת הוורדים פורחת.');}else{C.toast('עוד לא. התחילו מהרמז הראשון: שלושה פרחים זהים.');tone(200,.2,'square',.03);}};
  gen();
  g.solve=function(){g.win('הערכים נפוצחו! ערוגת הוורדים פורחת.');};
});

/* 3. g_pond: שפירית מרחפת מעל המים בלולאת שמונה; לחיצה: מזנקת הצידה וחוזרת */
(function(){
  var cx=40.8,cz=-4.4,g=G(cx,1.0,cz,0),bd=M(0x2a9ad0,.4),wg=new T.MeshBasicMaterial({color:0xcfefff,transparent:true,opacity:.55,side:T.DoubleSide}),eye=M(0x1a3a1a,.5);
  var s=new T.Group();g.add(s);
  Bx(s,.34,.025,.025,bd,0,0,0);El(s,.035,.03,.03,bd,.19,0,0);El(s,.012,.012,.012,eye,.22,.015,.015);El(s,.012,.012,.012,eye,.22,.015,-.015);
  var wl=[];for(var k=0;k<4;k++){var w=Bx(s,.1,.004,.05,wg,.1-(k>>1)*.07,.01,(k%2?1:-1)*.07);wl.push(w);}
  var dash=0,phase=0;C.items.g61_dragonfly=function(){dash=gt+1.6;C.sfx('chat');C.toast('🪰 שפירית כחולה מזנקת הצידה ומיד חוזרת לרחף מעל המים.');tone(1400,.06,'sine',.02);tone(1900,.05,'sine',.02,.07);};
  var hh=hit('g61_dragonfly',cx,1.0,cz,1.3);
  anim('g_pond',function(t){var f=dash>t?4:1;phase+=.016*f;var px=Math.sin(phase*1.3)*1.6,pz=Math.sin(phase*2.6)*.8;
    g.position.set(cx+px,1.0+Math.sin(t*3)*.05,cz+pz);s.rotation.y=Math.atan2(-Math.cos(phase*2.6)*2.08*.8,Math.cos(phase*1.3)*1.3*1.6);
    for(var k=0;k<4;k++)wl[k].rotation.x=Math.sin(t*60+k)*.5;});
  F61('pond-dragonfly','g_pond');
})();

/* 4. g_rose: סביבון אבן ענק על כן עם נר; לחיצה: מסתובב והנר נדלק */
(function(){
  var X=22.4,Z=-8.3,g=G(X,0,Z,-.5),st=M(0x8a8a82,.95),gd=M(0xd8b048,.5),fl=new T.MeshBasicMaterial({color:0xffb030});
  Cy(g,.3,.1,st,0,.05,0);Cy(g,.14,.5,st,0,.35,0);
  var sp=new T.Group();sp.position.set(0,.85,0);g.add(sp);
  Bx(sp,.36,.36,.36,st,0,0,0);Cn(sp,.25,.3,st,0,-.32,0).rotation.x=PI;Cy(sp,.025,.2,gd,0,.28,0);
  for(var i=0;i<4;i++){var q=Bx(sp,.12,.12,.012,gd,0,0,0);var a=i*PI/2;q.position.set(Math.sin(a)*.185,0,Math.cos(a)*.185);q.rotation.y=a;}
  var fm=El(g,.035,.07,.035,fl,.22,.62,0);Cy(g,.02,.18,gd,.22,.53,0);fm.visible=false;
  var spin=0,lit=0;C.items.g61_stonetop=function(){spin=gt+3;lit=gt+8;C.sfx('chat');C.toast('סביבון אבן ענק מסתובב על הכן. נס גדול היה פה, והנר נדלק לרגע.');tone(520,.1,'triangle',.03);tone(660,.1,'triangle',.03,.1);tone(780,.14,'triangle',.03,.2);};
  hit('g61_stonetop',X,.8,Z,.6);
  anim('g_rose',function(t){var r=spin>t?(spin-t)/3:0;sp.rotation.y+=r*.35;sp.rotation.z=r*.12;fm.visible=lit>t;if(fm.visible)fm.scale.y=.07*(1+Math.sin(t*14)*.18);});
  F61('rose-stonetop','g_rose');
})();

/* 5. g_veg: דלעת ענקית שעכבר שדה מציץ ממנה דרך חור; לחיצה: העכבר מכרסם ומפיל פירורים */
(function(){
  var X=25.9,Z=-8.1,g=G(X,0,Z,.7),pk=M(0xd8782a,.8),sm=M(0x4a6a2a,.8),mk=M(0x9a8a78,.9),dk=M(0x1a0a00,.9),bk=M(0x111111,.6),pn=M(0xd89aa0,.8);
  El(g,.5,.38,.5,pk,0,.38,0);El(g,.36,.38,.5,pk,.17,.38,0);El(g,.36,.38,.5,pk,-.17,.38,0);Cy(g,.05,.15,sm,0,.78,0);
  El(g,.12,.1,.05,dk,.0,.28,.46);
  var ms=new T.Group();ms.position.set(0,.28,.4);g.add(ms);
  El(ms,.07,.06,.09,mk,0,0,0);El(ms,.03,.03,.03,mk,.05,.06,.0);El(ms,.03,.03,.03,mk,-.05,.06,0);El(ms,.015,.015,.015,pn,0,-.01,.1);El(ms,.01,.01,.01,bk,.03,.02,.08);El(ms,.01,.01,.01,bk,-.03,.02,.08);
  var cr=[];for(var i=0;i<4;i++)cr.push(El(g,.02,.012,.02,M(0xe8b868,.9),.15+i*.08,.012,.6+i*.05));
  var nib=0;C.items.g61_pumpmouse=function(){nib=gt+2.5;C.sfx('chat');C.toast('🐭 עכבר שדה מציץ מתוך הדלעת, מכרסם ומצחקק. פירורים נופלים על האדמה.');for(var k=0;k<4;k++)tone(1700-k*50,.04,'square',.012,k*.09);};
  hit('g61_pumpmouse',X,.4,Z+.1,.65);
  anim('g_veg',function(t){var o=nib>t,up=Math.max(0,Math.sin(t*.7))>.6||o;ms.position.z+=((up?.5:.3)-ms.position.z)*.08;ms.rotation.x=o?Math.sin(t*30)*.1:Math.sin(t*2)*.03;
    for(var i=0;i<4;i++)cr[i].visible=o||i<2;});
  F61('veg-pumpmouse','g_veg');
})();

/* 6. g_court: חבית גשם עם טיפה שנופלת וגלים; לחיצה: ניתזים טיפות */
(function(){
  var X=22.6,Z=2.6,g=G(X,0,Z,0),wd=M(0x6a4a2a,.9),mt=M(0x555560,.5),wt=new T.MeshBasicMaterial({color:0x6aaae0,transparent:true,opacity:.85}),rp=new T.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.6,side:T.DoubleSide});
  Cy(g,.32,.7,wd,0,.35,0);Cy(g,.335,.03,mt,0,.15,0);Cy(g,.335,.03,mt,0,.55,0);Cy(g,.26,.01,wt,0,.66,0);
  Cy(g,.02,.5,mt,.5,1.0,0);Bx(g,.5,.03,.03,mt,.25,1.25,0);
  var rg=new T.Mesh(new T.RingGeometry(.9,1,16),rp);rg.rotation.x=-PI/2;rg.position.y=.67;g.add(rg);
  var dr=new T.Mesh(GS,wt);dr.scale.set(.025,.04,.025);g.add(dr);
  var sp=[];for(var i=0;i<6;i++){var d=new T.Mesh(GS,wt);d.scale.set(.02,.02,.02);d.visible=false;g.add(d);sp.push(d);}
  var spl=0;C.items.g61_rainbarrel=function(){spl=gt+1.2;C.sfx('chat');C.toast('חבית גשם ישנה מתמלאת טיפה אחרי טיפה. פלופ, פלופ.');tone(900,.05,'sine',.03);tone(650,.08,'sine',.03,.08);};
  hit('g61_rainbarrel',X,.5,Z,.55);
  anim('g_court',function(t){var u=(t*.9)%1;dr.position.set(0,1.25-u*u*.58,0);dr.visible=u<.97;rg.scale.setScalar(Math.max(.01,u<.5?.1+u*.45:.01));rg.visible=u<.5;
    var q=spl-t;for(var i=0;i<6;i++){if(q>0){var a=1-q/1.2,ang=i*1.05;sp[i].visible=true;sp[i].position.set(Math.cos(ang)*a*.25,.67+Math.sin(a*PI)*.35,Math.sin(ang)*a*.25);}else sp[i].visible=false;}});
  F61('court-rainbarrel','g_court');
})();
}catch(e){console.warn('r61_garden',e);}
});
