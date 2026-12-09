/* wing_r6_garden: ריצה 6 - הגן. 3 משחקי חדר חדשים (ירק, חצר, פרדס) + 4 עצמים. הכל גלוי רק כשהשחקן בגן; אנימציה רק בגן. */
addWing('r6_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r6:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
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
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function game(id,key,fn){
  var last=null;
  var f=function(box,done){if(last)last.dead=true;var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    fn(box,g);};
  f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;feat(key);
}

/* 1. g_veg: "שורות הירק" - ריבוע לטיני 3x3, בכל שורה ובכל עמודה ירק אחד מכל סוג */
game('g_veg','veg-rows-game',function(box,g){
  var info=head(box,'🥕 שורות הירק','בכל שורה ובכל עמודה צריך להיות גזר, עגבנייה וכרוב, בלי חזרות. לחצו על משבצת ריקה כדי להחליף ירק. המשבצות הנעולות כבר נטועות.');
  var S=['🥕','🍅','🥬'],P=shuf([0,1,2]),rr=shuf([0,1,2]),cc=shuf([0,1,2]),sol=[],st=[],lock=[],btns=[],i,r,c;
  for(r=0;r<3;r++)for(c=0;c<3;c++){sol.push(P[(rr[r]+cc[c])%3]);}
  var fixed=shuf([0,1,2,3,4,5,6,7,8]).slice(0,3);
  for(i=0;i<9;i++){lock.push(fixed.indexOf(i)>=0);st.push(lock[i]?sol[i]:-1);}
  var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr;background:#2a3a1a;padding:12px;border-radius:14px;width:max-content;margin:0 auto',null,box);
  function ok(){if(st.indexOf(-1)>=0)return false;for(var k=0;k<3;k++){var rs={},cs={};for(var m=0;m<3;m++){rs[st[k*3+m]]=1;cs[st[m*3+k]]=1;}if(Object.keys(rs).length<3||Object.keys(cs).length<3)return false;}return true;}
  function paint(){btns.forEach(function(b,k){b.textContent=st[k]>=0?S[st[k]]:'';b.style.background=lock[k]?'#5a4a2a':'rgba(255,255,255,.1)';b.style.opacity=lock[k]?'.85':'1';});}
  for(i=0;i<9;i++)(function(k){var b=el('button',BT+'height:72px;font-size:34px','',grid);btns.push(b);b.onclick=function(){if(g.won||lock[k])return;st[k]=st[k]>=2?-1:st[k]+1;C.sfx('pick');paint();
    if(ok())g.tm.push(setTimeout(function(){g.win('כל שורה וכל עמודה מלאה בשלושה סוגי ירק. הגנן מהנהן בהערכה.');},300));};})(i);
  paint();
  g.solve=function(){for(var k=0;k<9;k++)st[k]=sol[k];paint();if(ok())g.win('כל שורה וכל עמודה מלאה בשלושה סוגי ירק. הגנן מהנהן בהערכה.');};
});

/* 2. g_court: "מזרקת הצבעים" - חוזרים על רצף של סילוני מים צבעוניים, חמישה סבבים */
game('g_court','court-fountain-simon',function(box,g){
  var info=head(box,'⛲ מזרקת הצבעים','הסילונים מתלקחים בסדר מסוים. חזרו על הסדר המדויק. בכל סבב הרצף ארוך יותר, חמישה סבבים בסך הכל.');
  var COL=['#e5484d','#f0c040','#3fb06a','#3a8ae0'],seq=[],i;
  for(i=0;i<5;i++)seq.push(Math.floor(Math.random()*4));
  var rnd=1,pos=0,play=false,btns=[];
  var row=el('div','display:grid;grid-template-columns:repeat(2,96px);gap:10px;justify-content:center;direction:ltr;width:max-content;margin:0 auto',null,box);
  function lit(k,on){btns[k].style.filter=on?'brightness(1.9)':'brightness(.6)';btns[k].style.transform=on?'scale(1.06)':'none';}
  function showSeq(){play=true;pos=0;info.textContent='צפו בסילונים... סבב '+rnd+' מתוך 5';var n=0;
    function step(){if(g.dead||g.won)return;if(n>=rnd){play=false;info.textContent='עכשיו אתם! סבב '+rnd+' מתוך 5';return;}var k=seq[n];lit(k,true);C.sfx('chat');
      g.tm.push(setTimeout(function(){lit(k,false);n++;g.tm.push(setTimeout(step,260));},480));}
    g.tm.push(setTimeout(step,700));}
  for(i=0;i<4;i++)(function(k){var b=el('button',BT+'height:96px;font-size:34px;background:'+COL[k]+';filter:brightness(.6);transition:filter .1s','💦',row);btns.push(b);b.onclick=function(){if(g.won||play)return;lit(k,true);g.tm.push(setTimeout(function(){lit(k,false);},180));
    if(k!==seq[pos]){C.sfx('bad');info.textContent='טעות, הסילונים מתחילים את הסבב מחדש.';pos=0;g.tm.push(setTimeout(showSeq,900));return;}
    C.sfx('pick');pos++;if(pos>=rnd){if(rnd>=5){g.tm.push(setTimeout(function(){g.win('המזרקה זורמת בכל הצבעים. המים מנצנצים באור הירח.');},300));}else{rnd++;play=true;info.textContent='יפה!';g.tm.push(setTimeout(showSeq,900));}}};})(i);
  showSeq();
  g.solve=function(){play=false;rnd=5;pos=0;seq.forEach(function(k){btns[k].click();});};
});

/* 3. g_orchard: "בד הזיתים" - עוצרים את האבן הטוחנת באזור הירוק, שלוש פעמים ברצף */
game('g_orchard','orchard-press-timing',function(box,g){
  var info=head(box,'🫒 בד הזיתים','אבן הבד מסתובבת. לחצו "עצרו!" כשהיא באזור הירוק. שלוש פעמים רצוף. החטאה מאפסת את הספירה.');
  var ok=0,pos=0,dir=1,zone=.2+Math.random()*.5,W=.24;
  var bar=el('div','position:relative;height:36px;max-width:300px;margin:8px auto;background:#3a2a18;border-radius:18px;overflow:hidden;direction:ltr',null,box),zn=el('div','position:absolute;top:0;bottom:0;background:#3fb06a;opacity:.85',null,bar),mk=el('div','position:absolute;top:2px;width:30px;height:32px;margin-left:-15px;font-size:26px;line-height:32px;text-align:center','🪨',bar);
  function place(){zone=.05+Math.random()*(.9-W);zn.style.left=(zone*100)+'%';zn.style.width=(W*100)+'%';}
  place();
  var b=el('button',BT+'display:block;margin:10px auto;min-height:56px;min-width:160px;font-size:22px;background:#6a4a20','עצרו!',box);
  var iv=setInterval(function(){if(g.won||g.dead||!box.isConnected){clearInterval(iv);return;}pos+=dir*.022*(1+ok*.25);if(pos>=1){pos=1;dir=-1;}if(pos<=0){pos=0;dir=1;}mk.style.left=(pos*100)+'%';},30);g.tm.push(iv);
  b.onclick=function(){if(g.won)return;if(pos>=zone&&pos<=zone+W){ok++;C.sfx('pick');info.textContent='בול! ('+ok+'/3)';place();if(ok>=3)g.tm.push(setTimeout(function(){g.win('שמן הזית זורם לצנצנת. ריח של חנוכה ממלא את הפרדס.');},250));}
    else{ok=0;C.sfx('bad');info.textContent='החטאתם, מתחילים מחדש (0/3).';}};
  g.solve=function(){pos=zone+W/2;for(var k=0;k<3;k++){pos=zone+W/2;b.click();}};
});

/* 4. g_rose: כוורת עם דבורים מזמזמות; לחיצה מעוררת נחיל */
(function(){
  var X=13.9,Z=-4.8,g=G(X,0,Z,.8),wd=M(0xb88a4a,.85),dk=M(0x3a2410,.9),yl=M(0xf0c030,.6),bk=M(0x111111,.6);
  Bx(g,.5,.05,.5,dk,0,.45,0);[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(function(o){Bx(g,.05,.45,.05,dk,o[0],.22,o[1]);});
  for(var i=0;i<4;i++)El(g,.2-Math.abs(i-1.5)*.015,.07,.2-Math.abs(i-1.5)*.015,wd,0,.55+i*.1,0);
  El(g,.05,.04,.03,dk,0,.6,.19);
  var bees=[];
  for(i=0;i<5;i++){var b=new T.Group();g.add(b);El(b,.03,.022,.022,yl,0,0,0);El(b,.012,.024,.024,bk,0,0,0);Bx(b,.04,.005,.02,M(0xdde8f0,.4),0,.025,0);bees.push(b);}
  var k0=0;
  C.items.r6_bees=function(){k0=gt+3;C.sfx('chat');C.toast('🐝 בזזז! הדבורים יוצאות מהכוורת ומסתובבות סביבכם. הן מכינות דבש לסופגניות ולא להתקפה, בערך.');tone(220,.5,'sawtooth',.02);tone(240,.5,'sawtooth',.02,.25);};
  hit('r6_bees',X,.7,Z,.6);
  anim(function(t){var k=Math.max(0,(k0-t)/3),R=.35+k*.6;for(var i=0;i<5;i++){var a=t*(2+k*3)+i*1.26;bees[i].position.set(Math.cos(a)*R,.75+Math.sin(t*3+i)*.1+k*.2,Math.sin(a*1.1)*R);bees[i].rotation.y=-a;bees[i].children[2].rotation.z=Math.sin(t*50+i)*.5;}});
  feat('rose-beehive');
})();

/* 5. g_pond: סירת נייר צפה על המים; לחיצה מפליגה אותה */
(function(){
  var X=37.9,Z=-3.3,g=G(X,.07,Z),p=new T.Group();g.add(p);
  var pm=new T.MeshStandardMaterial({color:0xf4f0e0,roughness:.9,side:T.DoubleSide});
  var hull=mesh(p,GB,pm,0,.04,0);hull.scale.set(.34,.07,.14);
  var s1=mesh(p,new T.ConeGeometry(.1,.12,3),pm,-.1,.1,0,0);s1.rotation.y=PI/2;var s2=mesh(p,new T.ConeGeometry(.1,.12,3),pm,.1,.1,0);s2.rotation.y=PI/2;
  var sail=mesh(p,new T.ConeGeometry(.13,.26,3),new T.MeshStandardMaterial({color:0xf0b0a0,roughness:.9,side:T.DoubleSide}),0,.22,0);sail.rotation.y=PI/2;
  var k0=0,ph=0;
  C.items.r6_boat=function(){k0=gt+3;C.sfx('chat');C.toast('⛵ סירת הנייר מפליגה לה על האגם ומחזירה אליכם את הכבוד, בשקט, כי היא מנייר.');tone(660,.2,'sine',.03);tone(880,.3,'sine',.03,.2);};
  var h=hit('r6_boat',X,.3,Z,.5);
  anim(function(t){var k=Math.max(0,(k0-t)/3);ph+=.016*(1+k*3);var a=ph*.4;p.position.set(Math.cos(a)*.5,Math.sin(t*1.6)*.015,Math.sin(a)*.4);p.rotation.y=-a-PI/2;p.rotation.z=Math.sin(t*1.9)*.08;h.position.set(X+p.position.x,.3,Z+p.position.z);});
  feat('pond-paperboat');
})();

/* 6. g_orchard: סל תפוחים; לחיצה מגלגלת תפוח החוצה */
(function(){
  var X=30.2,Z=8.0,g=G(X,0,Z,.3),wv=M(0x9a6a30,.9),rd=M(0xc8282c,.5),gn=M(0x7ab030,.6);
  Cy(g,.26,.3,wv,0,.15,0);g.children[0].scale.set(.26,.3,.26);
  var ring=mesh(g,new T.TorusGeometry(.27,.02,5,14),wv,0,.3,0);ring.rotation.x=PI/2;
  var h=mesh(g,new T.TorusGeometry(.26,.018,5,12,PI),wv,0,.3,0);
  [[-.1,.34,.05,rd],[.1,.35,-.05,rd],[0,.33,.12,gn],[.05,.4,0,rd],[-.12,.33,-.1,gn]].forEach(function(a){El(g,.09,.08,.09,a[3],a[0],a[1],a[2]);});
  var ap=new T.Group();g.add(ap);ap.position.set(0,.36,.05);El(ap,.09,.08,.09,rd,0,0,0);Bx(ap,.01,.04,.01,M(0x4a3010),0,.09,0);
  var k0=0;
  C.items.r6_applebasket=function(){k0=gt+2.4;C.sfx('pick');C.toast('🍎 תפוח אדום מתגלגל מהסל על הדשא וחוזר בסוף למקומו. הסל הזה קטף לבד.');tone(520,.1,'sine',.04);tone(420,.1,'sine',.04,.12);};
  hit('r6_applebasket',X,.35,Z,.45);
  anim(function(t){var q=(k0-t)/2.4;if(q<=0){ap.position.set(0,.36,.05);ap.rotation.set(0,0,0);return;}var u=1-q,d=u<.7?u/.7:1-(u-.7)/.3;ap.position.set(Math.sin(d*PI/2)*.55,.36-Math.min(1,d*2)*.27,.05+d*.35);ap.rotation.z=-d*7;});
  feat('orchard-applebasket');
})();

/* 7. g_stable: תרנגול על חבילת קש; לחיצה: קוקוריקו */
(function(){
  var X=43.3,Z=24.6,g=G(X,0,Z,-PI/2),bale=M(0xd8b858,.95),rd=M(0xd02a20,.7),br=M(0x8a3a1a,.8),yl=M(0xf0b020,.6);
  Bx(g,.8,.4,.5,bale,0,.2,0);
  var r=new T.Group();r.position.set(0,.4,0);g.add(r);
  El(r,.14,.12,.2,br,0,.15,0);El(r,.07,.1,.07,br,0,.34,.14);Bx(r,.02,.05,.06,rd,0,.45,.14);Bx(r,.015,.03,.04,yl,0,.35,.22);El(r,.025,.06,.01,rd,0,.28,.2);
  El(r,.05,.14,.05,M(0x2a6a3a,.7),0,.25,-.22).rotation.x=.9;
  Bx(r,.03,.12,.03,yl,-.05,.04,0);Bx(r,.03,.12,.03,yl,.05,.04,0);
  var k0=0;
  C.items.r6_rooster=function(){k0=gt+2;C.sfx('chat');C.toast('🐓 קוקוריקוּוּ! התרנגול מכריז על הבוקר באמצע הלילה, כי אף אחד לא סיפר לו שזה חנוכה.');tone(700,.15,'square',.03);tone(900,.15,'square',.03,.18);tone(1100,.2,'square',.03,.36);tone(800,.5,'square',.03,.6);};
  hit('r6_rooster',X,.75,Z,.45);
  anim(function(t){var q=Math.max(0,k0-t);r.rotation.x=q>0?-.35:Math.sin(t*.9)*.02;r.position.y=.4+(q>0?Math.abs(Math.sin(t*14))*.02:0);r.rotation.y=Math.sin(t*.5)*.3;});
  feat('stable-rooster');
})();
}catch(e){console.warn('r6_garden',e);}
});
