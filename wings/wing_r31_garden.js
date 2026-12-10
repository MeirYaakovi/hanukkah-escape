/* wing_r31_garden: ריצה 29 - הגן. 2 משחקי חדר חדשים (g_veg ערוגות מתהפכות, g_green מגדל העציצים; 50/50 מול הקיים, CASTLE.r31force=true כופה) + 4 עצמים (צב, תפוח נופל, קיפוד, אמבט ציפורים). */
addWing('r31_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r31=1;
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
function F29(key,room){C.feat=C.feat||{};C.feat['garden_r31_'+key]=room;C.feats=C.feats||[];C.feats.push('r31:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r31force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR31=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F29('game_'+key,id);
}


/* משחק 1. g_veg: "ערוגות מתהפכות" - לוח 3x3 של ערוגות; לחיצה מהפכת את הערוגה ושכנותיה (למעלה/למטה/ימין/שמאל). צריך שכל הערוגות יפרחו */
variant('g_veg','flip-beds',function(box,g){
  head(box,'🌷 ערוגות מתהפכות','תשע ערוגות, חלקן פורחות וחלקן יבשות. לחיצה על ערוגה הופכת אותה ואת שכנותיה שמעליה, מתחתיה ולצדיה. הפרחים צריכים לפרוח בכל הערוגות.');
  var N=3,on=[],hist=[],st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box),moves=0;
  var gr=el('div','display:grid;grid-template-columns:repeat(3,70px);gap:5px;justify-content:center;direction:ltr;margin:8px auto',null,box),cells=[];
  for(var i=0;i<9;i++)on.push(true);
  function flip(k){var r=(k/N)|0,c=k%N;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<N&&cc>=0&&cc<N){var q=rr*N+cc;on[q]=!on[q];}});}
  var cnt=3+Math.floor(Math.random()*3);for(var s=0;s<cnt;s++){var k=Math.floor(Math.random()*9);flip(k);hist.push(k);}
  if(on.every(function(v){return v;})){flip(4);hist.push(4);}
  function paint(){cells.forEach(function(b,k){b.textContent=on[k]?'🌷':'🥀';b.style.background=on[k]?'#2f7a3a':'#6a4a2a';});var n=on.filter(Boolean).length;st.textContent='פורחות: '+n+' מתוך 9 · מהלכים: '+moves;}
  function tap(k,sync){if(g.won)return;flip(k);moves++;C.sfx('pick');paint();
    if(on.every(function(v){return v;})){var m='כל הערוגות פורחות בבת אחת. הדחליל מוחא כפיים בשקט, כדי לא להפחיד את העורבים.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}}
  for(var q=0;q<9;q++)(function(q){var b=el('button',BT+'height:66px;font-size:30px;border-radius:12px',null,gr);cells.push(b);b.onclick=function(){tap(q);};})(q);
  paint();
  g.solve=function(){hist.slice().forEach(function(k){if(!g.won)tap(k,true);});};
});

/* משחק 2. g_green: "מגדל העציצים" - מעבירים 3 עציצים בגדלים שונים מעמוד לעמוד, אחד בכל פעם, בלי להניח גדול על קטן */
variant('g_green','pot-tower',function(box,g){
  head(box,'🪴 מגדל העציצים','שלושה עציצים בגדלים שונים עומדים על המדף השמאלי. העבירו אותם למדף הימני, עציץ אחד בכל פעם ורק את העליון, ולעולם לא עציץ גדול על קטן ממנו. לחצו מדף כדי לבחור מאיפה, ואז מדף כדי לאן.');
  var pegs=[[3,2,1],[],[]],from=-1,moves=0,st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box),cols=[];
  for(var p=0;p<3;p++)(function(p){var c=el('button',BT+'flex:1;min-height:170px;background:#3a2a1a;display:flex;flex-direction:column-reverse;align-items:center;gap:3px;padding:6px 2px',null,row);cols.push(c);c.onclick=function(){tap(p);};})(p);
  function paint(){cols.forEach(function(c,p){c.textContent='';c.style.outline=from===p?'3px solid #ffe9b0':'none';pegs[p].forEach(function(d){el('div','height:26px;width:'+(26+d*22)+'px;background:'+['','#d98a4a','#b4623a','#8a3f22'][d]+';border-radius:6px 6px 12px 12px;font-size:14px;text-align:center;line-height:26px','🪴',c);});});
    st.textContent='מהלכים: '+moves+(from>=0?' · נבחר מדף '+(from===0?'שמאלי':from===1?'אמצעי':'ימני'):'');}
  function tap(p,sync){if(g.won)return;
    if(from<0){if(!pegs[p].length){C.sfx('bad');return;}from=p;C.sfx('pick');paint();return;}
    if(from===p){from=-1;paint();return;}
    var top=pegs[from][pegs[from].length-1],dst=pegs[p],dt=dst[dst.length-1];
    if(dt!==undefined&&dt<top){C.sfx('bad');st.textContent='אי אפשר להניח עציץ גדול על קטן. נסו שוב.';from=-1;if(!sync)setTimeout(paint,900);else paint();return;}
    pegs[from].pop();dst.push(top);from=-1;moves++;C.sfx('pick');paint();
    if(pegs[2].length===3){var m='כל העציצים עברו למדף השני בלי שאף אחד נפל. הגנן מרגיש שהוא סידר את חייו.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}}
  paint();
  g.solve=function(){pegs=[[3,2,1],[],[]];from=-1;moves=0;[[0,2],[0,1],[2,1],[0,2],[1,0],[1,2],[0,2]].forEach(function(m){tap(m[0],true);tap(m[1],true);});};
});

/* 1. g_pond: צב על אבן בגדה; לחיצה: מכניס ראש ושוב מוציא */
(function(){
  var X=37.4,Z=-0.9,g=G(X,0,Z,-.6),sh=M(0x4a6a2a,.7),sk=M(0x8a9a5a,.8),st=M(0x8a8780,.95),dk=new T.MeshBasicMaterial({color:0x111111});
  El(g,.5,.16,.4,st,0,.08,0);
  var body=new T.Group();body.position.set(0,.22,0);g.add(body);El(body,.28,.15,.22,sh,0,.05,0);
  for(var i=0;i<3;i++)El(body,.1,.02,.08,M(0x3a5a1e,.8),-.12+i*.12,.19,0);
  var hd=new T.Group();hd.position.set(.28,.06,0);body.add(hd);El(hd,.08,.06,.06,sk,.05,0,0);El(hd,.012,.012,.012,dk,.1,.02,.04);El(hd,.012,.012,.012,dk,.1,.02,-.04);
  var k0=0;
  C.items.g31_turtle=function(){k0=gt+3;C.sfx('chat');C.toast('🐢 הצב מכניס את הראש פנימה, מחכה קצת, ואז מציץ החוצה לראות אם עוד עומדים שם. הוא לא ממהר. אף פעם.');tone(200,.15,'sine',.04);tone(150,.2,'sine',.04,.35);};
  hit('g31_turtle',X,.3,Z,.55);
  anim(function(t){var q=(k0-t)/3,out=q>0?(q>.75?1-(1-q)*4:q>.3?0:(.3-q)/.3):1;hd.position.x=.28-.2*(1-out);hd.scale.setScalar(.4+.6*out);body.rotation.z=Math.sin(t*.7)*.02;});
  F29('turtle','g_pond');
})();

/* 2. g_orchard: עץ תפוח צעיר; לחיצה: תפוח נופל ומקפץ על הדשא */
(function(){
  var X=30.8,Z=6.4,g=G(X,0,Z,0),br=M(0x6a4a2a,.9),gn=M(0x3a8a2a,.85),rd=M(0xd02a20,.5);
  Cy(g,.07,1.1,br,0,.55,0);El(g,.55,.4,.55,gn,0,1.35,0);El(g,.35,.28,.35,M(0x4a9a30,.85),.25,1.1,.15);
  El(g,.06,.06,.06,rd,-.2,1.0,.3);El(g,.06,.06,.06,rd,.3,1.2,-.2);
  var ap=El(g,.07,.07,.07,rd,.1,1.0,.38);Cy(g,.006,.03,br,.1,1.07,.38).visible=true;
  var k0=0;
  C.items.g31_apple=function(){k0=gt+2.5;C.sfx('pick');C.toast('🍎 תפוח נשמט מהענף, מקפץ פעמיים על הדשא ומתגלגל בעצלות. העץ מעמיד פנים שזה לא הוא.');tone(520,.05,'sine',.04);tone(300,.08,'sine',.04,.45);tone(280,.06,'sine',.03,.8);};
  hit('g31_apple',X,1.0,Z,.7);
  anim(function(t){var q=(k0-t)/2.5;if(q>0){var u=1-q,y;if(u<.35){var v=u/.35;y=1.0-v*v*.95;}else if(u<.6){var w=(u-.35)/.25;y=.05+Math.abs(Math.sin(w*PI))*.28;}else{var w2=(u-.6)/.4;y=.05+Math.abs(Math.sin(w2*PI))*.08*(1-w2);}
    ap.position.set(.1+Math.max(0,u-.35)*.8,y,.38+Math.max(0,u-.35)*.3);}else if(k0>0&&q<=0&&q>-.05){ap.position.set(.1,1.0,.38);}else{ap.position.set(.1,1.0,.38);}});
  F29('apple','g_orchard');
})();

/* 3. g_rose: קיפוד בין הוורדים; לחיצה: מתגלגל לכדור קוצני */
(function(){
  var X=21.5,Z=-1.0,g=G(X,0,Z,.9),bd=M(0x5a4030,.95),fc=M(0xc8a880,.9),dk=new T.MeshBasicMaterial({color:0x111111});
  var bo=new T.Group();bo.position.set(0,.16,0);g.add(bo);
  El(bo,.28,.18,.2,bd,0,.04,0);
  for(var i=0;i<9;i++){var a=-1.1+i*.28;var sp=Cn(bo,.03,.14,M(0x2a1e14,.9),Math.sin(a)*.2-.02,.08+Math.cos(a)*.14,(i%3-1)*.07);sp.rotation.z=-a*.9;}
  var hd=new T.Group();hd.position.set(.26,-.05,0);bo.add(hd);El(hd,.1,.07,.07,fc,.03,0,0);El(hd,.02,.02,.02,dk,.12,-.01,0);El(hd,.012,.012,.012,dk,.07,.03,.05);El(hd,.012,.012,.012,dk,.07,.03,-.05);
  var k0=0;
  C.items.g31_hedgehog=function(){k0=gt+3;C.sfx('chat');C.toast('🦔 הקיפוד מתכנס לכדור קוצני ומתגלגל קצת הצידה. אחרי רגע הוא מציץ אחד עין אחת. "אתם עוד כאן?"');tone(700,.06,'triangle',.03);tone(500,.08,'triangle',.03,.2);};
  hit('g31_hedgehog',X,.3,Z,.5);
  anim(function(t){var q=(k0-t)/3,c=q>0?(q>.85?(1-q)/.15:q>.25?1:q/.25):0;hd.scale.setScalar(1-.75*c);hd.position.x=.26-.2*c;bo.rotation.z=-c*.15+Math.sin(t*1.3)*.015;bo.position.x=Math.sin(Math.max(0,1-q)*PI)*(q>0?.12:0);bo.scale.set(1-.15*c,1+.1*c,1);});
  F29('hedgehog','g_rose');
})();

/* 4. g_court: אמבט ציפורים; לחיצה: דרור מתיז מים */
(function(){
  var X=14.2,Z=12.6,g=G(X,0,Z,.4),st=M(0xa8a8a0,.9),wt=new T.MeshStandardMaterial({color:0x6ab0e8,transparent:true,opacity:.8,roughness:.2}),br=M(0x8a6a4a,.85),bk=M(0xe8a020,.6),dk=new T.MeshBasicMaterial({color:0x111111}),dr=new T.MeshBasicMaterial({color:0xbfe8ff});
  Cy(g,.12,.7,st,0,.35,0);Cy(g,.38,.07,st,0,.74,0);Cy(g,.32,.02,wt,0,.78,0);
  var bd=new T.Group();bd.position.set(.05,.88,0);g.add(bd);El(bd,.1,.07,.06,br,0,0,0);El(bd,.05,.05,.05,br,.09,.05,0);Cn(bd,.015,.04,bk,.15,.05,0).rotation.z=-PI/2;El(bd,.008,.008,.008,dk,.12,.07,.03);Bx(bd,.1,.02,.02,M(0x5a4030,.9),-.12,-.01,0).rotation.z=.3;
  var ds=[];for(var i=0;i<6;i++){var d=mesh(g,GS,dr,0,.8,0);d.scale.setScalar(.018);d.visible=false;ds.push(d);}
  var k0=0;
  C.items.g31_birdbath=function(){k0=gt+2.5;C.sfx('chat');C.toast('🐦 הדרור מנער כנפיים ומתיז מים לכל הכיוונים, ואז מסתכל סביב בגאווה. עכשיו הוא נקי וגם יודע את זה.');for(var i=0;i<4;i++)tone(1400+i*200,.05,'sine',.025,i*.12);};
  hit('g31_birdbath',X,.85,Z,.5);
  anim(function(t){var q=(k0-t)/2.5;if(q>0){var u=1-q;bd.position.y=.88+Math.abs(Math.sin(u*30))*.03;bd.rotation.z=Math.sin(u*40)*.15;ds.forEach(function(d,i){var v=(u*2+i/6)%1;d.visible=u<.8;d.position.set(Math.cos(i*1.05)*v*.35,.8+Math.sin(v*PI)*.3,Math.sin(i*1.05)*v*.35);});}else{bd.rotation.z=0;bd.position.y=.88;bd.rotation.y=Math.sin(t*.5)>.8?.6:0;ds.forEach(function(d){d.visible=false;});}});
  F29('birdbath','g_court');
})();
}catch(e){console.warn('r31_garden',e);}
});
