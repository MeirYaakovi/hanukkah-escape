/* wing_r56_garden: 2 משחקי חדר (g_rose שורות הוורדים - בינארי 6x6, g_orchard אוהלי הפרדס - אוהלים ועצים; CASTLE.r56force=true כופה) + 4 עצמים (גלגל מים, טרקטור צעצוע, איש שלג, קרוסלת סביבונים). */
addWing('r56_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r56:garden:'+id);}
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
function F(key,room){C.feat=C.feat||{};C.feat['garden_r56_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR56&&!C.r56force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR56=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r56games=C.r56games||{})[id]=nf;F('game_'+key,id);
}

grp.userData.r56=true;
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* 1. g_rose: "שורות הוורדים" - בינארי 6x6, שלושה אדומים ושלושה צהובים בכל שורה ועמודה, בלי שלושה ברצף */
variant('g_rose','roserows',function(box,g){
  var N=6,sol,st=[],lock=[],cells=[],msg;
  head(box,'🌹 שורות הוורדים','בכל שורה ובכל עמודה בדיוק 3 ורדים אדומים ו-3 צהובים, ואסור שיופיעו 3 מאותו צבע ברצף. לחיצה מחליפה: ריק, אדום, צהוב.');
  function okAdd(gr,i,v){var r=Math.floor(i/N),c=i%N,k,n=0;
    if(c>=2&&gr[i-1]===v&&gr[i-2]===v)return false;
    if(r>=2&&gr[i-N]===v&&gr[i-2*N]===v)return false;
    for(k=0;k<c;k++)if(gr[r*N+k]===v)n++;if(n>=3)return false;n=0;
    for(k=0;k<r;k++)if(gr[k*N+c]===v)n++;return n<3;}
  function fill(gr,i){if(i===N*N)return true;var vs=shuf([0,1]);for(var k=0;k<2;k++){if(okAdd(gr,i,vs[k])){gr[i]=vs[k];if(fill(gr,i+1))return true;}}gr[i]=-1;return false;}
  sol=[];for(var q=0;q<N*N;q++)sol.push(-1);fill(sol,0);
  var gv=shuf(sol.map(function(_,i){return i;})).slice(0,13);
  for(q=0;q<N*N;q++){var l=gv.indexOf(q)>=0;lock.push(l);st.push(l?sol[q]:-1);}
  var grid=el('div','display:grid;grid-template-columns:repeat('+N+',44px);gap:3px;justify-content:center;direction:ltr;margin:10px 0',null,box);
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  function draw(){cells.forEach(function(b,i){var v=st[i];b.textContent=v<0?'':(v===0?'🌹':'🌼');b.style.background=v<0?'#3a2a1a':(v===0?'#a82a30':'#c8a020');b.style.borderColor=lock[i]?'#fff':'rgba(255,255,255,.3)';b.style.borderWidth=lock[i]?'3px':'2px';});}
  for(q=0;q<N*N;q++)(function(i){var b=el('button',BT+'width:44px;height:44px;font-size:22px',null,grid);cells.push(b);
    b.onclick=function(){if(g.won||lock[i])return;st[i]=st[i]>=1?-1:st[i]+1;C.sfx('pick');msg.textContent='';draw();};})(q);
  var ck=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;font-weight:bold;background:#2a6a4a','🔍 בדקו',box);
  ck.onclick=function(){if(g.won)return;var i,k,r,c,e='';
    if(st.indexOf(-1)>=0)e='עוד יש משבצות ריקות.';
    for(r=0;r<N&&!e;r++){var a=0,b2=0;for(c=0;c<N;c++){a+=st[r*N+c]===0?1:0;b2+=st[c*N+r]===0?1:0;}
      if(a!==3)e='בשורה '+(r+1)+' (מלמעלה) מספר האדומים לא 3.';else if(b2!==3)e='בעמודה '+(r+1)+' (משמאל) מספר האדומים לא 3.';}
    for(i=0;i<N*N&&!e;i++){r=Math.floor(i/N);c=i%N;
      if(c>=2&&st[i]===st[i-1]&&st[i]===st[i-2])e='שלושה ברצף באותה שורה.';
      if(r>=2&&st[i]===st[i-N]&&st[i]===st[i-2*N])e='שלושה ברצף באותה עמודה.';}
    if(e){msg.textContent=e;tone(200,.2,'square',.03);return;}
    g.win('כל השורות פרחו בסדר מושלם!');};
  draw();
  g.solve=function(){st=sol.slice();draw();g.win('כל השורות פרחו בסדר מושלם!');};
});

/* 2. g_orchard: "אוהלי הפרדס" - אוהלים ועצים: אוהל ליד כל עץ, בלי נגיעות, לפי מספרים בשוליים */
variant('g_orchard','tents',function(box,g){
  var N=6,tr,tn,rc,cc,sol,st=[],cells=[],msg,tries=0;
  function nb4(i){var r=Math.floor(i/N),c=i%N,o=[];if(r>0)o.push(i-N);if(r<N-1)o.push(i+N);if(c>0)o.push(i-1);if(c<N-1)o.push(i+1);return o;}
  function touch(a,b){return Math.abs(Math.floor(a/N)-Math.floor(b/N))<=1&&Math.abs(a%N-b%N)<=1;}
  function match(ts,trees){var used={};function go(k){if(k===ts.length)return true;var o=nb4(ts[k]);for(var j=0;j<o.length;j++){var t=o[j];if(trees[t]&&!used[t]){used[t]=1;if(go(k+1))return true;used[t]=0;}}return false;}return go(0);}
  function count(trees,rcn,ccn){var n=0,pick=[];
    function row(r,cnt){if(n>1)return;if(r===N){for(var c=0;c<N;c++)if(cnt[c]!==ccn[c])return;if(match(pick,trees))n++;return;}
      function col(c,left,cur){if(n>1)return;if(left===0){var sv=pick.length;cur.forEach(function(x){pick.push(x);});var nc=cnt.slice();cur.forEach(function(x){nc[x%N]++;});row(r+1,nc);pick.length=sv;return;}
        for(var k=c;k<N;k++){var i=r*N+k;if(trees[i]||cnt[k]>=ccn[k])continue;
          if(cur.some(function(x){return touch(x,i);}))continue;
          if(pick.some(function(x){return touch(x,i);}))continue;
          col(k+1,left-1,cur.concat([i]));}}
      col(0,rcn[r],[]);}
    row(0,[0,0,0,0,0,0]);return n;}
  function gen(){var ts=[],i,t;
    for(var a=0;a<200&&ts.length<N;a++){i=R(N*N);if(ts.indexOf(i)<0&&!ts.some(function(x){return touch(x,i);}))ts.push(i);}
    if(ts.length<N)return null;var trees={},ok=true;
    shuf(ts.slice()).forEach(function(x){var o=shuf(nb4(x).filter(function(y){return ts.indexOf(y)<0&&!trees[y];}));if(!o.length)ok=false;else trees[o[0]]=1;});
    if(!ok)return null;var r=[0,0,0,0,0,0],c=[0,0,0,0,0,0];ts.forEach(function(x){r[Math.floor(x/N)]++;c[x%N]++;});
    return {ts:ts,trees:trees,rc:r,cc:c};}
  var P=null;do{P=gen();tries++;if(P&&count(P.trees,P.rc,P.cc)===1)break;}while(tries<400);
  while(!P)P=gen();
  tr=P.trees;rc=P.rc;cc=P.cc;sol=P.ts;
  head(box,'⛺ אוהלי הפרדס','ליד כל עץ מוצב אוהל אחד, מימין, משמאל, מעל או מתחת לעץ. אוהלים לא נוגעים זה בזה, אפילו באלכסון. המספרים בשוליים הם מספר האוהלים בכל שורה ועמודה. לחיצה: אוהל, סימון דשא, ריק.');
  var grid=el('div','display:grid;grid-template-columns:20px repeat('+N+',44px);gap:2px;justify-content:center;direction:ltr;margin:10px 0',null,box);
  el('div','',null,grid);cc.forEach(function(n){el('div','text-align:center;font-size:15px;font-weight:bold;color:#ffe9b0',String(n),grid);});
  var ix=0;for(var r=0;r<N;r++){el('div','text-align:center;font-size:15px;font-weight:bold;color:#ffe9b0;line-height:44px',String(rc[r]),grid);
    for(var c=0;c<N;c++)(function(i){st.push(0);var b=el('button',BT+'width:44px;height:44px;font-size:20px',tr[i]?'🌳':'',grid);cells.push(b);
      if(tr[i]){b.style.background='#2a5a2a';b.style.cursor='default';}else{b.style.background='#3a2a1a';
        b.onclick=function(){if(g.won)return;st[i]=(st[i]+1)%3;b.textContent=st[i]===1?'⛺':(st[i]===2?'·':'');b.style.background=st[i]===1?'#a8602a':(st[i]===2?'#2a4a2a':'#3a2a1a');C.sfx('pick');msg.textContent='';};}})(r*N+c);}
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  var ck=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;font-weight:bold;background:#2a6a4a','🔍 בדקו',box);
  ck.onclick=function(){if(g.won)return;var ts=[],i,e='';st.forEach(function(v,k){if(v===1)ts.push(k);});
    var r2=[0,0,0,0,0,0],c2=[0,0,0,0,0,0];ts.forEach(function(x){r2[Math.floor(x/N)]++;c2[x%N]++;});
    if(ts.length!==N)e=ts.length<N?'עוד חסרים אוהלים.':'יש יותר מדי אוהלים.';
    else if(r2.some(function(v,k){return v!==rc[k];})||c2.some(function(v,k){return v!==cc[k];}))e='מספר האוהלים בשורה או בעמודה לא מתאים לסימונים.';
    else if(ts.some(function(a){return ts.some(function(b){return a<b&&touch(a,b);});}))e='שני אוהלים נוגעים זה בזה.';
    else if(!match(ts,tr))e='לא לכל אוהל יש עץ צמוד משלו.';
    if(e){msg.textContent=e;tone(200,.2,'square',.03);return;}
    g.win('כל האוהלים הוקמו בצל העצים!');};
  g.solve=function(){st=st.map(function(_,k){return sol.indexOf(k)>=0?1:0;});g.win('כל האוהלים הוקמו בצל העצים!');};
});

/* 3. g_pond: גלגל מים קטן עם משוטים */
(function(){
  var X=39.6,Z=-.5,g=G(X,0,Z,0),wd=M(0x7a5a34,.9),wd2=M(0x5a3e22,.9),st=M(0x77746c,.95),
    wt=new T.MeshBasicMaterial({color:0x7fc0e0,transparent:true,opacity:.75,depthWrite:false}),
    GT=new T.TorusGeometry(1,.07,6,20);
  Bx(g,1.5,.18,.6,st,0,.09,0);Bx(g,.1,.9,.1,wd2,-.5,.55,.3);Bx(g,.1,.9,.1,wd2,.5,.55,.3);Bx(g,1.3,.1,.2,wd2,0,.12,.3);
  Bx(g,1.1,.05,.3,wt,0,.2,.34);
  var wh=new T.Group();wh.position.set(0,.75,.1);g.add(wh);
  [-.13,.13].forEach(function(zz){var m=mesh(wh,GT,wd,0,0,zz);m.scale.set(.5,.5,1);});
  for(var i=0;i<8;i++){var a=i/8*PI*2;var p=Bx(wh,.05,.26,.3,wd2,Math.sin(a)*.5,Math.cos(a)*.5,0);p.rotation.z=-a;
    var sp=Bx(wh,.04,.5,.04,wd,Math.sin(a)*.25,Math.cos(a)*.25,0);sp.rotation.z=-a;}
  Cy(wh,.05,.4,wd2,0,0,0).rotation.x=PI/2;
  var dr=[0,1,2].map(function(){return El(g,.03,.05,.03,wt,.5,.5,.1);});
  var bz=0;
  C.items.g56_wheel=function(){bz=gt+4;C.sfx('chat');C.toast('⚙️ גלגל מים קטן. הזרם דוחף את המשוטים והגלגל מסתובב, חריקה עדינה של עץ ישן.');tone(300,.1,'triangle',.03);tone(360,.1,'triangle',.03,.2);tone(1400,.05,'sine',.012,.35);};
  hit('g56_wheel',X,.7,Z+.2,.7);
  anim(function(t){var a=bz>t;wh.rotation.z=-t*(a?1.8:.55);
    for(var i=0;i<3;i++){var f=(t*(a?2:.8)+i/3)%1;dr[i].position.set(.62+f*.12,.95-f*f*.8,.12+i*.1);dr[i].visible=a||f<.5;}});
  F('pond-wheel','g_pond');
})();

/* 4. g_stable: טרקטור צעצוע אדום עם עשן */
(function(){
  var X=34.3,Z=19.2,g=G(X,0,Z,.5),rd=M(0xb8302a,.5),bk=M(0x222222,.9),yl=M(0xe8b830,.6),gl=M(0x9ac8e0,.3),
    sm=new T.MeshBasicMaterial({color:0xcccccc,transparent:true,opacity:.55,depthWrite:false});
  Bx(g,.5,.28,.9,rd,0,.55,.1);Bx(g,.4,.3,.4,rd,0,.5,-.45);
  Bx(g,.46,.5,.4,gl,0,.9,.3);Bx(g,.52,.05,.46,rd,0,1.17,.3);
  Cy(g,.04,.3,bk,.12,.85,-.5);
  Bx(g,.1,.04,.1,yl,0,.62,-.67);
  var W=[];
  [[-.33,.3,.14],[.33,.3,.14]].forEach(function(p){var w=new T.Group();w.position.set(p[0],.3,p[1]);g.add(w);var c=Cy(w,.3,.16,bk,0,0,0);c.rotation.z=PI/2;Cy(w,.12,.18,yl,0,0,0).rotation.z=PI/2;Bx(w,.2,.08,.08,yl,0,.27,0);W.push(w);});
  [[-.22,-.6],[.22,-.6]].forEach(function(p){var w=new T.Group();w.position.set(p[0],.16,p[1]);g.add(w);var c=Cy(w,.16,.1,bk,0,0,0);c.rotation.z=PI/2;Bx(w,.14,.05,.05,yl,0,.14,0);W.push(w);});
  var pf=[0,1,2].map(function(){return El(g,.07,.07,.07,sm,.12,1.1,-.5);});
  var bz=0;
  C.items.g56_tractor=function(){bz=gt+4;C.sfx('chat');C.toast('🚜 טרקטור צעצוע של פלס! הוא מתנשף ועושה ברררר, אבל לא זז מהמקום.');tone(90,.15,'sawtooth',.03);tone(110,.15,'sawtooth',.03,.18);tone(95,.15,'sawtooth',.03,.36);};
  hit('g56_tractor',X,.6,Z,.8);
  anim(function(t){var a=bz>t;W.forEach(function(w,i){w.rotation.x=a?t*6*(i<2?.7:1.2):0;});g.position.y=a?Math.abs(Math.sin(t*20))*.01:0;
    for(var i=0;i<3;i++){var f=(t*(a?1.2:.35)+i/3)%1;pf[i].visible=a||f<.45;pf[i].position.set(.12,1.1+f*.7,-.5-f*.1);pf[i].scale.setScalar(.07+f*.1);}});
  F('stable-tractor','g_stable');
})();

/* 5. g_rose: איש שלג עם צעיף וכובע */
(function(){
  var X=14.2,Z=-.9,g=G(X,0,Z,PI/2.5),sn=M(0xf2f6fa,.9),cl=M(0x1a1a1a,.9),sc=M(0xc82a2a,.8),orn=M(0xe87a20,.7),br=M(0x5a3e22,.9),
    fl=new T.MeshBasicMaterial({color:0xffffff});
  El(g,.34,.3,.34,sn,0,.3,0);El(g,.26,.24,.26,sn,0,.74,0);El(g,.2,.19,.2,sn,0,1.1,0);
  var hat=new T.Group();hat.position.set(0,1.28,0);g.add(hat);Cy(hat,.2,.03,cl,0,0,0);Cy(hat,.12,.2,cl,0,.12,0);
  El(g,.03,.03,.03,cl,-.07,1.15,.18);El(g,.03,.03,.03,cl,.07,1.15,.18);
  var nz=Cn(g,.03,.2,orn,0,1.09,.26);nz.rotation.x=PI/2;
  Bx(g,.46,.06,.4,sc,0,.94,0);Bx(g,.07,.22,.04,sc,.12,.82,.2);
  El(g,.03,.03,.03,cl,0,.78,.24);El(g,.03,.03,.03,cl,0,.68,.25);El(g,.03,.03,.03,cl,0,.58,.27);
  var a1=Bx(g,.5,.03,.03,br,-.4,.82,0);a1.rotation.z=.5;var a2=Bx(g,.5,.03,.03,br,.4,.82,0);a2.rotation.z=-.5;
  var fk=[0,1,2,3].map(function(){return El(g,.02,.02,.02,fl,0,1,0);});
  var bz=0,k=0;
  var MS=['⛄ איש שלג בחצר! קצת קר לו כאן, אבל הצעיף האדום מחמם.','⛄ הוא מרים את הכובע ואומר: "חג חנוכה שמח".','⛄ אפילו הגזר שלו אמיתי. בבקשה אל תאכלו אותו.'];
  C.items.g56_snowman=function(){bz=gt+3;C.sfx('chat');C.toast(MS[k++%3]);tone(1400,.05,'sine',.012);tone(1700,.05,'sine',.012,.08);tone(1500,.05,'sine',.012,.16);};
  hit('g56_snowman',X,.7,Z,.7);
  anim(function(t){var a=bz>t;hat.rotation.z=a?Math.sin(t*9)*.35:0;hat.position.y=1.28+(a?Math.abs(Math.sin(t*9))*.05:0);g.rotation.z=Math.sin(t*.9)*.015;
    for(var i=0;i<4;i++){var f=(t*.3+i/4)%1;fk[i].position.set(Math.sin(t+i*2)*.3+(i-1.5)*.15,1.7-f*1.6,Math.cos(t*.8+i)*.3);}});
  F('rose-snowman','g_rose');
})();

/* 6. g_court: קרוסלת סביבונים קטנה */
(function(){
  var X=19.5,Z=4.8,g=G(X,0,Z,0),wd=M(0x7a5a34,.9),bl=M(0x3a6ac8,.6),rd=M(0xc83a3a,.6),gd=M(0xe8b830,.5),gr=M(0x4aa860,.6),
    cols=[rd,bl,gd,gr];
  Cy(g,.55,.08,wd,0,.04,0);Cy(g,.05,1.3,wd,0,.7,0);
  var tp=new T.Group();tp.position.set(0,1.1,0);g.add(tp);
  Cn(tp,.65,.3,rd,0,.3,0);Cy(tp,.04,.06,gd,0,.48,0);
  var ds=[];
  for(var i=0;i<4;i++){var a=i/4*PI*2,x=Math.sin(a)*.42,z=Math.cos(a)*.42,d=new T.Group();d.position.set(x,-.45,z);tp.add(d);
    Cy(tp,.015,.5,gd,x,-.2,z);
    Bx(d,.2,.2,.2,cols[i],0,.1,0);var tip=Cn(d,.1,.14,cols[i],0,-.07,0);tip.rotation.x=PI;Cy(d,.02,.1,gd,0,.25,0);ds.push(d);}
  var bz=0;
  C.items.g56_carousel=function(){bz=gt+5;C.sfx('chat');C.toast('🎠 קרוסלת סביבונים קטנה. ארבעה סביבונים צבעוניים מסתובבים כמו בנס חנוכה.');tone(660,.1,'triangle',.03);tone(784,.1,'triangle',.03,.12);tone(880,.1,'triangle',.03,.24);tone(784,.1,'triangle',.03,.36);};
  hit('g56_carousel',X,.8,Z,.8);
  var ang=0,lt=0;
  anim(function(t){var dt=Math.min(.1,t-lt);lt=t;var a=bz>t;ang+=dt*(a?3:.4);tp.rotation.y=ang;ds.forEach(function(d,i){d.rotation.y=-ang*2+i;});});
  F('court-carousel','g_court');
})();
}catch(e){console.warn('r56_garden',e);}
});
