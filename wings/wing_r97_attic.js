/* wing_r97_attic: ריצה 97. 2 משחקים (שלישיות הציפורים attic_loft, לוח הנקודות מול ינשוף attic_genizah) + 4 עצמים (ג'יני בבקבוק במחסן, מטוס תלוי באולם החנוכה, מכונת מסטיק בלול, מגנט עם שבבים בגניזה/מצפה). 50/50 מול הקיים, CASTLE.r97force כופה, CASTLE.r97games[id]. */
addWing('r97_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r97_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r97=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r97:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r97force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR97=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r97games=C.r97games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r97:attic:'+key);reg(key,id);
}

/* משחק 1. לול היונים: "שלישיות הציפורים" - מוצאים שלוש שלישיות בלוח של תשעה כרטיסים (בכל תכונה: שלושה זהים או שלושה שונים) */
game('attic_loft','game_bird-sets',function(box,g){
  var BG=['#7a3a3a','#3a6a4a','#3a4a7a'],EM=['🕊️','🦉','🐓'],cards=[],sel=[],found=[],cs=[],i,j,k;
  head(box,'🕊️ שלישיות הציפורים','בכל כרטיס יש ציפור, מספר ציפורים וצבע רקע. שלישית נכונה: בכל אחת משלוש התכונות הכרטיסים כולם זהים או כולם שונים. מצאו שלוש שלישיות שונות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(3,84px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function isSet(a,b,c){for(var t=0;t<3;t++){var s=(a[t]+b[t]+c[t])%3;if(s!==0)return false;}return true;}
  function sets(){var r=[];for(var a=0;a<9;a++)for(var b=a+1;b<9;b++)for(var c=b+1;c<9;c++)if(isSet(cards[a],cards[b],cards[c]))r.push([a,b,c]);return r;}
  function gen(){var n;do{var all=[];for(i=0;i<27;i++)all.push([Math.floor(i/9),Math.floor(i/3)%3,i%3]);all.sort(function(){return Math.random()-.5;});cards=all.slice(0,9);n=sets().length;}while(n<3||n>6);
    sel=[];found=[];paint('נמצאו 0 מתוך 3 שלישיות.');}
  for(i=0;i<9;i++)(function(q){var c=el('button',BT+'width:84px;height:76px;font-size:20px;line-height:1.1;border-width:3px',null,gr);c.onclick=function(){tap(q);};cs.push(c);})(i);
  function inFound(q){return found.some(function(f){return f.indexOf(q)>=0;});}
  function paint(msg){for(var q=0;q<9;q++){var c=cs[q],cd=cards[q],s='';for(var n=0;n<=cd[1];n++)s+=EM[cd[0]];c.textContent=s;c.style.background=BG[cd[2]];
    c.style.borderColor=sel.indexOf(q)>=0?'#ffe9b0':(inFound(q)?'#6adf8a':'rgba(255,255,255,.25)');c.style.boxShadow=sel.indexOf(q)>=0?'0 0 10px #ffe9b0':'none';}
    if(msg)st.textContent=msg;}
  function tap(q){if(g.won)return;var p=sel.indexOf(q);if(p>=0){sel.splice(p,1);paint();return;}sel.push(q);C.sfx('pick');
    if(sel.length<3){paint();return;}
    var s=sel.slice().sort(function(a,b){return a-b;}),key=s.join(',');
    if(!isSet(cards[s[0]],cards[s[1]],cards[s[2]])){sel=[];C.sfx('bad');paint('זו לא שלישית. בדקו כל תכונה לחוד.');return;}
    if(found.some(function(f){return f.join(',')===key;})){sel=[];paint('את השלישית הזו כבר מצאתם.');return;}
    found.push(s);sel=[];C.sfx('ok');
    if(found.length>=3){paint('');g.win('שלוש שלישיות נמצאו. הציפורים מתיישבות על הקורה בשלווה.');return;}
    paint('שלישית נכונה! נמצאו '+found.length+' מתוך 3.');}
  g.solve=function(){g.win('הציפורים התיישבו.');};
  gen();
});

/* משחק 2. הגניזה: "לוח הנקודות" - מחברים נקודות מול ינשוף; מי שסוגר ריבוע מקבל אותו וממשיך. צריך לסגור לפחות חמישה מתוך תשעה */
game('attic_genizah','game_dots-owl',function(box,g){
  var E,own,busy=false,ids=[],btn={},bx=[];
  head(box,'🦉 לוח הנקודות','מקשרים שתי נקודות סמוכות בקו. מי שסוגר ריבוע מקבל אותו ומשחק שוב. סגרו לפחות חמישה מתוך תשעת הריבועים לפני הינשוף.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var gr=el('div','display:grid;grid-template-columns:16px 48px 16px 48px 16px 48px 16px;grid-template-rows:16px 48px 16px 48px 16px 48px 16px;justify-content:center;direction:ltr;margin:10px 0',null,box);
  var r,c;
  for(r=0;r<7;r++)for(c=0;c<7;c++)(function(r,c){
    if(r%2===0&&c%2===0){el('div','width:16px;height:16px;border-radius:8px;background:#ffe9b0;place-self:center',null,gr);}
    else if(r%2===1&&c%2===1){var b=el('div','display:flex;align-items:center;justify-content:center;font-size:24px;border-radius:6px',null,gr);bx.push(b);}
    else{var id=(r%2===0?'h':'v')+(r>>1)+'_'+(c>>1),e=el('button',BT+'border-radius:6px;background:rgba(255,255,255,.12);border-width:1px;'+(r%2===0?'width:48px;height:16px':'width:16px;height:48px'),null,gr);e.onclick=function(){play(id);};btn[id]=e;ids.push(id);}
  })(r,c);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:40px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function sides(q){var rr=Math.floor(q/3),cc=q%3;return ['h'+rr+'_'+cc,'h'+(rr+1)+'_'+cc,'v'+rr+'_'+cc,'v'+rr+'_'+(cc+1)];}
  function cnt(q){return sides(q).filter(function(s){return E[s];}).length;}
  function reset(){E={};own=[];for(var q=0;q<9;q++)own.push(0);busy=false;ids.forEach(function(id){btn[id].style.background='rgba(255,255,255,.12)';});bx.forEach(function(b){b.textContent='';b.style.background='transparent';});score('עורכים: אתם ראשונים.');}
  function score(m){var a=own.filter(function(x){return x===1;}).length,b=own.filter(function(x){return x===2;}).length;st.textContent=m+' אתם: '+a+' | ינשוף: '+b;}
  function take(id,who){E[id]=who;btn[id].style.background=who===1?'#ffd060':'#8a6aff';var got=0;
    for(var q=0;q<9;q++)if(!own[q]&&cnt(q)===4){own[q]=who;got++;bx[q].textContent=who===1?'🕯️':'🦉';bx[q].style.background=who===1?'rgba(255,208,96,.3)':'rgba(138,106,255,.3)';}
    return got;}
  function left(){return ids.filter(function(i){return !E[i];});}
  function end(){var a=own.filter(function(x){return x===1;}).length;
    if(a>=5){score('');g.win('חמישה ריבועים בידיכם. הינשוף משפשף עיניים ומודה בתבוסה.');return true;}
    if(own.every(function(x){return x;})){C.sfx('bad');score('הינשוף ניצח הפעם. מתחילים מחדש.');busy=true;g.tm.push(setTimeout(function(){if(!g.dead)reset();},1800));return true;}
    return false;}
  function owl(){if(g.dead)return;var l=left();if(!l.length)return;
    var gain=l.filter(function(i){return sides(0).length&&nb(i).some(function(q){return cnt(q)===3;});});
    var safe=l.filter(function(i){return nb(i).every(function(q){return cnt(q)<2;});}),pick;
    if(gain.length)pick=gain[Math.floor(Math.random()*gain.length)];
    else if(safe.length&&Math.random()<.8)pick=safe[Math.floor(Math.random()*safe.length)];
    else pick=l[Math.floor(Math.random()*l.length)];
    C.sfx('pick');var got=take(pick,2);if(end())return;
    if(got){busy=true;g.tm.push(setTimeout(owl,550));}else{busy=false;score('התור שלכם.');}}
  function nb(id){var t=id.charAt(0),p=id.slice(1).split('_'),a=+p[0],b=+p[1],o=[];
    if(t==='h'){if(a>0)o.push((a-1)*3+b);if(a<3)o.push(a*3+b);}else{if(b>0)o.push(a*3+b-1);if(b<3)o.push(a*3+b);}return o;}
  function play(id){if(g.won||busy||E[id])return;C.sfx('pick');var got=take(id,1);if(end())return;
    if(got){score('ריבוע! משחקים שוב.');return;}
    busy=true;score('הינשוף חושב...');g.tm.push(setTimeout(owl,550));}
  rs.onclick=function(){if(g.won)return;reset();};
  g.solve=function(){g.win('הינשוף הובס.');};
  reset();
});

/* 1. המחסן: בקבוק ג'יני על מדף קטן שמחובר לארובה; לחיצה משחררת עשן כחול וג'יני קטן שמופיע ונעלם */
(function(){
  var g=grp(-9.5,1.1,-37.5,0);
  var wd=M(0x6a4a2a,.85),gl=new T.MeshStandardMaterial({color:0x6ad0c0,roughness:.1,transparent:true,opacity:.45,depthWrite:false});
  mesh(g,new T.BoxGeometry(.34,.03,.34),wd,0,0,0);mesh(g,new T.BoxGeometry(.04,.04,.2),wd,-.1,-.05,0).rotation.z=.6;
  var bt=new T.Group();bt.position.y=.02;g.add(bt);
  var bd=mesh(bt,new T.SphereGeometry(.1,12,10),gl,0,.1,0);bd.scale.set(1,1.1,1);
  mesh(bt,new T.CylinderGeometry(.03,.045,.14,8),gl,0,.25,0);mesh(bt,new T.CylinderGeometry(.036,.032,.04,8),M(0x8a5a2e,.8),0,.34,0);
  var sm=new T.MeshBasicMaterial({color:0x7ab8ff,transparent:true,opacity:.35,depthWrite:false}),pf=[],i;
  var gn=new T.Group();gn.position.set(0,.5,0);g.add(gn);gn.visible=false;
  for(i=0;i<7;i++){var p=mesh(g,new T.SphereGeometry(.04+i*.006,8,6),sm,0,.4,0);p.visible=false;pf.push(p);}
  var gm=M(0x3a5ac8,.6),sk=M(0xe0a878,.7);
  var cone=mesh(gn,new T.ConeGeometry(.08,.24,8),gm,0,.1,0);cone.rotation.x=PI;
  mesh(gn,new T.SphereGeometry(.05,8,6),sk,0,.26,0);mesh(gn,new T.CylinderGeometry(.055,.065,.05,8),M(0xd0a02a,.5,.4),0,.32,0);
  [-1,1].forEach(function(s){mesh(gn,new T.CylinderGeometry(.012,.012,.16,4),gm,s*.11,.13,0).rotation.z=s*.6;});
  var k0=0;
  C.items.a97_genie=function(){k0=now()+4600;C.sfx('chat');C.toast('🧞 מהבקבוק עולה עשן כחול, ג׳יני זעיר מתעטש מהאבק ומכריז: "משאלה אחת בלבד, ובבקשה לא סופגניה, כבר אכלתי".');tone(500,.3,'sine',.03);tone(750,.3,'sine',.03,.25);tone(1000,.4,'triangle',.03,.5);};
  hit('a97_genie',-9.5,1.3,-37.5,.35);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/4600:0;gn.visible=q&&e>.1&&e<.9;
    for(var j=0;j<7;j++){var p=pf[j];if(!q){p.visible=false;continue;}var u=(e*2.2+j*.14)%1;p.visible=e<.95;p.position.set(Math.sin(t*2+j)*.05*u,.38+u*.55,Math.cos(t*2+j)*.05*u);p.scale.setScalar(.6+u*1.1);}
    if(q){var s=Math.sin(Math.min(1,Math.max(0,(e-.1)/.8))*PI);gn.scale.setScalar(.2+s*.8);gn.position.y=.5+s*.2;gn.rotation.y=t*2;}
    bt.rotation.z=q?Math.sin(t*14)*.04:0;});
  feat('genie','attic_store');
})();

/* 2. אולם החנוכה: מטוס עץ תלוי מהתקרה בחוט; לחיצה מסובבת אותו במעגל עם מדחף מסתובב */
(function(){
  var g=grp(1.5,0,-43.6,0),wd=M(0xc88a3a,.7),rd=M(0xb02a2a,.7),wh=M(0xeeeeee,.8);
  var pl=new T.Group();pl.position.set(.3,3.0,0);g.add(pl);mesh(pl,new T.CylinderGeometry(.004,.004,.9,3),M(0x333333,.6),0,.45,0);
  var bo=mesh(pl,new T.CylinderGeometry(.06,.04,.5,8),wd,0,0,0);bo.rotation.z=PI/2;
  mesh(pl,new T.BoxGeometry(.12,.015,.65),rd,0,.02,0);mesh(pl,new T.BoxGeometry(.1,.012,.22),rd,-.2,.05,0);
  mesh(pl,new T.BoxGeometry(.1,.1,.012),rd,-.22,.1,0);mesh(pl,new T.SphereGeometry(.035,6,5),wh,.04,.05,0);
  var pr=new T.Group();pr.position.set(.27,0,0);pl.add(pr);mesh(pr,new T.BoxGeometry(.01,.02,.3),M(0x333333,.5),0,0,0);mesh(pr,new T.SphereGeometry(.03,6,5),rd,0,0,0);
  var k0=0,spin=0,lt=0;
  C.items.a97_plane=function(){k0=now()+4500;C.sfx('chat');C.toast('✈️ מטוס העץ התלוי יוצא לסיבוב בעליית הגג, המדחף מזמזם. על הכנף כתוב בדיו: "טיסה ראשונה, 1952, לכיוון חנוכה".');tone(260,.3,'sawtooth',.015);tone(300,.3,'sawtooth',.015,.3);tone(340,.3,'sawtooth',.015,.6);};
  hit('a97_plane',1.5,3.0,-43.6,.65);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/4500:0,dt=Math.min(.1,t-lt);lt=t;spin+=dt*(q?2.6*e+.4:.25);
    pr.rotation.x+=dt*(q?40:3);g.rotation.y=spin;pl.rotation.x=q?-.35*e:Math.sin(t*.9)*.04;pl.position.y=3.0+(q?Math.sin(t*3)*.05*e:Math.sin(t*1.1)*.02);});
  feat('plane','attic_main');
})();

/* 3. לול היונים: מכונת מסטיק בצבעי חנוכה; לחיצה מסובבת את הידית וכדור צבעוני מתגלגל החוצה */
(function(){
  var g=grp(-.5,0,-49.6,Math.PI/2),rd=M(0xb02a2a,.5),gl=new T.MeshStandardMaterial({color:0xaad8ff,roughness:.1,transparent:true,opacity:.35,depthWrite:false});
  mesh(g,new T.CylinderGeometry(.16,.2,.1,12),rd,0,.05,0);mesh(g,new T.CylinderGeometry(.06,.07,.55,8),M(0xcccccc,.4,.6),0,.37,0);
  mesh(g,new T.CylinderGeometry(.16,.16,.18,12),rd,0,.7,0);
  mesh(g,new T.SphereGeometry(.22,14,10),gl,0,.98,0);mesh(g,new T.CylinderGeometry(.08,.1,.05,10),rd,0,1.22,0).position.y=1.2;
  var cols=[0xe03a3a,0x3ae05a,0x3a7ae0,0xe0d03a,0xe07ae0,0xffffff],i;
  for(i=0;i<10;i++){var a=i*2.4,rr=.06+(i%3)*.04;mesh(g,new T.SphereGeometry(.04,6,5),M(cols[i%6],.5),Math.cos(a)*rr,.84+((i*.037)%.22),Math.sin(a)*rr);}
  var kn=new T.Group();kn.position.set(.17,.7,0);g.add(kn);mesh(kn,new T.CylinderGeometry(.045,.045,.025,10),M(0xdddddd,.3,.7),0,0,0).rotation.z=PI/2;mesh(kn,new T.BoxGeometry(.02,.07,.015),M(0x888888,.3,.7),.02,0,0);
  mesh(g,new T.BoxGeometry(.1,.07,.02),M(0x222222,.7),.17,.55,0);
  var ball=mesh(g,new T.SphereGeometry(.04,8,6),M(0xe03a3a,.5),.19,.1,0);ball.visible=false;
  var k0=0,cn=0;
  C.items.a97_gumball=function(){k0=now()+2600;cn++;ball.material=M(cols[cn%6],.5);C.sfx('chat');C.toast('🍬 הידית מסתובבת, כדור מסטיק צבעוני מתגלגל החוצה ונעצר ליד הרגל. על המכונה: "פרוטה אחת, והיא כבר לא בשימוש מ-1960".');tone(1200,.08,'square',.02);tone(1500,.08,'square',.02,.1);tone(500,.1,'triangle',.03,.9);tone(420,.15,'triangle',.03,1.1);};
  hit("a97_gumball",-.5,.8,-49.6,.4);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/2600:0;kn.rotation.x=q?Math.min(1,e*3)*PI*2:0;
    ball.visible=q&&e>.3;if(q&&e>.3){var u=Math.min(1,(e-.3)/.4);ball.position.set(.19+u*.28,Math.max(.045,.5-u*u*.45+(u>.7?Math.abs(Math.sin((u-.7)*20))*.03:0)),0);}});
  feat('gumball','attic_loft');
})();

/* 4. הגניזה: מגנט פרסה תלוי מהתקרה עם שרשרת מהדקי נייר; לחיצה מנדנדת את השרשרת */
(function(){
  var g=grp(5.6,0,-38.6,0);
  mesh(g,new T.CylinderGeometry(.004,.004,.55,3),M(0x333333,.6),0,2.55,0);
  var mg=new T.Group();mg.position.set(0,2.15,0);g.add(mg);
  var rd=M(0xc02a2a,.5,.3),sv=M(0xcccccc,.3,.8);
  mesh(mg,new T.TorusGeometry(.09,.028,6,14,PI),rd,0,.04,0);
  [-1,1].forEach(function(s){mesh(mg,new T.CylinderGeometry(.028,.028,.09,8),rd,s*.09,0,0);mesh(mg,new T.CylinderGeometry(.029,.029,.05,8),sv,s*.09,-.06,0);});
  var cl=[],i;
  for(i=0;i<5;i++){var c=new T.Group();c.position.set(0,-.06-i*.07,0);(i?cl[i-1]:mg).add(c);if(i)c.position.set(0,-.07,0);else c.position.set(0,-.1,0);
    var m=mesh(c,new T.TorusGeometry(.022,.004,4,10),sv,0,-.02,0);m.scale.set(.7,1.4,1);m.rotation.y=i%2?PI/2:0;cl.push(c);}
  var k0=0;
  C.items.a97_magnet=function(){k0=now()+3800;C.sfx('chat');C.toast('🧲 מגנט הפרסה התלוי מנדנד שרשרת של מהדקי נייר שנדבקו זה לזה. על המגנט מודבק פתק: "אל תתקרבו עם השעון".');tone(180,.12,'square',.02);tone(260,.12,'square',.02,.12);tone(340,.15,'square',.02,.24);};
  hit('a97_magnet',5.6,2.0,-38.6,.45);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3800:0;if(!q&&!k0)return;
    mg.rotation.z=q?Math.sin(t*5)*.25*e:0;mg.rotation.x=q?Math.cos(t*4)*.12*e:0;
    for(var j=0;j<5;j++)cl[j].rotation.z=q?Math.sin(t*6-j*.7)*.35*e:0;
    if(!q)k0=0;});
  feat('magnet','attic_genizah');
})();
}catch(e){console.warn('r97_attic',e);}
});
