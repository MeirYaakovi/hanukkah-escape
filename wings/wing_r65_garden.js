/* wing_r65_garden: 2 משחקי חדר (g_veg סלי הקציר - קקוראסו 4x4, g_court פנסי הגינה - היטורי 5x5; CASTLE.r65force=true כופה) + 4 עצמים (ענבים על פרגולה, שלדג, גמל שלמה, סוס באורווה). */
addWing('r65_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r65:garden:'+id);}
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
function F65(key,room){C.feat=C.feat||{};C.feat['garden_r65_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR65&&!C.r65force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR65=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r65games=C.r65games||{})[id]=nf;F65('game_'+key,id);
}


grp.userData.r65=true;
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}


/* 1. g_veg: "סלי הקציר" - קקוראסו 4x4. ערך משבצת בשורה = מספר העמודה, ערך משבצת בעמודה = מספר השורה */
variant('g_veg','harvest',function(box,g){
  var N=4,on,rs,cs,sol,cells=[],msg;
  head(box,'🧺 סלי הקציר','סמנו תפוחים בלוח כך שסכום הערכים בכל שורה ובכל עמודה יהיה המספר שבקצה. בשורה, ערך התפוח הוא מספר העמודה שלו (למעלה). בעמודה, ערך התפוח הוא מספר השורה שלו (מימין).');
  function sums(a){var r=[],c=[],i,j;for(i=0;i<N;i++){r.push(0);c.push(0);}
    for(i=0;i<N;i++)for(j=0;j<N;j++)if(a[i*N+j]){r[i]+=j+1;c[j]+=i+1;}return {r:r,c:c};}
  function mk(){
    var ok=false,a;
    while(!ok){a=[];for(var i=0;i<N*N;i++)a.push(Math.random()<.5?1:0);var s=sums(a);ok=s.r.every(function(v){return v>0;})&&s.c.every(function(v){return v>0;});}
    sol=a;var s2=sums(a);rs=s2.r;cs=s2.c;on=a.map(function(){return 0;});
  }
  mk();
  var grid=el('div','display:grid;grid-template-columns:repeat(6,40px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  function lab(t,c){return el('div','width:40px;height:40px;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:bold;color:'+(c||'#ffe9b0'),t,grid);}
  lab('');for(var c=0;c<N;c++)lab(String(c+1),'#9fd29f');lab('');
  for(var r=0;r<N;r++){lab(String(r+1),'#f0b070');
    for(c=0;c<N;c++)(function(i){var b=el('button',BT+'width:40px;height:40px;font-size:24px;border-radius:8px;background:#3a2a1a',null,grid);cells.push(b);
      b.onclick=function(){if(g.won)return;on[i]=on[i]?0:1;C.sfx('pick');msg.textContent='';draw();};})(r*N+c);
    lab('= '+rs[r],'#fff');}
  lab('');for(c=0;c<N;c++)lab('= '+cs[c],'#fff');lab('');
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  function draw(){cells.forEach(function(b,i){b.textContent=on[i]?'🍎':'';b.style.background=on[i]?'#6a3a2a':'#3a2a1a';});}
  var ck=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;font-weight:bold;background:#2a6a4a','🔍 בדקו',box);
  ck.onclick=function(){if(g.won)return;var s=sums(on),i;
    for(i=0;i<N;i++)if(s.r[i]!==rs[i]){msg.textContent='סכום שורה '+(i+1)+' לא מתאים.';tone(200,.2,'square',.03);return;}
    for(i=0;i<N;i++)if(s.c[i]!==cs[i]){msg.textContent='סכום עמודה '+(i+1)+' לא מתאים.';tone(200,.2,'square',.03);return;}
    g.win('הסלים מלאים בדיוק! הקציר הצליח.');};
  var rb=el('button',BT+'display:block;margin:4px auto;min-width:120px;height:48px;font-size:15px;background:#5a4a30','↺ ניקוי',box);
  rb.onclick=function(){if(g.won)return;on=on.map(function(){return 0;});msg.textContent='';draw();};
  draw();
  g.solve=function(){on=sol.slice();draw();ck.onclick();};
});

/* 2. g_court: "פנסי הגינה" - היטורי 5x5. מכבים כפילויות, בלי כבויים צמודים, והשאר מחוברים */
variant('g_court','lanterns',function(box,g){
  var N=5,val,sol,off,cells=[],msg;
  head(box,'🔦 פנסי הגינה','לחצו על מספר כדי לכבות אותו. בסוף אסור שמספר יופיע פעמיים באותה שורה או עמודה בין הלא כבויים. שני כבויים לא נוגעים זה בזה, וכל הלא כבויים מחוברים ביניהם.');
  function nb(i){var x=i%N,y=(i-x)/N,r=[];if(x>0)r.push(i-1);if(x<N-1)r.push(i+1);if(y>0)r.push(i-N);if(y<N-1)r.push(i+N);return r;}
  function connected(o){var s=-1,tot=0,i;for(i=0;i<N*N;i++)if(!o[i]){tot++;if(s<0)s=i;}
    if(s<0)return false;var seen={},q=[s],n=0;seen[s]=1;
    while(q.length){var p=q.pop();n++;nb(p).forEach(function(k){if(!o[k]&&!seen[k]){seen[k]=1;q.push(k);}});}return n===tot;}
  function mk(){
    var pv=shuf([1,2,3,4,5]),rp=shuf([0,1,2,3,4]),cp=shuf([0,1,2,3,4]),i,L=[];
    for(i=0;i<N*N;i++){var x=i%N,y=(i-x)/N;L.push(pv[(rp[y]+cp[x])%N]);}
    var tries=0,b;
    do{b=[];for(i=0;i<N*N;i++)b.push(0);var cnt=0;
      shuf(L.map(function(_,k){return k;})).forEach(function(k){if(cnt>=6||nb(k).some(function(q){return b[q];}))return;b[k]=1;if(connected(b))cnt++;else b[k]=0;});
      tries++;
      if(cnt>=5)break;}while(tries<300);
    for(i=0;i<N*N;i++)if(b[i]){var x2=i%N,y2=(i-x2)/N,pool=[];
      for(var k=0;k<N;k++){if(k!==x2&&!b[y2*N+k])pool.push(y2*N+k);if(k!==y2&&!b[k*N+x2])pool.push(k*N+x2);}
      L[i]=pool.length?L[pool[R(pool.length)]]:L[i];}
    val=L;sol=b;off=L.map(function(){return 0;});
  }
  mk();
  var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  for(var i=0;i<N*N;i++)(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:24px;font-weight:bold;border-radius:8px;',String(val[i]),grid);cells.push(b);
    b.onclick=function(){if(g.won)return;off[i]=off[i]?0:1;C.sfx('pick');msg.textContent='';draw();};})(i);
  function draw(){cells.forEach(function(b,i){b.style.background=off[i]?'#15110c':'#c89a3a';b.style.color=off[i]?'#4a4030':'#2a1a08';b.style.outline=off[i]?'none':'2px solid #ffe9b0';});}
  function verdict(){var i,j;
    for(i=0;i<N*N;i++)if(off[i]&&nb(i).some(function(q){return off[q];}))return 'שני פנסים כבויים נוגעים זה בזה.';
    for(i=0;i<N;i++){var rw={},cl={};
      for(j=0;j<N;j++){var a=i*N+j,b=j*N+i;
        if(!off[a]){if(rw[val[a]])return 'בשורה '+(i+1)+' יש מספר שחוזר.';rw[val[a]]=1;}
        if(!off[b]){if(cl[val[b]])return 'בעמודה '+(i+1)+' יש מספר שחוזר.';cl[val[b]]=1;}}}
    if(!connected(off))return 'הפנסים הדולקים לא מחוברים כולם.';
    return '';}
  var ck=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;font-weight:bold;background:#2a6a4a','🔍 בדקו',box);
  ck.onclick=function(){if(g.won)return;var v=verdict();if(!v)g.win('הגינה מוארת כמו שצריך!');else{msg.textContent=v;tone(200,.2,'square',.03);}};
  var rb=el('button',BT+'display:block;margin:4px auto;min-width:120px;height:48px;font-size:15px;background:#5a4a30','↺ ניקוי',box);
  rb.onclick=function(){if(g.won)return;off=off.map(function(){return 0;});msg.textContent='';draw();};
  draw();
  g.solve=function(){off=sol.slice();draw();ck.onclick();};
});

/* 3. g_veg: פרגולת ענבים עם אשכולות מתנדנדים */
(function(){
  var X=28.2,Z=-8.5,g=G(X,0,Z,0),wd=M(0x6a4a2c,.95),lf=M(0x3f7a34,.9),lf2=M(0x58903c,.9),gp=M(0x5a2a7a,.45),gp2=M(0x7a4a9a,.45),st=M(0x4a3a20,1),cl=[];
  Bx(g,.12,2.1,.12,wd,-1.0,1.05,0);Bx(g,.12,2.1,.12,wd,1.0,1.05,0);Bx(g,2.4,.1,.14,wd,0,2.12,0);Bx(g,2.2,.06,.1,wd,0,1.9,0);
  [[-.8,2.1],[-.35,2.18],[.15,2.12],[.6,2.2],[.95,2.08],[-.55,1.95],[.4,1.97]].forEach(function(p,i){El(g,.22,.05,.17,i%2?lf:lf2,p[0],p[1],(i%3-1)*.05);});
  [-.7,-.1,.5,.9].forEach(function(x,i){var c=new T.Group();c.position.set(x,1.92,0);g.add(c);
    Cy(c,.008,.1,st,0,-.04,0);
    for(var k=0;k<7;k++){var rr=k<1?0:k<4?1:2,cx=(k<1?0:k<4?(k-2.5)*.065:(k-5.5)*.065),cy=-.12-rr*.075;El(c,.05,.05,.05,(k+i)%2?gp:gp2,cx,cy,((k+i)%3-1)*.02);}
    El(c,.04,.04,.04,gp,0,-.37,0);cl.push(c);});
  C.items.g65_grapes=function(){bz=gt+4;C.sfx('chat');C.toast('🍇 ענבים סגולים על פרגולה. הם מתנדנדים ברוח, וגם כשנוגעים בהם.');tone(660,.1,'sine',.02);tone(550,.12,'sine',.02,.1);};
  var bz=0;hit('g65_grapes',X,1.6,Z,.9);
  anim(function(t){var a=bz>t?1:0;for(var i=0;i<cl.length;i++)cl[i].rotation.z=Math.sin(t*(a?4:.9)+i*1.7)*(a?.28:.05);});
  F65('veg-grapes','g_veg');
})();

/* 4. g_pond: שלדג על ענף שצולל אחרי דג */
(function(){
  var X=41.6,Z=-8.3,g=G(X,0,Z,PI/2),wd=M(0x6a4a2c,.95),bl=M(0x2a8ac8,.5),or=M(0xe8883a,.6),wh=M(0xf2efe8,.7),dk=M(0x1a1a1a,.5),wt=new T.MeshBasicMaterial({color:0xaee4ff,transparent:true,opacity:.6,depthWrite:false});
  Cy(g,.05,1.3,wd,0,.65,0);var br=Cy(g,.03,.7,wd,.3,1.32,0);br.rotation.z=PI/2;
  var kf=new T.Group();kf.position.set(.45,1.45,0);g.add(kf);
  El(kf,.12,.08,.07,bl,0,0,0);El(kf,.09,.05,.06,or,.01,-.05,0);El(kf,.01,.01,.01,bl,0,0,0);
  var hd=new T.Group();hd.position.set(.1,.07,0);kf.add(hd);
  El(hd,.065,.06,.06,bl,0,0,0);Cn(hd,.02,.18,dk,.13,-.01,0).rotation.z=-PI/2;El(hd,.012,.012,.012,dk,.03,.02,.05);El(hd,.012,.012,.012,dk,.03,.02,-.05);El(hd,.025,.02,.02,wh,-.02,-.02,.05);
  Cn(kf,.04,.14,bl,-.16,-.02,0).rotation.z=PI/2;
  var rg=new T.Mesh(new T.TorusGeometry(1,.06,6,16),wt);rg.rotation.x=PI/2;rg.position.set(.45,.02,0);rg.visible=false;g.add(rg);
  C.items.g65_kingfisher=function(){bz=gt+2.4;t0=gt;C.sfx('chat');C.toast('🐦 שלדג כחול על ענף. כשרואה דג, הוא צולל ישר למים.');tone(2200,.06,'square',.012);tone(2600,.06,'square',.012,.1);};
  var bz=0,t0=0;hit('g65_kingfisher',X,1.4,Z,.6);
  anim(function(t){var a=bz>t,u=a?(t-t0)/2.4:0;
    if(a){var d=u<.35?u/.35:u<.55?1:1-(u-.55)/.45;d=Math.max(0,Math.min(1,d));kf.position.y=1.45-d*1.35;kf.position.x=.45+d*.25;kf.rotation.z=-d*1.1;
      rg.visible=u>.3&&u<.85;if(rg.visible){var s=.05+(u-.3)*.45;rg.scale.set(s,s,s);}}
    else{kf.position.set(.45,1.45,0);kf.rotation.z=0;rg.visible=false;hd.rotation.y=Math.sin(t*.8)>.7?.8:0;hd.rotation.z=Math.sin(t*1.3)*.08;}});
  F65('pond-kingfisher','g_pond');
})();

/* 5. g_green: גמל שלמה על עלה שמסובב ראש */
(function(){
  var X=22.9,Z=32.4,g=G(X,0,Z,-PI/2),gr=M(0x4f8a3c,.9),lf=M(0x3a7a34,.9),ml=new T.MeshStandardMaterial({color:0x8ac84a,roughness:.7}),dk=M(0x111111,.5),pt=M(0xa0522d,.9);
  Cy(g,.2,.38,pt,0,.19,0);El(g,.19,.04,.19,M(0x3a2a1a,1),0,.38,0);
  Cy(g,.012,.9,gr,0,.8,0);
  var lv=[];[[.18,.95,.1],[-.2,1.1,-.12]].forEach(function(p,i){var l=El(g,.22,.015,.07,lf,p[0],p[1],p[2]);l.rotation.z=i?.3:-.3;lv.push(l);});
  var m=new T.Group();m.position.set(.1,1.28,0);g.add(m);
  var lf0=El(m,.34,.02,.11,lf,0,-.05,0);lf0.rotation.z=.12;
  El(m,.11,.025,.025,ml,0,0,0);El(m,.07,.02,.02,ml,.12,.03,0).rotation.z=.6;
  var hd=new T.Group();hd.position.set(.2,.09,0);m.add(hd);
  var hh=Cn(hd,.035,.05,ml,0,0,0);hh.rotation.x=PI;El(hd,.012,.012,.012,dk,.0,.01,.028);El(hd,.012,.012,.012,dk,.0,.01,-.028);
  var arm=[0,1].map(function(s){var a=new T.Group();a.position.set(.09,.02,s?.02:-.02);m.add(a);var u=Cy(a,.006,.1,ml,.04,.04,0);u.rotation.z=-.8;var v=Cy(a,.005,.08,ml,.1,.07,0);v.rotation.z=.9;return a;});
  C.items.g65_mantis=function(){bz=gt+3;C.sfx('chat');C.toast('🦗 גמל שלמה על עלה. הוא מסובב ראש לכולם ומרים ידיים כמו מתפלל.');tone(1400,.05,'sine',.01);tone(1800,.05,'sine',.01,.12);};
  var bz=0;hit('g65_mantis',X,1.3,Z,.55);
  anim(function(t){var a=bz>t;hd.rotation.y=a?Math.sin(t*5)*.9:Math.sin(t*.7)*.5;hd.rotation.z=a?.2:0;
    m.rotation.z=Math.sin(t*(a?3:.8))*.04;m.position.y=1.28+Math.sin(t*.8)*.01;
    for(var i=0;i<2;i++)arm[i].rotation.z=a?Math.sin(t*9+i*.7)*.35:Math.sin(t*1.2+i)*.06;
    lv[0].rotation.z=-.3+Math.sin(t*.9)*.05;lv[1].rotation.z=.3+Math.sin(t*.8+1)*.05;});
  F65('green-mantis','g_green');
})();

/* 6. g_stable: סוס מציץ מדלת דוכן */
(function(){
  var X=28.4,Z=32.7,g=G(X,0,Z,PI,0),wd=M(0x7a4a28,.9),dkw=M(0x4a2c18,.9),hs=M(0x8a5a30,.8),mn=M(0x2a1a10,.9),dk=M(0x111111,.4),pk=M(0xc8908a,.8),hay=M(0xd8b858,.95);
  Bx(g,1.6,.9,.08,wd,0,.45,0);Bx(g,.08,1.9,.1,dkw,-.8,.95,0);Bx(g,.08,1.9,.1,dkw,.8,.95,0);Bx(g,1.7,.1,.12,dkw,0,1.9,0);Bx(g,1.6,.06,.08,dkw,0,1.0,.02);
  Bx(g,.5,.2,.4,hay,.45,.1,-.4);
  var hz=new T.Group();hz.position.set(0,1.45,-.3);g.add(hz);
  var nk=Cy(hz,.13,.6,hs,0,-.1,-.08);nk.rotation.x=-.45;
  var hd=new T.Group();hd.position.set(0,.2,.12);hz.add(hd);
  var sk=El(hd,.1,.1,.2,hs,0,0,0);sk.rotation.x=.5;El(hd,.075,.07,.07,pk,0,-.13,.17);
  El(hd,.012,.012,.012,dk,.08,.05,.1);El(hd,.012,.012,.012,dk,-.08,.05,.1);
  var e1=Cn(hd,.025,.1,hs,.06,.17,-.05),e2=Cn(hd,.025,.1,hs,-.06,.17,-.05);
  Bx(hd,.04,.3,.1,mn,0,.06,-.1).rotation.x=.3;
  C.items.g65_horse=function(){bz=gt+2.6;C.sfx('chat');C.toast('🐴 סוס חום מציץ מהדוכן. הוא מהנהן, מנער רעמה ופה ושם צוחק.');
    [[700,.2,0],[620,.18,.14],[540,.16,.28],[470,.3,.42]].forEach(function(n){tone(n[0],n[1],'sawtooth',.012,n[2]);});};
  var bz=0;hit('g65_horse',X,1.4,Z,.8);
  anim(function(t){var a=bz>t;hd.rotation.x=a?-.3+Math.sin(t*7)*.25:Math.sin(t*.9)*.12;hd.rotation.y=a?Math.sin(t*3)*.3:Math.sin(t*.4)*.15;
    hz.rotation.x=a?-.15:0;e1.rotation.z=Math.sin(t*(a?12:1.1))*.2;e2.rotation.z=-Math.sin(t*(a?12:.9)+1)*.2;});
  F65('stable-horse','g_stable');
})();
}catch(e){console.warn('r65_garden',e);}
});
