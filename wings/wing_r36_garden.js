/* wing_r36_garden: ריצה 33 - הגן. 2 משחקי חדר (g_orchard מי גנב את התפוח, g_rose מקצב הוורדים; 50/50 מול הקיים, CASTLE.r36force כופה) + 4 עצמים (שרוול רוח, יבחושות, שלט אורווה, עפיפון). */
addWing('r36_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r36=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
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
function F33(key,room){C.feat=C.feat||{};C.feat['garden_r36_'+key]=room;C.feats=C.feats||[];C.feats.push('r36:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r36force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR36=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F33('game_'+key,id);
}

/* משחק 1. g_orchard: "מי גנב את התפוח" - ארבעה חשודים, כל אחד טוען משהו, בדיוק טענה אחת נכונה */
variant('g_orchard','apple-thief',function(box,g){
  var NM=['דני','רותי','אבי','נועה'],th,S;
  function gen(){for(var tries=0;tries<500;tries++){var s=[];for(var i=0;i<4;i++)s.push([Math.floor(Math.random()*4),Math.random()<.5]);
    var sol=[];for(var t=0;t<4;t++){var tr=0;s.forEach(function(x){if((x[0]===t)===x[1])tr++;});if(tr===1)sol.push(t);}
    if(sol.length===1)return {s:s,t:sol[0]};}
    return {s:[[0,true],[0,false],[1,false],[2,false]],t:0};}
  var r=gen();S=r.s;th=r.t;
  head(box,'🍎 מי גנב את התפוח','תפוח הזהב נעלם מהפרדס. ארבעה חשודים, וכל אחד אומר משפט. בדיוק משפט אחד מהם אמת, והשאר שקר. מצאו מי הגנב ולחצו על שמו.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var wrap=el('div','direction:rtl;margin:8px 0',null,box);
  S.forEach(function(x,i){el('div','background:#2a3a22;border-radius:10px;padding:6px 10px;margin:4px 0;font-size:15px;line-height:1.4',NM[i]+': "'+NM[x[0]]+(x[1]?' הוא הגנב"':' אינו הגנב"'),wrap);});
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:rtl;margin:8px 0',null,box),tries=0;
  NM.forEach(function(n,i){var b=el('button',BT+'width:80px;height:44px;font-size:16px;background:#8a3a20','🕵️ '+n,row);b.onclick=function(){pick(i);};});
  function pick(i,sync){if(g.won)return;
    if(i===th){var m='נכון! '+NM[th]+' מתוודה, והתפוח חוזר לענף. הפרדס נושם לרווחה.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},300));}
    else{C.sfx('bad');tries++;st.textContent='לא הוא. בדקו שוב: רק משפט אחד אמת. ניסיונות: '+tries;}}
  g.solve=function(){pick(th,true);};
});

/* משחק 2. g_rose: "מקצב הוורדים" - ארבעה ורדים מהבהבים בצלילים, חוזרים על הרצף (5 סיבובים) */
variant('g_rose','rose-rhythm',function(box,g){
  var CL=['#d02030','#e8c020','#d060b0','#f0f0f0'],FR=[262,330,392,523],seq=[],L=5,pos=0,busy=true;
  for(var i=0;i<L;i++)seq.push(Math.floor(Math.random()*4));
  head(box,'🌹 מקצב הוורדים','ארבעה ורדים מהבהבים וצלצלים בסדר מסוים. חכו שהרצף יסתיים, ואז לחצו על הוורדים באותו סדר. בכל סיבוב הרצף מתארך.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box),lv=1;
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:10px 0',null,box),bs=[];
  for(var j=0;j<4;j++)(function(j){var b=el('button',BT+'width:70px;height:70px;font-size:30px;background:'+CL[j]+';opacity:.45',null,row);b.textContent='🌹';bs.push(b);b.onclick=function(){tap(j);};})(j);
  function flash(j){bs[j].style.opacity='1';tone(FR[j],.25,'triangle',.06);g.tm.push(setTimeout(function(){bs[j].style.opacity='.45';},280));}
  function play(){busy=true;pos=0;st.textContent='צופים... סיבוב '+lv+' מתוך '+L;for(var k=0;k<lv;k++)(function(k){g.tm.push(setTimeout(function(){if(!g.dead)flash(seq[k]);},500+k*600));})(k);
    g.tm.push(setTimeout(function(){busy=false;st.textContent='תורכם! חזרו על '+lv+' ורדים';},500+lv*600));}
  function tap(j,sync){if(g.won||busy)return;flash(j);
    if(j!==seq[pos]){C.sfx('bad');lv=1;st.textContent='טעות. מתחילים מחדש.';busy=true;g.tm.push(setTimeout(play,900));return;}
    pos++;if(pos===lv){if(lv===L){var m='הרצף שלם! הוורדים פורחים בצלילים ומתכופפים בהערכה.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},400));}else{lv++;busy=true;st.textContent='יפה!';g.tm.push(setTimeout(play,900));}}}
  g.tm.push(setTimeout(play,600));
  g.solve=function(){busy=false;for(var l=1;l<=L;l++){lv=l;pos=0;for(var k=0;k<l;k++){busy=false;tap(seq[k],true);}}};
});

/* 3. g_court: שרוול רוח על עמוד; לחיצה: משב רוח מרים אותו */
(function(){
  var X=16.6,Z=9.2,g=G(X,0,Z,.3),wd=M(0x8a5a30,.85),rd=M(0xe84a20,.8),wh=M(0xf4f4f0,.8);
  Cy(g,.04,2,wd,0,1,0);var sw=new T.Group();sw.position.set(0,2,0);g.add(sw);
  for(var i=0;i<4;i++){var s=Cy(sw,.17-i*.03,.2,i%2?wh:rd,.12+i*.2,0,0);s.rotation.z=PI/2;}
  var k0=0;
  C.items.g36_windsock=function(){k0=gt+3;C.sfx('chat');C.toast('🌬️ משב רוח! שרוול הרוח מזדקף ומצביע מזרחה. לפי הדגל, מזג האוויר מושלם לסופגניות.');tone(220,.5,'sawtooth',.02);tone(300,.5,'sawtooth',.02,.2);};
  hit('g36_windsock',X,1.9,Z,.55);
  anim(function(t){var q=Math.max(0,(k0-t)/3);sw.rotation.z=-.5*(1-q)+(-.02)*q*0;sw.rotation.z=-(.55-.5*q)+Math.sin(t*3)*.05*(1+q);sw.rotation.y=Math.sin(t*.5)*.3;});
  F33('windsock','g_court');
})();

/* 4. g_rose: חיפושיות על גבעול; לחיצה: מרימות כנפיים ופורחות */
(function(){
  var X=19.6,Z=-4.6,g=G(X,0,Z,0),gn=M(0x3a8a2a,.85),rd=M(0xd82020,.5),bk=M(0x111111,.6);
  Cy(g,.03,.9,gn,0,.45,0);var bs=[];
  for(var i=0;i<3;i++){var b=new T.Group();b.position.set(0,.25+i*.28,0);b.rotation.y=i*2.1;g.add(b);var sh=El(b,.06,.04,.08,rd,.05,0,0);El(b,.03,.03,.03,bk,.05,0,.08);El(b,.008,.02,.04,bk,.05,.04,0);bs.push([b,sh]);}
  var k0=0;
  C.items.g36_ladybugs=function(){k0=gt+3;C.sfx('chat');C.toast('🐞 שלוש חיפושיות מונות את הנקודות שלהן ומתווכחות על הסכום. בסוף כולן פורחות לעבר הוורדים.');for(var i=0;i<3;i++)tone(1000+i*200,.05,'sine',.02,i*.1);};
  hit('g36_ladybugs',X,.7,Z,.45);
  anim(function(t){var q=Math.max(0,(k0-t)/3);bs.forEach(function(e,i){e[0].position.y=.25+i*.28+(q>0?Math.sin((1-q)*PI)*.35:0)+Math.sin(t*.8+i)*.01;e[0].rotation.y=i*2.1+(q>0?(1-q)*PI*4:t*.2);e[1].scale.y=.04+(q>0?Math.abs(Math.sin(t*20+i))*.03:0);});});
  F33('ladybugs','g_rose');
})();

/* 5. g_stable: שלט עץ תלוי שמתנדנד; לחיצה: מסתובב */
(function(){
  var X=36.0,Z=22.0,g=G(X,0,Z,-.4),wd=M(0x8a5a30,.85),pl=M(0xc8a060,.8),ch=M(0x333333,.5,.6);
  Cy(g,.05,1.9,wd,0,.95,0);Bx(g,.9,.06,.06,wd,.4,1.85,0);
  var sg=new T.Group();sg.position.set(.7,1.85,0);g.add(sg);Bx(sg,.02,.2,.02,ch,-.2,-.1,0);Bx(sg,.02,.2,.02,ch,.2,-.1,0);Bx(sg,.55,.3,.04,pl,0,-.35,0);Bx(sg,.4,.04,.05,wd,0,-.35,0);Bx(sg,.12,.12,.05,ch,0,-.35,0).scale.set(.12,.14,.06);
  var k0=0;
  C.items.g36_sign=function(){k0=gt+3;C.sfx('chat');C.toast('🪧 השלט חורק ומסתובב. עליו מצויר סוס מחייך, וממש מתחת: "הכניסה לסוסים בלבד, חמורים בתור".');tone(300,.15,'square',.02);tone(260,.2,'square',.02,.25);};
  hit('g36_sign',X+.5,1.5,Z-.2,.55);
  anim(function(t){var q=Math.max(0,(k0-t)/3);sg.rotation.z=Math.sin(t*1.3)*.04+(q>0?Math.sin((1-q)*14)*.4*q:0);sg.rotation.y=q>0?(1-q)*PI*2:0;});
  F33('sign','g_stable');
})();

/* 6. g_orchard: עפיפון על חוט שמתנופף; לחיצה: מטפס גבוה */
(function(){
  var X=28.4,Z=4.6,g=G(X,0,Z,0),wd=M(0x8a5a30,.85),rd=M(0xe83a2a,.8),bl=M(0x2a6ac8,.8),tl=M(0xe8d060,.8);
  Cy(g,.04,2.4,wd,0,1.2,0);var kt=new T.Group();kt.position.set(0,2.4,0);g.add(kt);
  var d=Bx(kt,.4,.4,.02,rd,0,0,0);d.rotation.z=PI/4;var d2=Bx(kt,.2,.2,.025,bl,0,0,0);d2.rotation.z=PI/4;
  for(var i=0;i<3;i++)El(kt,.05,.03,.01,tl,0,-.34-i*.16,0);
  var k0=0;
  C.items.g36_kite=function(){k0=gt+3;C.sfx('chat');C.toast('🪁 העפיפון מטפס גבוה עם הרוח וחוזר. מישהו קשר אותו לענף, כי לא סומכים עליו.');tone(500,.1,'sine',.03);tone(700,.1,'sine',.03,.12);tone(900,.1,'sine',.03,.24);};
  hit('g36_kite',X,1.9,Z,.55);
  anim(function(t){var q=Math.max(0,(k0-t)/3),u=q>0?Math.sin((1-q)*PI):0;kt.position.set(Math.sin(t*.9)*.2+u*.3,2.4+u*.6+Math.sin(t*1.4)*.08,0);kt.rotation.z=Math.sin(t*1.1)*.2;kt.rotation.y=Math.sin(t*.6)*.3;});
  F33('kite','g_orchard');
})();
}catch(e){console.warn('r36_garden',e);}
});
