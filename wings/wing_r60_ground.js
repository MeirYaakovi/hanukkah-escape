/* wing_r60_ground (ריצה 56): קומת הקרקע. 2 משחקי חדר (garage "חניון חנוק", archive "העוגייה המורעלת"; מתחלפים 50/50 מול הקיים, CASTLE.r60force כופה) + 4 חפצים h60_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r60_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r60:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r60_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r60=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r60_'+key]=room;}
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
    if(old&&!C.r60force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR60=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r60games=C.r60games||{})[id]=f;reg(key,id);
}

/* המוסך: חניון חנוק. מחליקים מכוניות עד שהאדומה יוצאת דרך הפתח הימני */
try{variant('garage','garage_rushhour',function(box,g){
  head(box,'🚗 חניון חנוק','האוטו האדום תקוע. לחצו על מכונית ואז על משבצת ריקה בכיוון הנסיעה שלה כדי להזיז אותה. אפשר רק קדימה ואחורה. הוציאו את האדום ימינה.');
  var CARS=[{r:2,c:0,len:2,h:1},{r:1,c:5,len:3,h:0},{r:1,c:3,len:2,h:0},{r:0,c:4,len:2,h:1},{r:1,c:4,len:2,h:0},{r:4,c:4,len:2,h:1},{r:4,c:1,len:2,h:1},{r:3,c:2,len:3,h:1},{r:3,c:0,len:3,h:0},{r:5,c:4,len:2,h:1}];
  var COL=['#d62828','#3a86ff','#2a9d8f','#f4a261','#9b5de5','#8ac926','#ff7bac','#6c757d','#00b4d8','#e9c46a'],S=42,i;
  var p=CARS.map(function(){return 0;}),sel=-1,mv=0,cb=[];
  var res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px',null,box);
  var wrap=el('div','position:relative;width:'+(S*6)+'px;height:'+(S*6)+'px;margin:0 auto 8px;direction:ltr;background:rgba(0,0,0,.35);border-radius:10px',null,box);
  el('div','position:absolute;right:-14px;top:'+(S*2+8)+'px;width:12px;height:'+(S-16)+'px;background:#ffcf5a;border-radius:4px',null,wrap);
  function pos(i,q){var c=CARS[i];return c.h?{r:c.r,c:c.c+q}:{r:c.r+q,c:c.c};}
  function grid(q){var o={};for(var a=0;a<CARS.length;a++)for(var k=0;k<CARS[a].len;k++){var r=CARS[a].h?CARS[a].r:CARS[a].r+q[a]+k,c=CARS[a].h?CARS[a].c+q[a]+k:CARS[a].c;o[r+','+c]=a;}return o;}
  var cells=[];
  for(var r=0;r<6;r++)for(var c=0;c<6;c++)(function(r,c){var b=el('button','position:absolute;left:'+(c*S)+'px;top:'+(r*S)+'px;width:'+S+'px;height:'+S+'px;background:transparent;border:1px solid rgba(255,255,255,.08);border-radius:0;padding:0;touch-action:manipulation;cursor:pointer',null,wrap);b.setAttribute('aria-label','משבצת ריקה');b.onclick=function(){tapCell(r,c);};})(r,c);
  CARS.forEach(function(c,i){var d=el('div','position:absolute;border-radius:10px;border:2px solid rgba(255,255,255,.55);box-sizing:border-box;cursor:pointer;touch-action:manipulation;transition:left .15s,top .15s;background:'+COL[i]+';width:'+((c.h?c.len:1)*S-6)+'px;height:'+((c.h?1:c.len)*S-6)+'px;display:flex;align-items:center;justify-content:center;font-size:18px',i===0?'🚗':'',wrap);d.setAttribute('aria-label',i===0?'המכונית האדומה':'מכונית');d.onclick=function(){pick(i);};cb.push(d);});
  function paint(){for(var a=0;a<CARS.length;a++){var q=pos(a,p[a]);cb[a].style.left=(q.c*S+3)+'px';cb[a].style.top=(q.r*S+3)+'px';cb[a].style.boxShadow=a===sel?'0 0 0 3px #ffe9b0':'none';}res.textContent='מהלכים: '+mv;}
  function pick(a){if(g.won)return;sel=sel===a?-1:a;sfx('pick');paint();}
  function tapCell(r,c){if(g.won||sel<0)return;var cr=CARS[sel],go=grid(p),k,t;
    var along=cr.h?c:r,across=cr.h?r:c;if(across!==(cr.h?cr.r:cr.c)){sfx('bad');return;}
    var st=cr.h?cr.c:cr.r,cur=st+p[sel],nq;
    if(along<cur)nq=along-st;else if(along>=cur+cr.len)nq=along-cr.len+1-st;else return;
    var lo=Math.min(p[sel],nq),hi=Math.max(p[sel],nq)+cr.len-1;
    for(k=lo;k<=hi;k++){var rr=cr.h?cr.r:cr.r+k,cc=cr.h?cr.c+k:cr.c;if(rr<0||rr>5||cc<0||cc>5){sfx('bad');return;}t=go[rr+','+cc];if(t!=null&&t!==sel){sfx('bad');res.textContent='הדרך חסומה.';return;}}
    p[sel]=nq;mv++;sfx('pick');tone(250,300,.05,'triangle',.04);paint();
    if(p[0]===4){res.textContent='🎉 האדום יצא מהחניון ב-'+mv+' מהלכים!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('החניון התפנה והמכונית האדומה יצאה.');},500);}}
  var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ מההתחלה',box);rs.onclick=function(){if(g.won)return;p=CARS.map(function(){return 0;});sel=-1;mv=0;paint();};
  paint();
  g.solve=function(){p=CARS.map(function(){return 0;});mv=0;var seen={},q=[[p.slice(),null]],par={},key=function(x){return x.join(',');},end=null;seen[key(p)]=1;
    function ok(x){var o={};for(var a=0;a<CARS.length;a++)for(var k=0;k<CARS[a].len;k++){var rr=CARS[a].h?CARS[a].r:CARS[a].r+x[a]+k,cc=CARS[a].h?CARS[a].c+x[a]+k:CARS[a].c;if(rr<0||rr>5||cc<0||cc>5||o[rr+','+cc])return false;o[rr+','+cc]=1;}return true;}
    for(var h=0;h<q.length&&!end;h++){var x=q[h][0];if(x[0]===4){end=x;break;}
      for(var a=0;a<CARS.length;a++)for(var d=-1;d<=1;d+=2){var n=x.slice();n[a]+=d;var kk=key(n);if(seen[kk]||!ok(n))continue;seen[kk]=1;par[kk]=[key(x),a,n[a]];q.push([n]);}}
    var steps=[],kk2=key(end);while(par[kk2]){steps.unshift(par[kk2]);kk2=par[kk2][0];}
    steps.forEach(function(s){sel=s[1];var cr=CARS[sel],cur=p[sel],tq=s[2],rr,cc;if(tq>cur){rr=cr.h?cr.r:cr.r+tq+cr.len-1;cc=cr.h?cr.c+tq+cr.len-1:cr.c;}else{rr=cr.h?cr.r:cr.r+tq;cc=cr.h?cr.c+tq:cr.c;}
      if(rr>5||cc>5||rr<0||cc<0)return;tapCell(rr,cc);});};
});}catch(e){ERR('game garage',e);}

/* הארכיון: העוגייה המורעלת (צ'ומפ). אוכלים משבצת וכל מה שמימינה ומעליה; מי שנאלץ לאכול את העוגייה המרה בפינה מפסיד */
try{variant('archive','archive_chomp',function(box,g){
  head(box,'🍪 העוגייה המורעלת','לוח עוגיות עם עוגייה אחת מרה בפינה השמאלית-תחתונה. כל תור בוחרים עוגייה ואוכלים אותה ואת כל מה שמימינה ומעליה. מי שנאלץ לאכול את המרה, מפסיד. הארכיבאי עונה אחריכם.');
  var R=4,Cn=5,h=[],memo={},res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px',null,box),busy=false,sync=false;
  function init(){h=[];for(var c=0;c<Cn;c++)h.push(R);busy=false;}
  function key(x){return x.join('');}
  function apply(x,r,c){var n=x.slice();for(var j=c;j<Cn;j++)n[j]=Math.min(n[j],r);return n;}
  function moves(x){var m=[];for(var c=0;c<Cn;c++)for(var r=0;r<x[c];r++)if(!(r===0&&c===0))m.push([r,c]);return m;}
  function win(x){var k=key(x);if(memo[k]!=null)return memo[k];var m=moves(x),w=false;for(var i=0;i<m.length&&!w;i++)if(!win(apply(x,m[i][0],m[i][1])))w=true;return memo[k]=w;}
  function best(x){var m=moves(x);for(var i=0;i<m.length;i++)if(!win(apply(x,m[i][0],m[i][1])))return m[i];return null;}
  var bd=el('div','margin:0 auto 8px;direction:ltr;display:flex;flex-direction:column;gap:4px;align-items:center',null,box),bt=[];
  for(var r=R-1;r>=0;r--){var row=el('div','display:flex;gap:4px',null,bd);bt[r]=[];for(var c=0;c<Cn;c++)(function(r,c){var b=el('button',BTN+'width:54px;height:54px;font-size:26px',null,row);b.onclick=function(){tap(r,c);};bt[r][c]=b;})(r,c);}
  function paint(){for(var r=0;r<R;r++)for(var c=0;c<Cn;c++){var on=r<h[c],b=bt[r][c];b.textContent=on?(r===0&&c===0?'☠️':'🍪'):'';b.style.background=on?(r===0&&c===0?'rgba(120,20,60,.9)':'rgba(40,40,60,.95)'):'rgba(255,255,255,.04)';b.style.borderColor=on?'rgba(255,255,255,.3)':'rgba(255,255,255,.06)';b.setAttribute('aria-label',on?(r===0&&c===0?'עוגייה מרה':'עוגייה'):'ריק');}}
  function left(){return h.reduce(function(a,b){return a+b;},0);}
  function reply(){var m=null;if(left()===1){win0();return;}
    if(Math.random()<.7)m=best(h);if(!m){var ms=moves(h);m=ms[rnd(ms.length)];}
    h=apply(h,m[0],m[1]);paint();tone(300,260,.08,'triangle',.04);busy=false;
    if(left()===1){res.textContent='🤢 נשארה רק המרה. הפעם הארכיבאי ניצח, מתחילים מחדש.';g.later(function(){init();paint();},1200);}else res.textContent='תורכם.';}
  function win0(){res.textContent='🎉 הארכיבאי נאלץ לאכול את המרה. ניצחתם!';sfx('ok');tone(500,900,.25,'triangle',.05);busy=true;g.later(function(){g.win('הארכיבאי נשאר עם העוגייה המרה.');},500);}
  function tap(r,c){if(g.won||busy||r>=h[c])return;
    if(r===0&&c===0){sfx('bad');res.textContent='🤢 אכלתם את המרה! מתחילים מחדש.';init();paint();return;}
    h=apply(h,r,c);sfx('pick');tone(500,400,.06,'triangle',.04);paint();busy=true;res.textContent='הארכיבאי חושב...';
    if(sync)reply();else g.later(reply,500);}
  var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ מההתחלה',box);rs.onclick=function(){if(g.won)return;init();res.textContent='';paint();};
  init();paint();
  g.solve=function(){init();sync=true;var n=0;while(!g.won&&n++<40){var m=best(h);if(!m)break;busy=false;tap(m[0],m[1]);}sync=false;};
});}catch(e){ERR('game archive',e);}

/* ===== חפצים ===== */
var anim={},NOW=0,PG=new T.PlaneGeometry(1,1);
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
function noise(dur,vol,f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var n=Math.floor(AC.sampleRate*dur),b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);var s=AC.createBufferSource(),g=AC.createGain(),fl=AC.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f||2000;g.gain.value=vol||.12;s.buffer=b;s.connect(fl);fl.connect(g);g.connect(AC.destination);s.start();}catch(e){}}
function chain(g,len,x,z){var o=cy(g,.012,len,M(0x888d94,.4,.6),x||0,-len/2,z||0);return o;}
var POS=window.R60POS||{};
/* 1. הפקה: שלט "מחיאות כפיים" תלוי בשרשראות, עם נורות רצות */
try{var P=POS.app||[0,8.3],ap=grp(P[0],3.15,P[1],0),ab=[],aon=MB(0xffd24a),aoff=MB(0x6b5a22),af=0,ax=0;
  chain(ap,.55,-.45,0);chain(ap,.55,.45,0);
  var asg=new T.Group();asg.position.y=-.8;ap.add(asg);
  bx(asg,1.2,.42,.08,M(0x5a0f1c,.6),0,0,0);
  var atx=C.canvasTex(256,96,function(c,w,h){c.fillStyle='#7a1226';c.fillRect(0,0,w,h);c.fillStyle='#ffe9b0';c.font='bold 44px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('מחיאות כפיים',w/2,h/2+2);});
  var apl=new T.Mesh(PG,new T.MeshBasicMaterial({map:atx}));apl.scale.set(1.04,.3,1);apl.position.z=-.045;apl.rotation.y=PI;asg.add(apl);
  for(var u=0;u<14;u++){var bxp=-.55+(u%7)*.183,byp=u<7?.17:-.17,bb=sp(asg,.03,.03,.03,aon,bxp,byp,-.05);ab.push(bb);}
  anim.ap=function(t){if(!inRoom('studio'))return;var fast=af>t;asg.rotation.z=Math.sin(t*(fast?4:.8))*(fast?.1:.025);var k=Math.floor(t*(fast?9:3));for(var u=0;u<14;u++)ab[u].material=((u+k)%3===0)?aon:aoff;};
  hit('h60_applause',P[0],2.4,P[1],.9,function(){af=NOW+2.5;sfx('pick');noise(.7,.12,2500);noise(.5,.1,1500);say(['👏 שלט "מחיאות כפיים" נדלק. הקהל המדומה רועם, ואף אחד לא קם מהכיסא.','👏 במאי: "הקהל שלנו לא נעלם אף פעם, כי הוא מוקלט."']);});
  reg('studio_applause','studio');}catch(e){ERR('applause',e);}
/* 2. מוסך: מנוע תלוי על שרשרת מנוף ומתנדנד */
try{var P2=POS.hoist||[6.6,6.0],hs=grp(P2[0],3.15,P2[1],0),hb=new T.Group(),hk=0;
  hs.add(hb);chain(hb,.75,0,0);bx(hb,.12,.06,.12,M(0x333333,.5,.4),0,-.77,0);
  var eg=new T.Group();eg.position.y=-1.08;hb.add(eg);
  bx(eg,.7,.4,.42,M(0x5a626b,.45,.5),0,0,0);bx(eg,.62,.08,.36,M(0x2c3136,.5,.4),0,.24,0);
  for(var u=0;u<4;u++)cy(eg,.07,.14,M(0x8a9199,.35,.6),-.24+u*.16,.31,0);
  cy(eg,.1,.12,M(0xb02020,.5,.2),.4,0,0).rotation.z=PI/2;
  anim.hs=function(t){if(!inRoom('garage'))return;var s=hk>t;hb.rotation.z=Math.sin(t*(s?3:.9))*(s?.13:.03);hb.rotation.x=Math.cos(t*(s?2.6:.7))*(s?.08:.02);};
  hit('h60_hoist',P2[0],2.1,P2[1],.9,function(){hk=NOW+3;sfx('pick');tone(180,120,.4,'sawtooth',.03);say(['⛓️ מנוף שרשרת עם מנוע תלוי. לא עומדים מתחת, גם אם זה נראה יציב.','⛓️ המכונאי: "המנוע הזה מחכה לתיקון כבר שלוש חנוכות."']);});
  reg('garage_hoist','garage');}catch(e){ERR('hoist',e);}
/* 3. יציאת הכחולים: ענן גשם קטן תלוי מהתקרה, טיפות יורדות בלולאה, לחיצה מגבירה גשם */
try{var P3=POS.cloud||[7.6,0],cd=grp(P3[0],3.15,P3[1],0),cb=new T.Group(),ck=0,dr=[],cm=M(0x9aa3ad,.9),cm2=M(0x7d8791,.9),dm=MB(0x59b8ff);
  cd.add(cb);chain(cb,.45,0,0);var cl=new T.Group();cl.position.y=-.6;cb.add(cl);
  sp(cl,.34,.17,.22,cm,0,0,0);sp(cl,.22,.16,.2,cm,-.28,-.03,0);sp(cl,.25,.18,.2,cm2,.27,-.02,.02);sp(cl,.2,.14,.18,cm,.05,.12,0);
  for(var u=0;u<7;u++){var q=sp(cd,.018,.04,.018,dm,-.3+u*.1,-1.0,(u%3-1)*.08);dr.push(q);}
  anim.cl=function(t){if(!inRoom('exit_b'))return;var s=ck>t;cb.rotation.z=Math.sin(t*.6)*.04;cl.position.y=-.6+Math.sin(t*1.3)*.03;for(var u=0;u<7;u++){var ph=((t*(s?1.8:.7)+u*.37)%1);dr[u].position.y=-.78-ph*(s?1.9:1.4);dr[u].visible=ph<.97;}};
  hit('h60_cloud',P3[0],2.4,P3[1],.9,function(){ck=NOW+3;sfx('pick');tone(700,300,.5,'sine',.025);say(['🌧️ ענן גשם קטן מעל הראש, ורק עליו. אל תדאגו, זה גשם יבש.','🌧️ הענן: "יש לי חופשה ממש בקרוב, אבל קודם עוד טיפה."']);});
  reg('exit_b_raincloud','exit_b');}catch(e){ERR('cloud',e);}
/* 4. יציאת האדומים: פיניאטה כוכב תלויה, לחיצה מפזרת קונפטי */
try{var P4=POS.pin||[-6.0,-1.9],pn=grp(P4[0],3.15,P4[1],0),pb=new T.Group(),pt=0,cf=[],cs=[],cc=[0xff595e,0xffca3a,0x8ac926,0x1982c4,0x6a4c93];
  pn.add(pb);chain(pb,.5,0,0);var st=new T.Group();st.position.y=-.9;pb.add(st);
  for(var u=0;u<5;u++)bx(st,.8,.16,.1,M(cc[u],.6),0,0,0).rotation.z=u*PI/5;
  for(var u=0;u<5;u++)bx(st,.03,.18,.02,MB(cc[(u+2)%5]),-.2+u*.1,-.42,0);
  for(var u=0;u<14;u++){var q=bx(pn,.05,.02,.05,MB(cc[u%5]),0,-.9,0);q.visible=false;cf.push(q);cs.push([0,0,0,0,0]);}
  anim.pn=function(t){if(!inRoom('exit_r'))return;var s=pt>t;pb.rotation.z=Math.sin(t*(s?3.5:.7))*(s?.12:.03);st.rotation.z=t*(s?2.5:.3);
    if(pn.userData.cv){var dt=.016,any=0;for(var u=0;u<14;u++){var q=cf[u],v=cs[u];if(!q.visible)continue;any=1;v[1]-=6*dt;q.position.x+=v[0]*dt;q.position.y+=v[1]*dt;q.position.z+=v[2]*dt;q.rotation.x+=v[3]*dt;if(q.position.y<-3.1)q.visible=false;}pn.userData.cv=any;}};
  hit('h60_pinata',P4[0],2.3,P4[1],.9,function(){pt=NOW+2.5;pn.userData.cv=1;sfx('pick');noise(.5,.1,3000);for(var u=0;u<14;u++){var q=cf[u];q.visible=true;q.position.set(0,-.9,0);cs[u]=[(Math.random()-.5)*1.6,Math.random()*2+1,(Math.random()-.5)*1.6,Math.random()*8,0];}say(['🪅 פיניאטה בצורת כוכב! קונפטי בכל הכיוונים, ואף ממתק לא נפל.','🪅 הפיניאטה מבקשת להודיע: היא אוהבת חנוכה, אבל לא את המקל.']);});
  reg('exit_r_pinata','exit_r');}catch(e){ERR('pinata',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
