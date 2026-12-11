/* wing_r73_attic: ריצה 73. 2 משחקים (ציד קני העכברים attic_store, פענוח הגניזה attic_genizah) + 4 עצמים (סל חתול במחסן, גרניום בגניזה, מובייל כוכבים באולם החנוכה, צנצנת חילזון בחדר הסודי). 50/50 מול הקיים, CASTLE.r73force כופה, CASTLE.r73games[id]. */
addWing('r73_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r73_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r73=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r73:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r73force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR73=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r73games=C.r73games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r73:attic:'+key);reg(key,id);
}



/* משחק 1. המחסן: "ציד קני העכברים" - ספינות קרב: שלושה קנים מוסתרים (3,2,2 ארגזים) ברשת 6x6; 20 בדיקות */
game('attic_store','game_nest-hunt',function(box,g){
  var N=6,SHOTS=20,nests,shot,left,cs=[],i;
  head(box,'🐭 ציד קני העכברים','שלושה קני עכברים מוסתרים מתחת לארגזים: אחד של שלושה ארגזים ושניים של שני ארגזים, בשורה או בעמודה. יש לכם '+SHOTS+' הרמות מכסה. מצאו את כל הארגזים של הקנים. אם נגמרו ההרמות, העכברים מעבירים את הקנים ומתחילים מחדש.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,46px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(i=0;i<N*N;i++)(function(k){var c=el('button',BT+'width:46px;height:46px;background:#6a4a2a;font-size:22px',null,gr);c.onclick=function(){pick(k);};cs.push(c);})(i);
  function layout(){var lens=[3,2,2],occ={},ok,res=[];
    do{ok=true;occ={};res=[];for(var a=0;a<3&&ok;a++){var tries=0,done=false;while(!done&&tries++<60){var h=Math.random()<.5,x=Math.floor(Math.random()*(h?N-lens[a]+1:N)),y=Math.floor(Math.random()*(h?N:N-lens[a]+1)),cl=[],bad=false;
      for(var j=0;j<lens[a];j++){var cx=x+(h?j:0),cy=y+(h?0:j);if(occ[cy*N+cx]){bad=true;break;}cl.push(cy*N+cx);}
      if(!bad){cl.forEach(function(q){occ[q]=a+1;});res.push(cl);done=true;}}
      if(!done)ok=false;}}while(!ok);
    return {occ:occ,ships:res};}
  function reset(msg){var L=layout();nests=L;shot={};left=SHOTS;paint(msg||('הרימו ארגזים לפי ניחוש. נשארו '+left+' הרמות.'));}
  function sunk(a){return nests.ships[a].every(function(q){return shot[q];});}
  function paint(msg){for(var k=0;k<N*N;k++){var c=cs[k];if(shot[k]){var h=nests.occ[k];c.textContent=h?'🐭':'💨';c.style.background=h?'#8a2e2e':'#3a3a4a';}else{c.textContent='';c.style.background='#6a4a2a';}}st.textContent=msg;}
  function pick(k){if(g.won||shot[k])return;shot[k]=1;left--;var a=nests.occ[k];C.sfx(a?'pick':'bad');
    if(a){var all=nests.ships.every(function(s,j){return sunk(j);});
      if(all){paint('');g.win('כל הקנים נחשפו והעכברים נמלטו דרך סדק בקיר. המחסן שלכם.');return;}
      paint(sunk(a-1)?'קן שלם נחשף! 🐭 נשארו '+left+' הרמות.':'פגיעה: מישהו חרק מתחת לארגז. נשארו '+left+' הרמות.');}
    else paint('ארגז ריק, רק אבק ופירור. נשארו '+left+' הרמות.');
    if(left<=0&&!g.won){var x=setTimeout(function(){if(!g.dead)reset('נגמרו ההרמות והעכברים העבירו את הקנים. מתחילים מחדש. נשארו '+SHOTS+' הרמות.');},1100);g.tm.push(x);}}
  g.solve=function(){g.win('כל הקנים נחשפו.');};
  reset();
});

/* משחק 2. הגניזה: "פענוח הגניזה" - מילה בת ארבע אותיות מתוך רשימה של שבע; שש ניחושים עם משוב צבעים */
game('attic_genizah','game_genizah-word',function(box,g){
  var WORDS=['נרות','סופג','הדלק','ברכה','מעוז','שמחה','קדיש'],LET='אבגדהוזחטיכלמנסעפצקרשת'.split(''),TRIES=6,ans,row,cur,rows=[],keys={},i;
  head(box,'📜 פענוח הגניזה','בגניזה מסתתרת מילה בת ארבע אותיות. היא אחת מהמילים ברשימה. ירוק: אות במקום הנכון. צהוב: האות במילה אבל במקום אחר. אפור: האות לא במילה. יש לכם '+TRIES+' ניסיונות.');
  el('div','text-align:center;font-size:15px;color:#ffe9b0;direction:rtl;margin:4px 0 6px',WORDS.join(' · '),box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;direction:rtl',null,box);
  var bd=el('div','display:flex;flex-direction:column;gap:4px;align-items:center;margin:8px 0',null,box);
  for(i=0;i<TRIES;i++){var r=el('div','display:flex;gap:4px;direction:rtl',null,bd),t=[];for(var j=0;j<4;j++)t.push(el('div','width:42px;height:42px;border-radius:8px;background:rgba(10,14,40,.7);border:2px solid rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold;color:#fff',null,r));rows.push(t);}
  var kb=el('div','display:flex;flex-wrap:wrap;gap:4px;justify-content:center;direction:rtl;margin:6px 0',null,box);
  LET.forEach(function(l){var b=el('button',BT+'width:38px;height:40px;background:#3a3a6a;font-size:18px',l,kb);keys[l]=b;b.onclick=function(){if(g.won||cur.length>=4)return;cur.push(l);C.sfx('pick');show();};});
  var ctl=el('div','display:flex;gap:10px;justify-content:center;margin:6px 0',null,box);
  var del=el('button',BT+'min-width:90px;height:44px;background:#7a3a2e;font-size:16px','מחק',ctl),go=el('button',BT+'min-width:110px;height:44px;background:#2e6a3e;font-size:16px','בדקו',ctl);
  del.onclick=function(){if(g.won)return;cur.pop();show();};
  function show(){for(var j=0;j<4;j++)rows[row][j].textContent=cur[j]||'';}
  function reset(msg){ans=WORDS[Math.floor(Math.random()*WORDS.length)];row=0;cur=[];rows.forEach(function(t){t.forEach(function(c){c.textContent='';c.style.background='rgba(10,14,40,.7)';});});
    LET.forEach(function(l){keys[l].style.background='#3a3a6a';keys[l]._r=0;});st.textContent=msg||'בחרו מילה מהרשימה ובדקו אותה.';}
  var CO={g:'#2e8a4a',y:'#b8902a',x:'#444'};
  go.onclick=function(){if(g.won||cur.length<4)return;var A=ans.split(''),res=['x','x','x','x'],used=[0,0,0,0],j,k;
    for(j=0;j<4;j++)if(cur[j]===A[j]){res[j]='g';used[j]=1;}
    for(j=0;j<4;j++)if(res[j]!=='g')for(k=0;k<4;k++)if(!used[k]&&cur[j]===A[k]){res[j]='y';used[k]=1;break;}
    for(j=0;j<4;j++){rows[row][j].style.background=CO[res[j]];var kk=keys[cur[j]],rk={x:1,y:2,g:3};if(kk&&rk[res[j]]>(kk._r||0)){kk._r=rk[res[j]];kk.style.background=CO[res[j]];}}
    if(cur.join('')===ans){C.sfx('ok');g.win('המילה נחשפה: '+ans+'. הגניזה פתחה לכם מגילה ישנה.');return;}
    C.sfx('bad');row++;cur=[];
    if(row>=TRIES){var x=setTimeout(function(){if(!g.dead)reset('הדיו נמרח. בוחרים מילה חדשה ומתחילים מחדש.');},1200);g.tm.push(x);st.textContent='נגמרו הניסיונות.';}
    else st.textContent='לא זה. נשארו '+(TRIES-row)+' ניסיונות.';};
  g.solve=function(){g.win('המילה נחשפה.');};
  reset();
});

/* 1. המחסן: סל קש עם חתול כתום מכורבל; לחיצה מעוררת גרגור, זנב מתנועע והבטן עולה ויורדת */
(function(){
  var g=grp(-6.1,0,-37.7,0.5);
  var wv=M(0xb89258,.95),fur=M(0xd9822b,.9),fl=M(0xf0d9b0,.9);
  var bs=mesh(g,new T.CylinderGeometry(.3,.25,.2,16,1,true),new T.MeshStandardMaterial({color:0xb89258,roughness:.95,side:T.DoubleSide}),0,.1,0);
  mesh(g,new T.CylinderGeometry(.25,.25,.02,16),wv,0,.02,0);
  mesh(g,new T.TorusGeometry(.3,.02,6,20),wv,0,.2,0).rotation.x=PI/2;
  mesh(g,new T.CylinderGeometry(.24,.24,.04,16),M(0x7a3a3a,.95),0,.07,0);
  var ct=new T.Group();ct.position.set(0,.16,0);g.add(ct);
  var bo=mesh(ct,new T.SphereGeometry(.17,12,8),fur,0,.05,0);bo.scale.set(1.15,.7,.9);
  mesh(ct,new T.SphereGeometry(.09,10,8),fur,.15,.06,.07);
  mesh(ct,new T.ConeGeometry(.03,.06,4),fur,.14,.15,.03);mesh(ct,new T.ConeGeometry(.03,.06,4),fur,.19,.14,.11);
  mesh(ct,new T.SphereGeometry(.05,8,6),fl,.2,.04,.1).scale.set(1,.7,.8);
  var tl=new T.Group();tl.position.set(-.14,.05,.1);ct.add(tl);
  mesh(tl,new T.CylinderGeometry(.018,.025,.28,6),fur,-.1,0,.08).rotation.z=PI/2;
  var k0=0;
  C.items.a73_catbasket=function(){k0=now()+3000;C.sfx('chat');C.toast('🐈 החתול הכתום פותח עין אחת, מגרגר בקול של מנוע קטן וחוזר לישון. על הסל תפור שם: "רוטשילד", ומתחתיו: "בעלים זמניים בלבד".');tone(95,.4,'sawtooth',.02);tone(100,.4,'sawtooth',.02,.45);tone(92,.5,'sawtooth',.02,.9);};
  hit('a73_catbasket',-6.1,.45,-37.7,.5);
  ANI.push(function(t){var q=k0>now();
    ct.scale.set(1,1+Math.sin(t*(q?5:1.6))*(q?.07:.035),1);tl.rotation.y=Math.sin(t*(q?7:.9))*(q?.5:.15);});
  feat('catbasket','attic_store');
})();

/* 2. הגניזה: עציץ גרניום אדום על שרפרף נמוך; לחיצה מנערת אותו ועלי כותרת נושרים */
(function(){
  var g=grp(5.3,0,-39.7,0);
  mesh(g,new T.BoxGeometry(.4,.28,.4),M(0x6a4a2a,.9),0,.14,0);
  mesh(g,new T.CylinderGeometry(.16,.11,.2,12),M(0xb5562e,.9),0,.38,0);
  mesh(g,new T.CylinderGeometry(.165,.165,.03,12),M(0xb5562e,.9),0,.49,0);
  var pl=new T.Group();pl.position.set(0,.5,0);g.add(pl);
  var lf=M(0x3a7a3a,.8),rd=M(0xd02a3a,.6),i;
  for(i=0;i<7;i++){var a=i/7*PI*2;var l=mesh(pl,new T.SphereGeometry(.09,8,6),lf,Math.cos(a)*.1,.1+.03*(i%3),Math.sin(a)*.1);l.scale.set(1,.4,1);}
  for(i=0;i<3;i++){var b=mesh(pl,new T.CylinderGeometry(.008,.008,.28,4),lf,(i-1)*.05,.2,(i%2)*.04-.02);for(var j=0;j<5;j++){var p=mesh(pl,new T.SphereGeometry(.03,6,4),rd,(i-1)*.05+Math.cos(j*1.26)*.035,.35+Math.sin(j*1.26)*.03,(i%2)*.04-.02+Math.sin(j*1.26)*.03);p.scale.y=.6;}}
  var ps=[];for(i=0;i<6;i++){var q=mesh(g,new T.SphereGeometry(.02,5,4),rd,0,-9,0);q.scale.y=.4;ps.push(q);}
  var k0=0;
  C.items.a73_geranium=function(){k0=now()+2600;C.sfx('chat');C.toast('🌺 הגרניום מתנער ופיזר כמה עלי כותרת על הרצפה. מישהו הדביק לעציץ פתק: "הושקה פעם בחנוכה. איזו? לא ידוע".');tone(520,.1,'triangle',.02);tone(660,.1,'triangle',.02,.12);};
  hit("a73_geranium",5.3,.9,-39.7,.4);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/2600:0;
    pl.rotation.z=q?Math.sin(t*16)*.12*(1-e):Math.sin(t*.7)*.015;pl.rotation.x=q?Math.cos(t*13)*.08*(1-e):0;
    for(var j=0;j<6;j++){var o=ps[j];if(!q){o.position.y=-9;continue;}var f=Math.min(1,e*1.3-j*.06);if(f<0){o.position.y=-9;continue;}
      o.position.set(Math.cos(j*1.1)*.1+Math.sin(t*3+j)*.05*f,.85-f*.82,Math.sin(j*1.1)*.1+f*Math.cos(j)*.12);o.rotation.set(t*2+j,t,0);}});
  feat('geranium','attic_genizah');
})();

/* 3. אולם החנוכה: מובייל כוכבי נייר תלוי מהתקרה; לחיצה מסובבת אותו והכוכבים מתנדנדים */
(function(){
  var g=grp(1.5,0,-43.6,0);
  var wr=M(0x8a7a5a,.6,.5),ts=[0xf6d35a,0xe8e2cc,0x7ab0e0,0xe67a8a,0xf6d35a],stars=[],i;
  mesh(g,new T.CylinderGeometry(.004,.004,1.9,3),M(0x333333,.6),0,3.25,0);
  var u=new T.Group();u.position.set(0,2.3,0);g.add(u);
  mesh(u,new T.CylinderGeometry(.01,.01,.7,5),wr,0,0,0).rotation.z=PI/2;
  mesh(u,new T.CylinderGeometry(.01,.01,.5,5),wr,0,0,0).rotation.x=PI/2;
  var pts=[[-.35,0],[.35,0],[0,-.25],[0,.25],[0,0]];
  for(i=0;i<5;i++){var s=new T.Group();s.position.set(pts[i][0],i===4?-.32:-.22,pts[i][1]);u.add(s);
    mesh(s,new T.CylinderGeometry(.003,.003,i===4?.3:.2,3),M(0xdddddd,.6),0,.1,0);
    var sm=new T.MeshStandardMaterial({color:ts[i],roughness:.7,side:T.DoubleSide});
    var sh=new T.Shape(),R=.1,r=.045;for(var k=0;k<10;k++){var a=k/10*PI*2+PI/2,rr=k%2?r:R;if(k)sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);else sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}sh.closePath();
    mesh(s,new T.ShapeGeometry(sh),sm,0,-.02,0);stars.push(s);}
  var k0=0;
  C.items.a73_starmobile=function(){k0=now()+3600;C.sfx('chat');C.toast('⭐ המובייל מסתובב לאט וחמשת כוכבי הנייר מתנדנדים. מישהו כתב על אחד מהם בעיפרון: "כל כוכב אחר, כל חנוכה אחרת".');tone(1320,.3,'sine',.02);tone(1760,.3,'sine',.02,.25);tone(1568,.35,'sine',.02,.5);};
  hit("a73_starmobile",1.5,2.1,-43.6,.5);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/3600:0;
    u.rotation.y=q?t*1.4*(1-e*.7):t*.12;
    for(var j=0;j<5;j++){stars[j].rotation.z=Math.sin(t*(q?3:.9)+j*1.3)*(q?.35:.06);}});
  feat('starmobile','attic_main');
})();

/* 4. החדר הסודי: צנצנת זכוכית על ארגז קטן, חילזון זוחל על עלה; לחיצה מזיזה אותו ומזיזה את הקרניים */
(function(){
  var g=grp(-5.6,0,-47.1,0);
  mesh(g,new T.BoxGeometry(.42,.34,.42),M(0x6a4a2a,.9),0,.17,0);
  var gl=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.05,transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false});
  mesh(g,new T.CylinderGeometry(.15,.15,.32,16,1,true),gl,0,.5,0);
  mesh(g,new T.CylinderGeometry(.16,.16,.02,16),M(0xb08a3a,.35,.7),0,.67,0);
  mesh(g,new T.CylinderGeometry(.14,.14,.04,16),M(0x4a3a22,.95),0,.36,0);
  var lf=new T.Mesh(new T.SphereGeometry(.1,8,6),M(0x3a8a3a,.8),0,0,0);lf.scale.set(1,.12,.6);lf.position.set(-.04,.42,0);lf.rotation.z=.4;g.add(lf);
  var sn=new T.Group();sn.position.set(-.03,.44,.02);g.add(sn);
  var bd=mesh(sn,new T.SphereGeometry(.03,8,6),M(0xc9b08a,.8),.05,0,0);bd.scale.set(1.6,.7,.8);
  var sh=mesh(sn,new T.SphereGeometry(.035,10,8),M(0x8a5a2e,.7),-.01,.035,0);
  var an=[mesh(sn,new T.CylinderGeometry(.002,.002,.04,3),M(0xc9b08a,.8),.1,.03,.01),mesh(sn,new T.CylinderGeometry(.002,.002,.04,3),M(0xc9b08a,.8),.1,.03,-.01)];
  var k0=0;
  C.items.a73_snailjar=function(){k0=now()+3200;C.sfx('chat');C.toast('🐌 החילזון מוציא קרניים, זוחל סנטימטר אחד ועוצר להרהר. על הצנצנת מודבקת תווית: "לא להאכיל. הוא כבר אכל את התוויות הקודמות".');tone(300,.15,'sine',.02);tone(330,.15,'sine',.02,.4);};
  hit('a73_snailjar',-5.6,.6,-47.1,.4);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/3200:0;
    sn.position.x=-.03+(q?Math.sin(Math.min(1,e)*PI)*.08:0);sn.position.y=.44+(q?.012*Math.sin(Math.min(1,e)*PI):0);
    an[0].rotation.z=an[1].rotation.z=q?Math.sin(t*9)*.35:Math.sin(t*.8)*.08;});
  feat('snailjar','attic_secret');
})();
}catch(e){console.warn('r73_attic',e);}
});
