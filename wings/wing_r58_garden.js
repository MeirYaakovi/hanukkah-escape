/* wing_r58_garden: 2 משחקי חדר (g_court מי שבר את האגרטל, g_orchard מאזני הפרדס; CASTLE.r58force=true כופה) + 5 עצמים (צב, פעמוני רוח, קיפוד, פטריות זוהרות, מתז מים). */
addWing('r58_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.userData.r58skip=true;grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r58:garden:'+id);}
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
function F58(key,room){C.feat=C.feat||{};C.feat['garden_r58_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR58&&!C.r58force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR58=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r58games=C.r58games||{})[id]=nf;F58('game_'+key,id);
}





/* 1. g_court: מי שבר את האגרטל - חידת היגיון (בדיוק אחד משקר) */
variant('g_court','vasesuspect',function(box,g){
  var N=['החתול','הכלב','הציפור','הארנב'],E4=['🐱','🐶','🐦','🐰'],rd=0,culprit=0,bt=[];
  head(box,'🏺 מי שבר את האגרטל?','אגרטל המזרקה נשבר. ארבעה חשודים, וכל אחד טוען משהו. בדיוק אחד מהם משקר. מי השובר? שתי חידות.');
  var st=el('div','direction:rtl;font-size:15px;line-height:1.7;background:rgba(0,0,0,.25);border-radius:12px;padding:8px 12px;margin:8px 4px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-width:280px;margin:8px auto',null,box);
  function R(n){return Math.floor(Math.random()*n);}
  function truths(sx,c){var t=0;sx.forEach(function(s){if((s.j===c)!==s.neg)t++;});return t;}
  function uniq(sx){var cs=[];for(var c=0;c<4;c++)if(truths(sx,c)===3)cs.push(c);return cs.length===1?cs[0]:-1;}
  function gen(){var sx,k,i,j,c=-1,tries=0;
    do{sx=[];for(i=0;i<4;i++){do{j=R(4);}while(j===i);sx.push({j:j,neg:Math.random()<.5});}c=uniq(sx);tries++;}while(c<0&&tries<400);
    if(c<0){sx=[{j:1,neg:true},{j:2,neg:false},{j:2,neg:true},{j:2,neg:false}];c=uniq(sx);}
    culprit=c;st.textContent='';
    sx.forEach(function(s,i2){el('div','',E4[i2]+' '+N[i2]+': "'+(s.neg?'זה לא היה '+N[s.j]+'.':'זה היה '+N[s.j]+'.')+'"',st);});
    bt.forEach(function(b,k2){b.onclick=function(){if(g.won)return;if(k2===culprit){C.sfx('pick');rd++;if(rd>=2)g.win('השובר נתפס! האגרטל יודבק והמזרקה שבה לזרום.');else{C.toast('נכון! עוד חידה אחת.');gen();}}else{C.toast('אם זה הוא, יותר מאחד משקר. נסו שוב');tone(200,.2,'square',.03);}};});}
  for(var i=0;i<4;i++){var b=el('button',BT+'height:52px;font-size:18px;font-weight:bold;background:#5a3a6a',E4[i]+' '+N[i],wrap);bt.push(b);}
  gen();
  g.solve=function(){g.win('השובר נתפס! האגרטל יודבק והמזרקה שבה לזרום.');};
});

/* 2. g_orchard: מאזני הפרדס - מוצאים את התפוח הכבד */
variant('g_orchard','appleweigh',function(box,g){
  var L='אבגדהוזחט',st=[],heavy=0,used=0,guess=false,ab=[],att=0,MAXW=3;
  function R(n){return Math.floor(Math.random()*n);}
  head(box,'🍎 מאזני הפרדס','תשעה תפוחים נראים זהים, אבל אחד כבד יותר. לחצו על תפוח כדי לשים אותו בכף השמאלית, בימנית או להוריד. יש שלוש שקילות בלבד.');
  var info=el('div','direction:rtl;text-align:center;font-size:15px;background:rgba(0,0,0,.25);border-radius:12px;padding:8px;margin:6px 4px;line-height:1.6',null,box);
  var res=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:24px;margin:6px 0',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:270px;margin:8px auto',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0',null,box);
  var wb=el('button',BT+'padding:10px 16px;font-size:16px;background:#3a6a8a','⚖️ שקול',row),gb=el('button',BT+'padding:10px 16px;font-size:16px;background:#8a4a2a','🎯 זה הכבד',row);
  function reset(){st=[0,0,0,0,0,0,0,0,0];used=0;guess=false;heavy=R(9);paint();res.textContent='';}
  function paint(){var l=[],r=[];st.forEach(function(s,i){if(s===1)l.push(L[i]);if(s===2)r.push(L[i]);});
    info.textContent='כף שמאל: '+(l.join(' ')||'ריקה')+'  |  כף ימין: '+(r.join(' ')||'ריקה')+'  |  שקילות שנותרו: '+(MAXW-used);
    ab.forEach(function(b,i){b.style.background=guess?'#8a4a2a':st[i]===1?'#3a6a8a':st[i]===2?'#8a3a6a':'#4a7a3a';b.textContent='🍎'+L[i];});
    gb.style.opacity=guess?'1':'.7';}
  for(var i=0;i<9;i++)(function(i){var b=el('button',BT+'height:54px;font-size:18px;font-weight:bold',null,wrap);ab.push(b);
    b.onclick=function(){if(g.won)return;
      if(guess){if(i===heavy){C.sfx('pick');g.win('התפוח הכבד נמצא! הפרדס מכריז על קציר מוצלח.');}else{att++;C.toast('זה לא התפוח הכבד. מערבבים מחדש.');tone(200,.2,'square',.03);reset();}return;}
      st[i]=(st[i]+1)%3;paint();};})(i);
  wb.onclick=function(){if(g.won)return;var ls=0,rs=0,ln=0,rn=0;st.forEach(function(s,i){var w=i===heavy?2:1;if(s===1){ls+=w;ln++;}if(s===2){rs+=w;rn++;}});
    if(!ln||ln!==rn){C.toast('שמו אותו מספר תפוחים בכל כף');return;}
    if(used>=MAXW){C.toast('נגמרו השקילות. נחשו!');return;}
    used++;res.textContent=ls===rs?'⚖️ שתי הכפות שוות':ls>rs?'⬅️ הכף השמאלית כבדה יותר':'➡️ הכף הימנית כבדה יותר';tone(330,.1,'triangle',.04);
    st=[0,0,0,0,0,0,0,0,0];if(used>=MAXW)guess=true;paint();};
  gb.onclick=function(){if(g.won)return;guess=!guess;paint();};
  reset();
  g.solve=function(){g.win('התפוח הכבד נמצא! הפרדס מכריז על קציר מוצלח.');};
});

/* 3. g_court: צב על אבן שטוחה */
(function(){
  var X=17.6,Z=4.0,g=G(X,0,Z,.6),sl=M(0x8a8a80,.95),sh=M(0x6a7a3a,.8),pat=M(0x4a5a2a,.8),sk=M(0x9aaa5a,.8),bk=M(0x111111,.6);
  Cy(g,.38,.07,sl,0,.035,0);
  var by=new T.Group();by.position.set(0,.07,0);g.add(by);
  El(by,.2,.1,.16,sh,0,.06,0);El(by,.12,.03,.1,pat,0,.14,0);
  var hd=new T.Group();hd.position.set(.18,.06,0);by.add(hd);El(hd,.05,.04,.04,sk,.04,0,0);El(hd,.008,.008,.008,bk,.08,.015,.025);El(hd,.008,.008,.008,bk,.08,.015,-.025);
  El(by,.05,.03,.04,sk,.12,.02,.12);El(by,.05,.03,.04,sk,.12,.02,-.12);El(by,.05,.03,.04,sk,-.12,.02,.12);El(by,.05,.03,.04,sk,-.12,.02,-.12);
  var hide=0;C.items.g58_turtle=function(){hide=gt+3;C.sfx('chat');C.toast('🐢 צב זקן מתחמם על האבן. כשנוגעים בו הוא מכניס את הראש פנימה.');tone(260,.12,'sine',.025);tone(200,.14,'sine',.025,.12);};
  hit('g58_turtle',X,.3,Z,.5);
  anim(function(t){var h=hide>t;var e=h?-.05:.04+Math.max(0,Math.sin(t*.5))*.06;hd.position.x+=(.18+e-hd.position.x)*.1;hd.position.y=.06+Math.sin(t*1.2)*.004;});
  F58('court-turtle','g_court');
})();

/* 4. g_orchard: פעמוני רוח על עמוד */
(function(){
  var X=31.0,Z=9.5,g=G(X,0,Z,0),wd=M(0x6a4a2a,.9),mt=M(0xc8c8d0,.3),st=[],rg=M(0xd8b048,.5);
  Cy(g,.05,2,wd,0,1,0);Bx(g,.7,.04,.04,wd,.33,2.0,0);Cy(g,.18,.03,wd,0,.015,0);
  var sw=new T.Group();sw.position.set(.6,1.98,0);g.add(sw);
  var lens=[.6,.8,.5,.7,.9];
  for(var i=0;i<5;i++){var p=new T.Group();p.position.set(-.2+i*.1,0,(i%2?.05:-.05));sw.add(p);Cy(p,.008,.3,M(0x888888,.6),0,-.1,0);var t=Cy(p,.018,lens[i]*.4,mt,0,-.3-lens[i]*.2,0);st.push(p);}
  El(sw,.05,.015,.05,rg,.0,-.5,0);
  var rg1=0;C.items.g58_windchime=function(){rg1=gt+4;C.sfx('chat');C.toast('🎐 פעמוני רוח מצלצלים בעדינות. הרוח מנשבת בין העצים.');[660,784,880,988,1175].forEach(function(f,k){tone(f,.5,'sine',.03,k*.12);});};
  hit('g58_windchime',X+.4,1.5,Z,.7);
  anim(function(t){var a=Math.max(0,rg1-t)/4;for(var i=0;i<5;i++){st[i].rotation.z=Math.sin(t*(2+i*.4)+i)*(.05+a*.35);st[i].rotation.x=Math.cos(t*(1.7+i*.3))*(.03+a*.2);}});
  F58('orchard-windchime','g_orchard');
})();

/* 5. g_orchard: קיפוד מתגלגל */
(function(){
  var X=41.3,Z=3.9,g=G(X,0,Z,.8),bd=M(0x6a4a2a,.9),sp=M(0x3a2a1a,.9),sn=M(0xd8b890,.8),bk=M(0x111111,.6);
  var by=new T.Group();by.position.set(0,.12,0);g.add(by);
  El(by,.2,.12,.14,bd,0,0,0);
  for(var i=0;i<14;i++){var a=(i/14)*PI*1.2+.2,b2=(i%3-1)*.5;var c=Cn(by,.025,.1,sp,-Math.cos(a)*.12-.04,Math.sin(a)*.1+.02,Math.sin(b2)*.1);c.rotation.z=a-PI/2+.2;}
  var hd=new T.Group();hd.position.set(.2,-.03,0);by.add(hd);El(hd,.08,.06,.06,sn,0,0,0);El(hd,.012,.012,.012,bk,.07,.02,.03);El(hd,.012,.012,.012,bk,.07,.02,-.03);El(hd,.015,.012,.015,bk,.09,-.005,0);
  var cu=0;C.items.g58_hedgehog=function(){cu=gt+3;C.sfx('chat');C.toast('🦔 קיפוד מתכדר לכדור קוצים. תנו לו רגע והוא יציץ שוב.');tone(700,.06,'triangle',.025);tone(450,.1,'triangle',.025,.08);};
  hit('g58_hedgehog',X,.25,Z,.5);
  anim(function(t){var c=cu>t;hd.position.x+=((c?.04:.2+Math.sin(t*1.5)*.02)-hd.position.x)*.12;hd.rotation.z=c?0:Math.sin(t*3)*.08;by.scale.y+=((c?1.25:1)-by.scale.y)*.1;});
  F58('orchard-hedgehog','g_orchard');
})();

/* 7. g_veg: מתז מים מסתובב */
(function(){
  var X=30.3,Z=-1.1,g=G(X,0,Z,0),mt=M(0x8a8a90,.4),brs=M(0xb08a30,.4),wm=new T.MeshBasicMaterial({color:0x9ad4ff,transparent:true,opacity:.7});
  Cy(g,.07,.12,mt,0,.06,0);
  var arm=new T.Group();arm.position.y=.13;g.add(arm);Bx(arm,.34,.02,.02,brs,0,0,0);
  var dr=[],dg=new T.SphereGeometry(1,5,4);
  for(var i=0;i<10;i++){var m=new T.Mesh(dg,wm);m.scale.set(.018,.018,.018);arm.add(m);dr.push(m);}
  var sp=0;C.items.g58_sprinkler=function(){sp=gt+4;C.sfx('chat');C.toast('💦 מתז מים מסתובב משקה את הירקות. צ׳יק צ׳יק צ׳יק.');for(var k=0;k<5;k++)tone(1500-k*60,.04,'square',.015,k*.09);};
  hit('g58_sprinkler',X,.2,Z,.5);
  anim(function(t){var f=sp>t?3:1;arm.rotation.y=t*2.4*f;for(var i=0;i<10;i++){var u=((t*1.1*f+i/10)%1),side=i%2?1:-1;dr[i].position.set(side*(.17+u*.55),Math.sin(u*PI)*.35,0);}});
  F58('veg-sprinkler','g_veg');
})();
}catch(e){console.warn('r58_garden',e);}
});
