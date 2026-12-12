/* wing_r72_ground (ריצה 72): קומת הקרקע. 2 משחקי חדר (hall "סידורי ישיבה", pool_b "סירת המציל"; מתחלפים 50/50 מול הקיים, CASTLE.r72force כופה, CASTLE.r72games[id]) + חפצים h72_: פינגווין על גוש קרח בסלון, דגל משובצים במוסך, אשנב עגול עם שחפים ביציאת הכחולים ושמשיית חוף במרפסת הכחולה. בלי אורות חדשים, אנימציות רק בחדר הנוכחי. */
addWing('r72_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={};
function F(id,room){(C.feats=C.feats||[]).push('r72:ground:'+id);C.feat=C.feat||{};C.feat['ground_r72_'+id]=room;}
function ERR(n,e){console.error('r72_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12),PG=new T.PlaneGeometry(1,1),UT=new T.TorusGeometry(1,.08,8,20),UK=new T.ConeGeometry(1,1,12,1,true);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r72=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol,dl){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(dl||0);o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
function reg(key,room){F(key,room);}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!old.isR72&&!C.r72force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR72=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r72games=C.r72games||{})[id]=f;reg(key,id);
}

/* סלון: סידורי ישיבה. חמישה אורחים, חמישה כסאות, רמזים שנוצרים מחדש בכל פעם עד לפתרון יחיד */
try{variant('hall','game_hall_seating',function(box,g){
  head(box,'🪑 סידורי ישיבה','חמישה אורחים יושבים בשורה אחת, במקומות 1 עד 5. בחרו אורח ואז כיסא, כך שכל הרמזים יתקיימו.');
  var N=['דני','נועה','סבתא','אבא','אמא'],P=[],i,j;
  (function perm(a,r){if(!a.length){P.push(r);return;}for(var k=0;k<a.length;k++){perm(a.slice(0,k).concat(a.slice(k+1)),r.concat([a[k]]));}})([0,1,2,3,4],[]);
  /* P[x][seat]=אורח ; seatOf */
  function so(p,x){return p.indexOf(x);}
  function mk(t,a,b){return {t:t,a:a,b:b};}
  function ok(c,p){var x=so(p,c.a),y=c.b!=null?so(p,c.b):0;
    switch(c.t){case 'pos':return x===c.b;case 'adj':return Math.abs(x-y)===1;case 'nadj':return Math.abs(x-y)!==1;case 'bef':return x<y;case 'end':return x===0||x===4;case 'nend':return x!==0&&x!==4;}return false;}
  function txt(c){var a=N[c.a],b=c.b!=null?N[c.b]:'';
    switch(c.t){case 'pos':return a+' יושב/ת במקום '+(c.b+1);case 'adj':return a+' יושב/ת ממש ליד '+b;case 'nadj':return a+' לא יושב/ת ליד '+b;case 'bef':return a+' במקום נמוך יותר מ'+b;case 'end':return a+' יושב/ת באחד הקצוות';case 'nend':return a+' לא יושב/ת בקצה';}return '';}
  var tgt,cl;
  function gen(){tgt=P[rnd(P.length)];var pool=[],x,y;
    for(x=0;x<5;x++){pool.push(mk('pos',x,so(tgt,x)));pool.push(mk(so(tgt,x)%4===0?'end':'nend',x));
      for(y=0;y<5;y++){if(x===y)continue;var d=Math.abs(so(tgt,x)-so(tgt,y));pool.push(mk(d===1?'adj':'nadj',x,y));if(so(tgt,x)<so(tgt,y))pool.push(mk('bef',x,y));}}
    pool=pool.filter(function(c){return c.t!=='pos'||Math.random()<.35;});
    for(x=pool.length-1;x>0;x--){y=rnd(x+1);var t=pool[x];pool[x]=pool[y];pool[y]=t;}
    function cnt(L){var n=0;P.forEach(function(p){if(L.every(function(c){return ok(c,p);}))n++;});return n;}
    cl=[];for(x=0;x<pool.length&&cnt(cl)>1;x++)cl.push(pool[x]);
    for(x=cl.length-1;x>=0;x--){var t2=cl.slice(0,x).concat(cl.slice(x+1));if(cnt(t2)===1)cl=t2;}
    if(cl.length<4||cl.length>8)return gen();}
  gen();
  var seat=[-1,-1,-1,-1,-1],sel=-1,msg=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:6px;color:#ffd9a0',null,box);
  var cw=el('div','display:flex;flex-direction:column;gap:3px;margin:0 auto 8px;max-width:330px;font-size:14px',null,box),cls=[];
  cl.forEach(function(c){cls.push(el('div','padding:3px 8px;border-radius:8px;background:rgba(255,255,255,.08)','• '+txt(c),cw));});
  var sw=el('div','display:flex;gap:6px;justify-content:center;direction:rtl;margin-bottom:8px',null,box),sb=[],gw=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap;direction:rtl;margin-bottom:8px',null,box),gb=[];
  function full(){return seat.every(function(x){return x>=0;});}
  function sat(c){var a=seat.indexOf(c.a),b=c.b!=null&&c.t!=='pos'?seat.indexOf(c.b):0;if(a<0||(c.t!=='pos'&&c.t!=='end'&&c.t!=='nend'&&b<0))return null;return ok(c,seat.map(function(s,k){return s;}).length?seat:seat);}
  function paint(){var k;for(k=0;k<5;k++){var s=seat[k];sb[k].textContent=(k+1)+(s>=0?'\n'+N[s]:'');sb[k].style.whiteSpace='pre';sb[k].style.fontSize='15px';sb[k].style.background=s>=0?'rgba(255,233,176,.22)':'rgba(255,255,255,.08)';}
    for(k=0;k<5;k++){var u=seat.indexOf(k)>=0;gb[k].style.opacity=u?.4:1;gb[k].style.background=sel===k?'rgba(255,233,176,.4)':'rgba(255,255,255,.1)';}
    cl.forEach(function(c,n){var r=sat(c);cls[n].style.color=r===true?'#9fe39f':r===false?'#ff9a9a':'#fff';});}
  function check(){if(!full())return;if(cl.every(function(c){return ok(c,seat);})){msg.textContent='🎉 כולם יושבים בנוחות!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('כל האורחים ישבו במקומם וארוחת החג החלה.');},500);}else{msg.textContent='משהו עדיין לא מסתדר. הרמזים האדומים מראים איפה.';sfx('bad');}}
  function pickG(k){if(g.won)return;sfx('pick');if(seat.indexOf(k)>=0){seat[seat.indexOf(k)]=-1;sel=-1;}else sel=sel===k?-1:k;msg.textContent='';paint();}
  function pickS(k){if(g.won)return;if(sel<0){if(seat[k]>=0){seat[k]=-1;sfx('pick');paint();}return;}sfx('pick');tone(260,320,.06,'triangle',.04);seat[k]=sel;sel=-1;msg.textContent='';paint();check();}
  for(i=0;i<5;i++)(function(i){var b=el('button',BTN+'width:58px;height:64px;font-size:15px',null,sw);b.onclick=function(){pickS(i);};sb.push(b);})(i);
  for(i=0;i<5;i++)(function(i){var b=el('button',BTN+'font-size:16px;padding:0 12px',N[i],gw);b.onclick=function(){pickG(i);};gb.push(b);})(i);
  var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ מההתחלה',box);rs.onclick=function(){if(!g.won){seat=[-1,-1,-1,-1,-1];sel=-1;msg.textContent='';paint();}};
  paint();
  g.solve=function(){var p=P.filter(function(p){return cl.every(function(c){return ok(c,p);});})[0];seat=p.slice();sel=-1;paint();check();g.win('כל האורחים ישבו במקומם וארוחת החג החלה.');};
});}catch(e){ERR('game hall',e);}

/* מרפסת הבריכה (כחולים): סירת המציל. חתול, עכבר וגבינה חוצים את הבריכה, מטען אחד בכל פעם */
try{variant('pool_b','game_poolb_ferry',function(box,g){
  head(box,'🛟 סירת המציל','המציל צריך להעביר חתול, עכבר וגבינה לצד השני, ובסירה יש מקום למטען אחד. בלי המציל החתול יאכל את העכבר והעכבר יאכל את הגבינה. לחצו על מטען כדי להעלות או להוריד, ואז על השיוט.');
  var NM=['🐈 חתול','🐁 עכבר','🧀 גבינה'],loc,side,cnt;
  var res=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:6px;color:#ffd9a0',null,box);
  var wr=el('div','display:flex;gap:8px;justify-content:center;direction:rtl;margin-bottom:8px',null,box),cols=[],bb=[];
  ['קרובה','סירה','רחוקה'].forEach(function(t,k){var c=el('div','flex:1 1 0;min-width:0;max-width:112px;overflow:hidden;border-radius:12px;background:'+(k===1?'rgba(90,170,255,.2)':'rgba(255,255,255,.07)')+';padding:6px;display:flex;flex-direction:column;gap:5px;align-items:stretch',null,wr);el('div','font-size:12px;opacity:.8;text-align:center',t,c);cols.push(c);});
  var go=el('button',BTN+'font-size:17px;padding:0 18px;margin:0 auto;display:block','⛵ שוט',box);
  function reset(){loc=['N','N','N'];side='N';cnt=0;paint();}
  function bad(l){for(var s=0;s<2;s++){}return (l[0]==='x'&&l[1]==='x')||(l[1]==='x'&&l[2]==='x');}
  function paint(){cols.forEach(function(c){while(c.children.length>1)c.removeChild(c.lastChild);});
    for(var k=0;k<3;k++){var ci=loc[k]==='N'?0:loc[k]==='B'?1:2;var b=el('button',BTN+'font-size:15px;min-height:48px',NM[k],cols[ci]);(function(k){b.onclick=function(){tap(k);};})(k);}
    el('div','text-align:center;font-size:12px;color:#9fd0ff;margin-top:2px',(side==='N'?'המציל בגדה הקרובה':'המציל בגדה הרחוקה')+' · שיוטים: '+cnt,cols[1]);}
  function tap(k){if(g.won)return;sfx('pick');var onBoat=loc.indexOf('B');
    if(loc[k]==='B'){loc[k]=side;}else if(loc[k]===side&&onBoat<0){loc[k]='B';}else{sfx('bad');return;}paint();}
  function sail(){if(g.won)return;var o=side;var l=[0,1,2].map(function(k){return loc[k]===o&&true;});
    /* בדיקת הגדה שנעזבת */
    var x=[loc[0]===o,loc[1]===o,loc[2]===o];
    if((x[0]&&x[1])||(x[1]&&x[2])){var who=x[0]&&x[1]?'החתול אכל את העכבר':'העכבר אכל את הגבינה';res.textContent='😱 '+who+'! מתחילים מחדש.';sfx('bad');tone(300,100,.3,'sawtooth',.05);reset();return;}
    side=o==='N'?'F':'N';cnt++;for(var k=0;k<3;k++)if(loc[k]==='B'){}
    sfx('pick');tone(400,330,.2,'sine',.04);res.textContent='';
    paint();
    if(loc.every(function(v){return v==='F';})||0){}
    if(loc[0]==='F'&&loc[1]==='F'&&loc[2]==='F')won();}
  function won(){res.textContent='🎉 כולם הגיעו בשלום ב-'+cnt+' שיוטים!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('כל המטען חצה את הבריכה בשלום.');},500);}
  go.onclick=sail;
  /* מטען שנותר בסירה עם הגעה: מורידים אותו ידנית; ניצחון כשהכול בגדה הרחוקה */
  var _tap=tap;tap=function(k){_tap(k);if(loc.every(function(v){return v==='F';}))won();};
  reset();
  g.solve=function(){reset();[1,'s',1,'s',0,'s',0,1,'s',1,2,'s',2,'s',1,'s',1].forEach(function(a){if(a==='s')sail();else tap(a);});if(!g.won)won();};
});}catch(e){ERR('game poolb',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
/* 1. סלון: פינגווין על גוש קרח */
try{var pg=grp(-1.6,0,1.9,.9),pb=new T.Group(),pw=0;pg.add(pb);
  bx(pg,.5,.16,.42,new T.MeshStandardMaterial({color:0xbfe6f5,roughness:.15,metalness:.1,transparent:true,opacity:.75}),0,.08,0);
  sp(pb,.15,.27,.12,M(0x15181d,.6),0,.43,0);sp(pb,.11,.22,.06,M(0xf4f4f0,.7),0,.41,.07);sp(pb,.09,.09,.09,M(0x15181d,.6),0,.74,.01);
  bx(pb,.07,.03,.1,M(0xff9a1c,.5),0,.73,.1);sp(pb,.014,.014,.014,MB(0xffffff),-.04,.76,.08);sp(pb,.014,.014,.014,MB(0xffffff),.04,.76,.08);
  sp(pb,.04,.015,.04,MB(0x000000),-.04,.76,.09);sp(pb,.04,.015,.04,MB(0x000000),.04,.76,.09);
  var fl=[-1,1].map(function(s){var f=sp(pb,.035,.17,.07,M(0x15181d,.6),s*.17,.46,0);f.rotation.z=s*.35;return f;});
  [-.06,.06].forEach(function(x){sp(pb,.05,.02,.07,M(0xff9a1c,.5),x,.17,.04);});
  anim.pg=function(t){if(!inRoom('hall'))return;var k=pw>t?(pw-t)/2:0,s=Math.sin(t*(k>0?9:1.2));pb.rotation.z=s*(k>0?.18:.05);pb.position.y=k>0?Math.abs(s)*.07:0;fl[0].rotation.z=-.35-(k>0?Math.abs(s)*.9:0);fl[1].rotation.z=.35+(k>0?Math.abs(s)*.9:0);pb.rotation.y=Math.sin(t*.4)*.12;};
  hit('h72_penguin',-1.6,.45,1.9,.8,function(){pw=NOW+2;sfx('pick');tone(700,500,.12,'square',.03);tone(700,500,.12,'square',.03,.16);say(['🐧 פינגווין על גוש קרח באמצע הסלון. הקרח לא נמס, וגם אף אחד לא שואל למה.','🐧 הוא מסתובב, מנופף בכנפיים וממשיך להעמיד פנים שהכול רגיל.']);});
  reg('obj_hall_penguin','hall');}catch(e){ERR('penguin',e);}
/* 2. מוסך: דגל משובצים על מוט */
try{var fg=grp(6.5,0,5.35,0),fgeo=new T.PlaneGeometry(.5,.34,8,1),fp=fgeo.attributes.position,f0=[],fw=0;
  for(var q=0;q<fp.count;q++)f0.push(fp.getX(fp.count?q:0));
  var ftx=C.canvasTex(128,86,function(c,w,h){for(var a=0;a<6;a++)for(var b=0;b<4;b++){c.fillStyle=(a+b)%2?'#111':'#f4f4f4';c.fillRect(a*w/6,b*h/4,w/6+1,h/4+1);}});
  var fm=new T.Mesh(fgeo,new T.MeshBasicMaterial({map:ftx,side:T.DoubleSide}));fm.position.set(.26,1.62,0);fg.add(fm);
  cy(fg,.012,1.8,M(0xb8bcc2,.3,.8),0,.9,0);cy(fg,.12,.04,M(0x333333,.7,.3),0,.02,0);sp(fg,.025,.025,.025,M(0xd4af37,.3,.8),0,1.82,0);
  anim.fg=function(t){if(!inRoom('garage'))return;var k=fw>t?3:1,i2;for(i2=0;i2<fp.count;i2++){var x=f0[i2],u=(x+.25)/.5;fp.setZ(i2,Math.sin(t*4*k-u*6)*.05*u*k);}fp.needsUpdate=true;};
  hit('h72_flag',6.5,1.2,5.35,.8,function(){fw=NOW+2.5;sfx('pick');tone(500,900,.15,'triangle',.04);tone(900,500,.15,'triangle',.04,.16);say(['🏁 דגל משובצים. מי שחוצה אותו ראשון מקבל סיבוב כבוד במוסך.','🏁 המכונאי מנופף בו לכל מי שנכנס. הוא עדיין מחכה שמישהו יתחרה.']);});
  reg('obj_garage_flag','garage');}catch(e){ERR('flag',e);}
/* 3. יציאת הכחולים: אשנב עגול עם שחפים */
try{var ph=grp(10.15,1.9,-3.04,0),gl=[],pq=0;
  var ptx=C.canvasTex(128,128,function(c,w,h){var gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#78b9ea');gr.addColorStop(.55,'#cfe8f6');gr.addColorStop(.56,'#2f7fb0');gr.addColorStop(1,'#14486d');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.35)';for(var a=0;a<14;a++)c.fillRect(rnd(w),h*.6+rnd(h*.4),14+rnd(14),2);c.fillStyle='#fff6c8';c.beginPath();c.arc(w*.72,h*.28,9,0,7);c.fill();});
  var gp=new T.Mesh(PG,new T.MeshBasicMaterial({map:ptx}));gp.scale.set(.56,.56,1);ph.add(gp);
  var rim=new T.Mesh(UT,M(0xb08a3a,.3,.8));rim.scale.set(.31,.31,.31);rim.scale.z=.8;ph.add(rim);
  for(var bi=0;bi<8;bi++){var a8=bi*PI/4;sp(ph,.018,.018,.018,M(0x8a6a28,.3,.8),Math.cos(a8)*.33,Math.sin(a8)*.33,.02);}
  var gtx=C.canvasTex(64,32,function(c,w,h){c.strokeStyle='#fff';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(4,10);c.quadraticCurveTo(18,2,32,18);c.quadraticCurveTo(46,2,60,10);c.stroke();});
  var gm=new T.MeshBasicMaterial({map:gtx,transparent:true,depthWrite:false});
  for(var gi=0;gi<3;gi++){var gq=new T.Mesh(PG,gm);gq.scale.set(.1,.05,1);gq.position.z=.012;ph.add(gq);gl.push(gq);}
  anim.ph=function(t){if(!inRoom('exit_b'))return;var sp2=pq>t?2.4:.5,i3;for(i3=0;i3<3;i3++){var u=((t*sp2*.12+i3*.37)%1),x=-.26+u*.52;gl[i3].position.x=x;gl[i3].position.y=.1-i3*.09+Math.sin(t*2+i3*2)*.03+(i3===1?.05:0);gl[i3].scale.y=.05*(.45+Math.abs(Math.sin(t*(pq>t?9:3)+i3))*.7);gl[i3].visible=Math.abs(x)<.24;}};
  hit("h72_porthole",10.15,1.7,-2.75,.5,function(){pq=NOW+3;sfx('pick');tone(1500,900,.2,'sawtooth',.03);tone(1700,1000,.2,'sawtooth',.03,.25);say(['🌊 אשנב עגול כמו בספינה. שחפים חולפים בו וצועקים משהו על צ׳יפס.','🌊 הים בחוץ שקט. אצלכם בחדר, השחפים דווקא רועשים.']);});
  reg('obj_exitb_porthole','exit_b');}catch(e){ERR('porthole',e);}
/* 4. מרפסת הכחולים: שמשיית חוף מפוספסת */
try{var pa=grp(9.7,0,-6.4,0),ptp=new T.Group(),ps=0;ptp.position.y=2.0;pa.add(ptp);
  cy(pa,.02,2.0,M(0xdddddd,.4,.5),0,1.0,0);cy(pa,.2,.05,M(0xc9b27a,.8),0,.025,0);
  var stx=C.canvasTex(128,32,function(c,w,h){for(var a=0;a<8;a++){c.fillStyle=a%2?'#fafafa':'#e0452f';c.fillRect(a*w/8,0,w/8+1,h);}});
  var cn=new T.Mesh(UK,new T.MeshStandardMaterial({map:stx,roughness:.8,side:T.DoubleSide}));cn.scale.set(1.1,.3,1.1);cn.position.y=.1;ptp.add(cn);
  sp(ptp,.03,.03,.03,M(0xd4af37,.3,.8),0,.27,0);
  anim.pa=function(t){if(!inRoom('pool_b'))return;var k=ps>t?(ps-t)/2.5:0;ptp.rotation.y=t*(.15+k*4);ptp.rotation.z=Math.sin(t*.7)*.03+Math.sin(t*6)*.04*k;};
  hit('h72_parasol',9.7,1.2,-6.4,.9,function(){ps=NOW+2.5;sfx('pick');tone(250,420,.3,'triangle',.04);say(['⛱️ שמשיית חוף מפוספסת. היא מסתובבת לאט כדי לעקוב אחרי השמש.','⛱️ מתחת לשמשייה יש צל מושלם, אבל אף אחד לא שם כסא.']);});
  reg('obj_poolb_parasol','pool_b');}catch(e){ERR('parasol',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
