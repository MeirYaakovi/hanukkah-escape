/* wing_r64_attic: ריצה 64 - עליית הגג. 2 משחקים (attic_store חוטי החייט, attic_loft מי כיבה את הנר) + 4 עצמים: סל נחש (attic_genizah), צלחת מעופפת (attic_roof), מחשב ישן (attic_obs), נר ענק נמס (attic_secret). */
addWing('r64_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r64_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r64=1;G.name='r64root';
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
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r64force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR64=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r64games=C.r64games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r64:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r64:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}


function svgEl(t,a,p){var e=document.createElementNS('http://www.w3.org/2000/svg',t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}

/* 1. המחסן: "חוטי החייט" - חותכים חוט אחד לפי כללים; טעות מחזירה להתחלה */
variant('attic_store','threads',function(box,g){
  head(box,'✂️ חוטי החייט','חתכו בכל סיבוב חוט אחד, לפי הכללים לפי הסדר (הראשון שמתאים קובע). צריך 3 סיבובים ברצף. טעות מחזירה לסיבוב הראשון.');
  var rules=el('div','background:#241a10;border-radius:10px;padding:8px 12px;font-size:14px;line-height:1.6;color:#ffe9b0;margin:6px 0',null,box);
  ['1. אם אין חוט אדום, חתכו את השני.','2. אחרת, אם החוט האחרון לבן, חתכו את האחרון.','3. אחרת, אם יש יותר מחוט כחול אחד, חתכו את הכחול האחרון.','4. אחרת, חתכו את הראשון.'].forEach(function(t){el('div','',t,rules);});
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px;margin-top:6px',null,box);
  var row=el('div','display:flex;flex-direction:column;gap:6px;align-items:center;margin:8px 0',null,box);
  var NM={r:'אדום',b:'כחול',y:'צהוב',w:'לבן',k:'שחור'},CL={r:'#c0283a',b:'#2a5ac0',y:'#d8b020',w:'#e8e8e8',k:'#222'},TX={r:'#fff',b:'#fff',y:'#222',w:'#222',k:'#fff'};
  var cols=[],rd=0;
  function pick(){var n=4+Math.floor(Math.random()*3),a=[],ks='rbywk';for(var i=0;i<n;i++)a.push(ks[Math.floor(Math.random()*5)]);return a;}
  function ans(a){var i,c=0,l=-1;if(a.indexOf('r')<0)return 1;if(a[a.length-1]==='w')return a.length-1;for(i=0;i<a.length;i++)if(a[i]==='b'){c++;l=i;}if(c>1)return l;return 0;}
  function show(){cols=pick();row.textContent='';cols.forEach(function(c,i){var b=el('button',BT+'width:200px;height:34px;font-size:15px;font-weight:bold;background:'+CL[c]+';color:'+TX[c],(i+1)+'. חוט '+NM[c],row);b.onclick=function(){cut(i);};});stat.textContent='סיבוב '+(rd+1)+'/3';}
  function cut(i){if(g.won)return;if(i===ans(cols)){rd++;C.sfx('ok');tone(700+rd*150,.12,'triangle',.05);if(rd>=3){g.win('כל החוטים נחתכו בדיוק! המחסן נפתח.');return;}show();}else{tone(140,.25,'sawtooth',.05);rd=0;stat.textContent='החוט נפרם! מתחילים מחדש.';g.tm.push(setTimeout(function(){if(!g.dead)show();},700));}}
  show();
  g.solve=function(){while(!g.won){cut(ans(cols));}};
});

/* 2. לול היונים: "מי כיבה את הנר" - חקירת חמישה עדים, בדיוק K מהם דוברי אמת */
variant('attic_loft','witness',function(box,g){
  head(box,'🕯️ מי כיבה את הנר','מישהו מהציפורים כיבה את הנר. כל עד אמר משפט אחד. מספר העדים שדיברו אמת כתוב למעלה. הצביעו על האשם. צריך 3 תיקים ברצף, טעות מחזירה לתיק הראשון.');
  var stat=el('div','text-align:center;font-size:15px;color:#bfe3ff;min-height:22px;margin-top:4px',null,box);
  var list=el('div','background:#241a10;border-radius:10px;padding:8px 12px;font-size:15px;line-height:1.7;color:#ffe9b0;margin:6px 0',null,box);
  var btns=el('div','display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0',null,box);
  var NM=['היונה','הינשוף','העורב','הדרור','הנץ'],EM=['🕊️','🦉','🐦‍⬛','🐦','🦅'];
  var st=[],K=3,rd=0,cands=[];
  function tr(s,c){return s[0]===0?c===s[1]:s[0]===1?c!==s[1]:(c===s[1]||c===s[2]);}
  function txt(s){return s[0]===0?'זה היה '+NM[s[1]]+'.':s[0]===1?'זה לא היה '+NM[s[1]]+'.':'זה היה '+NM[s[1]]+' או '+NM[s[2]]+'.';}
  function rnd(n){return Math.floor(Math.random()*n);}
  function gen(){var t=0;while(t++<4000){K=2+rnd(2);st=[];for(var i=0;i<5;i++){var ty=rnd(3),a=rnd(5),b=(a+1+rnd(4))%5;st.push([ty,a,b]);}
      cands=[];for(var c=0;c<5;c++){var n=0;st.forEach(function(s){if(tr(s,c))n++;});if(n===K)cands.push(c);}
      if(cands.length===1)return;}
    K=1;st=[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]];cands=[0];}
  function show(){gen();list.textContent='';stat.textContent='תיק '+(rd+1)+'/3 · בדיוק '+K+' עדים דיברו אמת';
    st.forEach(function(s,i){el('div','',EM[i]+' '+NM[i]+' אומר: "'+txt(s)+'"',list);});
    btns.textContent='';NM.forEach(function(n,i){var b=el('button',BT+'padding:8px 12px;font-size:16px;background:#3a2a6a',EM[i]+' '+n,btns);b.onclick=function(){acc(i);};});}
  function acc(i){if(g.won)return;if(i===cands[0]){rd++;C.sfx('ok');tone(600+rd*120,.12,'triangle',.05);if(rd>=3){g.win('האשם נתפס! הלול שקט שוב.');return;}show();}else{tone(150,.25,'sawtooth',.05);rd=0;stat.textContent='לא נכון, התיק נסגר. מתחילים מחדש.';g.tm.push(setTimeout(function(){if(!g.dead)show();},800));}}
  show();
  g.solve=function(){while(!g.won){acc(cands[0]);}};
});

/* 3. הגניזה: סל נחש שמתרומם לצלילי חליל */
(function(){
  var g=grp(6.4,0,-38.6,.3);g.scale.setScalar(1.3);var wv=M(0x9a6a30,.9),dk=M(0x5a3a18,.9),sn=M(0x3a9a4a,.6),sn2=M(0xd8c030,.6),i;
  mesh(g,new T.CylinderGeometry(.24,.2,.3,12),wv,0,.15,0);
  mesh(g,new T.TorusGeometry(.24,.02,5,14),dk,0,.3,0,[Math.PI/2,0,0]);
  mesh(g,new T.CylinderGeometry(.015,.015,.45,5),M(0xb08040,.6),.38,.1,.12,[0,0,1.3]);
  var segs=[],sg=new T.SphereGeometry(.05,7,6),N=9;
  for(i=0;i<N;i++){var s=mesh(g,sg,i%2?sn:sn2,0,.3,0);segs.push(s);}
  var head2=mesh(g,new T.SphereGeometry(.07,8,6),sn,0,.3,0);head2.scale.set(1,.8,1.3);
  var tg=mesh(head2,new T.BoxGeometry(.01,.01,.08),M(0xd02030,.5),0,0,.1);
  var k0=0;
  C.items.a64_snake=function(){k0=now()+4200;C.sfx('chat');C.toast('🐍 סל נחש. הנחש מתרומם לצלילי החליל, ומתחרט כשהמוזיקה נגמרת.');[523,587,659,587,523].forEach(function(f,j){tone(f,.28,'sine',.04,j*.3);});};
  hit('a64_snake',6.4,.6,-38.6,.55);
  ANI.push(function(t){var r=k0-now(),h=r>3600?.25+.75*(4200-r)/600:r>600?1:r>0?.25+.75*r/600:.25,sw=r>0?1:.15;
    for(var j=0;j<N;j++){var u=j/(N-1),hh=.05+h*.55*u;segs[j].position.set(Math.sin(t*3+j*.7)*.07*u*(.3+h)*sw,.3+hh,Math.cos(t*2.3+j*.6)*.05*u*sw);}
    var e=segs[N-1];head2.position.set(e.position.x,e.position.y+.03,e.position.z);head2.rotation.y=Math.sin(t*3)*.4;tg.visible=Math.sin(t*9)>-.2;});
  feat('snake','attic_genizah');
})();

/* 4. הגג: צלחת מעופפת מרחפת עם אלומה */
(function(){
  var g=grp(7.55,3,-48.6,0),mt=M(0x9aa4b4,.3),gl=new T.MeshBasicMaterial({color:0x66ffcc,transparent:true,opacity:.45,depthWrite:false}),i;
  var u=new T.Group();u.position.y=2.1;g.add(u);
  var d=mesh(u,new T.SphereGeometry(.5,14,8),mt,0,0,0);d.scale.set(1,.22,1);
  mesh(u,new T.SphereGeometry(.22,10,6,0,6.283,0,1.57),gl,0,.05,0);
  var ring=new T.Group();u.add(ring);var lg=new T.SphereGeometry(.035,5,4),lc=[0xff4060,0xffe040,0x40ff80,0x40c0ff];
  for(i=0;i<8;i++){var a=i*.785;mesh(ring,lg,B(lc[i%4]),Math.cos(a)*.46,-.02,Math.sin(a)*.46);}
  var bm=mesh(u,new T.CylinderGeometry(.08,.4,1.1,10,1,true),new T.MeshBasicMaterial({color:0xaaffcc,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide}),0,-.65,0);
  var k0=0;
  C.items.a64_ufo=function(){k0=now()+2600;C.sfx('chat');C.toast('🛸 צלחת מעופפת קטנה. היא באה בשלום, ורק רצתה לשאול איפה הסופגניות.');for(var j=0;j<8;j++)tone(300+j*120,.08,'sine',.03,j*.05);};
  hit('a64_ufo',7.55,3+2.1,-48.6,.55);
  ANI.push(function(t){var r=k0-now(),on=r>0,q=on?1:0;ring.rotation.y=t*(on?9:1.5);
    u.position.set(Math.sin(t*(on?6:.6))*(on?.5:.15),2.1+Math.sin(t*1.2)*.08+(on?Math.sin(t*12)*.1:0),Math.cos(t*(on?3:.4))*(on?.3:.1));u.rotation.z=Math.sin(t*(on?6:.6))*(.1+q*.3);
    bm.material.opacity=on?.3+Math.sin(t*30)*.1:.14;});
  feat('ufo','attic_roof');
})();

/* 5. המצפה: מחשב ישן עם מסך ירוק */
(function(){
  var g=grp(8.9,0,-43.85,0),bg=M(0xd8d0b8,.6),dk=M(0x3a3a3a,.6),i;
  mesh(g,new T.BoxGeometry(.9,.5,.5),M(0x6a4a2a,.85),0,.25,0.0);
  var mon=mesh(g,new T.BoxGeometry(.5,.4,.4),bg,0,.7,0);
  mesh(g,new T.BoxGeometry(.4,.3,.02),M(0x0a1a0a,.2),0,.7,.2);
  var gm=new T.MeshBasicMaterial({color:0x40ff60}),lines=[],lg=new T.BoxGeometry(.3,.025,.005);
  for(i=0;i<4;i++){var l=mesh(g,lg,gm,-.0,.8-i*.06,.212);l.scale.x=.3+i%2*.3;l.position.x=-.15+l.scale.x*.15;lines.push(l);}
  var cur=mesh(g,new T.BoxGeometry(.025,.04,.005),gm,-.14,.56,.212);
  mesh(g,new T.BoxGeometry(.44,.04,.16),dk,0,.52,.28);
  var k0=0;
  C.items.a64_computer=function(){k0=now()+2600;C.sfx('chat');C.toast('💻 מחשב מ-1982. על המסך: "שלום עולם, חג שמח". הזיכרון שלו: 16 קילובייט, או שלוש סופגניות.');for(var j=0;j<6;j++)tone(900+j*70,.04,'square',.025,j*.12);};
  hit('a64_computer',8.9,.7,-43.85,.42);
  ANI.push(function(t){var r=k0-now(),on=r>0;cur.visible=Math.sin(t*5)>0;
    for(var j=0;j<4;j++){var l=lines[j],w=on?Math.min(1,Math.max(0,((2600-r)/400-j*.5)))*.7+.05:(.3+j%2*.3);l.scale.x=w;l.position.x=-.15+w*.15;}});
  feat('computer','attic_obs');
})();

/* 6. המחבוא: נר ענק נמס עם טיפות שעווה */
(function(){
  var g=grp(-4.35,0,-47.6,0),wx=M(0xf2e8c8,.7),i;
  mesh(g,new T.CylinderGeometry(.3,.3,.04,14),M(0x8a6a30,.5),0,.02,0);
  mesh(g,new T.CylinderGeometry(.15,.17,.8,12),wx,0,.44,0);
  var pud=mesh(g,new T.CylinderGeometry(.24,.24,.02,12),wx,0,.05,0);
  var dg=new T.CylinderGeometry(.018,.025,.3,5),drips=[];
  for(i=0;i<3;i++){var a=i*2.1+.4,d=mesh(g,dg,wx,Math.cos(a)*.165,.7,Math.sin(a)*.165);drips.push(d);}
  var fl=mesh(g,new T.ConeGeometry(.06,.22,7),B(0xffb020),0,.95,0),fi=mesh(g,new T.ConeGeometry(.03,.12,6),B(0xfff0a0),0,.92,0);
  var k0=0;
  C.items.a64_bigcandle=function(){k0=now()+2200;C.sfx('chat');C.toast('🕯️ נר ענק. הוא נמס כבר 40 שנה, ועדיין נשאר בו מספיק לליל שמיני.');tone(330,.5,'sine',.035);tone(440,.4,'triangle',.03,.15);};
  hit('a64_bigcandle',-4.35,.6,-47.6,.45);
  ANI.push(function(t){var on=k0>now(),s=1+Math.sin(t*10)*.12+(on?.5:0);fl.scale.set(1-.1*Math.sin(t*13),s,1);fl.position.y=.84+.11*s;fi.scale.set(1,s,1);fi.position.y=.86+.06*s;fi.position.x=fl.position.x=Math.sin(t*7)*.01;
    for(var j=0;j<3;j++){var u=((t*.12+j*.33)%1),d=drips[j];d.position.y=.75-u*.6;d.scale.y=.4+Math.sin(u*3.14)*.8;d.visible=u<.95;}
    pud.scale.set(1+Math.sin(t*.5)*.02,1,1+Math.sin(t*.5)*.02);});
  feat('bigcandle','attic_secret');
})();

}catch(e){console.warn('r64_attic',e);}
});
