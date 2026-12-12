/* wing_r110_attic: ריצה 110. 2 משחקים (קפיצות הנרות attic_main, פרשי החנוכה attic_secret) + 4 עצמים (ג׳ירף צעצוע בגניזה, כורסת נדנדה במחבוא, צדף בגג, תנין צעצוע בלול). 50/50 מול הקיים, CASTLE.r110force כופה, CASTLE.r110games[id]. */
addWing('r110_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r110_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r110=1;G.userData.noCull=true;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.userData.noCull=true;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function near(x,z){return CAM&&Math.abs(CAM.position.x-x)<10&&Math.abs(CAM.position.z-z)<10;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r110:attic-'+k);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r110force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR110=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r110games=C.r110games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r110:attic:'+key);reg(key,id);
}



/* משחק 1. אולם החנוכה הישן: "קפיצות הנרות" - לוח 5x5 עם נרות; נר קופץ מעל נר סמוך (ישר, לא באלכסון) לתא ריק, והנר שקפצו מעליו נכבה. צריך להישאר עם נר אחד */
variant('attic_main',"game_peg-candles",function(box,g){
  var N=5,start,s,sol,els=[],sel=-1,i;
  var D=[[0,1],[1,0],[0,-1],[-1,0]];
  function gen(){for(;;){var a=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],mv=[],t=0;a[Math.floor(Math.random()*25)]=1;
    while(mv.length<5&&t++<300){var c=Math.floor(Math.random()*25);if(!a[c])continue;var d=D[Math.floor(Math.random()*4)],r=Math.floor(c/N),q=c%N,r2=r+2*d[0],q2=q+2*d[1];
      if(r2<0||q2<0||r2>=N||q2>=N)continue;var b=(r+d[0])*N+q+d[1],aa=r2*N+q2;if(a[b]||a[aa])continue;a[c]=0;a[b]=1;a[aa]=1;mv.push([aa,b,c]);}
    if(mv.length===5){start=a.slice();sol=mv.reverse();return;}}}
  gen();s=start.slice();
  head(box,'🕯️ קפיצות הנרות','נר קופץ מעל נר סמוך (ישר, לא באלכסון) לתא ריק, והנר שקפצו מעליו נכבה. כוונו להשאיר נר אחד בלבד על הלוח. לחצו על נר ואז על התא שאליו הוא יקפוץ.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,52px);grid-auto-rows:52px;gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(i=0;i<25;i++)(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:26px;background:#2a2418',null,gr);b.onclick=function(){click(i);};els.push(b);})(i);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:44px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function paint(){for(var i=0;i<25;i++){var b=els[i];b.textContent=s[i]?'🕯️':'';b.style.background=i===sel?'#8a6a1a':(s[i]?'#4a3a1a':'#1c1a14');b.style.borderColor=i===sel?'#ffe9b0':'rgba(255,255,255,.25)';}}
  function cnt(){var c=0;for(var i=0;i<25;i++)c+=s[i];return c;}
  function stuck(){for(var i=0;i<25;i++)if(s[i])for(var k=0;k<4;k++){var r=Math.floor(i/N)+2*D[k][0],q=i%N+2*D[k][1];if(r<0||q<0||r>=N||q>=N)continue;if(!s[r*N+q]&&s[(Math.floor(i/N)+D[k][0])*N+i%N+D[k][1]])return false;}return true;}
  function click(i){if(g.won)return;
    if(sel<0){if(s[i]){sel=i;C.sfx('pick');}paint();return;}
    if(i===sel){sel=-1;paint();return;}
    if(s[i]){sel=i;paint();return;}
    var r1=Math.floor(sel/N),q1=sel%N,r2=Math.floor(i/N),q2=i%N,mid=((r1+r2)/2)*N+(q1+q2)/2;
    if(!((Math.abs(r1-r2)===2&&q1===q2)||(Math.abs(q1-q2)===2&&r1===r2))||!s[mid]){C.sfx('bad');st.textContent='הקפיצה הזאת לא חוקית.';sel=-1;paint();return;}
    s[sel]=0;s[mid]=0;s[i]=1;sel=-1;C.sfx('pick');st.textContent='';paint();
    if(cnt()===1){g.win('נר אחד נשאר דולק. הארון נפתח.');}else if(stuck()){C.sfx('bad');st.textContent='אין עוד קפיצות. לחצו על התחל מחדש.';}}
  rs.onclick=function(){if(g.won)return;s=start.slice();sel=-1;st.textContent='';paint();};
  g.solve=function(){s=start.slice();sol.forEach(function(m){s[m[0]]=0;s[m[1]]=0;s[m[2]]=1;});paint();if(!g.won)g.win('נפתר.');};
  paint();
});

/* משחק 2. המחבוא: "פרשי החנוכה" - שני פרשים בהירים ושני כהים על לוח 3x4; כל פרש זז כמו פרש בשחמט לתא ריק; יש להחזיר כל פרש לתאים בצבעו */
variant('attic_secret',"game_knights",function(box,g){
  var R=3,Cn=4,home,s,start,els=[],sel=-1,i;
  var KM=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
  function nb(p){var r=Math.floor(p/Cn),c=p%Cn,o=[];KM.forEach(function(d){var a=r+d[0],b=c+d[1];if(a>=0&&b>=0&&a<R&&b<Cn)o.push(a*Cn+b);});return o;}
  function bfs(a){var q=[a.slice()],seen={},h=0,key=function(x){return x.join('');};seen[key(a)]=null;
    while(h<q.length){var c=q[h++];if(key(c)===key(home)){var n=0,k=key(c);while(seen[k]){n++;k=seen[k];}return {n:n,end:c,seen:seen,key:key};}
      for(var p=0;p<12;p++)if(c[p])nb(p).forEach(function(t){if(c[t])return;var n2=c.slice();n2[t]=c[p];n2[p]=0;var nk=key(n2);if(!(nk in seen)){seen[nk]=key(c);q.push(n2);}});}return null;}
  function path(a){var q=[a.slice()],seen={},h=0,key=function(x){return x.join('');},hk=key(home);seen[key(a)]=null;var byK={};byK[key(a)]=a.slice();
    while(h<q.length){var c=q[h++],ck=key(c);if(ck===hk){var out=[],k=ck;while(k!==null){out.unshift(byK[k]);k=seen[k];}return out;}
      for(var p=0;p<12;p++)if(c[p])nb(p).forEach(function(t){if(c[t])return;var n2=c.slice();n2[t]=c[p];n2[p]=0;var nk=key(n2);if(!(nk in seen)){seen[nk]=ck;byK[nk]=n2;q.push(n2);}});}return [a.slice()];}
  function gen(){home=[1,1,0,0,0,0,0,0,0,0,2,2];for(;;){var a=home.slice();for(var m=0;m<26;m++){var o=[];for(var p=0;p<12;p++)if(a[p])nb(p).forEach(function(t){if(!a[t])o.push([p,t]);});var x=o[Math.floor(Math.random()*o.length)];a[x[1]]=a[x[0]];a[x[0]]=0;}
    var l=path(a).length-1;if(l>=9&&l<=22){start=a;s=a.slice();return;}}}
  gen();
  head(box,'♞ פרשי החנוכה','לכל פרש בהיר ❶ ולכל פרש כהה ❷ יש שני תאים משלו, והם מסומנים בצבע. פרש זז כמו בשחמט (שני תאים לכיוון אחד ותא אחד לצד) אך ורק לתא ריק. החזירו כל פרש לתאי הצבע שלו. לחצו על פרש ואז על תא ריק.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var mv=el('div','text-align:center;font-size:14px;opacity:.85',null,box),moves=0;
  var gr=el('div','display:grid;grid-template-columns:repeat(4,60px);grid-auto-rows:60px;gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(i=0;i<12;i++)(function(i){var b=el('button',BT+'width:60px;height:60px;font-size:32px;',null,gr);b.onclick=function(){click(i);};els.push(b);})(i);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:44px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function paint(){for(var i=0;i<12;i++){var b=els[i],v=s[i],h=home[i];b.textContent=v?'♞':'';b.style.color=v===1?'#fff3c8':'#2b1a5a';
    b.style.background=i===sel?'#8a6a1a':(v===1?'#7a6a3a':v===2?'#8a8ad0':'#1c1a14');
    b.style.borderColor=h===1?'#ffd36a':h===2?'#9a9aff':'rgba(255,255,255,.2)';b.style.borderWidth=h?'4px':'2px';}mv.textContent='מהלכים: '+moves;}
  function chk(){for(var i=0;i<12;i++)if(s[i]!==home[i])return;g.win('כל פרש בבית שלו. המחבוא נפתח.');}
  function click(i){if(g.won)return;
    if(sel<0){if(s[i])sel=i;paint();return;}
    if(i===sel){sel=-1;paint();return;}
    if(s[i]){sel=i;paint();return;}
    if(nb(sel).indexOf(i)<0){C.sfx('bad');st.textContent='פרש לא זז ככה.';sel=-1;paint();return;}
    s[i]=s[sel];s[sel]=0;sel=-1;moves++;st.textContent='';C.sfx('pick');paint();chk();}
  rs.onclick=function(){if(g.won)return;s=start.slice();sel=-1;moves=0;st.textContent='';paint();};
  g.solve=function(){var p=path(s);s=p[p.length-1].slice();moves+=p.length-1;paint();chk();if(!g.won)g.win('נפתר.');};
  paint();
});

/* 1. הגניזה: ג'ירף צעצוע מעץ; לחיצה מושכת לו את הצוואר למעלה, הוא לועס ומחזיר */
(function(){
  var g=grp(4.8,0,-38.2,PI*.8);
  var yl=M(0xe0a840,.85),sp=M(0x7a4a22,.9),bk=M(0x111111,.4),wd=M(0x6a4a2a,.85);
  mesh(g,new T.BoxGeometry(.5,.04,.26),wd,0,.02,0);
  [[-.15,-.06],[.15,-.06],[-.15,.06],[.15,.06]].forEach(function(p){mesh(g,new T.CylinderGeometry(.025,.025,.26,6),yl,p[0],.17,p[1]);});
  var bd=mesh(g,new T.BoxGeometry(.4,.14,.17),yl,0,.34,0);
  var nk=new T.Group();nk.position.set(.17,.38,0);g.add(nk);
  mesh(nk,new T.CylinderGeometry(.03,.045,.5,7),yl,.03,.25,0,[0,0,-.12]);
  var hd=new T.Group();hd.position.set(.07,.52,0);nk.add(hd);
  mesh(hd,new T.BoxGeometry(.13,.07,.07),yl,.04,0,0);mesh(hd,new T.SphereGeometry(.01,5,4),bk,.07,.025,.035);mesh(hd,new T.SphereGeometry(.01,5,4),bk,.07,.025,-.035);
  mesh(hd,new T.CylinderGeometry(.008,.008,.06,4),sp,0,.06,.02);mesh(hd,new T.CylinderGeometry(.008,.008,.06,4),sp,0,.06,-.02);
  [[-.1,.38,.09],[.05,.4,-.09],[.1,.32,.09],[-.05,.31,-.09]].forEach(function(p){var o=mesh(g,new T.SphereGeometry(.03,6,5),sp,p[0],p[1],p[2]);o.scale.set(1,1,.3);});
  var tl=mesh(g,new T.CylinderGeometry(.006,.006,.14,4),sp,-.22,.32,0,[0,0,.5]);
  var k0=0;
  C.items.a110_giraffe=function(){k0=now()+3000;C.sfx('chat');C.toast('🦒 הג׳ירף מותח את הצוואר עד לקורה, לועס עלה אבק ונאנח. על הקורה תלוי פתק: "מי שמסתכל גבוה רואה גם את הנרות".');tone(420,.1,'triangle',.02);tone(520,.1,'triangle',.02,.6);tone(380,.14,'triangle',.02,1.4);};
  hit('a110_giraffe',4.8,.5,-38.2,.45);
  ANI.push(function(t){if(!near(4.8,-38.2))return;var q=k0>now(),e=q?1-(k0-now())/3000:0,up=q?Math.min(1,Math.min(e*4,(1-e)*4)):0;
    nk.rotation.z=-up*.45+Math.sin(t*.6)*.03;hd.rotation.z=q&&e>.3&&e<.8?Math.sin(t*14)*.12:Math.sin(t*1.1)*.04;tl.rotation.z=.5+Math.sin(t*(q?9:2))*.25;});
  feat('giraffe','attic_genizah');
})();

/* 2. המחבוא: כורסת נדנדה עם שמיכה וכרית; לחיצה מנדנדת אותה עד שהיא נרגעת */
(function(){
  var g=grp(-7.9,0,-51.0,-PI/2);
  var wd=M(0x6a3a1c,.8),cl=M(0x8a2a3a,.95),bl=M(0xd8b878,.95),pl=M(0x3a6a8a,.95);
  var rk=new T.Group();rk.position.set(0,.04,0);g.add(rk);
  [-.25,.25].forEach(function(z){var r=mesh(rk,new T.TorusGeometry(.36,.018,5,16,PI*.7),wd,0,.36,z,[0,0,PI*1.15]);});
  mesh(rk,new T.BoxGeometry(.5,.07,.58),cl,0,.3,0);
  mesh(rk,new T.BoxGeometry(.06,.5,.58),cl,-.23,.58,0,[0,0,-.12]);
  [-.25,.25].forEach(function(z){mesh(rk,new T.BoxGeometry(.46,.04,.05),wd,0,.46,z);mesh(rk,new T.BoxGeometry(.04,.5,.05),wd,-.26,.56,z,[0,0,-.12]);});
  var cu=mesh(rk,new T.BoxGeometry(.12,.3,.3),pl,-.17,.6,0,[0,0,-.12]);
  var bk=mesh(rk,new T.BoxGeometry(.4,.04,.45),bl,.07,.36,0);
  var k0=0;
  C.items.a110_rocker=function(){k0=now()+4000;C.sfx('chat');C.toast('🪑 הכורסה מתנדנדת וחורקת לאט, והשמיכה גולשת. מתחת לכרית מונח פתק: "גם הנרות נחים בין חנוכה לחנוכה".');tone(150,.2,'sawtooth',.015);tone(160,.2,'sawtooth',.015,.9);tone(150,.2,'sawtooth',.015,1.8);tone(140,.2,'sawtooth',.015,2.7);};
  hit('a110_rocker',-7.9,.5,-51.0,.5);
  ANI.push(function(t){if(!near(-7.9,-51.0))return;var q=k0>now(),e=q?1-(k0-now())/4000:0;
    rk.rotation.z=q?Math.sin(e*PI*7)*.22*(1-e):Math.sin(t*.4)*.008;});
  feat('rocker','attic_secret');
})();

/* 3. הגג: צדף ענק על אבן; לחיצה פותחת אותו, פנינה זוהרת עולה ויורדת */
(function(){
  var g=grp(11.0,3,-46.9,-.4);
  var sh=M(0xe8c8c0,.5),sh2=M(0xc89890,.6),st=M(0x6a6a72,.95);
  var pe=new T.MeshStandardMaterial({color:0xfff8f0,roughness:.15,metalness:.2,emissive:0x887766,emissiveIntensity:.4});
  var pg=new T.SphereGeometry(.4,10,6,0,PI*2,0,PI/2);
  var rock=mesh(g,new T.CylinderGeometry(.34,.42,.14,9),st,0,.07,0);
  var bot=mesh(g,pg,sh2,0,.14,0);bot.scale.set(1,.28,.8);
  var lid=new T.Group();lid.position.set(-.28,.2,0);g.add(lid);
  var top=mesh(lid,pg,sh,.28,0,0);top.scale.set(1,.34,.8);top.rotation.x=PI;top.position.y=.0;
  var pl=mesh(g,new T.SphereGeometry(.07,10,8),pe,0,.2,0);
  var k0=0;
  C.items.a110_clam=function(){k0=now()+3200;C.sfx('chat');C.toast('🦪 הצדף נפתח לאט, פנינה זוהרת מרחפת מעל הקליפה וחוזרת פנימה. בקליפה חרוט: "גם בקירות האבן מסתתר אור".');tone(700,.12,'sine',.025);tone(880,.14,'sine',.025,.5);tone(1050,.2,'sine',.025,1.1);};
  hit('a110_clam',11.0,3.3,-46.9,.5);
  ANI.push(function(t){if(!near(11.0,-46.9))return;var q=k0>now(),e=q?1-(k0-now())/3200:0,op=q?Math.min(1,Math.min(e*5,(1-e)*4)):0;
    lid.rotation.z=op*.9+Math.sin(t*.7)*.02;pl.position.y=.2+op*.18+Math.sin(t*(q?4:1.3))*.01;pe.emissiveIntensity=.4+op*.6+Math.sin(t*2)*.1;});
  feat('clam','attic_roof');
})();

/* 4. לול היונים: תנין צעצוע ירוק על גלגלים; לחיצה פותחת וסוגרת לו את הפה והזנב מכה */
(function(){
  var g=grp(-1.0,0,-46.75,.3);
  var gn=M(0x4a8a3a,.7),dg=M(0x2e5a24,.8),wh=M(0xf0f0e0,.6),bk=M(0x111111,.4),rd=M(0xb83a3a,.8),wd=M(0x6a4a2a,.85);
  var wg=new T.CylinderGeometry(.06,.06,.04,8);
  [[-.2,-.12],[-.2,.12],[.2,-.12],[.2,.12]].forEach(function(p){mesh(g,wg,wd,p[0],.06,p[1],[PI/2,0,0]);});
  mesh(g,new T.BoxGeometry(.55,.1,.2),gn,0,.15,0);
  var tail=new T.Group();tail.position.set(-.27,.16,0);g.add(tail);
  mesh(tail,new T.ConeGeometry(.07,.3,6),dg,-.14,0,0,[0,0,PI/2]);
  var hd=new T.Group();hd.position.set(.27,.14,0);g.add(hd);
  mesh(hd,new T.BoxGeometry(.3,.05,.15),gn,.15,-.02,0);
  var jaw=new T.Group();jaw.position.set(0,-.03,0);hd.add(jaw);mesh(jaw,new T.BoxGeometry(.3,.04,.14),gn,.15,0,0);mesh(jaw,new T.BoxGeometry(.24,.01,.1),rd,.15,.025,0);
  [1,-1].forEach(function(s){mesh(hd,new T.SphereGeometry(.03,6,5),wh,.04,.05,s*.06);mesh(hd,new T.SphereGeometry(.014,5,4),bk,.055,.055,s*.065);});
  for(var i=0;i<5;i++)mesh(g,new T.ConeGeometry(.02,.05,4),dg,-.18+i*.09,.23,0);
  var k0=0;
  C.items.a110_croc=function(){k0=now()+2800;C.sfx('chat');C.toast('🐊 התנין פותח פה גדול, נוקש בשיניים ומכה בזנב. בין השיניים תקוע פתק: "הוא לא נושך, הוא רק מתלהב".');tone(200,.06,'square',.02);tone(200,.06,'square',.02,.4);tone(200,.06,'square',.02,.8);tone(160,.1,'square',.02,1.3);};
  hit('a110_croc',-1.0,.25,-46.75,.45);
  ANI.push(function(t){if(!near(-1.0,-46.75))return;var q=k0>now(),e=q?1-(k0-now())/2800:0;
    jaw.rotation.z=q?-Math.abs(Math.sin(e*PI*3))*.6:-.04-Math.max(0,Math.sin(t*.5))*.03;tail.rotation.y=q?Math.sin(t*12)*.5:Math.sin(t*.8)*.08;});
  feat('croc','attic_loft');
})();
}catch(e){console.warn('r110_attic',e);}
});
