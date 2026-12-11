/* wing_r55_ground (ריצה 52): קומת הקרקע. 2 משחקי חדר (hall "הבית בקו אחד", pool_r "קפיצות הצדפים"; מתחלפים 50/50 מול הקיים, CASTLE.r55force כופה) + 4 חפצים h55_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r55_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r55:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r55_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r55=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r55_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r55force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR55=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r55games=C.r55games||{})[id]=f;reg(key,id);
}

/* הסלון: הבית בקו אחד. חמש נקודות ושמונה קווים: עוברים על כל קו בדיוק פעם אחת בלי להרים את היד */
try{variant('hall','hall_oneline',function(box,g){
  head(box,'🏠 הבית בקו אחד','עברו על כל אחד משמונת הקווים בדיוק פעם אחת, בלי להרים את היד. בוחרים נקודת פתיחה ואז ממשיכים מנקודה לנקודה. תקועים? התחילו מחדש מנקודה אחרת.');
  var P=[[40,176],[240,176],[40,76],[240,76],[140,22]],L=['א','ב','ג','ד','ה'];
  var E=[[0,1],[0,2],[1,3],[2,3],[0,3],[1,2],[2,4],[3,4]],used=[],cur=-1,path=[],i;
  var wrap=el('div','position:relative;width:280px;height:224px;margin:0 auto 8px;direction:ltr',null,box);
  var cv=el('canvas','position:absolute;left:0;top:0',null,wrap);cv.width=280;cv.height=224;
  var bt=[],res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px',null,box);
  function eid(a,b){for(var k=0;k<E.length;k++)if((E[k][0]===a&&E[k][1]===b)||(E[k][0]===b&&E[k][1]===a))return k;return -1;}
  function paint(){var x=cv.getContext('2d');x.clearRect(0,0,280,224);x.lineCap='round';
    for(var k=0;k<E.length;k++){x.strokeStyle=used[k]?'#ffcf5a':'rgba(255,255,255,.3)';x.lineWidth=used[k]?7:4;x.beginPath();x.moveTo(P[E[k][0]][0],P[E[k][0]][1]);x.lineTo(P[E[k][1]][0],P[E[k][1]][1]);x.stroke();}
    bt.forEach(function(b,k){b.style.background=k===cur?'#c98a1a':'rgba(40,40,60,.95)';});
    var n=used.filter(Boolean).length;res.textContent='קווים שנסגרו: '+n+' מתוך '+E.length;}
  function reset(){used=E.map(function(){return false;});cur=-1;path=[];paint();}
  function go(n){if(g.won)return;
    if(cur<0){cur=n;path=[n];sfx('pick');tone(400,440,.05,'triangle',.04);paint();return;}
    var k=eid(cur,n);if(k<0||used[k]){sfx('bad');res.textContent='אין קו פנוי לשם.';return;}
    used[k]=true;cur=n;path.push(n);sfx('pick');tone(400+path.length*40,430+path.length*40,.06,'triangle',.04);paint();
    if(used.every(Boolean)){res.textContent='🎉 הבית נצבע בקו אחד!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('הבית צויר בקו אחד.');},450);}}
  for(i=0;i<5;i++)(function(k){var b=el('button',BTN+'position:absolute;left:'+(P[k][0]-24)+'px;top:'+(P[k][1]-24)+'px;width:48px;height:48px;border-radius:24px;font-size:20px;font-weight:bold',L[k],wrap);b.setAttribute('aria-label','נקודה '+L[k]);b.onclick=function(){go(k);};bt.push(b);})(i);
  var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ מההתחלה',box);rs.onclick=function(){if(!g.won)reset();};
  reset();
  g.solve=function(){reset();var u2=E.map(function(){return false;}),pp=[];
    function dfs(c){if(pp.length===E.length)return true;for(var k=0;k<E.length;k++){if(u2[k])continue;var o=E[k][0]===c?E[k][1]:E[k][1]===c?E[k][0]:-1;if(o<0)continue;u2[k]=true;pp.push(o);if(dfs(o))return true;pp.pop();u2[k]=false;}return false;}
    for(var s=0;s<5;s++){pp=[];u2=E.map(function(){return false;});if(dfs(s)){go(s);pp.forEach(go);return;}}};
});}catch(e){ERR('game hall',e);}

/* מרפסת הבריכה האדומה: קפיצות הצדפים. משולש של 10 גומחות, 9 צדפים. קופצים מעל צדף סמוך לגומחה ריקה ומסירים אותו. נשאר צדף אחד */
try{variant('pool_r','pool_r_shells',function(box,g){
  head(box,'🐚 קפיצות הצדפים','בחרו צדף וקפצו איתו מעל צדף סמוך אל גומחה ריקה מאחוריו: הצדף שקפצתם מעליו מוסר. השאירו צדף אחד בלבד.');
  var R=[[0,0],[1,0],[1,1],[2,0],[2,1],[2,2],[3,0],[3,1],[3,2],[3,3]],ID={},i;
  R.forEach(function(p,k){ID[p[0]+','+p[1]]=k;});
  var D=[[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,-1]];
  function moves(s){var m=[];for(var a=0;a<10;a++){if(!s[a])continue;for(var d=0;d<6;d++){var o=ID[(R[a][0]+D[d][0])+','+(R[a][1]+D[d][1])],t=ID[(R[a][0]+2*D[d][0])+','+(R[a][1]+2*D[d][1])];if(o!=null&&t!=null&&s[o]&&!s[t])m.push([a,o,t]);}}return m;}
  function dfs(s,n,out){if(n===1)return true;var ms=moves(s);for(var k=0;k<ms.length;k++){var m=ms[k];s[m[0]]=0;s[m[1]]=0;s[m[2]]=1;out.push(m);if(dfs(s,n-1,out))return true;out.pop();s[m[0]]=1;s[m[1]]=1;s[m[2]]=0;}return false;}
  var start,sol,order=[0,1,2,3,4,5,6,7,8,9].sort(function(){return Math.random()-.5;});
  for(i=0;i<10;i++){var s0=[1,1,1,1,1,1,1,1,1,1];s0[order[i]]=0;var o=[];if(dfs(s0.slice(),9,o)){start=s0;sol=o;break;}}
  if(!start){start=[0,1,1,1,1,1,1,1,1,1];sol=[];}
  var st=start.slice(),sel=-1,btn=[],res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px',null,box);
  var bd=el('div','margin:0 auto 8px;direction:ltr;display:flex;flex-direction:column;align-items:center;gap:6px',null,box);
  for(var r=0;r<4;r++){var row=el('div','display:flex;gap:6px',null,bd);for(var c=0;c<=r;c++)(function(k){var b=el('button',BTN+'width:52px;height:52px;border-radius:26px;font-size:26px',null,row);b.onclick=function(){tap(k);};btn[k]=b;})(ID[r+','+c]);}
  function left(){return st.reduce(function(a,b){return a+b;},0);}
  function paint(){for(var k=0;k<10;k++){btn[k].textContent=st[k]?'🐚':'';btn[k].style.background=k===sel?'#c98a1a':st[k]?'rgba(40,40,60,.95)':'rgba(255,255,255,.05)';btn[k].setAttribute('aria-label',st[k]?'צדף':'גומחה ריקה');}res.textContent='צדפים שנותרו: '+left();}
  function tap(k){if(g.won)return;
    if(st[k]){sel=sel===k?-1:k;sfx('pick');paint();return;}
    if(sel<0){sfx('bad');return;}
    var ms=moves(st),f=null;ms.forEach(function(m){if(m[0]===sel&&m[2]===k)f=m;});
    if(!f){sfx('bad');res.textContent='אי אפשר לקפוץ לשם.';return;}
    st[f[0]]=0;st[f[1]]=0;st[f[2]]=1;sel=-1;sfx('pick');tone(500,700,.07,'triangle',.04);paint();
    if(left()===1){res.textContent='🎉 נשאר צדף אחד!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('כל הצדפים פונו מלבד אחד.');},450);}
    else if(!moves(st).length)res.textContent='אין עוד קפיצות ('+left()+' צדפים). לחצו "מההתחלה".';}
  var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ מההתחלה',box);rs.onclick=function(){if(g.won)return;st=start.slice();sel=-1;paint();};
  paint();
  g.solve=function(){st=start.slice();sel=-1;sol.forEach(function(m){tap(m[0]);tap(m[2]);});};
});}catch(e){ERR('game pool_r',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 2. מוסך: מכשיר ריתוך על עגלה עם ניצוצות */
try{var wl=grp(9.0,0,7.9,-PI/2+.3),wsp=[],wb=0,wm=new T.MeshBasicMaterial({color:0xffd24a});
  bx(wl,.5,.5,.35,M(0xb02020,.5,.2),0,.55,0);bx(wl,.5,.04,.4,M(0x333333,.5,.4),0,.3,0);
  cy(wl,.1,.04,M(0x222222,.5,.4),-.2,.1,.15).rotation.x=PI/2;cy(wl,.1,.04,M(0x222222,.5,.4),.2,.1,.15).rotation.x=PI/2;
  cy(wl,.1,.04,M(0x222222,.5,.4),-.2,.1,-.15).rotation.x=PI/2;cy(wl,.1,.04,M(0x222222,.5,.4),.2,.1,-.15).rotation.x=PI/2;
  bx(wl,.3,.06,.04,M(0x111111,.6),0,.85,.2);bx(wl,.06,.2,.06,M(0x777777,.4,.5),.18,.82,.22);
  for(var u=0;u<5;u++)wsp.push(bx(wl,.03,.03,.03,wm,.3,.95,.3));
  anim.wl=function(t){if(!inRoom('garage'))return;var on=wb>t||(Math.floor(t*3)%4===0);for(var u=0;u<5;u++){var p=((t*(wb>t?3:1.5)+u*.21)%1);wsp[u].visible=on;wsp[u].position.set(.18+Math.sin(u*2.1)*p*.4,.95+p*.25-p*p*.9,.22+Math.cos(u*1.7)*p*.4);}};
  hit('h55_welder',9.0,.7,7.9,.6,function(){wb=NOW+2;sfx('pick');tone(1200,300,.5,'sawtooth',.03);say(['🔥 מכונת ריתוך. הניצוצות עפו, והשכן מהקיר בכל זאת לא התעורר.','🔥 המכונאי: "אל תסתכלו ישר על הניצוץ." מי שאפשר, יסתכל בכל זאת.']);});
  reg('garage_welder','garage');}catch(e){ERR('welder',e);}
/* 3. בריכה אדומה: חבל מסלול עם מצופים מתנדנדים בין שני עמודים */
try{var fl=grp(-7.6,-.3,-8.65,-PI/2),fb=[],fm=[M(0xd62828,.5),M(0xf4f4f4,.5)],fk=0;
  cy(fl,.06,.9,M(0x555a60,.4,.5),0,.45,0);cy(fl,.06,.9,M(0x555a60,.4,.5),0,.45,-1.52);
  for(var u=0;u<9;u++){var zz=-u*.19;fb.push(sp(fl,.07,.07,.07,fm[u%2],0,.8-Math.sin(u/8*PI)*.12,zz));}
  anim.fl=function(t){if(!inRoom('pool_r'))return;for(var u=0;u<9;u++)fb[u].position.y=.8-Math.sin(u/8*PI)*.12+Math.sin(t*(fk>t?6:2)+u*.8)*(fk>t?.06:.025);};
  hit('h55_floatline',-6.85,.5,-8.65,.9,function(){fk=NOW+2;sfx('pick');tone(300,500,.2,'sine',.04);say(['🏊 חבל מסלול עם מצופים. הכחולים טוענים שהוא עקום.','🏊 המציל: "המצופים האדומים לשחיינים מהירים, הלבנים לאלה שנהנים מהמים."']);});
  reg('pool_r_floatline','pool_r');}catch(e){ERR('floatline',e);}
/* 4. יציאת האדומים: מכ"ם על שולחנון, קרן מסתובבת ונקודות מהבהבות */
try{var rd=grp(-7.6,0,-0.6,PI/2),rb=new T.Group(),rp=[],rs=0,gm=new T.MeshBasicMaterial({color:0x40ff70,transparent:true,opacity:.8});
  bx(rd,.7,.7,.5,M(0x3a3f45,.5,.3),0,.35,0);cy(rd,.28,.04,M(0x0b1a10,.4),0,.74,0);
  rb.position.set(0,.77,0);rd.add(rb);bx(rb,.02,.01,.26,gm,0,0,-.13);
  for(var u=0;u<3;u++)rp.push(sp(rd,.025,.012,.025,gm,Math.cos(u*2.3)*.14,.77,Math.sin(u*2.3)*.12));
  anim.rd=function(t){if(!inRoom('exit_r'))return;rb.rotation.y=-t*(rs>t?5:1.6);for(var u=0;u<3;u++)rp[u].visible=((t*(rs>t?4:1.6)+u*.5)%2)<1;};
  hit('h55_radar',-7.6,.7,-0.6,.6,function(){rs=NOW+2.5;sfx('pick');tone(900,500,.25,'sine',.04);say(['📡 מכ"ם. הנקודה הירוקה היא כנראה אתם.','📡 נקודה חדשה על המסך! אה, זה פשוט ציפור.']);});
  reg('exit_r_radar','exit_r');}catch(e){ERR('radar',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
