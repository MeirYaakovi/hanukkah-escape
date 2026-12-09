/* wing_r26_garden: 2 משחקי חדר (g_orchard דבורי הפרדס, g_court צינורות ההשקיה; CASTLE.r26force=true כופה) + 4 עצמים (פנס, תרנגולת, מריצה, שפירית). */
addWing('r26_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r26:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F17(key,room){C.feat=C.feat||{};C.feat['garden_r26_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR26&&!C.r26force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR26=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F17('game_'+key,id);
}

/* 1. g_orchard: "כוורות הפרדס" - הציבו 5 כוורות בלוח 5x5 כך שאין שתיים באותה שורה, עמודה או אלכסון */
variant('g_orchard','hives',function(box,g){
  var info=head(box,'🐝 כוורות הפרדס','הציבו חמש כוורות בלוח 5x5. אסור ששתי כוורות יהיו באותה שורה, באותה עמודה או על אותו אלכסון, אחרת הדבורים יריבו.');
  var n=5,on=[],bt=[],i;for(i=0;i<25;i++)on.push(false);
  var wrap=el('div','display:grid;grid-template-columns:repeat(5,1fr);gap:5px;direction:ltr;max-width:290px;margin:8px auto;background:#2a3a1a;padding:8px;border-radius:14px',null,box);
  function bad(a,b){var r1=Math.floor(a/n),c1=a%n,r2=Math.floor(b/n),c2=b%n;return r1===r2||c1===c2||Math.abs(r1-r2)===Math.abs(c1-c2);}
  function state(){var l=[],x,y;on.forEach(function(v,k){if(v)l.push(k);});var cf={};for(x=0;x<l.length;x++)for(y=x+1;y<l.length;y++)if(bad(l[x],l[y])){cf[l[x]]=1;cf[l[y]]=1;}return {cnt:l.length,cf:cf};}
  function paint(){var s=state();bt.forEach(function(b,k){b.textContent=on[k]?'🐝':'';b.style.background=on[k]?(s.cf[k]?'#a03030':'#7a6a1a'):((Math.floor(k/n)+k%n)%2?'#4a5a2a':'#3a4a1a');});info.textContent='כוורות: '+s.cnt+'/5'+(Object.keys(s.cf).length?' · יש ריב!':'');return s;}
  function tap(k){if(g.won)return;C.sfx('pick');on[k]=!on[k];var s=paint();if(s.cnt===5&&!Object.keys(s.cf).length)g.tm.push(setTimeout(function(){g.win('חמש הכוורות עומדות בשלום, והדבורים מזמזמות בהרמוניה.');},300));}
  for(i=0;i<25;i++)(function(k){var b=el('button',BT+'height:50px;font-size:24px',null,wrap);bt.push(b);b.onclick=function(){tap(k);};})(i);
  paint();
  g.solve=function(){on=on.map(function(){return false;});[0,2,4,1,3].forEach(function(c,r){on[r*n+c]=true;});paint();g.win('חמש הכוורות עומדות בשלום, והדבורים מזמזמות בהרמוניה.');};
});

/* 2. g_court: "צינורות ההשקיה" - סובבו את האריחים כך שהמים יזרמו משמאל למעלה אל הפינה הימנית למטה */
variant('g_court','pipes',function(box,g){
  var info=head(box,'💧 צינורות ההשקיה','המים נכנסים משמאל לאריח העליון בצד שמאל ואמורים לצאת מימין לאריח התחתון. לחצו על אריח כדי לסובב אותו.');
  var N=0,E=1,S=2,W=3,dr=[-1,0,1,0],dc=[0,1,0,-1];
  var TP=[[[0,0,W,E],[0,1,W,E],[0,2,W,S],[1,2,N,S],[2,2,N,E]],[[0,0,W,S],[1,0,N,S],[2,0,N,E],[2,1,W,E],[2,2,W,E]],[[0,0,W,E],[0,1,W,S],[1,1,N,S],[2,1,N,E],[2,2,W,E]]];
  var tp=TP[Math.floor(Math.random()*TP.length)],typ=[],rot=[],i,bt=[],mv=0;
  var ch=[['┃','┏','┓','┛','┗'],['━','┗','┏','┓','┛']];
  function conns(k){return typ[k]==='S'?(rot[k]%2===0?[E,W]:[N,S]):[rot[k]%4,(rot[k]+1)%4];}
  for(i=0;i<9;i++){typ[i]=Math.random()<.5?'S':'C';rot[i]=Math.floor(Math.random()*4);}
  tp.forEach(function(c){typ[c[0]*3+c[1]]=((c[2]+2)%4===c[3])?'S':'C';});
  function flows(){var r=0,c=0,en=W,st;for(st=0;st<12;st++){var k=r*3+c,cs=conns(k),ix=cs.indexOf(en);if(ix<0)return false;var out=cs[1-ix];if(r===2&&c===2&&out===E)return true;r+=dr[out];c+=dc[out];if(r<0||c<0||r>2||c>2)return false;en=(out+2)%4;}return false;}
  var rowW=el('div','display:flex;align-items:center;justify-content:center;gap:6px;direction:ltr',null,box);
  el('div','font-size:26px','💧',rowW);
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:5px;background:#1a3a4a;padding:8px;border-radius:14px',null,rowW);
  el('div','font-size:26px','🌱',rowW);
  function glyph(k){var c=conns(k).slice().sort().join('');return {'13':'━','02':'┃','01':'┗','12':'┏','23':'┓','03':'┛'}[c]||'?';}
  function paint(){bt.forEach(function(b,k){b.textContent=glyph(k);});}
  function same(){return flows();}
  for(i=0;i<9;i++)(function(k){var b=el('button',BT+'width:68px;height:68px;font-size:44px;line-height:1;font-family:monospace;background:#2a5a7a',null,wrap);bt.push(b);b.onclick=function(){if(g.won)return;C.sfx('pick');rot[k]=(rot[k]+1)%4;mv++;paint();info.textContent='סיבובים: '+mv;if(same())g.tm.push(setTimeout(function(){g.win('המים זורמים בצינורות אל המזרקה, והחצר כולה נושמת לרווחה.');},300));};})(i);
  for(i=0;i<4&&flows();i++)rot[tp[0][0]*3+tp[0][1]]=(rot[tp[0][0]*3+tp[0][1]]+1)%4;
  paint();
  g.solve=function(){tp.forEach(function(c){var k=c[0]*3+c[1],q;for(q=0;q<4;q++){rot[k]=q;var cs=conns(k);if(cs.indexOf(c[2])>=0&&cs.indexOf(c[3])>=0)break;}});paint();if(flows())g.win('המים זורמים בצינורות אל המזרקה, והחצר כולה נושמת לרווחה.');};
});

/* 3. g_court: פנס רחוב עתיק עם להבה מרצדת */
(function(){
  var X=13.9,Z=3.4,g=G(X,0,Z,0),mt=M(0x2a2a2e,.5),fl=new T.MeshBasicMaterial({color:0xffc850,transparent:true,opacity:.9});
  Cy(g,.05,1.9,mt,0,.95,0);Cy(g,.1,.1,mt,0,.05,0);Bx(g,.28,.04,.28,mt,0,1.95,0);Cn(g,.2,.15,mt,0,2.1,0);
  [[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]].forEach(function(p){Bx(g,.02,.3,.02,mt,p[0],1.77,p[1]);});
  var fm=El(g,.07,.1,.07,fl,0,1.77,0);
  C.items.g26_lamp=function(){C.sfx('pick');C.toast('🏮 פנס רחוב ישן עם להבה קטנה. הוא דולק מאז ימי המקבים, או לפחות כך מספרים בחצר.');tone(660,.15,'sine',.03);};
  hit('g26_lamp',X,1.6,Z,.6);
  anim(function(t){var s=1+Math.sin(t*9)*.08+Math.sin(t*14)*.05;fm.scale.set(.07*s,.1*(1+Math.sin(t*11)*.12),.07*s);});
  F17('court-lamp','g_court');
})();

/* 4. g_veg: תרנגולת מנקרת באדמה */
(function(){
  var X=31.6,Z=-1.0,g=G(X,0,Z,.7),bd=M(0xb86a2a,.9),rd=M(0xd02020,.8),yl=M(0xe8a820,.7),bk=M(0x111111,.6);
  El(g,.17,.13,.12,bd,0,.3,0);El(g,.05,.08,.04,bd,-.16,.4,0).rotation.z=.6;
  Cy(g,.012,.2,yl,.04,.1,.04);Cy(g,.012,.2,yl,.04,.1,-.04);
  var hd=new T.Group();hd.position.set(.14,.4,0);g.add(hd);
  El(hd,.06,.06,.05,bd,.02,0,0);El(hd,.02,.03,.015,rd,.02,.07,0);Cn(hd,.014,.05,yl,.1,-.01,0).rotation.z=-PI/2;El(hd,.01,.01,.01,bk,.06,.02,.04);El(hd,.01,.01,.01,bk,.06,.02,-.04);
  C.items.g26_hen=function(){gt0=gt+1.6;C.sfx('chat');C.toast('🐔 קוק-קוק! התרנגולת מרימה ראש, בוחנת אותך בעין אחת וחוזרת לנקר באדמה.');tone(520,.08,'square',.02);tone(480,.08,'square',.02,.1);tone(520,.08,'square',.02,.2);};
  var gt0=0;
  hit('g26_hen',X,.35,Z,.5);
  anim(function(t){var up=gt0>t;hd.rotation.z=up?.2:-.8*Math.max(0,Math.sin(t*3.2)*Math.sin(t*3.2));hd.position.y=.4-(up?0:.05*Math.max(0,Math.sin(t*3.2)));});
  F17('veg-hen','g_veg');
})();

/* 5. g_green: מריצה עם עציצים */
(function(){
  var X=23.2,Z=18.0,g=G(X,0,Z,1.3),mt=M(0x5a7a8a,.6),wd=M(0x8a5a2a,.9),rb=M(0x222222,.9),pt=M(0xb8582a,.8),gr=M(0x3a8a3a,.9),fl=M(0xe84a7a,.8);
  Bx(g,.7,.04,.4,mt,0,.4,0);Bx(g,.7,.2,.03,mt,0,.5,.2);Bx(g,.7,.2,.03,mt,0,.5,-.2);Bx(g,.03,.2,.4,mt,-.35,.5,0);Bx(g,.03,.2,.4,mt,.35,.5,0);
  Cy(g,.14,.05,rb,.4,.14,0).rotation.x=PI/2;Bx(g,.5,.03,.03,wd,-.6,.45,.17).rotation.z=.1;Bx(g,.5,.03,.03,wd,-.6,.45,-.17).rotation.z=.1;
  Bx(g,.03,.3,.03,wd,-.1,.2,.17);Bx(g,.03,.3,.03,wd,-.1,.2,-.17);
  [[-.15,.08],[.15,-.05]].forEach(function(p,i){Cy(g,.09,.14,pt,p[0],.55,p[1]);El(g,.1,.07,.1,gr,p[0],.67,p[1]);El(g,.025,.025,.025,fl,p[0],.75+i*.01,p[1]);});
  C.items.g26_barrow=function(){C.sfx('pick');C.toast('🪴 מריצה עם שני עציצים, מוכנה לעבור לחממה. אחד העציצים פורח בוורוד, והשני עוד מתכנן.');};
  hit('g26_barrow',X,.6,Z,.7);
  F17('green-barrow','g_green');
})();

/* 6. g_pond: קני סוף עם שפירית שמסתובבת סביבם */
(function(){
  var X=38.2,Z=-6.2,g=G(X,0,Z,0),st=M(0x6a8a3a,.9),br=M(0x6a3a1a,.9),bl=new T.MeshBasicMaterial({color:0x3a90d0}),wm=new T.MeshBasicMaterial({color:0xcfe8f8,transparent:true,opacity:.55,side:T.DoubleSide});
  for(var i=0;i<6;i++){var a=i*1.05,h=1+(i%3)*.25,s=Cy(g,.012,h,st,Math.cos(a)*.15,h/2,Math.sin(a)*.15);s.rotation.z=Math.cos(a)*.08;s.rotation.x=Math.sin(a)*.08;Cy(g,.025,.18,br,Math.cos(a)*.15,h+.05,Math.sin(a)*.15);}
  var df=new T.Group();g.add(df);
  Cy(df,.012,.14,bl,0,0,0).rotation.z=PI/2;var wg=new T.PlaneGeometry(.1,.025);
  var w1=mesh(df,wg,wm,.02,.01,.05);w1.rotation.x=PI/2;var w2=mesh(df,wg,wm,.02,.01,-.05);w2.rotation.x=PI/2;
  C.items.g26_dragonfly=function(){C.sfx('chat');C.toast('🪰 שפירית כחולה מרחפת סביב קני הסוף על האגם. הכנפיים שלה שקופות כמו זכוכית של חלון בית כנסת.');tone(880,.08,'sine',.015);tone(1040,.08,'sine',.015,.1);};
  hit('g26_dragonfly',X,1.1,Z,.7);
  anim(function(t){var a=t*1.3;df.position.set(Math.cos(a)*.55,1.1+Math.sin(t*2.5)*.08,Math.sin(a)*.55);df.rotation.y=-a;var f=Math.sin(t*40)*.5;w1.rotation.z=f;w2.rotation.z=-f;});
  F17('pond-dragonfly','g_pond');
})();
}catch(e){console.warn('r26_garden',e);}
});
