/* wing_r91_attic: ריצה 91. 2 משחקים (מטבע קל attic_store, גשר הנר attic_loft) + 3 עצמים (פלניספרה במצפה, סלסלת צמר באולם החנוכה, מד גשם בגג). 50/50 מול הקיים, CASTLE.r91force כופה, CASTLE.r91games[id]. */
addWing('r91_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r91_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r91=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r91:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r91force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR91=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r91games=C.r91games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r91:attic:'+key);reg(key,id);
}





/* משחק 1. המחסן: "המטבע הקל" - תשעה מטבעות חנוכה, אחד קל יותר. שני שקילות בלבד במאזניים */
game('attic_store','game_light-coin',function(box,g){
  var side,light,left,tries,guessing,i;
  head(box,'⚖️ המטבע הקל','תשעה מטבעות חנוכה נראים זהים, אבל אחד מהם קל יותר. יש לכם רק שתי שקילות. לחצו על מטבע כדי להניח אותו בצד שמאל, בצד ימין או להוריד. אחר כך לחצו "שקלו".');
  var st=el('div','text-align:center;font-size:15px;min-height:44px;direction:rtl;line-height:1.4;color:#ffe9b0',null,box);
  var bal=el('div','text-align:center;font-size:30px;margin:2px 0;direction:ltr',null,box);
  var pans=el('div','text-align:center;font-size:14px;min-height:20px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[];
  for(i=0;i<9;i++)(function(k){var b=el('button',BT+'height:56px;background:#5a4a1e;font-size:18px','🪙 '+(k+1),gr);b.onclick=function(){if(g.won)return;if(guessing){pick(k);return;}side[k]=(side[k]+1)%3;paint();};cs.push(b);})(i);
  var row=el('div','display:flex;gap:10px;justify-content:center;margin:6px 0',null,box);
  var wb=el('button',BT+'min-width:120px;height:52px;background:#2e6a3e;font-size:17px','שקלו',row);
  var kb=el('button',BT+'min-width:120px;height:52px;background:#7a3a2e;font-size:17px','אני יודע מי',row);
  function reset(msg){side=[0,0,0,0,0,0,0,0,0];light=Math.floor(Math.random()*9);tries=2;guessing=false;bal.textContent='⚖️';st.textContent=msg||'שקילות שנותרו: 2';paint();}
  function paint(){var L=[],R=[];for(var k=0;k<9;k++){var s=side[k];cs[k].textContent=(s===1?'⬅️ ':s===2?'➡️ ':'🪙 ')+(k+1);cs[k].style.background=guessing?'#6a3a5a':s===1?'#2e5a8a':s===2?'#8a5a2e':'#5a4a1e';if(s===1)L.push(k+1);if(s===2)R.push(k+1);}
    pans.textContent=guessing?'לחצו על המטבע הקל.':'שמאל: '+(L.join(', ')||'ריק')+'   |   ימין: '+(R.join(', ')||'ריק');wb.disabled=guessing||tries<1;}
  wb.onclick=function(){if(g.won||guessing||tries<1)return;var wl=0,wr=0,nl=0,nr=0;for(var k=0;k<9;k++){if(side[k]===1){nl++;wl+=k===light?1:2;}if(side[k]===2){nr++;wr+=k===light?1:2;}}
    if(nl===0||nl!==nr){st.textContent='שימו אותו מספר מטבעות בשני הצדדים.';C.sfx('bad');return;}
    tries--;C.sfx('pick');bal.textContent=wl===wr?'⚖️':wl>wr?'↙️⚖️':'⚖️↘️';
    st.textContent=(wl===wr?'המאזניים מאוזנים.':wl>wr?'הצד השמאלי כבד יותר.':'הצד הימני כבד יותר.')+' שקילות שנותרו: '+tries;
    side=[0,0,0,0,0,0,0,0,0];if(tries<1){guessing=true;st.textContent+=' עכשיו בחרו את המטבע הקל.';}paint();};
  kb.onclick=function(){if(g.won)return;guessing=true;st.textContent='בחרו את המטבע הקל.';paint();};
  function pick(k){if(k===light){C.sfx('pick');g.win('המטבע הקל נמצא. בתוכו נשארה קצת שעוות נר מהחנוכה שעברה.');}else{C.sfx('bad');reset('זה לא המטבע הקל. הערימה התערבבה, מתחילים מחדש.');}}
  g.solve=function(){g.win('המטבע הקל נמצא.');};
  reset();
});

/* 1. המצפה: פלניספרה (מפת כוכבים מסתובבת) על עמוד עץ נמוך, נטויה לעבר המתבונן; לחיצה מסובבת את הדיסקה */
(function(){
  var g=grp(5.6,0,-42.9,0);
  mesh(g,new T.CylinderGeometry(.07,.11,.9,10),M(0x5a3a1e,.85),0,.45,0);
  mesh(g,new T.CylinderGeometry(.16,.16,.04,12),M(0x5a3a1e,.85),0,.02,0);
  var tp=new T.Group();tp.position.set(0,.95,0);tp.rotation.x=-.5;g.add(tp);
  mesh(tp,new T.CylinderGeometry(.27,.27,.03,28),M(0x4a2e18,.85),0,0,0);
  mesh(tp,new T.CylinderGeometry(.24,.24,.012,28),new T.MeshStandardMaterial({color:0xffffff,roughness:.6,map:C.canvasTex(256,256,function(c,w,h){c.fillStyle='#0f1a3c';c.fillRect(0,0,w,h);for(var k=0;k<90;k++){c.fillStyle='rgba(255,246,200,'+(.4+Math.random()*.6)+')';c.beginPath();c.arc(Math.random()*w,Math.random()*h,.8+Math.random()*1.6,0,7);c.fill();}c.strokeStyle='#c9a24a';c.lineWidth=3;c.beginPath();c.arc(w/2,h/2,w/2-3,0,7);c.stroke();})}),0,.02,0);
  var top=new T.Group();top.position.set(0,.03,0);tp.add(top);
  top.add(new T.Mesh(new T.CylinderGeometry(.24,.24,.008,28),new T.MeshStandardMaterial({transparent:true,alphaTest:.5,roughness:.5,map:C.canvasTex(256,256,function(c,w,h){c.fillStyle='#c9a24a';c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.ellipse(w/2,h*.6,w*.34,h*.3,0,0,7);c.fill();})})));
  mesh(tp,new T.CylinderGeometry(.015,.015,.03,8),M(0x333333,.4,.6),0,.045,0);
  var ang=0,spd=0;
  C.items.a91_planisphere=function(){spd=5;C.sfx('chat');C.toast('🌌 הדיסקה מסתובבת ורואים בחלון את השמיים של הלילה. בצד חרוט: "הכוכבים לא נעלמים בחורף, רק מתכסים בעננים".');tone(520,.1,'triangle',.02);tone(660,.1,'triangle',.02,.12);};
  hit('a91_planisphere',5.6,.95,-42.9,.45);
  ANI.push(function(t){if(spd>.01){ang+=spd*.033;spd*=.965;top.rotation.y=ang;}});
  feat('planisphere','attic_obs');
})();

/* 2. אולם החנוכה הישן: סלסלת צמר עם כדור אדום; לחיצה מגלגלת את הכדור במעגל וחוט נפרש אחריו */
(function(){
  var g=grp(-.05,0,-44.95,0);
  var wk=new T.MeshStandardMaterial({color:0xa9824a,roughness:.95,side:T.DoubleSide});
  mesh(g,new T.CylinderGeometry(.24,.18,.22,16,1,true),wk,0,.11,0);mesh(g,new T.CylinderGeometry(.18,.18,.02,16),wk,0,.01,0);
  var yarn=new T.Group();yarn.position.set(0,.2,0);g.add(yarn);
  var ym=M(0xb02a2a,.95);mesh(yarn,new T.SphereGeometry(.1,14,10),ym,0,0,0);
  for(var i=0;i<3;i++){var r=mesh(yarn,new T.TorusGeometry(.1,.006,4,18),M(0x7a1a1a,.95),0,0,0);r.rotation.set(i*1.0,i*.6,0);r.scale.setScalar(1.01);}
  mesh(g,new T.SphereGeometry(.07,10,8),M(0x2e6a8a,.95),.12,.22,.05);
  mesh(g,new T.CylinderGeometry(.006,.006,.34,5),M(0xd8c8a0,.6),-.12,.3,0).rotation.z=.3;
  var pts=[],N=10,geo=new T.BufferGeometry(),arr=new Float32Array(N*3);geo.setAttribute('position',new T.BufferAttribute(arr,3));
  var line=new T.Line(geo,new T.LineBasicMaterial({color:0xb02a2a}));line.frustumCulled=false;line.visible=false;g.add(line);
  var k0=0;
  C.items.a91_yarn=function(){k0=now()+3800;C.sfx('chat');C.toast('🧶 כדור הצמר מתגלגל במעגל ופורש חוט אדום עד שהוא נעצר. בסלסלה נשאר פתק: "לסרוג כפפות לחנוכה, לא להתחיל לפני יום ראשון".');tone(400,.08,'sine',.02);tone(500,.08,'sine',.02,.4);tone(450,.08,'sine',.02,1);};
  hit('a91_yarn',-.05,.3,-44.95,.5);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/3800:0;
    if(!q){if(line.visible){line.visible=false;yarn.position.set(0,.2,0);}return;}
    var f=Math.min(1,e*1.6),a=e*PI*3.2,rad=.12+f*.2*(e<.7?1:(1-e)/.3*1);
    var x=Math.cos(a)*rad,z=Math.sin(a)*rad,y=e<.1?.2-(e/.1)*.1:.1;
    yarn.position.set(x,y<.1?.1:y,z);yarn.rotation.x=a*3;yarn.rotation.z=a*2;
    line.visible=true;var p=line.geometry.attributes.position;
    for(var j=0;j<N;j++){var ff=j/(N-1),aa=a*ff,rr=.12+ff*(rad-.12);p.setXYZ(j,j===0?0:Math.cos(aa)*rr,j===0?.2:.012,j===0?0:Math.sin(aa)*rr);}
    p.setXYZ(N-1,x,.1,z);p.needsUpdate=true;});
  feat('yarn','attic_main');
})();

/* 3. הגג: מד גשם על עמוד; לחיצה מטפטפת טיפות ומעלה את המים בצינור המדידה */
(function(){
  var g=grp(7.2,3,-49.8,0);
  mesh(g,new T.CylinderGeometry(.03,.03,.8,6),M(0x5a4a3a,.9),0,.4,0);
  mesh(g,new T.BoxGeometry(.3,.04,.3),M(0x5a4a3a,.9),0,.82,0);
  var gl=new T.MeshStandardMaterial({color:0xcfeaf5,roughness:.1,transparent:true,opacity:.35});
  mesh(g,new T.CylinderGeometry(.09,.09,.34,14),gl,0,1.01,0);
  var wm=new T.MeshStandardMaterial({color:0x4a90d0,roughness:.2,transparent:true,opacity:.85});
  var wt=mesh(g,new T.CylinderGeometry(.08,.08,.3,14),wm,0,1.01,0);wt.scale.y=.02;wt.position.y=.86;
  for(var i=0;i<6;i++)mesh(g,new T.BoxGeometry(.012,.004,.02),M(0x222222,.5),.095,.9+i*.055,0);
  var fn=mesh(g,new T.ConeGeometry(.15,.1,14,1,true),new T.MeshStandardMaterial({color:0x8a8a82,roughness:.5,metalness:.5,side:T.DoubleSide}),0,1.23,0);fn.rotation.x=PI;
  var dg=new T.SphereGeometry(.012,5,4),dm=new T.MeshBasicMaterial({color:0xaed8ff}),dr=[],j;for(j=0;j<7;j++)dr.push(mesh(g,dg,dm,0,2,0));
  var k0=0,lvl=.02;
  C.items.a91_raingauge=function(){k0=now()+3000;C.sfx('chat');C.toast('🌧️ מד הגשם מתמלא בטיפות דמיוניות עד הקו השלישי. תווית נחושת: "בגשם של חנוכה מודדים שמחה, לא מילימטרים".');for(var q=0;q<5;q++)tone(1400+Math.random()*800,.04,'sine',.015,q*.12);};
  hit('a91_raingauge',7.2,4.0,-49.8,.45);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/3000:0;
    if(q)lvl=Math.min(.6,.02+e*.5);else if(lvl>.021)lvl=Math.max(.02,lvl-.0015);
    wt.scale.y=lvl;wt.position.y=.84+lvl*.15;
    for(var d=0;d<7;d++){var o=dr[d];o.visible=q&&e<.9;if(q){var f=(t*1.6+d/7)%1;o.position.set(Math.sin(d*2.3)*.12,1.9-f*.65,Math.cos(d*2.3)*.12);}}});
  feat('raingauge','attic_roof');
})();
}catch(e){console.warn('r91_attic',e);}
});
