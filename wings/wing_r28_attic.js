/* wing_r28_attic: ריצה 26 - עליית הגג. 2 משחקי חדר (חייט חתול ועכבר, תיבת הביצים) + 5 עצמים. נראה ומונפש רק בעליית הגג. */
addWing('r28_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r28_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r28=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r28:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r28force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR28=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r28:attic:'+key);reg(key,id);
}

/* משחק 1. אולם החנוכה: החייט, החתול, העכבר והגבינה חוצים את הנחל בסירה קטנה */
game('attic_main','game_tailor-river',function(box,g){
  head(box,'🛶 החייט והנחל','החייט חייב להעביר את החתול, העכבר והגבינה לגדה השנייה, ובסירה יש מקום לאחד בלבד. אם החייט לא לידם, החתול אוכל את העכבר והעכבר אוכל את הגבינה. בחרו מי עולה לסירה ולחצו "חצו".');
  var NAMES=['🐈 חתול','🐁 עכבר','🧀 גבינה'],pos=[0,0,0],tp=0,sel=-1,busy=false;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var L=el('div','flex:1;min-height:150px;background:#2a3a1c;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center',null,row);
  var R0=el('div','width:48px;background:#1c4a7a;border-radius:10px;text-align:center;font-size:24px;padding-top:50px',"🌊",row);
  var Rr=el('div','flex:1;min-height:150px;background:#2a3a1c;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center',null,row);
  var go=el('button',BT+'display:block;margin:6px auto;width:160px;height:46px;font-size:16px;background:#8a5a20','חצו',box);
  function unsafe(side){var a=[0,1,2].filter(function(i){return pos[i]===side;});var has=function(i){return a.indexOf(i)>=0;};return (has(0)&&has(1))||(has(1)&&has(2));}
  function paint(){L.textContent='';Rr.textContent='';
    var items=[['⛵🧵 חייט',-1]].concat([0,1,2].map(function(i){return [NAMES[i],i];}));
    items.forEach(function(it){var i=it[1],side=i<0?tp:pos[i],tgt=side?Rr:L;
      var b=el('button',BT+'width:100%;height:38px;font-size:15px;background:'+(i<0?'#6a4a20':(sel===i?'#2a8a3a':'#1c2a3a')),it[0],tgt);
      if(i>=0)b.onclick=function(){if(g.won||busy)return;if(pos[i]!==tp){C.sfx('bad');return;}sel=sel===i?-1:i;C.sfx('pick');paint();};});
    go.textContent='חצו'+(sel>=0?' עם '+NAMES[sel]:' לבד');}
  function cross(w,sync){if(g.won||busy)return;if(w>=0&&pos[w]!==tp)return;if(w>=0)pos[w]=1-pos[w];tp=1-tp;sel=-1;C.sfx('pick');
    var bad=unsafe(1-tp);paint();
    if(bad){st.textContent='הטרפה קרתה כשהחייט לא היה שם. מתחילים מחדש.';busy=true;C.sfx('bad');var rs=function(){pos=[0,0,0];tp=0;sel=-1;busy=false;st.textContent='';paint();};if(sync)rs();else g.tm.push(setTimeout(rs,900));return;}
    if(pos[0]&&pos[1]&&pos[2])g.win('כולם בגדה השנייה, שלמים ושבעים. החייט מנגב מצח ותופר לעצמו כובע.');}
  go.onclick=function(){cross(sel);};
  g.solve=function(){var seen={},q=[[[0,0,0,0],[]]];seen['0,0,0,0']=1;var path=null;
    while(q.length&&!path){var n=q.shift(),s=n[0];if(s[1]&&s[2]&&s[3]){path=n[1];break;}
      [-1,0,1,2].forEach(function(w){var t=s.slice();if(w>=0){if(t[w+1]!==t[0])return;t[w+1]=1-t[0];}t[0]=1-t[0];
        var bad=false;for(var sd=0;sd<2;sd++){if(sd===t[0])continue;var a=[0,1,2].filter(function(i){return t[i+1]===sd;});if((a.indexOf(0)>=0&&a.indexOf(1)>=0)||(a.indexOf(1)>=0&&a.indexOf(2)>=0))bad=true;}
        var k=t.join();if(!bad&&!seen[k]){seen[k]=1;q.push([t,n[1].concat([w])]);}});}
    (path||[]).forEach(function(w){cross(w,true);});};
  paint();
});

/* משחק 2. לול היונים: תיבת הביצים - סיבוב ריבועי 2x2 עד שהמספרים מסודרים */
game('attic_loft','game_egg-rotate',function(box,g){
  head(box,'🥚 תיבת הביצים','תשע ביצים מבולבלות בתיבה. כל כפתור מסובב ארבע ביצים סמוכות (ריבוע 2 על 2) עם כיוון השעון. סדרו את הביצים לפי המספרים 1 עד 9, משמאל לימין ומלמעלה למטה.');
  var A=[1,2,3,4,5,6,7,8,9],hist=[];
  var CL=['#c0392b','#2e86c1','#27ae60','#d4ac0d','#8e44ad','#e67e22','#16a085','#7f8c8d','#d35498'];
  var st=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(3,58px);gap:4px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var bar=el('div','display:grid;grid-template-columns:repeat(2,100px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var BL=[[0,1,4,3],[1,2,5,4],[3,4,7,6],[4,5,8,7]],bts=[];
  function rot(k){var b=BL[k],t=A[b[3]];A[b[3]]=A[b[2]];A[b[2]]=A[b[1]];A[b[1]]=A[b[0]];A[b[0]]=t;}
  function solved(){return A.every(function(v,i){return v===i+1;});}
  function paint(){gr.textContent='';A.forEach(function(v){el('div','height:54px;border-radius:50% 50% 46% 46%;background:'+CL[v-1]+';color:#fff;font-size:22px;font-weight:bold;line-height:54px;text-align:center',String(v),gr);});}
  var NM=['↻ שמאל עליון','↻ ימין עליון','↻ שמאל תחתון','↻ ימין תחתון'];
  function press(k,sync){if(g.won)return;rot(k);hist.push(k);C.sfx('pick');paint();if(solved()){if(sync)g.win('כל הביצים בסדר מושלם והתיבה נסגרת בנקישה שקטה.');else g.tm.push(setTimeout(function(){g.win('כל הביצים בסדר מושלם והתיבה נסגרת בנקישה שקטה.');},300));}}
  NM.forEach(function(n,k){var b=el('button',BT+'height:44px;font-size:14px;background:#2a5a7a',n,bar);bts.push(b);b.onclick=function(){press(k);};});
  var last=-1,sc=[];for(var i=0;i<9;i++){var k;do{k=Math.floor(Math.random()*4);}while(k===last);last=k;rot(k);sc.push(k);}
  if(solved())rot(0),sc.push(0);
  hist=[];paint();st.textContent='הכפתורים מסובבים את הריבוע שלידם';
  g.solve=function(){var seq=sc.slice().reverse();var m=hist.slice().reverse();m.forEach(function(k){for(var j=0;j<3;j++)if(!g.won)press(k,true);});seq.forEach(function(k){for(var j=0;j<3;j++)if(!g.won)press(k,true);});};
});

/* 1. הגניזה: מכבש דפוס ידני; לחיצה מורידה את הלוח וגורמת לדף להיטבע */
(function(){
  var g=grp(10.7,0,-39.9,-PI/2),wd=M(0x5a3a1c,.8),ir=M(0x2a2a2e,.5,.6),pp=M(0xf2ead2,.9);
  mesh(g,new T.BoxGeometry(.7,.7,.5),wd,0,.35,0);
  mesh(g,new T.BoxGeometry(.5,.04,.34),pp,0,.72,0);
  mesh(g,new T.BoxGeometry(.06,.9,.06),ir,-.28,1.15,0);mesh(g,new T.BoxGeometry(.06,.9,.06),ir,.28,1.15,0);
  mesh(g,new T.BoxGeometry(.66,.1,.1),wd,0,1.62,0);
  var pl=new T.Group();pl.position.set(0,1.3,0);g.add(pl);
  mesh(pl,new T.CylinderGeometry(.03,.03,.5,6),ir,0,.2,0);
  mesh(pl,new T.BoxGeometry(.46,.05,.3),ir,0,-.04,0);
  var bar=mesh(pl,new T.CylinderGeometry(.02,.02,.7,5),ir,0,.42,0,[0,0,PI/2]);
  var ink=mesh(g,new T.BoxGeometry(.3,.005,.2),B(0x111111),0,.745,0);ink.visible=false;
  var k0=0;
  C.items.a28_press=function(){k0=now()+2000;C.sfx('chat');C.toast('📰 הלוח יורד בחריקה ומשאיר על הדף כתובת שחורה. הכותרת: "סופגניות, מחירן עלה". אין מה לעשות.');tone(160,.25,'sawtooth',.05);tone(90,.2,'square',.06,.35);};
  hit('a28_press',10.7,1.0,-39.9,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2000),u=1-q,d=q>0?(u<.4?u/.4:(u<.6?1:1-(u-.6)/.4)):0;pl.position.y=1.3-d*.5;bar.rotation.y=d*5;ink.visible=q>0&&u>.45;});
  feat('press','attic_genizah');
})();

/* 2. המצפה: מקרן פנס קסם עם קרן צבעונית; לחיצה מחליפה צבע */
(function(){
  var g=grp(-2.1,0,-40.9,-PI/2),wd=M(0x4a2c14,.8),br=M(0xb8703a,.3,.6);
  mesh(g,new T.CylinderGeometry(.03,.05,.9,6),wd,0,.45,0);
  mesh(g,new T.CylinderGeometry(.2,.24,.04,8),wd,0,.02,0);
  mesh(g,new T.BoxGeometry(.3,.26,.34),M(0x222226,.5,.4),0,1.03,0);
  mesh(g,new T.CylinderGeometry(.1,.07,.2,10),br,0,1.03,-.25,[PI/2,0,0]);
  var lens=mesh(g,new T.CircleGeometry(.09,10),B(0xfff0b0),0,1.03,-.351);lens.rotation.y=PI;
  var bm=new T.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide});
  var beam=mesh(g,new T.CylinderGeometry(.5,.08,1.4,12,1,true),bm,0,1.03,-1.05,[PI/2,0,0]);
  var cols=[0xfff0b0,0xff8080,0x80ff9a,0x80b8ff,0xffa0ff],ci=0,k0=0;
  C.items.a28_lantern=function(){ci=(ci+1)%cols.length;bm.color.setHex(cols[ci]);lens.material.color.setHex(cols[ci]);k0=now()+1200;C.sfx('chat');C.toast(['💡 הקרן צהובה, כמו בכל מופע ישן.','💡 הקרן אדומה. מישהו ברקע צעק "אזעקה!" ובדיוק שתק.','💡 הקרן ירוקה והאבק על הקרן נראה כמו יער קטן.','💡 הקרן כחולה, והמצפה נראה כמו מתחת למים.','💡 הקרן סגולה. כל החפצים נראים פתאום חשודים.'][ci]);tone(600+ci*120,.1,'triangle',.04);tone(900+ci*120,.12,'triangle',.04,.12);};
  hit('a28_lantern',-2.1,1.0,-40.9,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1200);bm.opacity=.12+.04*Math.sin(t*5)+q*.18;});
  feat('lantern','attic_main');
})();

/* 3. האולם: כלב ישן על שטיח; לחיצה מעירה אותו והזנב מכשכש */
(function(){
  var g=grp(.55,.03,-37.7,-.6),br=M(0xa8743a,.95),dk=M(0x6a4420,.95),rg=M(0x7a2a3a,.95);
  var bd=mesh(g,new T.SphereGeometry(.2,10,8),br,0,.2,0);bd.scale.set(1.5,.85,1);
  var hd=new T.Group();hd.position.set(.28,.2,0);g.add(hd);
  mesh(hd,new T.SphereGeometry(.1,8,6),br,0,0,0);mesh(hd,new T.SphereGeometry(.05,6,5),dk,.09,-.02,0);
  mesh(hd,new T.SphereGeometry(.03,5,4),B(0x111111),.14,-.01,0);
  var e1=mesh(hd,new T.SphereGeometry(.05,6,5),dk,-.02,.02,.09);e1.scale.set(.7,1.3,.5);var e2=mesh(hd,new T.SphereGeometry(.05,6,5),dk,-.02,.02,-.09);e2.scale.set(.7,1.3,.5);
  var tl=new T.Group();tl.position.set(-.3,.2,0);g.add(tl);mesh(tl,new T.CylinderGeometry(.015,.03,.22,5),dk,-.08,.04,0,[0,0,1.2]);
  var zz=[0,1,2].map(function(i){var c=C.canvasTex(32,32,function(x,w,h){x.fillStyle='#bfe3ff';x.font='bold 26px sans-serif';x.fillText('z',8,26);});return mesh(g,new T.PlaneGeometry(.12,.12),new T.MeshBasicMaterial({map:c,transparent:true,depthWrite:false,side:T.DoubleSide}),.3,.5,0);});
  var k0=0;
  C.items.a28_dog=function(){k0=now()+2600;C.sfx('chat');C.toast('🐕 הכלב פותח עין אחת, מכשכש בזנב פעמיים, ומיד חוזר לישון. הוא כבר ראה הכול.');tone(300,.1,'square',.04);tone(260,.14,'square',.04,.2);};
  hit('a28_dog',.55,.33,-37.7,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),aw=q>0.1;bd.scale.y=.85+Math.sin(t*1.8)*.04;hd.rotation.z=aw?.5:0;tl.rotation.y=aw?Math.sin(t*22)*.7:0;
    zz.forEach(function(z,i){var u=(t*.3+i/3)%1;z.visible=!aw;z.position.set(.32+u*.1,.35+u*.45,0);z.scale.setScalar(.6+u*.8);z.rotation.y=-1.1;});});
  feat('dog','attic_hall');
})();

/* 4. הגג: חיק רוח - חץ ודג נחושת מסתובבים על מוט */
(function(){
  var g=grp(7.4,3,-50.5,0),cu=M(0xb8703a,.3,.6),gd=M(0xc8a040,.3,.6);
  mesh(g,new T.CylinderGeometry(.03,.05,1.5,6),M(0x3a3a3e,.5),0,.75,0);
  mesh(g,new T.CylinderGeometry(.25,.28,.05,8),M(0x4a4a4e,.6),0,.02,0);
  mesh(g,new T.BoxGeometry(.5,.02,.02),M(0x3a3a3e,.5),0,1.2,0);mesh(g,new T.BoxGeometry(.02,.02,.5),M(0x3a3a3e,.5),0,1.2,0);
  var vn=new T.Group();vn.position.set(0,1.5,0);g.add(vn);
  mesh(vn,new T.BoxGeometry(.7,.02,.02),gd,0,0,0);
  mesh(vn,new T.ConeGeometry(.06,.14,4),gd,.38,0,0,[0,0,-PI/2]);
  var tail=mesh(vn,new T.BoxGeometry(.16,.2,.01),cu,-.36,0,0);
  var fish=mesh(vn,new T.SphereGeometry(.1,8,6),cu,0,.12,0);fish.scale.set(1.6,.7,.2);
  var ang=0,k0=0,lt=0;
  C.items.a28_vane=function(){k0=now()+3000;C.sfx('chat');C.toast('🧭 חיק הרוח מסתובב בטירוף ועוצר על "דרום, ריח של סופגניות". הוא אף פעם לא טועה.');tone(700,.06,'triangle',.03);tone(900,.06,'triangle',.03,.1);tone(1100,.1,'triangle',.03,.2);};
  hit('a28_vane',7.4,4.5,-50.5,.55);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var q=Math.max(0,(k0-now())/3000);ang+=dt*(q*q*14+Math.sin(t*.5)*.3+.15);vn.rotation.y=ang;});
  feat('vane','attic_roof');
})();

/* 5. המחבוא: עריסת ניוטון על שולחן; לחיצה מניעה את הכדורים */
(function(){
  var g=grp(-10.3,0,-50.3,0),wd=M(0x4a2c14,.8),ch=M(0xd0d4da,.15,.9);
  mesh(g,new T.BoxGeometry(.9,.6,.5),wd,0,.3,0);
  mesh(g,new T.BoxGeometry(.7,.03,.3),M(0x2a1a0c,.7),0,.62,0);
  mesh(g,new T.CylinderGeometry(.015,.015,.4,5),ch,-.33,.82,0);mesh(g,new T.CylinderGeometry(.015,.015,.4,5),ch,.33,.82,0);
  mesh(g,new T.BoxGeometry(.7,.02,.02),ch,0,1.02,0);
  var P=[];
  for(var i=0;i<5;i++){var p=new T.Group();p.position.set(-.2+i*.1,1.02,0);g.add(p);mesh(p,new T.CylinderGeometry(.004,.004,.34,3),B(0x999999),0,-.17,0);mesh(p,new T.SphereGeometry(.05,10,8),ch,0,-.38,0);P.push(p);}
  var k0=0;
  C.items.a28_cradle=function(){k0=now()+5000;C.sfx('chat');C.toast('⚪ עריסת ניוטון: כדור אחד מכה וכדור אחד קופץ. פיזיקה בלי לוח, רק עם קצת טיק-טק.');for(var i=0;i<8;i++)tone(2200,.03,'square',.03,i*.35);};
  hit('a28_cradle',-10.3,.9,-50.3,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/5000),A=q*.7,s=Math.sin(t*9);P[0].rotation.z=q>0&&s>0?-s*A:0;P[4].rotation.z=q>0&&s<0?-s*A:0;});
  feat('cradle','attic_secret');
})();
}catch(e){console.warn('r28_attic',e);}
});
