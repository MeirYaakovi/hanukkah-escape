/* wing_r54_attic: 2 משחקים (טבעות הקורה attic_secret, צבעי הזכוכית attic_obs) + 4 עצמים (טלפון חוגה, כינור על stand, דבורה בעציץ, מאוורר רצפה). */
addWing('r54_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r54_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r54=1;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r54:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r54force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR54=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r54games=C.r54games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r54:attic:'+key);reg(key,id);
}


/* משחק 1. המחבוא: טבעות הקורה - 4 טבעות על מוט, מוציאים את כולן לפי הכלל: טבעת ראשונה תמיד זזה, וכל טבעת אחרת רק כשהקודמת עליה והקודמות לפניה בחוץ */
game('attic_secret','game_beam-rings',function(box,g){
  head(box,'⛓️ טבעות הקורה','ארבע טבעות עדיין תפוסות על המוט. הוציאו את כולן. הטבעת הראשונה מימין זזה תמיד. כל טבעת אחרת זזה רק אם הטבעת שלידה (מימין) תפוסה וכל מה שלפניה כבר חופשי. עצה: לפעמים צריך להחזיר טבעת כדי להתקדם.');
  var R,mv=0;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:flex;gap:8px;justify-content:center;direction:rtl;margin:10px auto',null,box);
  var bs=[];
  function can(s,i){if(i===0)return true;if(!s[i-1])return false;for(var j=0;j<i-1;j++)if(s[j])return false;return true;}
  function paint(){bs.forEach(function(b,i){b.textContent=R[i]?'⛓️':'◌';b.style.background=R[i]?'#8a5a2a':'#2a1a0a';b.style.opacity=R[i]?1:.7;});
    st.textContent='מהלכים: '+mv;}
  function fresh(){R=[true,true,true,true];mv=0;paint();}
  function tog(i){if(g.won)return false;if(!can(R,i)){C.sfx('bad');st.textContent='הטבעת הזו תקועה עכשיו';return false;}
    R[i]=!R[i];mv++;C.sfx('pick');paint();
    if(!R.some(function(x){return x;}))g.win('כל הטבעות חופשיות והקורה השתחררה. נפתח מעבר סודי.');return true;}
  for(var i=0;i<4;i++)(function(i){var b=el('button',BT+'width:58px;height:66px;font-size:26px',null,gr);bs.push(b);b.onclick=function(){tog(i);};})(i);
  el('button',BT+'display:block;margin:6px auto;padding:8px 16px;font-size:15px;background:#5a3a1a','התחלה מחדש',box).onclick=function(){if(!g.won)fresh();};
  g.solve=function(){fresh();var seen={},q=[[R.slice(),[]]],path=[];seen[R.join()]=1;
    while(q.length){var c=q.shift();if(!c[0].some(function(x){return x;})){path=c[1];break;}
      for(var i=0;i<4;i++)if(can(c[0],i)){var n=c[0].slice();n[i]=!n[i];var k=n.join();if(!seen[k]){seen[k]=1;q.push([n,c[1].concat([i])]);}}}
    path.forEach(function(i){tog(i);});};
  fresh();
});

/* משחק 2. המצפה: צבעי הזכוכית - צובעים שבע שמשות בשלושה צבעים כך ששמשות סמוכות לא יהיו באותו צבע */
game('attic_obs','game_glass-hues',function(box,g){
  head(box,'🎨 צבעי הזכוכית','צבעו כל שמשה באחד משלושה צבעים בלחיצות. שתי שמשות שמחוברות בקו לא יכולות להיות באותו צבע. כל השמשות חייבות להיות צבועות.');
  var N=7,E=[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[2,3],[3,4],[4,5],[5,6],[6,1]];
  var P=[[130,95],[130,20],[195,57],[195,133],[130,170],[65,133],[65,57]];
  if(Math.random()<.5){E=[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5],[6,0],[6,3]];P=[[60,30],[130,30],[95,85],[60,150],[130,150],[95,115],[195,90]];}
  var COL=['#3a2a1a','#d4442a','#2a8ad4','#e8c02a'],NM=['','אדום','כחול','צהוב'];
  var c=[0,0,0,0,0,0,0];
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var wrap=el('div','position:relative;width:260px;height:190px;margin:8px auto;direction:ltr',null,box);
  var NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.setAttribute('width',260);sv.setAttribute('height',190);sv.style.cssText='position:absolute;left:0;top:0';wrap.appendChild(sv);
  E.forEach(function(e){var l=document.createElementNS(NS,'line');l.setAttribute('x1',P[e[0]][0]);l.setAttribute('y1',P[e[0]][1]+10);l.setAttribute('x2',P[e[1]][0]);l.setAttribute('y2',P[e[1]][1]+10);l.setAttribute('stroke','#c8b080');l.setAttribute('stroke-width',3);sv.appendChild(l);});
  var bs=[];
  function bad(){return E.filter(function(e){return c[e[0]]&&c[e[0]]===c[e[1]];});}
  function paint(){var b=bad();bs.forEach(function(x,i){x.style.background=COL[c[i]];x.style.outline=b.some(function(e){return e[0]===i||e[1]===i;})?'3px solid #fff':'none';x.textContent=c[i]?NM[c[i]].charAt(0):'';});
    st.textContent=b.length?'יש '+b.length+' זוגות סמוכים באותו צבע':'';}
  function chk(){if(c.every(function(x){return x;})&&!bad().length)g.win('כל השמשות צבועות ואין שתי סמוכות באותו צבע. האור במצפה צבעוני.');}
  for(var i=0;i<N;i++)(function(i){var b=el('button',BT+'position:absolute;width:40px;height:40px;font-size:16px;font-weight:bold;border-radius:50%;left:'+(P[i][0]-20)+'px;top:'+(P[i][1]-10)+'px',null,wrap);bs.push(b);
    b.onclick=function(){if(g.won)return;c[i]=(c[i]+1)%4;C.sfx('pick');paint();chk();};})(i);
  el('button',BT+'display:block;margin:6px auto;padding:8px 16px;font-size:15px;background:#5a3a1a','ניקוי',box).onclick=function(){if(!g.won){c=[0,0,0,0,0,0,0];paint();}};
  g.solve=function(){var s=[0,0,0,0,0,0,0];
    function bt(i){if(i===N)return true;for(var k=1;k<=3;k++){var ok=true;E.forEach(function(e){var o=e[0]===i?e[1]:e[1]===i?e[0]:-1;if(o>=0&&o<i&&s[o]===k)ok=false;});if(ok){s[i]=k;if(bt(i+1))return true;}}s[i]=0;return false;}
    bt(0);c=s.slice();paint();chk();};
  paint();
});

/* 1. המחסן: טלפון חוגה שחור על שידה קטנה, מצלצל ורועד */
(function(){
  var g=grp(-6.6,0,-36.7,PI);
  mesh(g,new T.BoxGeometry(.6,.5,.4),M(0x5a3a1c,.85),0,.25,0);
  var ph=new T.Group();ph.position.set(0,.5,0);g.add(ph);
  mesh(ph,new T.BoxGeometry(.3,.1,.24),M(0x14110f,.4),0,.05,0);
  mesh(ph,new T.CylinderGeometry(.09,.1,.04,12),M(0xd8cfa8,.6),0,.12,.02);
  mesh(ph,new T.CylinderGeometry(.085,.085,.012,10),M(0x14110f,.5),0,.14,.02);
  var hs=new T.Group();hs.position.set(0,.16,-.06);ph.add(hs);
  mesh(hs,new T.BoxGeometry(.22,.035,.045),M(0x14110f,.4),0,0,0);
  mesh(hs,new T.SphereGeometry(.035,6,5),M(0x14110f,.4),-.11,-.01,0);mesh(hs,new T.SphereGeometry(.035,6,5),M(0x14110f,.4),.11,-.01,0);
  var k0=0;
  C.items.a54_phone=function(){k0=now()+2600;C.sfx('chat');C.toast('☎️ טלפון החוגה מצלצל בקול צרוד. מישהו על הקו שואל אם יש עוד סופגניות, ומנתק לפני שעניתם.');for(var i=0;i<6;i++)tone(i%2?880:700,.09,'square',.025,i*.2);};
  hit('a54_phone',-6.6,.7,-36.7,.4);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);ph.position.x=q>0?Math.sin(t*50)*.008:0;hs.position.y=.16+(q>0?Math.abs(Math.sin(t*25))*.02:0);hs.rotation.z=q>0?Math.sin(t*50)*.05:0;});
  feat('phone','attic_store');
})();

/* 2. הגניזה: כינור על מעמד, הקשת נעה וצליל מתיר */
(function(){
  var g=grp(3.8,0,-39.25,PI/2);
  var wd=M(0x8a4a1a,.45),dk=M(0x2a160a,.6);
  [-.1,.1].forEach(function(x){mesh(g,new T.CylinderGeometry(.015,.015,.8,4),dk,x,.4,0,[0,0,x*.3]);});
  mesh(g,new T.BoxGeometry(.35,.02,.05),dk,0,.55,-.03);
  var v=new T.Group();v.position.set(0,.85,.02);v.rotation.z=.08;g.add(v);
  var b1=mesh(v,new T.SphereGeometry(.1,10,6),wd,0,0,0);b1.scale.set(1,1.1,.3);
  var b2=mesh(v,new T.SphereGeometry(.075,10,6),wd,0,.16,0);b2.scale.set(1,1,.3);
  mesh(v,new T.BoxGeometry(.03,.3,.02),dk,0,.4,0);
  mesh(v,new T.BoxGeometry(.04,.06,.03),dk,0,.58,0);
  mesh(v,new T.BoxGeometry(.012,.4,.005),B(0xddd0a0),0,.27,.03);
  var bw=new T.Group();bw.position.set(.27,.8,.1);bw.rotation.z=1.3;g.add(bw);
  mesh(bw,new T.CylinderGeometry(.007,.007,.6,4),M(0x6b3e1c,.5),0,0,0);mesh(bw,new T.BoxGeometry(.01,.6,.002),B(0xf0e6c8),.005,0,0);
  var k0=0;
  C.items.a54_violin=function(){k0=now()+2800;C.sfx('chat');C.toast('🎻 הקשת מחליקה על המיתרים ויוצאת מנגינה חסרת תקנה. הכינור טוען שהוא ברגע של השראה, והינשוף טוען שהוא ברגע של מיגרנה.');[392,494,587,494,392].forEach(function(f,i){tone(f,.35,'sawtooth',.02,i*.4);});};
  hit('a54_violin',3.8,.85,-39.25,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800);bw.position.x=.27-(q>0?(.5+Math.sin(t*7)*.5)*.22:0);bw.rotation.z=1.3+(q>0?Math.sin(t*7)*.06:0);v.rotation.z=.08+(q>0?Math.sin(t*14)*.01:0);});
  feat('violin','attic_genizah');
})();

}catch(e){console.warn('r54_attic',e);}
});
