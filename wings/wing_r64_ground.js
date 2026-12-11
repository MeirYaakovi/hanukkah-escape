/* wing_r64_ground (ריצה 64): קומת הקרקע. 2 משחקי חדר (studio "תפזורת הסטודיו", pool_r "צוללות בבריכה"; מתחלפים 50/50 מול הקיים, CASTLE.r64force כופה) + 4 חפצים h64_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r64_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={};
function F(id){(C.feats=C.feats||[]).push('r64:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r64_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r64=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r64_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:44px;min-width:44px;border-radius:10px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r64force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR64=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r64games=C.r64games||{})[id]=f;reg(key,id);
}

/* חדר ההפקה: תפזורת. מוצאים ארבע מילים מוסתרות; לוחצים על האות הראשונה ואז על האחרונה */
try{variant('studio','studio_wordsearch',function(box,g){
  head(box,'🔤 תפזורת הסטודיו','בתוך לוח האותיות מוסתרות ארבע מילים מהרשימה. לחצו על האות הראשונה של מילה ואז על האות האחרונה שלה. מילים יכולות להיות מימין לשמאל, מלמעלה למטה או באלכסון.');
  var N=7,POOL=['נרות','שמן','סביבון','מכבים','לביבה','חנוכה','ניסים','גבינה','זיתים','סופגניה'],AB='אבגדהוזחטיכלמנסעפצקרשת';
  var DIR=[[0,-1],[1,0],[1,-1]],grid,words,sel,found,btns=[],chips=[],res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px',null,box);
  function build(){
    for(var tries=0;tries<50;tries++){
      build.pl={};grid=[];for(var r=0;r<N;r++){grid.push([]);for(var c=0;c<N;c++)grid[r].push('');}
      var pool=POOL.slice(),ws=[],ok=true;
      while(ws.length<4&&pool.length){var w=pool.splice(rnd(pool.length),1)[0];if(w.length>N)continue;var placed=null;
        for(var t=0;t<60&&!placed;t++){var d=DIR[rnd(3)],r0=rnd(N),c0=rnd(N),cs=[],good=true;
          for(var i=0;i<w.length;i++){var r=r0+d[0]*i,c=c0+d[1]*i;if(r<0||c<0||r>=N||c>=N||(grid[r][c]&&grid[r][c]!==w[i])){good=false;break;}cs.push([r,c]);}
          if(good){placed=cs;}}
        if(placed){placed.forEach(function(p,i){grid[p[0]][p[1]]=w[i];});ws.push(w);build.pl[w]=placed;}}
      if(ws.length===4){words=ws;break;}}
    for(var r2=0;r2<N;r2++)for(var c2=0;c2<N;c2++)if(!grid[r2][c2])grid[r2][c2]=AB[rnd(AB.length)];
  }
  build.pl={};build();
  sel=null;found={};var pl=build.pl,mark={};
  var cw=el('div','display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:8px',null,box);
  words.forEach(function(w){chips.push(el('span','padding:4px 10px;border-radius:12px;background:rgba(255,255,255,.12);font-size:16px;font-weight:bold',w,cw));});
  var bd=el('div','display:grid;grid-template-columns:repeat('+N+',38px);gap:3px;justify-content:center;direction:ltr;margin:0 auto 8px',null,box);
  for(var r=0;r<N;r++)for(var c=0;c<N;c++)(function(r,c){var b=el('button',BTN+'min-width:0;min-height:0;width:38px;height:38px;font-size:19px;font-weight:bold',grid[r][c],bd);b.onclick=function(){tap(r,c);};btns.push(b);})(r,c);
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var b=btns[r*N+c],k=r+','+c,s=sel&&sel[0]===r&&sel[1]===c;b.style.background=s?'rgba(255,233,176,.55)':mark[k]?'rgba(60,170,90,.7)':'rgba(255,255,255,.1)';b.style.color=s?'#222':'#fff';}
    words.forEach(function(w,i){chips[i].style.textDecoration=found[w]?'line-through':'none';chips[i].style.background=found[w]?'rgba(60,170,90,.7)':'rgba(255,255,255,.12)';});}
  function tap(r,c){if(g.won)return;
    if(!sel){sel=[r,c];sfx('pick');paint();return;}
    var dr=r-sel[0],dc=c-sel[1],n=Math.max(Math.abs(dr),Math.abs(dc));
    if(n===0){sel=null;paint();return;}
    if(!(dr===0||dc===0||Math.abs(dr)===Math.abs(dc))){sel=[r,c];sfx('pick');paint();return;}
    var sr=dr/n,sc=dc/n,s='',cs=[];for(var i=0;i<=n;i++){var rr=sel[0]+sr*i,cc=sel[1]+sc*i;s+=grid[rr][cc];cs.push(rr+','+cc);}
    var rs=s.split('').reverse().join(''),hitw=null;
    words.forEach(function(w){if(!found[w]&&(w===s||w===rs))hitw=w;});
    sel=null;
    if(hitw){found[hitw]=1;cs.forEach(function(k){mark[k]=1;});sfx('ok');tone(500,800,.12,'triangle',.05);res.textContent='נמצאה: '+hitw;
      if(words.every(function(w){return found[w];})){res.textContent='🎉 כל המילים נמצאו!';tone(500,900,.25,'triangle',.05);g.later(function(){g.win('כל המילים בתפזורת נמצאו.');},500);}}
    else{sfx('bad');res.textContent='זו לא אחת המילים.';}
    paint();}
  var rs0=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','בטלו בחירה',box);rs0.onclick=function(){sel=null;paint();};
  paint();
  g.solve=function(){words.forEach(function(w){if(found[w])return;sel=null;var p=pl[w];tap(p[0][0],p[0][1]);tap(p[p.length-1][0],p[p.length-1][1]);});};
});}catch(e){ERR('game wordsearch',e);}

/* מרפסת האדומים: צוללות בבריכה. 7 נקודות של שלוש צוללות על לוח 6x6, 20 ירי */
try{variant('pool_r','pool_r_subs',function(box,g){
  head(box,'🌊 צוללות בבריכה','שלוש צוללות מסתתרות במים: אחת באורך 3 ושתיים באורך 2, אופקיות או אנכיות. לחצו על משבצת כדי לירות. יש לכם 20 ירי כדי להטביע את כולן.');
  var N=6,LEN=[3,2,2],sh,shots,left,ships,res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px',null,box),btns=[];
  function init(){for(var tries=0;tries<200;tries++){var occ={},ok=true;ships=[];
      for(var s=0;s<3&&ok;s++){var placed=null;for(var t=0;t<40&&!placed;t++){var h=rnd(2),r0=rnd(N),c0=rnd(N),cs=[],good=true;
          for(var i=0;i<LEN[s];i++){var r=r0+(h?0:i),c=c0+(h?i:0);if(r>=N||c>=N||occ[r+','+c]){good=false;break;}cs.push(r+','+c);}
          if(good)placed=cs;}
        if(placed){placed.forEach(function(k){occ[k]=1;});ships.push(placed);}else ok=false;}
      if(ok){break;}}
    sh={};shots=20;left=ships.map(function(s){return s.slice();});}
  var bd=el('div','display:grid;grid-template-columns:repeat('+N+',46px);gap:3px;justify-content:center;direction:ltr;margin:0 auto 8px',null,box);
  for(var r=0;r<N;r++)for(var c=0;c<N;c++)(function(r,c){var b=el('button',BTN+'width:46px;height:46px;font-size:22px',null,bd);b.setAttribute('aria-label','משבצת מים');b.onclick=function(){fire(r,c);};btns.push(b);})(r,c);
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=sh[r+','+c],b=btns[r*N+c];b.textContent=v==='h'?'💥':v==='m'?'🌊':v==='s'?'🚢':'';b.style.background=v==='s'?'rgba(60,170,90,.7)':v==='h'?'rgba(200,80,40,.6)':v==='m'?'rgba(40,90,160,.5)':'rgba(255,255,255,.1)';}
    res.textContent=res.dataset.msg||'';var sunk=left.filter(function(s){return !s.length;}).length;cnt.textContent='ירי שנותרו: '+shots+'   צוללות שהוטבעו: '+sunk+'/3';}
  var cnt=el('div','text-align:center;font-size:15px;margin-bottom:6px',null,box);
  function msg(t){res.dataset.msg=t;}
  function fire(r,c){if(g.won)return;var k=r+','+c;if(sh[k]||shots<=0)return;shots--;var si=-1;ships.forEach(function(s,i){if(s.indexOf(k)>=0)si=i;});
    if(si<0){sh[k]='m';msg('פספוס. רק מים.');sfx('bad');tone(300,200,.1,'sine',.04);}
    else{sh[k]='h';left[si]=left[si].filter(function(x){return x!==k;});sfx('pick');tone(200,120,.15,'sawtooth',.05);msg('פגיעה!');
      if(!left[si].length){ships[si].forEach(function(x){sh[x]='s';});msg('🚢 צוללת הוטבעה!');tone(500,900,.2,'triangle',.05);}}
    paint();
    if(left.every(function(s){return !s.length;})){msg('🎉 כל הצוללות הוטבעו!');paint();g.later(function(){g.win('כל הצוללות הוטבעו.');},500);return;}
    if(shots<=0){msg('נגמרו הירי. הצוללות החליפו מקום, מתחילים מחדש.');paint();g.later(function(){init();msg('');paint();},1400);}}
  var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ מההתחלה',box);rs.onclick=function(){if(g.won)return;init();msg('');paint();};
  init();paint();
  g.solve=function(){var cs=[];ships.forEach(function(s){s.forEach(function(k){cs.push(k);});});cs.forEach(function(k){var p=k.split(',');fire(+p[0],+p[1]);});};
});}catch(e){ERR('game subs',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
function noise(dur,vol,f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var n=Math.floor(AC.sampleRate*dur),b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);var s=AC.createBufferSource(),g=AC.createGain(),fl=AC.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f||2000;g.gain.value=vol||.12;s.buffer=b;s.connect(fl);fl.connect(g);g.connect(AC.destination);s.start();}catch(e){}}
function chain(g,len,x,z){return cy(g,.012,len,M(0x888d94,.4,.6),x||0,-len/2,z||0);}
var POS=window.R64POS||{};
/* 1. סלון: עריסת ניוטון תלויה מהתקרה, כדורים נוקשים */
try{var P=POS.cradle||[1.1,1.0],cr=grp(P[0],3.15,P[1],0),cb=[],cact=0,steel=M(0xc9ced6,.25,.9);
  bx(cr,.62,.05,.1,M(0x4a3420,.6),0,-.02,0);
  chain(cr,.2,-.3,0);chain(cr,.2,.3,0);
  for(var u=0;u<5;u++){var pv=new T.Group();pv.position.set(-.2+u*.1,-.04,0);cr.add(pv);
    cy(pv,.004,.6,MB(0x999999),0,-.3,0);sp(pv,.05,.05,.05,steel,0,-.65,0);cb.push(pv);}
  anim.cr=function(t){if(!inRoom('hall'))return;var a=cact>t?Math.min(1,(cact-t)/1.5):0,ph=(t*4.2)%(2*PI),s=Math.sin(ph);
    cb[0].rotation.z=a*(s>0?s*.5:0);cb[4].rotation.z=a*(s<0?s*.5:0);};
  hit('h64_cradle',P[0],2.45,P[1],.8,function(){cact=NOW+6;sfx('pick');tone(1800,1500,.05,'square',.03);say(['⚪ עריסת ניוטון: כדור אחד פוגע, כדור אחד נעלם בצד השני. אנרגיה לא הולכת לאיבוד, רק לחדר ההפקה.','⚪ טיק-טק, טיק-טק. הפיזיקאי של הסלון מאשר: חוק שימור התנע עובד.']);});
  reg('hall_cradle','hall');}catch(e){ERR('cradle',e);}
/* 2. מבוא המגדל: עמוד מפתח מורס עם נורה */
try{var P2=POS.morse||[1.65,-6.65],mg=grp(P2[0],0,P2[1],0),mlamp,mseq=[],mon=MB(0xffd24a),moff=MB(0x4a3d12),mst=0,wd=M(0x5a3d22,.7),br=M(0xc9a24a,.3,.8);
  cy(mg,.18,.95,wd,0,.475,0);bx(mg,.6,.05,.44,M(0x3a2a1a,.6),0,.97,0);
  cy(mg,.012,.24,M(0x888d94,.4,.6),.2,1.12,-.12);mlamp=sp(mg,.06,.06,.06,moff,.2,1.27,-.12);
  bx(mg,.22,.03,.1,br,-.1,1.0,.08);
  var mkey=new T.Group();mkey.position.set(-.2,1.04,.08);mg.add(mkey);bx(mkey,.18,.015,.025,br,.09,0,0);sp(mkey,.028,.028,.028,M(0x222222,.5),.19,.015,0);
  /* קצר קצר קצר, ארוך ארוך ארוך, קצר קצר קצר */
  var pat=[.15,.15,.15,.15,.15,.35,.35,.15,.35,.15,.35,.35,.15,.15,.15,.15,.15],tt=0;pat.forEach(function(d,i){if(i%2===0)mseq.push([tt,tt+d]);tt+=d;});
  var mlen=tt+.2;
  anim.mg=function(t){if(!inRoom('tower'))return;var e=t-mst,on=false;if(mst>0&&e<mlen){for(var i=0;i<mseq.length;i++)if(e>=mseq[i][0]&&e<mseq[i][1]){on=true;break;}}
    mkey.rotation.z=on?-.12:0;var m=on?mon:moff;if(mlamp.material!==m)mlamp.material=m;};
  hit('h64_morse',P2[0],1.1,P2[1],.7,function(){mst=NOW;sfx('pick');
    for(var i=0;i<mseq.length;i++)(function(a){setTimeout(function(){tone(700,690,a[1]-a[0],'square',.025);},a[0]*1000);})(mseq[i]);
    say(['📡 מפתח מורס: נורה מהבהבת במקצב ידוע. בטח "הצילו, נגמרו הסופגניות".','📡 טיט-טיט-טיט, טאא-טאא-טאא, טיט-טיט-טיט. השומר מקווה שמישהו מקשיב.']);});
  reg('tower_morse','tower');}catch(e){ERR('morse',e);}
/* 3. יציאת הכחולים: דלפק קבלה עם פעמון שולחני */
try{var P3=POS.bell||[9.3,.9,0],dk=grp(P3[0],0,P3[1],P3[2]),bg=new T.Group(),bt=0,bn=0;
  bx(dk,.8,.9,.4,M(0x6b4a2b,.7),0,.45,0);bx(dk,.86,.05,.46,M(0x3a2a1a,.5),0,.92,0);bx(dk,.7,.5,.02,M(0x55391f,.7),0,.5,.21);
  bg.position.set(.15,.95,.05);dk.add(bg);cy(bg,.07,.02,M(0x333333,.5,.5),0,.01,0);
  var dome=sp(bg,.06,.05,.06,M(0xd8a64a,.25,.9),0,.05,0);sp(bg,.012,.012,.012,M(0xd8a64a,.25,.9),0,.1,0);
  bx(dk,.16,.02,.12,M(0xfff3d6,.9),-.2,.945,0);
  anim.bg=function(t){if(!inRoom('exit_b'))return;var e=t-bt,a=e<1.4?Math.exp(-e*3):0;bg.rotation.z=Math.sin(e*40)*.1*a;bg.position.y=.95+Math.abs(Math.sin(e*40))*.01*a;};
  hit('h64_deskbell',P3[0],1.0,P3[1],.75,function(){bt=NOW;bn++;sfx('pick');tone(2400,2100,.5,'sine',.05);tone(3600,3300,.3,'sine',.02);
    say(['🛎️ דינג! הצלצול מספר '+bn+'. אף אחד לא בא, אבל הפעמון מרוצה.','🛎️ "נא לצלצל רק פעם אחת." (מישהו עשה ' +bn+' פעמים.)']);});
  reg('exit_b_deskbell','exit_b');}catch(e){ERR('bell',e);}
/* 4. מרפסת הכחולים: מקלחת חוץ, לחיצה מפעילה מים */
try{var P4=POS.shower||[8.15,-6.9],sw=grp(P4[0],0,P4[1],0),sd=[],sdt=0,dm=MB(0x59b8ff);
  cy(sw,.2,.05,M(0x9aa3ad,.6,.4),0,.025,0);cy(sw,.025,2.2,M(0xb8c0c8,.35,.8),0,1.1,0);bx(sw,.03,.03,.3,M(0xb8c0c8,.35,.8),0,2.2,.14);
  cy(sw,.11,.03,M(0x8a9199,.35,.8),0,2.17,.3);
  for(var u=0;u<8;u++){var q=bx(sw,.015,.07,.015,dm,((u%4)-1.5)*.05,2.1,.3+(u<4?-.04:.04));q.visible=false;sd.push(q);}
  anim.sw=function(t){if(!inRoom('pool_b'))return;var on=sdt>t;for(var u=0;u<8;u++){var q=sd[u];if(!on){if(q.visible)q.visible=false;continue;}var ph=(t*1.6+u*.19)%1;q.visible=true;q.position.y=2.12-ph*2.05;}};
  hit('h64_shower',P4[0],1.4,P4[1]+.1,.8,function(){sdt=NOW+3.5;sfx('pick');noise(2.5,.07,3500);say(['🚿 מקלחת חוץ! מים קרים כמו שרק הכחולים יודעים. רגע של רענון לפני הצלילה.','🚿 המציל: "להתקלח לפני הכניסה לבריכה, זה לא הצעה."']);});
  reg('pool_b_shower','pool_b');}catch(e){ERR('shower',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
