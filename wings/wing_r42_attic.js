/* wing_r42_attic: ריצה 42 - עליית הגג. 2 משחקי חדר (attic_store, attic_roof) + 4 עצמים תלויים. */
addWing('r42_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r42_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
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
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r42force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR42=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r42games=C.r42games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r42:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r42:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. המחסן: שביל בחושך - זוכרים שביל מוארוּ ומדרכים אותו */
game('attic_store','darkpath',function(box,g){
  head(box,'🔦 שביל בחושך','שביל של אריחים מוארים יופיע לרגע ואז ייעלם. לחצו על האריחים לפי הסדר מהשורה התחתונה עד העליונה. צריך 3 שבילים.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(4,1fr);gap:6px;direction:ltr;max-width:260px;margin:8px auto',null,box);
  var bt=[],path=[],pos=0,lvl=0,busy=true,i;
  for(i=0;i<16;i++)(function(k){var b=el('button',BT+'height:56px;font-size:20px;background:#16244a',null,wrap);bt.push(b);b.onclick=function(){tap(k);};})(i);
  function mk(){var p,ok=false;while(!ok){var r=3,c=Math.floor(Math.random()*4);p=[r*4+c];var seen={};seen[p[0]]=1;var n=0;
    while(r>0&&n++<40){var o=[[r-1,c],[r-1,c],[r,c-1],[r,c+1]].filter(function(q){return q[1]>=0&&q[1]<4&&!seen[q[0]*4+q[1]];});if(!o.length)break;var q=o[Math.floor(Math.random()*o.length)];r=q[0];c=q[1];p.push(r*4+c);seen[r*4+c]=1;}
    ok=r===0&&p.length>=4+lvl;}return p;}
  function paint(){bt.forEach(function(b){b.style.background='#16244a';b.textContent='';});}
  function round(){path=mk();pos=0;busy=true;paint();stat.textContent='שביל '+(lvl+1)+'/3. זוכרים...';
    path.forEach(function(k,j){g.tm.push(setTimeout(function(){if(g.dead)return;bt[k].style.background='#c08a20';bt[k].textContent=j+1;tone(300+j*60,.05,'sine',.03);},250+j*320));});
    g.tm.push(setTimeout(function(){if(g.dead)return;paint();busy=false;stat.textContent='עכשיו אתם. מתחילים מלמטה.';},500+path.length*320+900));}
  function tap(k){if(busy||g.won)return;
    if(k===path[pos]){bt[k].style.background='#2a7a4a';bt[k].textContent='✓';C.sfx('pick');pos++;
      if(pos>=path.length){busy=true;lvl++;if(lvl>=3){g.tm.push(setTimeout(function(){g.win('שלושה שבילים בחושך! הפנס נדלק והארגז נפתח.');},400));return;}C.sfx('ok');g.tm.push(setTimeout(round,800));}}
    else{busy=true;C.sfx('bad');bt[k].style.background='#8a2a2a';stat.textContent='טעות. השביל יוצג שוב.';g.tm.push(setTimeout(function(){lvl=Math.max(0,lvl);round();},900));}}
  round();
  g.solve=function(){lvl=3;g.win('שלושה שבילים בחושך! הפנס נדלק והארגז נפתח.');};
});

/* 2. הגג: המטבע הקל - 9 מטבעות ומאזניים */
game('attic_roof','lightcoin',function(box,g){
  head(box,'🪙 המטבע הקל','אחד מ-9 מטבעות קל יותר. לחצו על מטבע כדי לשים אותו בצד שמאל, שוב לצד ימין, ושוב להסיר. יש 3 שקילות בלבד, ואז מצביעים על המטבע הקל.');
  var stat=el('div','text-align:center;font-size:15px;color:#bfe3ff;min-height:22px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr;max-width:280px;margin:8px auto',null,box);
  var side=[0,0,0,0,0,0,0,0,0],bt=[],fake=0,left=3,pickMode=false,i;
  function newFake(){fake=Math.floor(Math.random()*9);side=[0,0,0,0,0,0,0,0,0];left=3;pickMode=false;paint();}
  function paint(){bt.forEach(function(b,k){var s=side[k];b.textContent=(s===1?'⬅️ ':s===2?'➡️ ':'')+'🪙'+(k+1);b.style.background=s===1?'#2a4a8a':s===2?'#8a4a2a':'#16244a';b.style.borderColor=pickMode?'#ffe9b0':'rgba(255,255,255,.25)';});
    stat.textContent=pickMode?'בחרו את המטבע הקל':'שקילות שנותרו: '+left;}
  for(i=0;i<9;i++)(function(k){var b=el('button',BT+'height:56px;font-size:17px;background:#16244a',null,wrap);bt.push(b);b.onclick=function(){if(g.won)return;
    if(pickMode){if(k===fake){C.sfx('ok');g.win('המטבע הקל נמצא! הכספת בגג נפתחת.');}else{C.sfx('bad');stat.textContent='זה לא הוא. מערבבים מחדש.';g.tm.push(setTimeout(newFake,1000));}return;}
    side[k]=(side[k]+1)%3;C.sfx('pick');paint();};})(i);
  var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0',null,box);
  var wb=el('button',BT+'min-height:48px;min-width:120px;font-size:16px;background:#c08a20',null,row);wb.textContent='⚖️ שקלו';
  var pb=el('button',BT+'min-height:48px;min-width:120px;font-size:16px;background:#2a7a4a',null,row);pb.textContent='👆 בחרו מטבע';
  var res=el('div','text-align:center;font-size:16px;min-height:24px;color:#ffe9b0',null,box);
  wb.onclick=function(){if(g.won||pickMode)return;var l=0,r=0,nl=0,nr=0;side.forEach(function(s,k){var w=k===fake?1:2;if(s===1){l+=w;nl++;}if(s===2){r+=w;nr++;}});
    if(nl!==nr||nl===0){res.textContent='שימו אותו מספר מטבעות בכל צד.';C.sfx('bad');return;}
    if(left<=0){res.textContent='נגמרו השקילות. בחרו מטבע.';return;}
    left--;res.textContent=l<r?'⬅️ הצד השמאלי קל יותר':l>r?'➡️ הצד הימני קל יותר':'⚖️ שווה: הקל בחוץ';tone(l===r?440:l<r?330:550,.15,'triangle',.04);paint();};
  pb.onclick=function(){if(g.won)return;pickMode=true;res.textContent='';paint();};
  newFake();
  g.solve=function(){pickMode=true;g.win('המטבע הקל נמצא! הכספת בגג נפתחת.');};
});

/* 3. המצפה: שרשרת כוכבי נייר תלויה */
(function(){
  var g=grp(9.4,0,-42.4,0),sm=B(0xffe9a0),st=[];
  mesh(g,new T.CylinderGeometry(.004,.004,.9,3),B(0x998866),0,2.75,0);
  var og=new T.OctahedronGeometry(.07,0);
  for(var i=0;i<5;i++){var o=mesh(g,og,i%2?sm:B(0xbfe3ff),0,2.5-i*.17,0);o.scale.set(1,1.3,.3);st.push(o);}
  var k0=0;
  C.items.a42_paperstars=function(){k0=now()+2400;C.sfx('chat');C.toast('⭐ שרשרת כוכבי נייר מסתובבים. אחד מהם טוען שהוא "כוכב ראשי", ושאר הכוכבים לא מסכימים.');tone(1000,.08,'sine',.03);tone(1250,.1,'sine',.03,.1);};
  hit('a42_paperstars',9.4,2.1,-42.4,.45);
  ANI.push(function(t){var q=k0>now()?4:1;for(var i=0;i<st.length;i++)st[i].rotation.y=t*.8*q+i;g.rotation.z=Math.sin(t*.7)*.04;});
  feat('paperstars','attic_obs');
})();

/* 4. הראשי: עציץ תלוי עם נגוהות */
(function(){
  var g=grp(.2,0,-44.9,0),lf=[];
  var rp=B(0x998866);mesh(g,new T.CylinderGeometry(.004,.004,.7,3),rp,0,2.85,0);
  mesh(g,new T.CylinderGeometry(.14,.09,.14,8),M(0xa0583a,.8),0,2.4,0);
  var vg=new T.CylinderGeometry(.008,.008,.5,3),vm=M(0x3a7a3a,.8),lg=new T.SphereGeometry(.04,5,4),lm=M(0x4a9a4a,.8);
  for(var i=0;i<4;i++){var v=new T.Group();v.position.set(Math.cos(i*1.6)*.1,2.34,Math.sin(i*1.6)*.1);g.add(v);mesh(v,vg,vm,0,-.25,0);for(var j=0;j<3;j++){var l=mesh(v,lg,lm,0,-.1-j*.14,0);l.scale.set(1,.5,1.5);}lf.push(v);}
  var k0=0;
  C.items.a42_hangplant=function(){k0=now()+2400;C.sfx('chat');C.toast('🪴 עציץ תלוי עם נוף ירוק מפל. מישהו השקה אותו בחשאי, כנראה הינשוף.');tone(400,.1,'triangle',.03);tone(520,.12,'triangle',.03,.12);};
  hit('a42_hangplant',.2,2.2,-44.9,.45);
  ANI.push(function(t){var q=k0>now()?3:1;for(var i=0;i<lf.length;i++)lf[i].rotation.z=Math.sin(t*1.1*q+i*1.4)*.12;g.rotation.y=Math.sin(t*.3)*.2;});
  feat('hangplant','attic_main');
})();

/* 5. המחסן: חבל כביסה עם גרביים */
(function(){
  var g=grp(-8.6,0,-40.3,0),sk=[],cl=[0xd04040,0x40a0d0,0xe0c040];
  mesh(g,new T.CylinderGeometry(.005,.005,1.1,3),B(0x998866),0,2.5,0,[0,0,Math.PI/2]);
  var sg=new T.BoxGeometry(.1,.2,.03);
  for(var i=0;i<3;i++){var s=new T.Group();s.position.set(-.35+i*.35,2.5,0);g.add(s);mesh(s,sg,M(cl[i],.9),0,-.1,0);mesh(s,new T.BoxGeometry(.14,.04,.03),M(0xffffff,.9),0,-.01,0);sk.push(s);}
  var k0=0;
  C.items.a42_socks=function(){k0=now()+2400;C.sfx('chat');C.toast('🧦 חבל כביסה עם שלוש גרביים. הזוג של כל אחת נעלם. זו תעלומה גדולה בעליית הגג.');tone(350,.1,'sine',.03);tone(300,.12,'sine',.03,.12);};
  hit('a42_socks',-8.6,2.4,-40.3,.5);
  ANI.push(function(t){var q=k0>now()?4:1;for(var i=0;i<sk.length;i++)sk[i].rotation.z=Math.sin(t*1.6*q+i*1.2)*.2;});
  feat('socks','attic_store');
})();

/* 6. הגניזה: צרור עשבי תיבול מיובשים */
(function(){
  var g=grp(5.4,0,-40.0,0),bn=[];
  mesh(g,new T.CylinderGeometry(.004,.004,.6,3),B(0x998866),0,2.9,0);
  var sg=new T.CylinderGeometry(.006,.006,.35,3),gm=M(0x8a9a4a,.9),fg=new T.SphereGeometry(.03,4,3),fm=M(0xb06ab0,.9);
  for(var i=0;i<6;i++){var b=new T.Group();b.position.set(0,2.55,0);b.rotation.z=(i-2.5)*.12;b.rotation.y=i*1.1;g.add(b);mesh(b,sg,gm,0,-.17,0);mesh(b,fg,fm,0,-.36,0);bn.push(b);}
  mesh(g,new T.TorusGeometry(.03,.008,4,6),M(0x8a5a2a,.9),0,2.56,0,[Math.PI/2,0,0]);
  var k0=0;
  C.items.a42_herbs=function(){k0=now()+2400;C.sfx('chat');C.toast('🌿 צרור עשבי תיבול מיובשים תלוי הפוך. ריח של סבתא וקמח עולה מהם, ואין לזה הסבר מדעי.');tone(600,.08,'triangle',.03);tone(760,.1,'triangle',.03,.1);};
  hit('a42_herbs',5.4,2.3,-40.0,.4);
  ANI.push(function(t){var q=k0>now()?4:1;g.rotation.z=Math.sin(t*.9*q)*.05;for(var i=0;i<bn.length;i++)bn[i].rotation.x=Math.sin(t*1.3*q+i)*.05;});
  feat('herbs','attic_genizah');
})();

}catch(e){console.warn('r42_attic',e);}
});
