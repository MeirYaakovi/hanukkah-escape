/* wing_r110_garden: ריצה 110 - הגן. 2 משחקים (g_orchard סלי הפירות, g_stable מגדל החציר; 50/50, CASTLE.r110force) + 4 עצמים. */
addWing('r110_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r110=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
var cp={x:0,z:0};function anim(x,z,f){C.winAnim.push(function(t){gt=t;if(inG&&Math.abs(cp.x-x)<10&&Math.abs(cp.z-z)<10)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F110(key,room){C.feat=C.feat||{};C.feat['garden_r110_'+key]=room;C.feats=C.feats||[];C.feats.push('r110:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r110force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR110=true;C.r110games=C.r110games||{};C.r110games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F110('game_'+key,id);
}

/* משחק 1. g_orchard: "סלי הפירות" - לוח 4x4; לחיצה הופכת את הסל ואת שכניו. צריך שכולם בשלים */
variant('g_orchard','fruit-baskets',function(box,g){
  var N=4,st=[],i,j;
  for(i=0;i<N*N;i++)st.push(1);
  function press(k,real){var r=Math.floor(k/N),c=k%N;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var y=r+d[0],x=c+d[1];if(y>=0&&x>=0&&y<N&&x<N)st[y*N+x]^=1;});}
  function ok(){return st.every(function(v){return v===1;});}
  do{for(i=0;i<N*N;i++)st[i]=1;var ps=[];for(j=0;j<N*N;j++)if(Math.random()<.5){press(j);}}while(ok()||st.filter(function(v){return v===0;}).length<4);
  head(box,'🧺 סלי הפירות','בכל סל יש פרי בשל 🍎 או פרי שעדיין ירוק 🍏. לחיצה על סל הופכת אותו ואת הסלים שלידו, למעלה, למטה ולצדדים. צריך שכל הסלים יהיו עם פרי בשל.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var S=60,wrap=el('div','display:grid;grid-template-columns:repeat('+N+','+S+'px);gap:4px;justify-content:center;direction:ltr;margin:10px auto;max-width:100%',null,box),bs=[],moves=0;
  for(i=0;i<N*N;i++)(function(k){var b=el('button',BT+'width:'+S+'px;height:'+S+'px;font-size:30px;background:#3a2c1e',null,wrap);b.onclick=function(){if(g.won)return;press(k);moves++;C.sfx('chat');paint();if(ok())g.tm.push(setTimeout(function(){g.win('כל הסלים בשלים. הפרדסן מבטיח שזה תכנון ולא מזל.');},450));};bs.push(b);})(i);
  function paint(){bs.forEach(function(b,k){b.textContent=st[k]?'🍎':'🍏';b.style.background=st[k]?'#5a2a22':'#2f4a26';});info.textContent='לחיצות: '+moves;}
  paint();
  g.solve=function(){for(var k=0;k<N*N;k++)st[k]=1;paint();g.win('הסלים בשלים.');};
});

/* משחק 2. g_stable: "מגדל החציר" - ארבע חבילות בגדלים שונים, מעבירים בין שלוש עמדות; גדולה לא על קטנה */
variant('g_stable','hay-tower',function(box,g){
  var NB=4,pl=[[4,3,2,1],[],[]],sel=-1,moves=0,CL=['#d8b84a','#c89a3a','#b88a2a','#a07a22'];
  head(box,'🌾 מגדל החציר','ארבע חבילות חציר בגדלים שונים עומדות בעמדה הראשונה. לוחצים על עמדה ואחר כך על עמדה אחרת כדי להעביר את החבילה העליונה. אסור להניח חבילה גדולה על קטנה. צריך להעביר את כל המגדל לעמדה האחרונה.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:10px 0;max-width:100%',null,box),sb=[];
  for(var i=0;i<3;i++)(function(i){var b=el('button',BT+'width:88px;height:'+(NB*30+20)+'px;display:flex;flex-direction:column-reverse;align-items:center;gap:2px;padding:4px 0;background:#2a2e24;border-radius:8px',null,row);b.onclick=function(){tap(i);};sb.push(b);})(i);
  function paint(){sb.forEach(function(b,i){b.textContent='';b.style.outline=sel===i?'3px solid #ffe9b0':'none';pl[i].forEach(function(z){el('div','height:26px;width:'+(18+z*15)+'px;border-radius:6px;background:'+CL[z-1],null,b);});});info.textContent='מהלכים: '+moves;}
  function fin(){return pl[2].length===NB;}
  function tap(i){if(g.won)return;if(sel<0){if(pl[i].length){sel=i;C.sfx('chat');}paint();return;}
    if(sel===i){sel=-1;paint();return;}
    var a=pl[sel],t=pl[i];if(a.length&&(!t.length||t[t.length-1]>a[a.length-1])){t.push(a.pop());moves++;C.sfx('chat');sel=-1;paint();if(fin())g.tm.push(setTimeout(function(){g.win('המגדל עבר עמדה. הסוסים מרוצים, בעיקר כי אף אחד לא ביקש מהם לעזור.');},450));}
    else{C.sfx('bad');sel=-1;paint();}}
  paint();
  g.solve=function(){pl=[[],[],[4,3,2,1]];sel=-1;paint();g.win('המגדל עבר.');};
});

/* 3. g_orchard: ארמדיל שמהלך לאט; בלחיצה מתגלגל לכדור וסובב מעגל */
(function(){
  var X=41.0,Z=5.0,g=G(X,0,Z,.6),k0=-9,sh=M(0x8a7a6a,.8),bd=M(0xb09a86,.8),pk=M(0xd8a8a0,.8),ey=M(0x111111,.4);
  g.scale.setScalar(1.4);var bo=new T.Group();bo.position.y=.2;g.add(bo);
  El(bo,.3,.17,.2,sh,0,.1,0);var bands=[-.15,0,.15].map(function(x){var e=El(bo,.045,.18,.205,bd,x,.1,0);return e;});
  var hd=new T.Group();hd.position.set(.28,.07,0);bo.add(hd);El(hd,.11,.07,.075,pk,.04,0,0);El(hd,.014,.014,.014,ey,.1,.04,.05);El(hd,.014,.014,.014,ey,.1,.04,-.05);
  var ear=Cn(hd,.02,.07,pk,-.02,.08,.03);var tl=Cn(bo,.03,.3,pk,-.35,.04,0);tl.rotation.z=1.9;
  var lg=[[.15,.07],[.15,-.07],[-.15,.07],[-.15,-.07]].map(function(p){return El(g,.04,.05,.035,pk,p[0],.04,p[1]);});
  C.items.g110_armadillo=function(){k0=gt;C.sfx('chat');C.toast('🦔 הארמדיל מתכדר לכדור ומתגלגל במעגל. אחרי שנייה הוא מציץ החוצה כאילו מישהו אחר עשה את זה.');tone(300,.08,'triangle',.04);tone(380,.08,'triangle',.04,.3);tone(460,.08,'triangle',.04,.6);};
  hit('g110_armadillo',X,.4,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3;
    var c=q?Math.min(1,Math.min(u*4,(3-u)*4)):0;
    hd.scale.setScalar(1-c*.95);tl.scale.setScalar(1-c*.9);lg.forEach(function(l,i){l.scale.y=1-c*.8;l.position.y=.04-c*.02+(c?0:Math.max(0,Math.sin(t*5+i*PI/2))*.015);});
    bo.rotation.z=q?-u*7:0;bo.position.y=.2+c*.06;g.position.x=X+(q?Math.sin(u*2.1)*.5:0);g.position.z=Z+(q?(1-Math.cos(u*2.1))*.3:0);
    hd.rotation.y=Math.sin(t*.7)*.3;ear.rotation.z=Math.sin(t*3)*.15;tl.rotation.y=Math.sin(t*1.4)*.25;});
  F110('armadillo','g_orchard');
})();

/* 4. g_stable: לאמה לועסת; הצוואר מתנדנד, בלחיצה היא מרימה ראש ויורקת כדור קטן בקשת */
(function(){
  var X=42.3,Z=24.0,g=G(X,0,Z,-PI/2+.5),k0=-9,wl=M(0xe8dcc4,.95),dk=M(0x8a6a4a,.95),ey=M(0x111111,.4),sp=M(0x9ac86a,.6);
  g.scale.setScalar(1.35);
  El(g,.34,.22,.17,wl,0,.8,0);[[-.2,.1],[-.2,-.1],[.2,.1],[.2,-.1]].forEach(function(p){Cy(g,.03,.55,dk,p[0],.28,p[1]);});El(g,.06,.04,.14,wl,-.34,.82,0).rotation.z=.5;
  var nk=new T.Group();nk.position.set(.28,.9,0);g.add(nk);var nc=Cy(nk,.06,.6,wl,.04,.3,0);nc.rotation.z=-.15;
  var hd=new T.Group();hd.position.set(.1,.62,0);nk.add(hd);El(hd,.1,.07,.065,wl,.03,0,0);var jw=El(hd,.05,.02,.045,dk,.1,-.045,0);
  El(hd,.012,.012,.012,ey,.07,.03,.05);El(hd,.012,.012,.012,ey,.07,.03,-.05);[-1,1].forEach(function(s){Cn(hd,.02,.12,wl,-.03,.12,s*.03).rotation.x=s*.2;});
  var bl=El(g,.03,.03,.03,sp,0,0,0);bl.visible=false;
  C.items.g110_llama=function(){k0=gt;C.sfx('chat');C.toast('🦙 הלאמה מרימה ראש, מביטה בך בבוז מלכותי ויורקת כדור קטן אל העשב. אחר כך היא חוזרת ללעוס, כאילו כלום.');tone(260,.1,'sawtooth',.03);tone(520,.06,'square',.03,.6);tone(180,.12,'triangle',.04,.9);};
  hit('g110_llama',X,1.0,Z,.8);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.6;
    nk.rotation.z=Math.sin(t*.7)*.08+(q?-Math.min(1,u*2)*.35*(u<1.9?1:Math.max(0,(2.6-u)/.7)):0);jw.position.x=.1+Math.sin(t*6)*.012;jw.position.y=-.045-Math.abs(Math.sin(t*6))*.012;
    hd.rotation.z=q?Math.sin(u*PI/2.6)*.4:Math.sin(t*.5)*.05;
    var v=u-.8;bl.visible=q&&v>0&&v<1.2;if(bl.visible){bl.position.set(.5+v*1.2,1.55-(v*v)*1.4+.9*v*(1-v),0);}});
  F110('llama','g_stable');
})();

/* 5. g_orchard: תל נמלים עם שביל נמלים שסוחב פירור; בלחיצה הנמלים מתרוצצות מהר */
(function(){
  var X=27.2,Z=12.8,g=G(X,0,Z,0),k0=-9,mo=M(0x7a5a3a,1),an=M(0x2a1a14,.7),cr=M(0xe8c070,.8),AN=[];
  g.scale.setScalar(1.4);Cn(g,.22,.2,mo,0,.1,0);Cy(g,.05,.01,M(0x1a0f08,1),.0,.2,.1);El(g,.07,.04,.06,cr,.9,.04,.35);
  for(var i=0;i<7;i++){var a=El(g,.028,.016,.016,an,0,.03,0);AN.push(a);}
  C.items.g110_ants=function(){k0=gt;C.sfx('chat');C.toast('🐜 כל הנמלים נעצרות, מסתובבות, ואז רצות לתל בבהלה. פירור אחד נשאר בחוץ ומחכה למתנדב.');tone(1200,.04,'square',.02);tone(1400,.04,'square',.02,.1);tone(1000,.04,'square',.02,.2);};
  hit('g110_ants',X,.3,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.5,sp=q?3:.9;
    AN.forEach(function(a,i){var p=((t*sp*.12+i/7)%1),x=.1+p*.8,z=Math.sin(p*PI*2+i)*.1+p*.35;if(i%2)x=.9-p*.8+.0;
      a.position.set(x,.03,z+(i%2?.12:0));a.rotation.y=i%2?PI:0;a.position.y=.03+Math.abs(Math.sin(t*14+i))*.004;});});
  F110('ants','g_orchard');
})();

/* 6. g_stable: דובדבניה פורחת; עלי כותרת צונחים בלולאה, בלחיצה משב רוח מרעיד ומפזר */
(function(){
  var X=28.2,Z=30.8,g=G(X,0,Z,0),k0=-9,tk=M(0x5a3a2a,.95),b1=M(0xf4b8cc,.8),b2=M(0xffd4e0,.8),pt=new T.MeshBasicMaterial({color:0xffc8d8,side:T.DoubleSide}),PT=[];
  g.scale.setScalar(1.4);Cy(g,.07,1.0,tk,0,.5,0);Cy(g,.035,.5,tk,.14,1.1,0).rotation.z=-.7;Cy(g,.035,.5,tk,-.14,1.05,0).rotation.z=.7;
  var cn=new T.Group();cn.position.set(0,1.35,0);g.add(cn);
  El(cn,.5,.3,.45,b1,0,0,0);El(cn,.32,.24,.3,b2,.3,.1,.1);El(cn,.32,.24,.3,b1,-.3,.05,-.1);El(cn,.28,.22,.28,b2,0,.28,0);El(cn,.25,.2,.25,b1,.1,-.15,.3);
  for(var i=0;i<8;i++){var p=El(g,.03,.004,.02,pt,0,1,0);PT.push(p);}
  C.items.g110_blossom=function(){k0=gt;C.sfx('chat');C.toast('🌸 משב רוח מרעיד את הדובדבניה וכל הפריחה יורדת בבת אחת. הגנן מתחיל לטאטא ומיד נעצר, כי זה יפה מדי.');tone(660,.1,'sine',.03);tone(880,.12,'sine',.03,.2);tone(990,.14,'sine',.03,.4);};
  hit('g110_blossom',X,1.2,Z,.9);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3;
    cn.rotation.z=Math.sin(t*.8)*.02+(q?Math.sin(u*22)*.05*(1-u/3):0);cn.rotation.x=Math.sin(t*.6)*.015;
    PT.forEach(function(p,i){var sp=q?2.2:1,f=((t*.18*sp+i/8)%1);p.position.set(Math.sin(i*2.1)*.4+f*(q?.9:.3)+Math.sin(t*2+i)*.05,1.5-f*1.45,Math.cos(i*1.7)*.4+Math.sin(t*1.7+i)*.05);p.rotation.set(t*2+i,t*1.5,t+i);});});
  F110('blossom','g_stable');
})();
}catch(e){console.warn('r110_garden',e);}
});
